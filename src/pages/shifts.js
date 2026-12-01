// Compiled module from src/components/app/screens/shifts-screen.tsx.
export default e=>{
  "use strict";
  var a=e.i(50629),n=e.i(83331),t=e.i(25778),s=e.i(12694),l=e.i(20013);
  let r={
    upcoming:{label:"即將開始",tone:"lime"},
    future:{label:"未來班次",tone:"outline"},
    completed:{label:"已完成",tone:"muted"},
    disputed:{label:"爭議中",tone:"flame"},
    cancelled:{label:"已取消",tone:"muted"}
  },c={pending:"薪資待確認",available:"薪資可提領",disputed:"薪資爭議中",paid:"已入帳"};
  function m({shift:e}){
    let s=r[e.status];
    return(0,a.jsx)(n.default,{
      "data-source-location":"src/components/app/screens/shifts-screen.tsx:35:5","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":35,"columnNumber":5,"endLine":65,"endColumn":12,"elementType":"Link","tagName":"link","attributes":[{"name":"href","hasValue":true,"line":35,"column":10},{"name":"className","hasValue":true,"line":35,"column":39}],"hasChildren":true,"parentElement":null}',"data-element-type":"Link","data-line-number":"35","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"35","data-real-column":"5","data-injected-source":"enter-next",
      href:`/shifts/${e.id}`,
      className:"block",
      children:(0,a.jsxs)(l.N,{
        "data-source-location":"src/components/app/screens/shifts-screen.tsx:36:7","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":36,"columnNumber":7,"endLine":64,"endColumn":14,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":36,"column":12}],"hasChildren":true,"parentElement":"Link"}',"data-element-type":"Card","data-line-number":"36","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"36","data-real-column":"7","data-injected-source":"enter-next",
        className:"px-4 py-3.5 transition hover:border-ink/25",
        children:[
          (0,a.jsxs)("div",{
            "data-source-location":"src/components/app/screens/shifts-screen.tsx:37:9","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":37,"columnNumber":9,"endLine":43,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":37,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"37","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"37","data-real-column":"9","data-injected-source":"enter-next",
            className:"flex items-start justify-between gap-2",
            children:[
              (0,a.jsxs)("div",{
                "data-source-location":"src/components/app/screens/shifts-screen.tsx:38:11","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":38,"columnNumber":11,"endLine":41,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":38,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"38","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"38","data-real-column":"11","data-injected-source":"enter-next",
                className:"min-w-0",
                children:[
                  (0,a.jsx)("p",{
                    "data-source-location":"src/components/app/screens/shifts-screen.tsx:39:13","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":39,"columnNumber":13,"endLine":39,"endColumn":76,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":39,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"39","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"39","data-real-column":"13","data-injected-source":"enter-next",
                    className:"text-[11px] text-ink/65",
                    children:e.employerName
                  }),
                  (0,a.jsx)("h3",{
                    "data-source-location":"src/components/app/screens/shifts-screen.tsx:40:13","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":40,"columnNumber":13,"endLine":40,"endColumn":87,"elementType":"h3","tagName":"h3","attributes":[{"name":"className","hasValue":true,"line":40,"column":16}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"h3","data-line-number":"40","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"40","data-real-column":"13","data-injected-source":"enter-next",
                    className:"mt-0.5 truncate text-[14.5px] font-bold",
                    children:e.title
                  })
                ]
              }),
              (0,a.jsx)(l.Z,{
                "data-source-location":"src/components/app/screens/shifts-screen.tsx:42:11","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":42,"columnNumber":11,"endLine":42,"endColumn":57,"elementType":"Pill","tagName":"pill","attributes":[{"name":"tone","hasValue":true,"line":42,"column":16}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Pill","data-line-number":"42","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"42","data-real-column":"11","data-injected-source":"enter-next",
                tone:s.tone,
                children:s.label
              })
            ]
          }),
          (0,a.jsxs)("div",{
            "data-source-location":"src/components/app/screens/shifts-screen.tsx:44:9","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":44,"columnNumber":9,"endLine":53,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":44,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"44","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"44","data-real-column":"9","data-injected-source":"enter-next",
            className:"mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px] text-ink/[0.65]",
            children:[
              (0,a.jsxs)("span",{
                "data-source-location":"src/components/app/screens/shifts-screen.tsx:45:11","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":45,"columnNumber":11,"endLine":48,"endColumn":18,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":45,"column":16}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"45","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"45","data-real-column":"11","data-injected-source":"enter-next",
                className:"flex items-center gap-1",
                children:[
                  (0,a.jsx)(t.L,{
                    "data-source-location":"src/components/app/screens/shifts-screen.tsx:46:13","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":46,"columnNumber":13,"endLine":46,"endColumn":70,"elementType":"RiCalendarCheckLine","tagName":"ricalendarcheckline","attributes":[{"name":"size","hasValue":true,"line":46,"column":33},{"name":"className","hasValue":true,"line":46,"column":43}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"RiCalendarCheckLine","data-line-number":"46","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"46","data-real-column":"13","data-injected-source":"enter-next",
                    size:13,
                    className:"text-ink/60"
                  }),
                  e.dateLabel
                ]
              }),
              (0,a.jsxs)("span",{
                "data-source-location":"src/components/app/screens/shifts-screen.tsx:49:11","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":49,"columnNumber":11,"endLine":52,"endColumn":18,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":49,"column":16}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"49","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"49","data-real-column":"11","data-injected-source":"enter-next",
                className:"flex items-center gap-1",
                children:[
                  (0,a.jsx)(t.c,{
                    "data-source-location":"src/components/app/screens/shifts-screen.tsx:50:13","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":50,"columnNumber":13,"endLine":50,"endColumn":61,"elementType":"RiTimeLine","tagName":"ritimeline","attributes":[{"name":"size","hasValue":true,"line":50,"column":24},{"name":"className","hasValue":true,"line":50,"column":34}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"RiTimeLine","data-line-number":"50","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"50","data-real-column":"13","data-injected-source":"enter-next",
                    size:13,
                    className:"text-ink/60"
                  }),
                  e.start,
                  "–",
                  e.end,
                  " · ",
                  e.hours,
                  " 小時"
                ]
              })
            ]
          }),
          (0,a.jsxs)("div",{
            "data-source-location":"src/components/app/screens/shifts-screen.tsx:54:9","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":54,"columnNumber":9,"endLine":63,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":54,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"54","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"54","data-real-column":"9","data-injected-source":"enter-next",
            className:"mt-2.5 flex items-center justify-between border-t border-ink/[0.08] pt-2.5",
            children:[
              (0,a.jsxs)("span",{
                "data-source-location":"src/components/app/screens/shifts-screen.tsx:55:11","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":55,"columnNumber":11,"endLine":58,"endColumn":18,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":55,"column":16}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"55","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"55","data-real-column":"11","data-injected-source":"enter-next",
                className:"flex items-center gap-1.5 text-[11px] text-ink/[0.55]",
                children:[
                  "available"===e.payStatus?(0,a.jsx)(t.n,{
                    "data-source-location":"src/components/app/screens/shifts-screen.tsx:56:48","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":56,"columnNumber":48,"endLine":56,"endColumn":75,"elementType":"RiWallet3Line","tagName":"riwallet3line","attributes":[{"name":"size","hasValue":true,"line":56,"column":62}],"hasChildren":false,"parentElement":null}',"data-element-type":"RiWallet3Line","data-line-number":"56","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"56","data-real-column":"48","data-injected-source":"enter-next",
                    size:13
                  }):(0,a.jsx)(t.z,{
                    "data-source-location":"src/components/app/screens/shifts-screen.tsx:56:78","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":56,"columnNumber":78,"endLine":56,"endColumn":109,"elementType":"RiShieldCheckLine","tagName":"rishieldcheckline","attributes":[{"name":"size","hasValue":true,"line":56,"column":96}],"hasChildren":false,"parentElement":null}',"data-element-type":"RiShieldCheckLine","data-line-number":"56","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"56","data-real-column":"78","data-injected-source":"enter-next",
                    size:13
                  }),
                  c[e.payStatus]
                ]
              }),
              (0,a.jsxs)("span",{
                "data-source-location":"src/components/app/screens/shifts-screen.tsx:59:11","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":59,"columnNumber":11,"endLine":62,"endColumn":18,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":59,"column":16}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"59","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"59","data-real-column":"11","data-injected-source":"enter-next",
                className:"flex items-center gap-1 text-[12.5px] font-semibold",
                children:[
                  (0,l.z)(Math.round(e.rate*e.hours)),
                  (0,a.jsx)(t.s,{
                    "data-source-location":"src/components/app/screens/shifts-screen.tsx:61:13","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":61,"columnNumber":13,"endLine":61,"endColumn":68,"elementType":"RiArrowRightSLine","tagName":"riarrowrightsline","attributes":[{"name":"size","hasValue":true,"line":61,"column":31},{"name":"className","hasValue":true,"line":61,"column":41}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"RiArrowRightSLine","data-line-number":"61","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"61","data-real-column":"13","data-injected-source":"enter-next",
                    size:14,
                    className:"text-ink/65"
                  })
                ]
              })
            ]
          })
        ]
      })
    })
  }
  e.s([
    "ShiftsScreen",
    0,
    function(){
      let{state:e}=(0,s.useDemo)(),c=e.shifts.filter(e=>"upcoming"===e.status||"future"===e.status),i=e.shifts.filter(e=>"completed"===e.status),p=e.shifts.filter(e=>"disputed"===e.status||"cancelled"===e.status),o=c[0];
      return(0,a.jsxs)("div",{
        "data-source-location":"src/components/app/screens/shifts-screen.tsx:77:5","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":77,"columnNumber":5,"endLine":185,"endColumn":11,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":77,"column":9}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"77","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"77","data-real-column":"5","data-injected-source":"enter-next",
        className:"pb-2",
        children:[
          (0,a.jsxs)("header",{
            "data-source-location":"src/components/app/screens/shifts-screen.tsx:78:7","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":78,"columnNumber":7,"endLine":84,"endColumn":16,"elementType":"header","tagName":"header","attributes":[{"name":"className","hasValue":true,"line":78,"column":14}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"header","data-line-number":"78","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"78","data-real-column":"7","data-injected-source":"enter-next",
            className:"pb-3 pt-1",
            children:[
              (0,a.jsx)(l.Q,{
                "data-source-location":"src/components/app/screens/shifts-screen.tsx:79:9","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":79,"columnNumber":9,"endLine":79,"endColumn":33,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"header"}',"data-element-type":"Label","data-line-number":"79","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"79","data-real-column":"9","data-injected-source":"enter-next",
                children:"上工 SHIFTS"
              }),
              (0,a.jsx)("h1",{
                "data-source-location":"src/components/app/screens/shifts-screen.tsx:80:9","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":80,"columnNumber":9,"endLine":80,"endColumn":79,"elementType":"h1","tagName":"h1","attributes":[{"name":"className","hasValue":true,"line":80,"column":12}],"hasChildren":true,"parentElement":"header"}',"data-element-type":"h1","data-line-number":"80","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"80","data-real-column":"9","data-injected-source":"enter-next",
                className:"mt-1 text-[21px] font-bold leading-tight",
                children:"你的班，一站確認"
              }),
              (0,a.jsxs)("p",{
                "data-source-location":"src/components/app/screens/shifts-screen.tsx:81:9","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":81,"columnNumber":9,"endLine":83,"endColumn":13,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":81,"column":11}],"hasChildren":true,"parentElement":"header"}',"data-element-type":"p","data-line-number":"81","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"81","data-real-column":"9","data-injected-source":"enter-next",
                className:"mt-1 text-[12px] text-ink/[0.55]",
                children:[c.length," 個待上工 · ",i.length," 個已完成 · ",p.filter(e=>"disputed"===e.status).length," 個爭議處理中"]
              })
            ]
          }),
          o?(0,a.jsxs)(l.N,{
            "data-source-location":"src/components/app/screens/shifts-screen.tsx:87:9","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":87,"columnNumber":9,"endLine":127,"endColumn":16,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":87,"column":14}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"87","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"87","data-real-column":"9","data-injected-source":"enter-next",
            className:"overflow-hidden bg-ink text-paper",
            children:[
              (0,a.jsxs)("div",{
                "data-source-location":"src/components/app/screens/shifts-screen.tsx:88:11","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":88,"columnNumber":11,"endLine":117,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":88,"column":15}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"88","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"88","data-real-column":"11","data-injected-source":"enter-next",
                className:"px-4 pb-4 pt-4",
                children:[
                  (0,a.jsxs)("div",{
                    "data-source-location":"src/components/app/screens/shifts-screen.tsx:89:13","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":89,"columnNumber":13,"endLine":94,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":89,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"89","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"89","data-real-column":"13","data-injected-source":"enter-next",
                    className:"flex items-center justify-between",
                    children:[
                      (0,a.jsx)("p",{
                        "data-source-location":"src/components/app/screens/shifts-screen.tsx:90:15","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":90,"columnNumber":15,"endLine":92,"endColumn":19,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":90,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"90","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"90","data-real-column":"15","data-injected-source":"enter-next",
                        className:"font-mono text-[9px] uppercase tracking-[0.2em] text-paper/65",
                        children:"今天 11/30（一）"===o.dateLabel?"下一個班 · 今天":"下一個班"
                      }),
                      (0,a.jsx)(l.Z,{
                        "data-source-location":"src/components/app/screens/shifts-screen.tsx:93:15","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":93,"columnNumber":15,"endLine":93,"endColumn":71,"elementType":"Pill","tagName":"pill","attributes":[{"name":"tone","hasValue":true,"line":93,"column":20}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Pill","data-line-number":"93","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"93","data-real-column":"15","data-injected-source":"enter-next",
                        tone:"lime",
                        children:r[o.status].label
                      })
                    ]
                  }),
                  (0,a.jsx)("p",{
                    "data-source-location":"src/components/app/screens/shifts-screen.tsx:95:13","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":95,"columnNumber":13,"endLine":95,"endColumn":82,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":95,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"95","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"95","data-real-column":"13","data-injected-source":"enter-next",
                    className:"mt-2 text-[13px] text-paper/70",
                    children:o.employerName
                  }),
                  (0,a.jsx)("h2",{
                    "data-source-location":"src/components/app/screens/shifts-screen.tsx:96:13","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":96,"columnNumber":13,"endLine":96,"endColumn":81,"elementType":"h2","tagName":"h2","attributes":[{"name":"className","hasValue":true,"line":96,"column":16}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"h2","data-line-number":"96","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"96","data-real-column":"13","data-injected-source":"enter-next",
                    className:"text-[19px] font-bold leading-snug",
                    children:o.title
                  }),
                  (0,a.jsxs)("div",{
                    "data-source-location":"src/components/app/screens/shifts-screen.tsx:97:13","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":97,"columnNumber":13,"endLine":104,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":97,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"97","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"97","data-real-column":"13","data-injected-source":"enter-next",
                    className:"mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11.5px] text-paper/70",
                    children:[
                      (0,a.jsxs)("span",{
                        "data-source-location":"src/components/app/screens/shifts-screen.tsx:98:15","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":98,"columnNumber":15,"endLine":100,"endColumn":22,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":98,"column":20}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"98","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"98","data-real-column":"15","data-injected-source":"enter-next",
                        className:"flex items-center gap-1",
                        children:[
                          (0,a.jsx)(t.c,{
                            "data-source-location":"src/components/app/screens/shifts-screen.tsx:99:17","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":99,"columnNumber":17,"endLine":99,"endColumn":41,"elementType":"RiTimeLine","tagName":"ritimeline","attributes":[{"name":"size","hasValue":true,"line":99,"column":28}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"RiTimeLine","data-line-number":"99","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"99","data-real-column":"17","data-injected-source":"enter-next",
                            size:12
                          }),
                          " ",
                          o.start,
                          "–",
                          o.end
                        ]
                      }),
                      (0,a.jsxs)("span",{
                        "data-source-location":"src/components/app/screens/shifts-screen.tsx:101:15","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":101,"columnNumber":15,"endLine":103,"endColumn":22,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":101,"column":20}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"101","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"101","data-real-column":"15","data-injected-source":"enter-next",
                        className:"flex items-center gap-1",
                        children:[
                          (0,a.jsx)(t.V,{
                            "data-source-location":"src/components/app/screens/shifts-screen.tsx:102:17","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":102,"columnNumber":17,"endLine":102,"endColumn":44,"elementType":"RiMapPin2Line","tagName":"rimappin2line","attributes":[{"name":"size","hasValue":true,"line":102,"column":31}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"RiMapPin2Line","data-line-number":"102","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"102","data-real-column":"17","data-injected-source":"enter-next",
                            size:12
                          }),
                          " ",
                          o.location.split("區")[0],
                          "區"
                        ]
                      })
                    ]
                  }),
                  (0,a.jsxs)("div",{
                    "data-source-location":"src/components/app/screens/shifts-screen.tsx:105:13","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":105,"columnNumber":13,"endLine":116,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":105,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"105","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"105","data-real-column":"13","data-injected-source":"enter-next",
                    className:"mt-3 grid grid-cols-2 gap-2",
                    children:[
                      (0,a.jsxs)("div",{
                        "data-source-location":"src/components/app/screens/shifts-screen.tsx:106:15","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":106,"columnNumber":15,"endLine":111,"endColumn":21,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":106,"column":19}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"106","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"106","data-real-column":"15","data-injected-source":"enter-next",
                        className:"rounded-2xl bg-paper/10 px-3 py-2",
                        children:[
                          (0,a.jsx)("p",{
                            "data-source-location":"src/components/app/screens/shifts-screen.tsx:107:17","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":107,"columnNumber":17,"endLine":107,"endColumn":107,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":107,"column":19}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"107","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"107","data-real-column":"17","data-injected-source":"enter-next",
                            className:"font-mono text-[9px] uppercase tracking-[0.14em] text-paper/[0.45]",
                            children:"行前確認"
                          }),
                          (0,a.jsx)("p",{
                            "data-source-location":"src/components/app/screens/shifts-screen.tsx:108:17","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":108,"columnNumber":17,"endLine":110,"endColumn":21,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":108,"column":19}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"108","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"108","data-real-column":"17","data-injected-source":"enter-next",
                            className:"mt-0.5 text-[12px] font-medium",
                            children:"idle"===o.check?"尚未報到":"checkedIn"===o.check?"上工中":"已下工"
                          })
                        ]
                      }),
                      (0,a.jsxs)("div",{
                        "data-source-location":"src/components/app/screens/shifts-screen.tsx:112:15","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":112,"columnNumber":15,"endLine":115,"endColumn":21,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":112,"column":19}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"112","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"112","data-real-column":"15","data-injected-source":"enter-next",
                        className:"rounded-2xl bg-paper/10 px-3 py-2",
                        children:[
                          (0,a.jsx)("p",{
                            "data-source-location":"src/components/app/screens/shifts-screen.tsx:113:17","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":113,"columnNumber":17,"endLine":113,"endColumn":107,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":113,"column":19}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"113","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"113","data-real-column":"17","data-injected-source":"enter-next",
                            className:"font-mono text-[9px] uppercase tracking-[0.14em] text-paper/[0.45]",
                            children:"預估薪資"
                          }),
                          (0,a.jsx)("p",{
                            "data-source-location":"src/components/app/screens/shifts-screen.tsx:114:17","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":114,"columnNumber":17,"endLine":114,"endColumn":110,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":114,"column":19}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"114","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"114","data-real-column":"17","data-injected-source":"enter-next",
                            className:"mt-0.5 text-[12px] font-medium",
                            children:(0,l.z)(Math.round(o.rate*o.hours))
                          })
                        ]
                      })
                    ]
                  })
                ]
              }),
              (0,a.jsxs)("div",{
                "data-source-location":"src/components/app/screens/shifts-screen.tsx:118:11","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":118,"columnNumber":11,"endLine":126,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":118,"column":15}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"118","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"118","data-real-column":"11","data-injected-source":"enter-next",
                className:"flex gap-2 border-t border-paper/[0.15] px-4 py-3",
                children:[
                  (0,a.jsx)(l.K,{
                    "data-source-location":"src/components/app/screens/shifts-screen.tsx:119:13","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":119,"columnNumber":13,"endLine":121,"endColumn":22,"elementType":"Button","tagName":"button","attributes":[{"name":"variant","hasValue":true,"line":119,"column":20},{"name":"href","hasValue":true,"line":119,"column":38},{"name":"className","hasValue":true,"line":119,"column":66}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"119","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"119","data-real-column":"13","data-injected-source":"enter-next",
                    variant:"outline",
                    href:`/shifts/${o.id}`,
                    className:"flex-1 border-paper/25 text-paper hover:bg-paper/10",
                    children:"行前確認"
                  }),
                  (0,a.jsxs)(l.K,{
                    "data-source-location":"src/components/app/screens/shifts-screen.tsx:122:13","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":122,"columnNumber":13,"endLine":125,"endColumn":22,"elementType":"Button","tagName":"button","attributes":[{"name":"href","hasValue":true,"line":122,"column":20},{"name":"className","hasValue":true,"line":122,"column":48}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"122","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"122","data-real-column":"13","data-injected-source":"enter-next",
                    href:`/shifts/${o.id}`,
                    className:"flex-1",
                    children:[
                      (0,a.jsx)(t.O,{
                        "data-source-location":"src/components/app/screens/shifts-screen.tsx:123:15","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":123,"columnNumber":15,"endLine":123,"endColumn":42,"elementType":"RiQrScan2Line","tagName":"riqrscan2line","attributes":[{"name":"size","hasValue":true,"line":123,"column":29}],"hasChildren":false,"parentElement":"Button"}',"data-element-type":"RiQrScan2Line","data-line-number":"123","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"123","data-real-column":"15","data-injected-source":"enter-next",
                        size:16
                      }),
                      "checkedIn"===o.check?"下工打卡":"到店報到"
                    ]
                  })
                ]
              })
            ]
          }):(0,a.jsx)(l.k,{
            "data-source-location":"src/components/app/screens/shifts-screen.tsx:129:9","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":129,"columnNumber":9,"endLine":133,"endColumn":11,"elementType":"EmptyState","tagName":"emptystate","attributes":[{"name":"title","hasValue":true,"line":130,"column":10},{"name":"text","hasValue":true,"line":131,"column":10},{"name":"action","hasValue":true,"line":132,"column":10}],"hasChildren":false,"parentElement":null}',"data-element-type":"EmptyState","data-line-number":"129","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"129","data-real-column":"9","data-injected-source":"enter-next",
            title:"目前沒有錄取的班次",
            text:"去看看今天可上班的職缺，應徵後錄取就會出現在這裡。",
            action:(0,a.jsx)(l.K,{
              "data-source-location":"src/components/app/screens/shifts-screen.tsx:132:19","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":132,"columnNumber":19,"endLine":132,"endColumn":52,"elementType":"Button","tagName":"button","attributes":[{"name":"href","hasValue":true,"line":132,"column":26}],"hasChildren":true,"parentElement":null}',"data-element-type":"Button","data-line-number":"132","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"132","data-real-column":"19","data-injected-source":"enter-next",
              href:"/jobs",
              children:"去找班"
            })
          }),
          c.length?(0,a.jsxs)(a.Fragment,{
            children:[
              (0,a.jsxs)("h2",{
                "data-source-location":"src/components/app/screens/shifts-screen.tsx:138:11","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":138,"columnNumber":11,"endLine":140,"endColumn":16,"elementType":"h2","tagName":"h2","attributes":[{"name":"className","hasValue":true,"line":138,"column":14}],"hasChildren":true,"parentElement":null}',"data-element-type":"h2","data-line-number":"138","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"138","data-real-column":"11","data-injected-source":"enter-next",
                className:"mb-2 mt-6 flex items-center gap-2 text-[15px] font-bold",
                children:[
                  "待上工 ",
                  (0,a.jsx)("span",{
                    "data-source-location":"src/components/app/screens/shifts-screen.tsx:139:17","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":139,"columnNumber":17,"endLine":139,"endColumn":91,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":139,"column":22}],"hasChildren":true,"parentElement":"h2"}',"data-element-type":"span","data-line-number":"139","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"139","data-real-column":"17","data-injected-source":"enter-next",
                    className:"font-mono text-[11px] text-ink/60",
                    children:c.length
                  })
                ]
              }),
              (0,a.jsx)("div",{
                "data-source-location":"src/components/app/screens/shifts-screen.tsx:141:11","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":141,"columnNumber":11,"endLine":145,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":141,"column":15}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"141","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"141","data-real-column":"11","data-injected-source":"enter-next",
                className:"space-y-3",
                children:c.map(e=>(0,a.jsx)(m,{
                  "data-source-location":"src/components/app/screens/shifts-screen.tsx:143:15","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":143,"columnNumber":15,"endLine":143,"endColumn":57,"elementType":"ShiftCard","tagName":"shiftcard","attributes":[{"name":"key","hasValue":true,"line":143,"column":25},{"name":"shift","hasValue":true,"line":143,"column":40}],"hasChildren":false,"parentElement":null}',"data-element-type":"ShiftCard","data-line-number":"143","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"143","data-real-column":"15","data-injected-source":"enter-next",
                  shift:e
                },e.id))
              })
            ]
          }):null,
          i.length?(0,a.jsxs)(a.Fragment,{
            children:[
              (0,a.jsx)("h2",{
                "data-source-location":"src/components/app/screens/shifts-screen.tsx:151:11","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":151,"columnNumber":11,"endLine":151,"endColumn":67,"elementType":"h2","tagName":"h2","attributes":[{"name":"className","hasValue":true,"line":151,"column":14}],"hasChildren":true,"parentElement":null}',"data-element-type":"h2","data-line-number":"151","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"151","data-real-column":"11","data-injected-source":"enter-next",
                className:"mb-2 mt-6 text-[15px] font-bold",
                children:"已完成"
              }),
              (0,a.jsx)("div",{
                "data-source-location":"src/components/app/screens/shifts-screen.tsx:152:11","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":152,"columnNumber":11,"endLine":156,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":152,"column":15}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"152","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"152","data-real-column":"11","data-injected-source":"enter-next",
                className:"space-y-3",
                children:i.map(e=>(0,a.jsx)(m,{
                  "data-source-location":"src/components/app/screens/shifts-screen.tsx:154:15","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":154,"columnNumber":15,"endLine":154,"endColumn":57,"elementType":"ShiftCard","tagName":"shiftcard","attributes":[{"name":"key","hasValue":true,"line":154,"column":25},{"name":"shift","hasValue":true,"line":154,"column":40}],"hasChildren":false,"parentElement":null}',"data-element-type":"ShiftCard","data-line-number":"154","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"154","data-real-column":"15","data-injected-source":"enter-next",
                  shift:e
                },e.id))
              })
            ]
          }):null,
          p.length?(0,a.jsxs)(a.Fragment,{
            children:[
              (0,a.jsx)("h2",{
                "data-source-location":"src/components/app/screens/shifts-screen.tsx:162:11","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":162,"columnNumber":11,"endLine":162,"endColumn":71,"elementType":"h2","tagName":"h2","attributes":[{"name":"className","hasValue":true,"line":162,"column":14}],"hasChildren":true,"parentElement":null}',"data-element-type":"h2","data-line-number":"162","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"162","data-real-column":"11","data-injected-source":"enter-next",
                className:"mb-2 mt-6 text-[15px] font-bold",
                children:"已取消／爭議中"
              }),
              (0,a.jsx)("div",{
                "data-source-location":"src/components/app/screens/shifts-screen.tsx:163:11","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":163,"columnNumber":11,"endLine":167,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":163,"column":15}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"163","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"163","data-real-column":"11","data-injected-source":"enter-next",
                className:"space-y-3",
                children:p.map(e=>(0,a.jsx)(m,{
                  "data-source-location":"src/components/app/screens/shifts-screen.tsx:165:15","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":165,"columnNumber":15,"endLine":165,"endColumn":57,"elementType":"ShiftCard","tagName":"shiftcard","attributes":[{"name":"key","hasValue":true,"line":165,"column":25},{"name":"shift","hasValue":true,"line":165,"column":40}],"hasChildren":false,"parentElement":null}',"data-element-type":"ShiftCard","data-line-number":"165","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"165","data-real-column":"15","data-injected-source":"enter-next",
                  shift:e
                },e.id))
              })
            ]
          }):null,
          (0,a.jsxs)(l.N,{
            "data-source-location":"src/components/app/screens/shifts-screen.tsx:171:7","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":171,"columnNumber":7,"endLine":184,"endColumn":14,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":171,"column":12}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Card","data-line-number":"171","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"171","data-real-column":"7","data-injected-source":"enter-next",
            className:"mt-5 flex items-start gap-3 p-4",
            children:[
              (0,a.jsx)("span",{
                "data-source-location":"src/components/app/screens/shifts-screen.tsx:172:9","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":172,"columnNumber":9,"endLine":174,"endColumn":16,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":172,"column":14}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"span","data-line-number":"172","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"172","data-real-column":"9","data-injected-source":"enter-next",
                className:"flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary",
                children:(0,a.jsx)(t.z,{
                  "data-source-location":"src/components/app/screens/shifts-screen.tsx:173:11","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":173,"columnNumber":11,"endLine":173,"endColumn":42,"elementType":"RiShieldCheckLine","tagName":"rishieldcheckline","attributes":[{"name":"size","hasValue":true,"line":173,"column":29}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"RiShieldCheckLine","data-line-number":"173","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"173","data-real-column":"11","data-injected-source":"enter-next",
                  size:17
                })
              }),
              (0,a.jsxs)("div",{
                "data-source-location":"src/components/app/screens/shifts-screen.tsx:175:9","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":175,"columnNumber":9,"endLine":183,"endColumn":15,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"175","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"175","data-real-column":"9","data-injected-source":"enter-next",
                children:[
                  (0,a.jsx)("p",{
                    "data-source-location":"src/components/app/screens/shifts-screen.tsx:176:11","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":176,"columnNumber":11,"endLine":176,"endColumn":66,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":176,"column":13}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"176","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"176","data-real-column":"11","data-injected-source":"enter-next",
                    className:"text-[12.5px] font-semibold",
                    children:"上工保障怎麼運作"
                  }),
                  (0,a.jsx)("p",{
                    "data-source-location":"src/components/app/screens/shifts-screen.tsx:177:11","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":177,"columnNumber":11,"endLine":179,"endColumn":15,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":177,"column":13}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"177","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"177","data-real-column":"11","data-injected-source":"enter-next",
                    className:"mt-1 text-[11.5px] leading-relaxed text-muted-foreground",
                    children:"QR 報到留下時間與位置，下工後雙方確認工時，薪資才轉為可提領。無法報到時，先回報異常並保留證據。"
                  }),
                  (0,a.jsxs)(n.default,{
                    "data-source-location":"src/components/app/screens/shifts-screen.tsx:180:11","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":180,"columnNumber":11,"endLine":182,"endColumn":18,"elementType":"Link","tagName":"link","attributes":[{"name":"href","hasValue":true,"line":180,"column":16},{"name":"className","hasValue":true,"line":180,"column":33}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Link","data-line-number":"180","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"180","data-real-column":"11","data-injected-source":"enter-next",
                    href:"/disputes",
                    className:"mt-1.5 inline-flex items-center text-[11.5px] font-medium underline decoration-ink/25",
                    children:[
                      "爭議與申訴流程 ",
                      (0,a.jsx)(t.s,{
                        "data-source-location":"src/components/app/screens/shifts-screen.tsx:181:21","data-source-stack":'{"fileName":"src/components/app/screens/shifts-screen.tsx","lineNumber":181,"columnNumber":21,"endLine":181,"endColumn":52,"elementType":"RiArrowRightSLine","tagName":"riarrowrightsline","attributes":[{"name":"size","hasValue":true,"line":181,"column":39}],"hasChildren":false,"parentElement":"Link"}',"data-element-type":"RiArrowRightSLine","data-line-number":"181","data-real-file":"src/components/app/screens/shifts-screen.tsx","data-real-line":"181","data-real-column":"21","data-injected-source":"enter-next",
                        size:13
                      })
                    ]
                  })
                ]
              })
            ]
          })
        ]
      })
    }
  ])
};
