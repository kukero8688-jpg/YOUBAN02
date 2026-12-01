#!/usr/bin/env python3
"""Capture public pages and build artifacts from this Youban preview."""
from __future__ import annotations

import argparse
from concurrent.futures import ThreadPoolExecutor
from dataclasses import dataclass
from html.parser import HTMLParser
import json
from pathlib import Path
import re
from urllib.error import HTTPError, URLError
from urllib.parse import urljoin, urlsplit
from urllib.request import HTTPRedirectHandler, Request, build_opener

ORIGIN = "https://6e43451359ba4b9ebaff0de73818069a-turn3.preview.enter.pro"
ROUTES = (
    "/", "/jobs/", "/invites/", "/shifts/", "/messages/", "/me/", "/me/profile/",
    *(f"/jobs/job-{index}/" for index in range(1, 9)),
)
ROUTER_MANIFEST = re.compile(r"window\.__routers__\s*=\s*(\[.*?\]);", re.S)
ROUTE_NAME = re.compile(r"/(?:[a-zA-Z0-9][a-zA-Z0-9_-]*/?)*\Z")
APP_ROUTE = re.compile(
    r"""["'](/(?:jobs|invites|shifts|messages|me|welcome|onboarding|onboard|start|profile|map)"""
    r"""(?:/[A-Za-z0-9_-]{1,60}){0,4}/?)(?:[?#][^"']*)?["']"""
)
NEXT_ASSET = re.compile(
    r"""(?<![a-zA-Z0-9/_-])/?_?((?:next/)?static/(?:chunks|media|[^/\s"']+?)/(?:[-.a-zA-Z0-9_/]+)\.(?:js|css|woff2?|ttf|png|svg|jpe?g|webp|avif|ico))"""
)
FILE_PATH = re.compile(r"/[a-zA-Z0-9_.$~/%@+\-]+\Z")
PUBLIC_MEDIA = re.compile(r"\.(?:woff2?|ttf|png|jpe?g|webp|avif|gif|svg|ico|webmanifest)\Z", re.I)
CSS_URL = re.compile(r"""url\(\s*["']?([^)"'\s]+)""")
TITLE = re.compile(rb"<title>(.*?)</title>", re.I | re.S)
FLIGHT_ROW = re.compile(rb"(?m)^[0-9a-f]+:")
RESPONSE_LIMIT = 24 * 1024 * 1024
MAX_ROUTES = 140


