// Compiled module from src/components/app/screens/invites-screen.tsx.
export default e=>{
  "use strict";
  var a=e.i(50629),n=e.i(83331),t=e.i(40635),s=e.i(25778),l=e.i(53864),r=e.i(12694),c=e.i(20013),i=e.i(47221);
  let m=["回任邀請","收藏店家優先","技能推薦"];
  e.s([
    "InvitesScreen",
    0,
    function(){
      let{state:e,respondInvite:p}=(0,r.useDemo)(),[o,u]=(0,t.useState)("全部"),[d,h]=(0,t.useState)(null),[x,N]=(0,t.useState)(""),[b,f]=(0,t.useState)(null),v=e.invites.filter(e=>"全部"===o||e.kind===o),y=e.invites.filter(e=>"pending"===e.status);
      return(0,a.jsxs)("div",{
        "data-source-location":"src/components/app/screens/invites-screen.tsx:33:5","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":33,"columnNumber":5,"endLine":236,"endColumn":11,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":33,"column":9}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"33","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"33","data-real-column":"5","data-injected-source":"enter-next",
        className:"pb-2",
        children:[
          (0,a.jsxs)("header",{
            "data-source-location":"src/components/app/screens/invites-screen.tsx:34:7","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":34,"columnNumber":7,"endLine":40,"endColumn":16,"elementType":"header","tagName":"header","attributes":[{"name":"className","hasValue":true,"line":34,"column":14}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"header","data-line-number":"34","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"34","data-real-column":"7","data-injected-source":"enter-next",
            className:"pb-3 pt-1",
            children:[
              (0,a.jsx)(c.Q,{
                "data-source-location":"src/components/app/screens/invites-screen.tsx:35:9","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":35,"columnNumber":9,"endLine":35,"endColumn":34,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"header"}',"data-element-type":"Label","data-line-number":"35","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"35","data-real-column":"9","data-injected-source":"enter-next",
                children:"邀請 INVITES"
              }),
              (0,a.jsx)("h1",{
                "data-source-location":"src/components/app/screens/invites-screen.tsx:36:9","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":36,"columnNumber":9,"endLine":36,"endColumn":79,"elementType":"h1","tagName":"h1","attributes":[{"name":"className","hasValue":true,"line":36,"column":12}],"hasChildren":true,"parentElement":"header"}',"data-element-type":"h1","data-line-number":"36","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"36","data-real-column":"9","data-injected-source":"enter-next",
                className:"mt-1 text-[21px] font-bold leading-tight",
                children:"店家主動找你上工"
              }),
              (0,a.jsxs)("p",{
                "data-source-location":"src/components/app/screens/invites-screen.tsx:37:9","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":37,"columnNumber":9,"endLine":39,"endColumn":13,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":37,"column":11}],"hasChildren":true,"parentElement":"header"}',"data-element-type":"p","data-line-number":"37","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"37","data-real-column":"9","data-injected-source":"enter-next",
                className:"mt-1 text-[12px] text-ink/[0.55]",
                children:[y.length," 個邀請等你回覆，最急的 ",Math.min(...e.invites.map(e=>e.expiresInHours))," 小時後到期。"]
              })
            ]
          }),
          (0,a.jsx)("div",{
            "data-source-location":"src/components/app/screens/invites-screen.tsx:42:7","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":42,"columnNumber":7,"endLine":61,"endColumn":13,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":42,"column":11}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"42","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"42","data-real-column":"7","data-injected-source":"enter-next",
            className:"no-scrollbar -mx-5 flex gap-1.5 overflow-x-auto px-5 pb-3",
            children:["全部",...m].map(n=>(0,a.jsxs)("button",{
              "data-source-location":"src/components/app/screens/invites-screen.tsx:44:11","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":44,"columnNumber":11,"endLine":59,"endColumn":20,"elementType":"button","tagName":"button","attributes":[{"name":"key","hasValue":true,"line":45,"column":12},{"name":"type","hasValue":true,"line":46,"column":12},{"name":"onClick","hasValue":true,"line":47,"column":12},{"name":"className","hasValue":true,"line":48,"column":12}],"hasChildren":true,"parentElement":null}',"data-element-type":"button","data-line-number":"44","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"44","data-real-column":"11","data-injected-source":"enter-next",
              type:"button",
              onClick:()=>u(n),
              className:(0,i.f)("h-8 shrink-0 rounded-full border px-3 text-[12px]",o===n?"border-ink bg-ink text-paper":"border-ink/[0.15] bg-card text-ink/60"),
              children:[
                n,
                "全部"!==n?(0,a.jsx)("span",{
                  "data-source-location":"src/components/app/screens/invites-screen.tsx:55:15","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":55,"columnNumber":15,"endLine":57,"endColumn":22,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":55,"column":20}],"hasChildren":true,"parentElement":null}',"data-element-type":"span","data-line-number":"55","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"55","data-real-column":"15","data-injected-source":"enter-next",
                  className:"ml-1 font-mono text-[10px] opacity-60",
                  children:e.invites.filter(e=>e.kind===n).length
                }):null
              ]
            },n))
          }),
          v.length?(0,a.jsx)("div",{
            "data-source-location":"src/components/app/screens/invites-screen.tsx:64:9","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":64,"columnNumber":9,"endLine":151,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":64,"column":13}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"64","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"64","data-real-column":"9","data-injected-source":"enter-next",
            className:"space-y-3",
            children:v.map(e=>{
              let t=l.u.find(a=>a.id===e.employerId),r=e.expiresInHours<=6&&"pending"===e.status;
              return(0,a.jsxs)(c.N,{
                "data-source-location":"src/components/app/screens/invites-screen.tsx:69:15","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":69,"columnNumber":15,"endLine":148,"endColumn":22,"elementType":"Card","tagName":"card","attributes":[{"name":"key","hasValue":true,"line":69,"column":20},{"name":"className","hasValue":true,"line":69,"column":36}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"69","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"69","data-real-column":"15","data-injected-source":"enter-next",
                className:"overflow-hidden",
                children:[
                  (0,a.jsxs)("div",{
                    "data-source-location":"src/components/app/screens/invites-screen.tsx:70:17","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":70,"columnNumber":17,"endLine":102,"endColumn":23,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":70,"column":21}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"70","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"70","data-real-column":"17","data-injected-source":"enter-next",
                    className:"px-4 pb-3 pt-3.5",
                    children:[
                      (0,a.jsxs)("div",{
                        "data-source-location":"src/components/app/screens/invites-screen.tsx:71:19","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":71,"columnNumber":19,"endLine":80,"endColumn":25,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":71,"column":23}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"71","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"71","data-real-column":"19","data-injected-source":"enter-next",
                        className:"flex items-center justify-between gap-2",
                        children:[
                          (0,a.jsxs)("div",{
                            "data-source-location":"src/components/app/screens/invites-screen.tsx:72:21","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":72,"columnNumber":21,"endLine":75,"endColumn":27,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":72,"column":25}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"72","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"72","data-real-column":"21","data-injected-source":"enter-next",
                            className:"flex min-w-0 items-center gap-1.5",
                            children:[
                              (0,a.jsx)(c.Z,{
                                "data-source-location":"src/components/app/screens/invites-screen.tsx:73:23","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":73,"columnNumber":23,"endLine":73,"endColumn":98,"elementType":"Pill","tagName":"pill","attributes":[{"name":"tone","hasValue":true,"line":73,"column":28}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Pill","data-line-number":"73","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"73","data-real-column":"23","data-injected-source":"enter-next",
                                tone:"回任邀請"===e.kind?"lime":"muted",
                                children:e.kind
                              }),
                              r?(0,a.jsxs)(c.Z,{
                                "data-source-location":"src/components/app/screens/invites-screen.tsx:74:35","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":74,"columnNumber":35,"endLine":74,"endColumn":92,"elementType":"Pill","tagName":"pill","attributes":[{"name":"tone","hasValue":true,"line":74,"column":40}],"hasChildren":true,"parentElement":null}',"data-element-type":"Pill","data-line-number":"74","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"74","data-real-column":"35","data-injected-source":"enter-next",
                                tone:"flame",
                                children:["急件 · ",e.expiresInHours," 小時"]
                              }):null
                            ]
                          }),
                          (0,a.jsxs)("span",{
                            "data-source-location":"src/components/app/screens/invites-screen.tsx:76:21","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":76,"columnNumber":21,"endLine":79,"endColumn":28,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":76,"column":26}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"76","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"76","data-real-column":"21","data-injected-source":"enter-next",
                            className:"flex shrink-0 items-center gap-0.5 text-[11px] text-ink/65",
                            children:[
                              (0,a.jsx)(s.F,{
                                "data-source-location":"src/components/app/screens/invites-screen.tsx:77:23","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":77,"columnNumber":23,"endLine":77,"endColumn":68,"elementType":"RiStarFill","tagName":"ristarfill","attributes":[{"name":"size","hasValue":true,"line":77,"column":34},{"name":"className","hasValue":true,"line":77,"column":44}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"RiStarFill","data-line-number":"77","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"77","data-real-column":"23","data-injected-source":"enter-next",
                                size:11,
                                className:"text-ink"
                              }),
                              t?.rating
                            ]
                          })
                        ]
                      }),
                      (0,a.jsx)("h2",{
                        "data-source-location":"src/components/app/screens/invites-screen.tsx:82:19","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":82,"columnNumber":19,"endLine":82,"endColumn":94,"elementType":"h2","tagName":"h2","attributes":[{"name":"className","hasValue":true,"line":82,"column":22}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"h2","data-line-number":"82","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"82","data-real-column":"19","data-injected-source":"enter-next",
                        className:"mt-2 text-[16px] font-bold leading-snug",
                        children:e.title
                      }),
                      (0,a.jsxs)("p",{
                        "data-source-location":"src/components/app/screens/invites-screen.tsx:83:19","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":83,"columnNumber":19,"endLine":85,"endColumn":23,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":83,"column":21}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"83","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"83","data-real-column":"19","data-injected-source":"enter-next",
                        className:"mt-1 text-[11.5px] text-ink/[0.55]",
                        children:[e.employerName," · 已合作 ",e.pastShifts," 個班次"]
                      }),
                      (0,a.jsxs)("div",{
                        "data-source-location":"src/components/app/screens/invites-screen.tsx:87:19","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":87,"columnNumber":19,"endLine":97,"endColumn":25,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":87,"column":23}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"87","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"87","data-real-column":"19","data-injected-source":"enter-next",
                        className:"mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-ink/70",
                        children:[
                          (0,a.jsxs)("span",{
                            "data-source-location":"src/components/app/screens/invites-screen.tsx:88:21","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":88,"columnNumber":21,"endLine":91,"endColumn":28,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":88,"column":26}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"88","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"88","data-real-column":"21","data-injected-source":"enter-next",
                            className:"flex items-center gap-1",
                            children:[
                              (0,a.jsx)(s.S,{
                                "data-source-location":"src/components/app/screens/invites-screen.tsx:89:23","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":89,"columnNumber":23,"endLine":89,"endColumn":75,"elementType":"RiCalendarLine","tagName":"ricalendarline","attributes":[{"name":"size","hasValue":true,"line":89,"column":38},{"name":"className","hasValue":true,"line":89,"column":48}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"RiCalendarLine","data-line-number":"89","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"89","data-real-column":"23","data-injected-source":"enter-next",
                                size:13,
                                className:"text-ink/60"
                              }),
                              e.dateLabel
                            ]
                          }),
                          (0,a.jsxs)("span",{
                            "data-source-location":"src/components/app/screens/invites-screen.tsx:92:21","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":92,"columnNumber":21,"endLine":95,"endColumn":28,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":92,"column":26}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"92","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"92","data-real-column":"21","data-injected-source":"enter-next",
                            className:"flex items-center gap-1",
                            children:[
                              (0,a.jsx)(s.c,{
                                "data-source-location":"src/components/app/screens/invites-screen.tsx:93:23","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":93,"columnNumber":23,"endLine":93,"endColumn":71,"elementType":"RiTimeLine","tagName":"ritimeline","attributes":[{"name":"size","hasValue":true,"line":93,"column":34},{"name":"className","hasValue":true,"line":93,"column":44}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"RiTimeLine","data-line-number":"93","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"93","data-real-column":"23","data-injected-source":"enter-next",
                                size:13,
                                className:"text-ink/60"
                              }),
                              e.start,
                              "–",
                              e.end
                            ]
                          }),
                          (0,a.jsxs)("span",{
                            "data-source-location":"src/components/app/screens/invites-screen.tsx:96:21","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":96,"columnNumber":21,"endLine":96,"endColumn":163,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":96,"column":26}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"96","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"96","data-real-column":"21","data-injected-source":"enter-next",
                            className:"ml-auto text-[17px] font-bold",
                            children:[
                              (0,c.z)(e.rate),
                              (0,a.jsx)("span",{
                                "data-source-location":"src/components/app/screens/invites-screen.tsx:96:89","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":96,"columnNumber":89,"endLine":96,"endColumn":156,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":96,"column":94}],"hasChildren":true,"parentElement":"span"}',"data-element-type":"span","data-line-number":"96","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"96","data-real-column":"89","data-injected-source":"enter-next",
                                className:"text-[10px] font-medium text-ink/[0.45]",
                                children:"/時"
                              })
                            ]
                          })
                        ]
                      }),
                      (0,a.jsx)("p",{
                        "data-source-location":"src/components/app/screens/invites-screen.tsx:99:19","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":99,"columnNumber":19,"endLine":101,"endColumn":23,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":99,"column":21}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"99","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"99","data-real-column":"19","data-injected-source":"enter-next",
                        className:"mt-2.5 rounded-2xl bg-secondary/70 px-3 py-2 text-[11.5px] leading-relaxed text-ink/[0.65]",
                        children:e.note
                      })
                    ]
                  }),
                  "pending"===e.status?(0,a.jsxs)("div",{
                    "data-source-location":"src/components/app/screens/invites-screen.tsx:105:19","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":105,"columnNumber":19,"endLine":127,"endColumn":25,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":105,"column":23}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"105","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"105","data-real-column":"19","data-injected-source":"enter-next",
                    className:"flex gap-2 border-t border-ink/10 px-4 py-3",
                    children:[
                      (0,a.jsx)(c.K,{
                        "data-source-location":"src/components/app/screens/invites-screen.tsx:106:21","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":106,"columnNumber":21,"endLine":116,"endColumn":30,"elementType":"Button","tagName":"button","attributes":[{"name":"variant","hasValue":true,"line":107,"column":22},{"name":"size","hasValue":true,"line":108,"column":22},{"name":"className","hasValue":true,"line":109,"column":22},{"name":"onClick","hasValue":true,"line":110,"column":22}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"106","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"106","data-real-column":"21","data-injected-source":"enter-next",
                        variant:"outline",
                        size:"sm",
                        className:"flex-1",
                        onClick:()=>{
                          h(e.id),N("")
                        },
                        children:"婉拒"
                      }),
                      (0,a.jsx)(c.K,{
                        "data-source-location":"src/components/app/screens/invites-screen.tsx:117:21","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":117,"columnNumber":21,"endLine":126,"endColumn":30,"elementType":"Button","tagName":"button","attributes":[{"name":"size","hasValue":true,"line":118,"column":22},{"name":"className","hasValue":true,"line":119,"column":22},{"name":"onClick","hasValue":true,"line":120,"column":22}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"117","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"117","data-real-column":"21","data-injected-source":"enter-next",
                        size:"sm",
                        className:"flex-1",
                        onClick:()=>{
                          p(e.id,!0),f(e.id)
                        },
                        children:"接受邀請"
                      })
                    ]
                  }):(0,a.jsxs)("div",{
                    "data-source-location":"src/components/app/screens/invites-screen.tsx:129:19","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":129,"columnNumber":19,"endLine":146,"endColumn":25,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":129,"column":23}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"129","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"129","data-real-column":"19","data-injected-source":"enter-next",
                    className:"flex items-center justify-between gap-2 border-t border-ink/10 px-4 py-3",
                    children:[
                      (0,a.jsx)("span",{
                        "data-source-location":"src/components/app/screens/invites-screen.tsx:130:21","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":130,"columnNumber":21,"endLine":140,"endColumn":28,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":130,"column":26}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"130","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"130","data-real-column":"21","data-injected-source":"enter-next",
                        className:"flex items-center gap-1.5 text-[12px] font-medium",
                        children:"accepted"===e.status?(0,a.jsxs)(a.Fragment,{
                          children:[
                            (0,a.jsx)(s.D,{
                              "data-source-location":"src/components/app/screens/invites-screen.tsx:133:27","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":133,"columnNumber":27,"endLine":133,"endColumn":52,"elementType":"RiCheckLine","tagName":"richeckline","attributes":[{"name":"size","hasValue":true,"line":133,"column":39}],"hasChildren":false,"parentElement":null}',"data-element-type":"RiCheckLine","data-line-number":"133","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"133","data-real-column":"27","data-injected-source":"enter-next",
                              size:14
                            }),
                            " 已接受，已加入上工"
                          ]
                        }):(0,a.jsxs)(a.Fragment,{
                          children:[
                            (0,a.jsx)(s.b,{
                              "data-source-location":"src/components/app/screens/invites-screen.tsx:137:27","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":137,"columnNumber":27,"endLine":137,"endColumn":76,"elementType":"RiCloseLine","tagName":"ricloseline","attributes":[{"name":"size","hasValue":true,"line":137,"column":39},{"name":"className","hasValue":true,"line":137,"column":49}],"hasChildren":false,"parentElement":null}',"data-element-type":"RiCloseLine","data-line-number":"137","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"137","data-real-column":"27","data-injected-source":"enter-next",
                              size:14,
                              className:"text-ink/60"
                            }),
                            " 已婉拒，不影響信任分數"
                          ]
                        })
                      }),
                      "accepted"===e.status?(0,a.jsxs)(n.default,{
                        "data-source-location":"src/components/app/screens/invites-screen.tsx:142:23","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":142,"columnNumber":23,"endLine":144,"endColumn":30,"elementType":"Link","tagName":"link","attributes":[{"name":"href","hasValue":true,"line":142,"column":28},{"name":"className","hasValue":true,"line":142,"column":43}],"hasChildren":true,"parentElement":null}',"data-element-type":"Link","data-line-number":"142","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"142","data-real-column":"23","data-injected-source":"enter-next",
                        href:"/shifts",
                        className:"flex items-center text-[11.5px] underline decoration-ink/25",
                        children:[
                          "查看班次 ",
                          (0,a.jsx)(s.s,{
                            "data-source-location":"src/components/app/screens/invites-screen.tsx:143:30","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":143,"columnNumber":30,"endLine":143,"endColumn":61,"elementType":"RiArrowRightSLine","tagName":"riarrowrightsline","attributes":[{"name":"size","hasValue":true,"line":143,"column":48}],"hasChildren":false,"parentElement":"Link"}',"data-element-type":"RiArrowRightSLine","data-line-number":"143","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"143","data-real-column":"30","data-injected-source":"enter-next",
                            size:13
                          })
                        ]
                      }):null
                    ]
                  })
                ]
              },e.id)
            })
          }):(0,a.jsx)(c.k,{
            "data-source-location":"src/components/app/screens/invites-screen.tsx:153:9","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":153,"columnNumber":9,"endLine":157,"endColumn":11,"elementType":"EmptyState","tagName":"emptystate","attributes":[{"name":"title","hasValue":true,"line":154,"column":10},{"name":"text","hasValue":true,"line":155,"column":10},{"name":"action","hasValue":true,"line":156,"column":10}],"hasChildren":false,"parentElement":null}',"data-element-type":"EmptyState","data-line-number":"153","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"153","data-real-column":"9","data-injected-source":"enter-next",
            title:"這個分類目前沒有邀請",
            text:"完成班次後，曾合作的店家可以發出回任邀請；收藏店家的新班也會優先在這裡出現。",
            action:(0,a.jsx)(c.K,{
              "data-source-location":"src/components/app/screens/invites-screen.tsx:156:19","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":156,"columnNumber":19,"endLine":156,"endColumn":70,"elementType":"Button","tagName":"button","attributes":[{"name":"variant","hasValue":true,"line":156,"column":26},{"name":"href","hasValue":true,"line":156,"column":44}],"hasChildren":true,"parentElement":null}',"data-element-type":"Button","data-line-number":"156","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"156","data-real-column":"19","data-injected-source":"enter-next",
              variant:"outline",
              href:"/jobs",
              children:"去找班"
            })
          }),
          (0,a.jsxs)(c.N,{
            "data-source-location":"src/components/app/screens/invites-screen.tsx:160:7","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":160,"columnNumber":7,"endLine":171,"endColumn":14,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":160,"column":12}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Card","data-line-number":"160","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"160","data-real-column":"7","data-injected-source":"enter-next",
            className:"mt-4 flex items-start gap-3 p-4",
            children:[
              (0,a.jsx)("span",{
                "data-source-location":"src/components/app/screens/invites-screen.tsx:161:9","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":161,"columnNumber":9,"endLine":163,"endColumn":16,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":161,"column":14}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"span","data-line-number":"161","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"161","data-real-column":"9","data-injected-source":"enter-next",
                className:"flex size-9 shrink-0 items-center justify-center rounded-full bg-lime/40",
                children:(0,a.jsx)(s.d,{
                  "data-source-location":"src/components/app/screens/invites-screen.tsx:162:11","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":162,"columnNumber":11,"endLine":162,"endColumn":41,"elementType":"RiUserFollowLine","tagName":"riuserfollowline","attributes":[{"name":"size","hasValue":true,"line":162,"column":28}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"RiUserFollowLine","data-line-number":"162","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"162","data-real-column":"11","data-injected-source":"enter-next",
                  size:17
                })
              }),
              (0,a.jsxs)("div",{
                "data-source-location":"src/components/app/screens/invites-screen.tsx:164:9","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":164,"columnNumber":9,"endLine":169,"endColumn":15,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"164","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"164","data-real-column":"9","data-injected-source":"enter-next",
                children:[
                  (0,a.jsx)("p",{
                    "data-source-location":"src/components/app/screens/invites-screen.tsx:165:11","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":165,"columnNumber":11,"endLine":165,"endColumn":65,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":165,"column":13}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"165","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"165","data-real-column":"11","data-injected-source":"enter-next",
                    className:"text-[12.5px] font-semibold",
                    children:"邀請怎麼來的？"
                  }),
                  (0,a.jsx)("p",{
                    "data-source-location":"src/components/app/screens/invites-screen.tsx:166:11","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":166,"columnNumber":11,"endLine":168,"endColumn":15,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":166,"column":13}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"166","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"166","data-real-column":"11","data-injected-source":"enter-next",
                    className:"mt-1 text-[11.5px] leading-relaxed text-muted-foreground",
                    children:"曾合作店家的回任、收藏店家的優先開放，以及符合你技能徽章的推薦。婉拒不會影響信任檔案。"
                  })
                ]
              }),
              (0,a.jsx)(c.R,{
                "data-source-location":"src/components/app/screens/invites-screen.tsx:170:9","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":170,"columnNumber":9,"endLine":170,"endColumn":34,"elementType":"DemoBadge","tagName":"demobadge","attributes":[],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"DemoBadge","data-line-number":"170","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"170","data-real-column":"9","data-injected-source":"enter-next",
                children:"規則"
              })
            ]
          }),
          (0,a.jsxs)(c.j,{
            "data-source-location":"src/components/app/screens/invites-screen.tsx:173:7","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":173,"columnNumber":7,"endLine":221,"endColumn":15,"elementType":"Sheet","tagName":"sheet","attributes":[{"name":"open","hasValue":true,"line":174,"column":8},{"name":"onClose","hasValue":true,"line":175,"column":8},{"name":"title","hasValue":true,"line":176,"column":8},{"name":"footer","hasValue":true,"line":177,"column":8}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Sheet","data-line-number":"173","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"173","data-real-column":"7","data-injected-source":"enter-next",
            open:null!==d,
            onClose:()=>h(null),
            title:"婉拒邀請",
            footer:(0,a.jsxs)("div",{
              "data-source-location":"src/components/app/screens/invites-screen.tsx:178:11","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":178,"columnNumber":11,"endLine":190,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":178,"column":15}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"178","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"178","data-real-column":"11","data-injected-source":"enter-next",
              className:"flex gap-2",
              children:[
                (0,a.jsx)(c.K,{
                  "data-source-location":"src/components/app/screens/invites-screen.tsx:179:13","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":179,"columnNumber":13,"endLine":179,"endColumn":104,"elementType":"Button","tagName":"button","attributes":[{"name":"variant","hasValue":true,"line":179,"column":20},{"name":"className","hasValue":true,"line":179,"column":38},{"name":"onClick","hasValue":true,"line":179,"column":57}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"179","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"179","data-real-column":"13","data-injected-source":"enter-next",
                  variant:"outline",
                  className:"flex-1",
                  onClick:()=>h(null),
                  children:"取消"
                }),
                (0,a.jsx)(c.K,{
                  "data-source-location":"src/components/app/screens/invites-screen.tsx:180:13","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":180,"columnNumber":13,"endLine":189,"endColumn":22,"elementType":"Button","tagName":"button","attributes":[{"name":"variant","hasValue":true,"line":181,"column":14},{"name":"className","hasValue":true,"line":182,"column":14},{"name":"onClick","hasValue":true,"line":183,"column":14}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"180","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"180","data-real-column":"13","data-injected-source":"enter-next",
                  variant:"ink",
                  className:"flex-1",
                  onClick:()=>{
                    d&&p(d,!1,x),h(null)
                  },
                  children:"確認婉拒"
                })
              ]
            }),
            children:[
              (0,a.jsx)("p",{
                "data-source-location":"src/components/app/screens/invites-screen.tsx:193:9","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":193,"columnNumber":9,"endLine":195,"endColumn":13,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":193,"column":11}],"hasChildren":true,"parentElement":"Sheet"}',"data-element-type":"p","data-line-number":"193","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"193","data-real-column":"9","data-injected-source":"enter-next",
                className:"text-[12px] leading-relaxed text-ink/60",
                children:"可以選填原因，店家會看到，但不會影響你的信任分數或之後的邀請排序。"
              }),
              (0,a.jsx)("div",{
                "data-source-location":"src/components/app/screens/invites-screen.tsx:196:9","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":196,"columnNumber":9,"endLine":210,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":196,"column":13}],"hasChildren":true,"parentElement":"Sheet"}',"data-element-type":"div","data-line-number":"196","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"196","data-real-column":"9","data-injected-source":"enter-next",
                className:"mt-3 flex flex-wrap gap-1.5",
                children:["時間衝突","距離太遠","想休息一下","工作內容不合適"].map(e=>(0,a.jsx)("button",{
                  "data-source-location":"src/components/app/screens/invites-screen.tsx:198:13","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":198,"columnNumber":13,"endLine":208,"endColumn":22,"elementType":"button","tagName":"button","attributes":[{"name":"key","hasValue":true,"line":199,"column":14},{"name":"type","hasValue":true,"line":200,"column":14},{"name":"onClick","hasValue":true,"line":201,"column":14},{"name":"className","hasValue":true,"line":202,"column":14}],"hasChildren":true,"parentElement":null}',"data-element-type":"button","data-line-number":"198","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"198","data-real-column":"13","data-injected-source":"enter-next",
                  type:"button",
                  onClick:()=>N(e),
                  className:(0,i.f)("rounded-full border px-3 py-1.5 text-[12px]",x===e?"border-ink bg-lime font-medium":"border-ink/[0.15]"),
                  children:e
                },e))
              }),
              (0,a.jsxs)("label",{
                "data-source-location":"src/components/app/screens/invites-screen.tsx:211:9","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":211,"columnNumber":9,"endLine":220,"endColumn":17,"elementType":"label","tagName":"label","attributes":[{"name":"className","hasValue":true,"line":211,"column":15}],"hasChildren":true,"parentElement":"Sheet"}',"data-element-type":"label","data-line-number":"211","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"211","data-real-column":"9","data-injected-source":"enter-next",
                className:"mt-3 block",
                children:[
                  (0,a.jsx)("span",{
                    "data-source-location":"src/components/app/screens/invites-screen.tsx:212:11","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":212,"columnNumber":11,"endLine":212,"endColumn":74,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":212,"column":16}],"hasChildren":true,"parentElement":"label"}',"data-element-type":"span","data-line-number":"212","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"212","data-real-column":"11","data-injected-source":"enter-next",
                    className:"text-[11.5px] text-ink/[0.55]",
                    children:"其他說明（選填）"
                  }),
                  (0,a.jsx)("textarea",{
                    "data-source-location":"src/components/app/screens/invites-screen.tsx:213:11","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":213,"columnNumber":11,"endLine":219,"endColumn":13,"elementType":"textarea","tagName":"textarea","attributes":[{"name":"value","hasValue":true,"line":214,"column":12},{"name":"onChange","hasValue":true,"line":215,"column":12},{"name":"rows","hasValue":true,"line":216,"column":12},{"name":"className","hasValue":true,"line":217,"column":12},{"name":"placeholder","hasValue":true,"line":218,"column":12}],"hasChildren":false,"parentElement":"label"}',"data-element-type":"textarea","data-line-number":"213","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"213","data-real-column":"11","data-injected-source":"enter-next",
                    value:x,
                    onChange:e=>N(e.target.value),
                    rows:3,
                    className:"mt-1.5 w-full resize-none rounded-2xl border border-ink/[0.15] bg-card px-3 py-2.5 text-[12.5px] outline-none",
                    placeholder:"例如：這個時段已經有班"
                  })
                ]
              })
            ]
          }),
          (0,a.jsxs)(c.j,{
            "data-source-location":"src/components/app/screens/invites-screen.tsx:223:7","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":223,"columnNumber":7,"endLine":235,"endColumn":15,"elementType":"Sheet","tagName":"sheet","attributes":[{"name":"open","hasValue":true,"line":224,"column":8},{"name":"onClose","hasValue":true,"line":225,"column":8},{"name":"title","hasValue":true,"line":226,"column":8},{"name":"footer","hasValue":true,"line":227,"column":8}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Sheet","data-line-number":"223","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"223","data-real-column":"7","data-injected-source":"enter-next",
            open:null!==b,
            onClose:()=>f(null),
            title:"已接受邀請",
            footer:(0,a.jsx)(c.K,{
              "data-source-location":"src/components/app/screens/invites-screen.tsx:227:17","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":227,"columnNumber":17,"endLine":227,"endColumn":73,"elementType":"Button","tagName":"button","attributes":[{"name":"className","hasValue":true,"line":227,"column":24},{"name":"href","hasValue":true,"line":227,"column":43}],"hasChildren":true,"parentElement":null}',"data-element-type":"Button","data-line-number":"227","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"227","data-real-column":"17","data-injected-source":"enter-next",
              className:"w-full",
              href:"/shifts",
              children:"前往上工頁"
            }),
            children:[
              (0,a.jsx)("p",{
                "data-source-location":"src/components/app/screens/invites-screen.tsx:229:9","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":229,"columnNumber":9,"endLine":231,"endColumn":13,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":229,"column":11}],"hasChildren":true,"parentElement":"Sheet"}',"data-element-type":"p","data-line-number":"229","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"229","data-real-column":"9","data-injected-source":"enter-next",
                className:"text-[12.5px] leading-relaxed text-ink/[0.65]",
                children:"班次已加入「上工」。行前 24 小時會出現服裝、攜帶物與報到方式，班前記得再確認一次。"
              }),
              (0,a.jsxs)("p",{
                "data-source-location":"src/components/app/screens/invites-screen.tsx:232:9","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":232,"columnNumber":9,"endLine":234,"endColumn":13,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":232,"column":11}],"hasChildren":true,"parentElement":"Sheet"}',"data-element-type":"p","data-line-number":"232","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"232","data-real-column":"9","data-injected-source":"enter-next",
                className:"mt-2 flex items-center gap-1.5 text-[11px] text-ink/[0.45]",
                children:[
                  (0,a.jsx)(s.V,{
                    "data-source-location":"src/components/app/screens/invites-screen.tsx:233:11","data-source-stack":'{"fileName":"src/components/app/screens/invites-screen.tsx","lineNumber":233,"columnNumber":11,"endLine":233,"endColumn":38,"elementType":"RiMapPin2Line","tagName":"rimappin2line","attributes":[{"name":"size","hasValue":true,"line":233,"column":25}],"hasChildren":false,"parentElement":"p"}',"data-element-type":"RiMapPin2Line","data-line-number":"233","data-real-file":"src/components/app/screens/invites-screen.tsx","data-real-line":"233","data-real-column":"11","data-injected-source":"enter-next",
                    size:12
                  }),
                  " 地點與集合方式會同步到班次詳情"
                ]
              })
            ]
          })
        ]
      })
    }
  ])
};
