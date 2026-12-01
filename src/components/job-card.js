// Compiled module from src/components/app/job-card.tsx.
export default e=>{
  "use strict";
  var a=e.i(50629),t=e.i(83331),n=e.i(25778),l=e.i(12694),s=e.i(53864),r=e.i(20013);
  function c(e){
    let a=e=>{
      let[a,t]=e.split(":").map(Number);
      return 60*a+t
    },t=a(e.end)-a(e.start);
    return t<=0&&(t+=1440),Math.round(t/60*10)/10
  }
  e.s([
    "P",
    0,
    function({job:e,compact:m=!1}){
      let{state:p,toggleSaved:i}=(0,l.useDemo)(),o=p.savedJobIds.includes(e.id),d=s.u.find(a=>a.id===e.employerId),u=c(e);
      return(0,a.jsxs)(r.N,{
        "data-source-location":"src/components/app/job-card.tsx:34:5","data-source-stack":'{"fileName":"src/components/app/job-card.tsx","lineNumber":34,"columnNumber":5,"endLine":95,"endColumn":12,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":34,"column":10}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"34","data-real-file":"src/components/app/job-card.tsx","data-real-line":"34","data-real-column":"5","data-injected-source":"enter-next",
        className:"group relative overflow-hidden transition hover:border-ink/25",
        children:[
          (0,a.jsxs)(t.default,{
            "data-source-location":"src/components/app/job-card.tsx:35:7","data-source-stack":'{"fileName":"src/components/app/job-card.tsx","lineNumber":35,"columnNumber":7,"endLine":84,"endColumn":14,"elementType":"Link","tagName":"link","attributes":[{"name":"href","hasValue":true,"line":35,"column":12},{"name":"className","hasValue":true,"line":35,"column":37}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"Link","data-line-number":"35","data-real-file":"src/components/app/job-card.tsx","data-real-line":"35","data-real-column":"7","data-injected-source":"enter-next",
            href:`/jobs/${e.id}`,
            className:"block px-4 pb-4 pt-3.5",
            children:[
              /^job-[1-8]$/.test(e.id)?(0,a.jsxs)("figure",{
                className:"job-card-photo",
                "aria-hidden":true,
                children:[
                  (0,a.jsx)("img",{
                    src:`/images/jobs/${e.id}.jpg`,
                    alt:"",
                    width:510,
                    height:382,
                    loading:"lazy",
                    decoding:"async"
                  }),
                  (0,a.jsx)("figcaption",{children:"情境示意"})
                ]
              }):null,
              (0,a.jsxs)("div",{
                "data-source-location":"src/components/app/job-card.tsx:36:9","data-source-stack":'{"fileName":"src/components/app/job-card.tsx","lineNumber":36,"columnNumber":9,"endLine":51,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":36,"column":13}],"hasChildren":true,"parentElement":"Link"}',"data-element-type":"div","data-line-number":"36","data-real-file":"src/components/app/job-card.tsx","data-real-line":"36","data-real-column":"9","data-injected-source":"enter-next",
                className:"flex items-start justify-between gap-2",
                children:[
                  (0,a.jsxs)("div",{
                    "data-source-location":"src/components/app/job-card.tsx:37:11","data-source-stack":'{"fileName":"src/components/app/job-card.tsx","lineNumber":37,"columnNumber":11,"endLine":44,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":37,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"37","data-real-file":"src/components/app/job-card.tsx","data-real-line":"37","data-real-column":"11","data-injected-source":"enter-next",
                    className:"flex min-w-0 items-center gap-1.5 text-[11.5px] text-muted-foreground",
                    children:[
                      (0,a.jsx)("span",{
                        "data-source-location":"src/components/app/job-card.tsx:38:13","data-source-stack":'{"fileName":"src/components/app/job-card.tsx","lineNumber":38,"columnNumber":13,"endLine":38,"endColumn":87,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":38,"column":18}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"38","data-real-file":"src/components/app/job-card.tsx","data-real-line":"38","data-real-column":"13","data-injected-source":"enter-next",
                        className:"truncate font-medium text-ink/80",
                        children:d?.name
                      }),
                      d?.verified?(0,a.jsx)(n.g,{
                        "data-source-location":"src/components/app/job-card.tsx:39:35","data-source-stack":'{"fileName":"src/components/app/job-card.tsx","lineNumber":39,"columnNumber":35,"endLine":39,"endColumn":105,"elementType":"RiVerifiedBadgeLine","tagName":"riverifiedbadgeline","attributes":[{"name":"size","hasValue":true,"line":39,"column":55},{"name":"className","hasValue":true,"line":39,"column":65}],"hasChildren":false,"parentElement":null}',"data-element-type":"RiVerifiedBadgeLine","data-line-number":"39","data-real-file":"src/components/app/job-card.tsx","data-real-line":"39","data-real-column":"35","data-injected-source":"enter-next",
                        size:13,
                        className:"shrink-0 text-ink/[0.45]"
                      }):null,
                      (0,a.jsxs)("span",{
                        "data-source-location":"src/components/app/job-card.tsx:40:13","data-source-stack":'{"fileName":"src/components/app/job-card.tsx","lineNumber":40,"columnNumber":13,"endLine":43,"endColumn":20,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":40,"column":18}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"40","data-real-file":"src/components/app/job-card.tsx","data-real-line":"40","data-real-column":"13","data-injected-source":"enter-next",
                        className:"flex shrink-0 items-center gap-0.5 text-ink/60",
                        children:[
                          (0,a.jsx)(n.F,{
                            "data-source-location":"src/components/app/job-card.tsx:41:15","data-source-stack":'{"fileName":"src/components/app/job-card.tsx","lineNumber":41,"columnNumber":15,"endLine":41,"endColumn":60,"elementType":"RiStarFill","tagName":"ristarfill","attributes":[{"name":"size","hasValue":true,"line":41,"column":26},{"name":"className","hasValue":true,"line":41,"column":36}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"RiStarFill","data-line-number":"41","data-real-file":"src/components/app/job-card.tsx","data-real-line":"41","data-real-column":"15","data-injected-source":"enter-next",
                            size:11,
                            className:"text-ink"
                          }),
                          d?.rating
                        ]
                      })
                    ]
                  }),
                  e.urgent?(0,a.jsxs)(r.Z,{
                    "data-source-location":"src/components/app/job-card.tsx:46:13","data-source-stack":'{"fileName":"src/components/app/job-card.tsx","lineNumber":46,"columnNumber":13,"endLine":49,"endColumn":20,"elementType":"Pill","tagName":"pill","attributes":[{"name":"tone","hasValue":true,"line":46,"column":18},{"name":"className","hasValue":true,"line":46,"column":31}],"hasChildren":true,"parentElement":null}',"data-element-type":"Pill","data-line-number":"46","data-real-file":"src/components/app/job-card.tsx","data-real-line":"46","data-real-column":"13","data-injected-source":"enter-next",
                    tone:"flame",
                    className:"shrink-0",
                    children:[
                      (0,a.jsx)(n.T,{
                        "data-source-location":"src/components/app/job-card.tsx:47:15","data-source-stack":'{"fileName":"src/components/app/job-card.tsx","lineNumber":47,"columnNumber":15,"endLine":47,"endColumn":45,"elementType":"RiFlashlightFill","tagName":"riflashlightfill","attributes":[{"name":"size","hasValue":true,"line":47,"column":32}],"hasChildren":false,"parentElement":"Pill"}',"data-element-type":"RiFlashlightFill","data-line-number":"47","data-real-file":"src/components/app/job-card.tsx","data-real-line":"47","data-real-column":"15","data-injected-source":"enter-next",
                        size:10
                      }),
                      "急件"
                    ]
                  }):null
                ]
              }),
              (0,a.jsx)("h3",{
                "data-source-location":"src/components/app/job-card.tsx:53:9","data-source-stack":'{"fileName":"src/components/app/job-card.tsx","lineNumber":53,"columnNumber":9,"endLine":53,"endColumn":90,"elementType":"h3","tagName":"h3","attributes":[{"name":"className","hasValue":true,"line":53,"column":12}],"hasChildren":true,"parentElement":"Link"}',"data-element-type":"h3","data-line-number":"53","data-real-file":"src/components/app/job-card.tsx","data-real-line":"53","data-real-column":"9","data-injected-source":"enter-next",
                className:"mt-1.5 pr-8 text-[15.5px] font-bold leading-snug",
                children:e.title
              }),
              (0,a.jsxs)("div",{
                "data-source-location":"src/components/app/job-card.tsx:55:9","data-source-stack":'{"fileName":"src/components/app/job-card.tsx","lineNumber":55,"columnNumber":9,"endLine":64,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":55,"column":13}],"hasChildren":true,"parentElement":"Link"}',"data-element-type":"div","data-line-number":"55","data-real-file":"src/components/app/job-card.tsx","data-real-line":"55","data-real-column":"9","data-injected-source":"enter-next",
                className:"mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-ink/70",
                children:[
                  (0,a.jsxs)("span",{
                    "data-source-location":"src/components/app/job-card.tsx:56:11","data-source-stack":'{"fileName":"src/components/app/job-card.tsx","lineNumber":56,"columnNumber":11,"endLine":59,"endColumn":18,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":56,"column":16}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"56","data-real-file":"src/components/app/job-card.tsx","data-real-line":"56","data-real-column":"11","data-injected-source":"enter-next",
                    className:"flex items-center gap-1",
                    children:[
                      (0,a.jsx)(n.c,{
                        "data-source-location":"src/components/app/job-card.tsx:57:13","data-source-stack":'{"fileName":"src/components/app/job-card.tsx","lineNumber":57,"columnNumber":13,"endLine":57,"endColumn":61,"elementType":"RiTimeLine","tagName":"ritimeline","attributes":[{"name":"size","hasValue":true,"line":57,"column":24},{"name":"className","hasValue":true,"line":57,"column":34}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"RiTimeLine","data-line-number":"57","data-real-file":"src/components/app/job-card.tsx","data-real-line":"57","data-real-column":"13","data-injected-source":"enter-next",
                        size:13,
                        className:"text-ink/60"
                      }),
                      e.dateLabel,
                      " · ",
                      e.start,
                      "–",
                      e.end
                    ]
                  }),
                  (0,a.jsxs)("span",{
                    "data-source-location":"src/components/app/job-card.tsx:60:11","data-source-stack":'{"fileName":"src/components/app/job-card.tsx","lineNumber":60,"columnNumber":11,"endLine":63,"endColumn":18,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":60,"column":16}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"60","data-real-file":"src/components/app/job-card.tsx","data-real-line":"60","data-real-column":"11","data-injected-source":"enter-next",
                    className:"flex items-center gap-1",
                    children:[
                      (0,a.jsx)(n.V,{
                        "data-source-location":"src/components/app/job-card.tsx:61:13","data-source-stack":'{"fileName":"src/components/app/job-card.tsx","lineNumber":61,"columnNumber":13,"endLine":61,"endColumn":64,"elementType":"RiMapPin2Line","tagName":"rimappin2line","attributes":[{"name":"size","hasValue":true,"line":61,"column":27},{"name":"className","hasValue":true,"line":61,"column":37}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"RiMapPin2Line","data-line-number":"61","data-real-file":"src/components/app/job-card.tsx","data-real-line":"61","data-real-column":"13","data-injected-source":"enter-next",
                        size:13,
                        className:"text-ink/60"
                      }),
                      e.district,
                      " · ",
                      e.distanceKm,
                      " km"
                    ]
                  })
                ]
              }),
              (0,a.jsxs)("div",{
                "data-source-location":"src/components/app/job-card.tsx:66:9","data-source-stack":'{"fileName":"src/components/app/job-card.tsx","lineNumber":66,"columnNumber":9,"endLine":83,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":66,"column":13}],"hasChildren":true,"parentElement":"Link"}',"data-element-type":"div","data-line-number":"66","data-real-file":"src/components/app/job-card.tsx","data-real-line":"66","data-real-column":"9","data-injected-source":"enter-next",
                className:"mt-3 flex items-end justify-between gap-2",
                children:[
                  (0,a.jsxs)("div",{
                    "data-source-location":"src/components/app/job-card.tsx:67:11","data-source-stack":'{"fileName":"src/components/app/job-card.tsx","lineNumber":67,"columnNumber":11,"endLine":75,"endColumn":17,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"67","data-real-file":"src/components/app/job-card.tsx","data-real-line":"67","data-real-column":"11","data-injected-source":"enter-next",
                    children:[
                      (0,a.jsxs)("p",{
                        "data-source-location":"src/components/app/job-card.tsx:68:13","data-source-stack":'{"fileName":"src/components/app/job-card.tsx","lineNumber":68,"columnNumber":13,"endLine":71,"endColumn":17,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":68,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"68","data-real-file":"src/components/app/job-card.tsx","data-real-line":"68","data-real-column":"13","data-injected-source":"enter-next",
                        className:"text-[19px] font-bold leading-none",
                        children:[
                          (0,r.z)(e.rate),
                          (0,a.jsx)("span",{
                            "data-source-location":"src/components/app/job-card.tsx:70:15","data-source-stack":'{"fileName":"src/components/app/job-card.tsx","lineNumber":70,"columnNumber":15,"endLine":70,"endColumn":94,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":70,"column":20}],"hasChildren":true,"parentElement":"p"}',"data-element-type":"span","data-line-number":"70","data-real-file":"src/components/app/job-card.tsx","data-real-line":"70","data-real-column":"15","data-injected-source":"enter-next",
                            className:"ml-1 text-[11px] font-medium text-muted-foreground",
                            children:"/ 時"
                          })
                        ]
                      }),
                      (0,a.jsxs)("p",{
                        "data-source-location":"src/components/app/job-card.tsx:72:13","data-source-stack":'{"fileName":"src/components/app/job-card.tsx","lineNumber":72,"columnNumber":13,"endLine":74,"endColumn":17,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":72,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"72","data-real-file":"src/components/app/job-card.tsx","data-real-line":"72","data-real-column":"13","data-injected-source":"enter-next",
                        className:"mt-1 text-[11px] text-muted-foreground",
                        children:["約 ",u," 小時 · 預估 ",(0,r.z)(Math.round(e.rate*u))]
                      })
                    ]
                  }),
                  (0,a.jsx)("div",{
                    "data-source-location":"src/components/app/job-card.tsx:76:11","data-source-stack":'{"fileName":"src/components/app/job-card.tsx","lineNumber":76,"columnNumber":11,"endLine":82,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":76,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"76","data-real-file":"src/components/app/job-card.tsx","data-real-line":"76","data-real-column":"11","data-injected-source":"enter-next",
                    className:"flex flex-wrap justify-end gap-1",
                    children:e.tags.slice(0,m?1:2).map(e=>(0,a.jsx)(r.Z,{
                      "data-source-location":"src/components/app/job-card.tsx:78:15","data-source-stack":'{"fileName":"src/components/app/job-card.tsx","lineNumber":78,"columnNumber":15,"endLine":80,"endColumn":22,"elementType":"Pill","tagName":"pill","attributes":[{"name":"key","hasValue":true,"line":78,"column":20},{"name":"tone","hasValue":true,"line":78,"column":30}],"hasChildren":true,"parentElement":null}',"data-element-type":"Pill","data-line-number":"78","data-real-file":"src/components/app/job-card.tsx","data-real-line":"78","data-real-column":"15","data-injected-source":"enter-next",
                      tone:"muted",
                      children:e
                    },e))
                  })
                ]
              })
            ]
          }),
          (0,a.jsx)("button",{
            "data-source-location":"src/components/app/job-card.tsx:86:7","data-source-stack":'{"fileName":"src/components/app/job-card.tsx","lineNumber":86,"columnNumber":7,"endLine":94,"endColumn":16,"elementType":"button","tagName":"button","attributes":[{"name":"type","hasValue":true,"line":87,"column":8},{"name":"onClick","hasValue":true,"line":88,"column":8},{"name":"aria-label","hasValue":true,"line":89,"column":8},{"name":"aria-pressed","hasValue":true,"line":90,"column":8},{"name":"className","hasValue":true,"line":91,"column":8}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"button","data-line-number":"86","data-real-file":"src/components/app/job-card.tsx","data-real-line":"86","data-real-column":"7","data-injected-source":"enter-next",
            type:"button",
            onClick:()=>i(e.id),
            "aria-label":o?`取消收藏 ${e.title}`:`收藏 ${e.title}`,
            "aria-pressed":o,
            className:"absolute right-3 top-11 flex size-8 items-center justify-center rounded-full border border-ink/10 bg-card text-ink/60 transition hover:text-ink",
            children:o?(0,a.jsx)(n.K,{
              "data-source-location":"src/components/app/job-card.tsx:93:18","data-source-stack":'{"fileName":"src/components/app/job-card.tsx","lineNumber":93,"columnNumber":18,"endLine":93,"endColumn":67,"elementType":"RiBookmarkFill","tagName":"ribookmarkfill","attributes":[{"name":"size","hasValue":true,"line":93,"column":33},{"name":"className","hasValue":true,"line":93,"column":43}],"hasChildren":false,"parentElement":null}',"data-element-type":"RiBookmarkFill","data-line-number":"93","data-real-file":"src/components/app/job-card.tsx","data-real-line":"93","data-real-column":"18","data-injected-source":"enter-next",
              size:15,
              className:"text-ink"
            }):(0,a.jsx)(n.i,{
              "data-source-location":"src/components/app/job-card.tsx:93:70","data-source-stack":'{"fileName":"src/components/app/job-card.tsx","lineNumber":93,"columnNumber":70,"endLine":93,"endColumn":98,"elementType":"RiBookmarkLine","tagName":"ribookmarkline","attributes":[{"name":"size","hasValue":true,"line":93,"column":85}],"hasChildren":false,"parentElement":null}',"data-element-type":"RiBookmarkLine","data-line-number":"93","data-real-file":"src/components/app/job-card.tsx","data-real-line":"93","data-real-column":"70","data-injected-source":"enter-next",
              size:15
            })
          })
        ]
      })
    },
    "$",
    0,
    c
  ])
};