class PreviewRedirects(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        destination = urlsplit(newurl)
        if f"{destination.scheme}://{destination.netloc}" != ORIGIN:
            raise HTTPError(newurl, code, "cross-origin redirect", headers, fp)
        return super().redirect_request(req, fp, code, msg, headers, newurl)


@dataclass
class Download:
    target: str
    status: int
    headers: dict
    body: bytes
    final_url: str
    error: str = ""

    @property
    def html(self):
        return self.body.lstrip()[:15].lower().startswith((b"<!doctype html", b"<html"))

    @property
    def flight(self):
        if self.status != 200 or self.html:
            return False
        return any(kind in self.headers.get("content-type", "") for kind in (
            "text/x-component", "text/plain", "application/octet-stream",
        )) and bool(FLIGHT_ROW.search(self.body[:1500]))


class PageLinks(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.links = set()
        self.assets = set()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "a" and attrs.get("href"):
            self.links.add(attrs["href"])
        if tag in {"link", "script", "img", "source", "video", "audio"}:
            for attribute in ("src", "href", "poster"):
                if attrs.get(attribute):
                    self.assets.add(attrs[attribute])
            for item in attrs.get("srcset", "").split(","):
                if item.strip():
                    self.assets.add(item.split()[0])


def route_path(path):
    if not ROUTE_NAME.fullmatch(path):
        return None
    return path.rstrip("/") + "/"


def same_origin_path(value, page):
    raw = urlsplit(urljoin(ORIGIN + page, value))
    if f"{raw.scheme}://{raw.netloc}" != ORIGIN or raw.query:
        return None
    return raw.path


def asset_path(value, page):
    path = same_origin_path(value, page)
    if not path or not FILE_PATH.fullmatch(path) or ".." in path.split("/"):
        return None
    if path.startswith("/_next/static/") or PUBLIC_MEDIA.search(path):
        return path
    return None


def download(target, flight=False):
    headers = {"User-Agent": "Mozilla/5.0 Youban-Preview-Archive/1.0"}
    if flight:
        headers.update({"RSC": "1", "Accept": "text/x-component"})
    opener = build_opener(PreviewRedirects())
    request = Request(ORIGIN + target, headers=headers)
    try:
        with opener.open(request, timeout=13) as response:
            body = response.read(RESPONSE_LIMIT + 1)
            if len(body) > RESPONSE_LIMIT:
                raise ValueError("response exceeds archive limit")
            metadata = {
                name: response.headers[name] for name in (
                    "content-type", "cache-control", "vary", "etag", "x-nextjs-cache",
                ) if response.headers[name]
            }
            return Download(target, response.status, metadata, body, response.url)
    except HTTPError as error:
        return Download(target, error.code, {}, b"", error.url, str(error.reason))
    except (URLError, TimeoutError, ValueError, OSError) as error:
        return Download(target, 0, {}, b"", ORIGIN + target, str(error))


def valid_page(response):
    if response.status != 200 or not response.html:
        return False
    title = TITLE.search(response.body)
    if title is None or b"404" in title.group(1):
        return False
    return b"/_next/static/" in response.body


def text_from(body):
    return body.decode("utf-8", errors="replace").replace(r'\"', '"').replace(r"\/", "/")


def canonical_route_sources(source):
    return {route_path(match.group(1)) for match in APP_ROUTE.finditer(source)} - {None}


def manifest_routes(source):
    match = ROUTER_MANIFEST.search(source)
    if not match:
        return set()
    try:
        entries = json.loads(match.group(1))
    except json.JSONDecodeError:
        return set()
    return {
        route_path(entry["path"])
        for entry in entries
        if isinstance(entry, dict) and isinstance(entry.get("path"), str)
    } - {None}


def is_discoverable(path):
    return path != "/" and bool(APP_ROUTE.fullmatch(f'"{path}"'))


def inspect_page(response):
    parser = PageLinks()
    source = text_from(response.body)
    parser.feed(response.body.decode("utf-8", errors="replace"))
    links = {
        route_path(path)
        for href in parser.links
        if (path := same_origin_path(href, response.target)) and "." not in path
    }
    assets = {asset_path(value, response.target) for value in parser.assets} - {None}
    paths = {path for path in links | canonical_route_sources(source) if path and is_discoverable(path)}
    return paths | manifest_routes(source), assets | inline_assets(source)


def inline_assets(source):
    assets = set()
    for match in NEXT_ASSET.finditer(source):
        resource = match.group(1)
        if resource.startswith("next/"):
            resource = resource[len("next/"):]
        path = asset_path("/_next/" + resource, "/")
        if path:
            assets.add(path)
    return assets


def inspect_asset(response):
    path = response.target
    if not path.endswith((".js", ".css")):
        return set(), set()
    source = text_from(response.body)
    assets = inline_assets(source)
    if path.endswith(".css"):
        assets |= {
            asset_path(match.group(1), path)
            for match in CSS_URL.finditer(source)
        } - {None}
        return set(), assets
    return canonical_route_sources(source), assets


def flight_targets(route):
    base = route.rstrip("/")
    targets = {
        route + "index.txt",
        *(route + f"__next.{name}.txt" for name in ("_full", "_tree", "_head", "_index", "__PAGE__")),
    }
    if base:
        targets.add(base + ".txt")
        segments = base.strip("/").split("/")
        for end in range(1, len(segments) + 1):
            name = ".".join(segments[:end])
            targets.update({route + f"__next.{name}.txt", route + f"__next.{name}.__PAGE__.txt"})
    return targets


class Archive:
    def __init__(self, root, pool):
        self.root = root
        self.pool = pool
        self.metadata = {}
        self.pages = {}
        self.files = set()

    def write(self, path, body):
        destination = self.root / path.lstrip("/")
        destination.parent.mkdir(parents=True, exist_ok=True)
        destination.write_bytes(body)
        self.files.add(path)

    def record(self, kind, response, saved_as=None):
        self.metadata[f"{kind} {response.target}"] = {
            "status": response.status,
            "headers": response.headers,
            "final_url": response.final_url,
            "error": response.error,
            "saved_as": saved_as,
        }

    def collect(self, routes, assets, seed_home):
        seen_routes = set()
        seen_assets = set()
        while routes or assets:
            batch = sorted(routes - seen_routes)[:MAX_ROUTES - len(seen_routes)]
            seen_routes.update(batch)
            routes.clear()
            newly_collected = set()
            requests = {}
            for route in batch:
                if route == "/" and seed_home:
                    requests[route] = Download(route, 200, {"content-type": "text/html"},
                                               seed_home.read_bytes(), ORIGIN + route)
                else:
                    requests[route] = self.pool.submit(download, route)
            for route, item in requests.items():
                response = item.result() if hasattr(item, "result") else item
                if not valid_page(response):
                    self.record("page", response)
                    continue
                anchor = self.pages.get("/")
                if route != "/" and anchor and response.body == anchor.body:
                    self.record("page", response)
                    continue
                path = route + "index.html"
                self.write(path, response.body)
                self.record("page", response, path)
                self.pages[route] = response
                newly_collected.add(route)
                discovered_routes, discovered_assets = inspect_page(response)
                routes.update(discovered_routes)
                assets.update(discovered_assets)
            if batch:
                print(f"Pages {len(self.pages)}/{len(seen_routes)}", flush=True)
            batch = sorted(assets - seen_assets)
            assets.clear()
            seen_assets.update(batch)
            for response in self.pool.map(download, batch):
                path = response.target
                if response.status != 200 or response.html or not response.body:
                    self.record("asset", response)
                    continue
                self.write(path, response.body)
                self.record("asset", response, path)
                discovered_routes, discovered_assets = inspect_asset(response)
                routes.update(discovered_routes)
                assets.update(discovered_assets)
            if batch:
                print(f"Assets {len(seen_assets)} checked", flush=True)
            routes.difference_update(seen_routes)
            assets.difference_update(seen_assets)
            if len(seen_routes) >= MAX_ROUTES:
                routes.clear()

    def collect_flight(self):
        requests = {
            self.pool.submit(download, target): target
            for route in self.pages
            for target in flight_targets(route)
        }
        for task, target in requests.items():
            response = task.result()
            if response.flight:
                self.write(target, response.body)
                self.record("flight-file", response, target)
            else:
                self.record("flight-file", response)
        missing = [route for route in sorted(self.pages) if route + "index.txt" not in self.files]
        requests = {route: self.pool.submit(download, route + "?_rsc=youban-preview", True)
                    for route in missing}
        for route, task in requests.items():
            response = task.result()
            path = route + "index.txt"
            if response.flight:
                self.write(path, response.body)
                self.record("flight-request", response, path)
            else:
                self.record("flight-request", response)
        print(f"Flight responses {sum(item.endswith('.txt') for item in self.files)}", flush=True)

    def write_report(self, path):
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(json.dumps({
            "origin": ORIGIN,
            "routes": sorted(self.pages),
            "files": sorted(self.files),
            "requests": self.metadata,
        }, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    project = Path(__file__).resolve().parents[1]
    parser.add_argument("--output", type=Path, default=project / "dist")
    parser.add_argument("--report", type=Path, default=project / "capture-report.json")
    parser.add_argument("--route", action="append", default=[], help="additional observed UI route")
    parser.add_argument("--seed-home", type=Path, help="already downloaded root HTML")
    parser.add_argument("--workers", type=int, default=12)
    parser.add_argument("--no-flight", action="store_true")
    args = parser.parse_args()
    routes = set(ROUTES)
    for value in args.route:
        route = route_path(value)
        if route is None:
            parser.error(f"invalid route: {value}")
        routes.add(route)
    with ThreadPoolExecutor(max_workers=args.workers) as pool:
        archive = Archive(args.output, pool)
        archive.collect(routes, set(), args.seed_home)
        if not args.no_flight:
            archive.collect_flight()
        archive.write_report(args.report)
    print(f"Saved {len(archive.pages)} pages and {len(archive.files)} files to {args.output}", flush=True)
    if "/" not in archive.pages:
        raise SystemExit("Could not capture the preview entry page")


if __name__ == "__main__":
    main()
