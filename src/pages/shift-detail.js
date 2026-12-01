// Compiled module from src/components/app/screens/shift-detail-screen.tsx.
export default e=>{
  "use strict";
  var a=e.i(50629),t=e.i(83331),n=e.i(40635),s=e.i(25778),l=e.i(12694),r=e.i(20013),c=e.i(47221);
  let i={upcoming:"即將開始",future:"未來班次",completed:"已完成",disputed:"爭議中",cancelled:"已取消"};
  e.s([
    "ShiftDetailScreen",
    0,
    function({shiftId:e}){
      let{state:m,checkIn:d,checkOut:o,confirmHours:u,submitReview:p,markShift:h}=(0,l.useDemo)(),x=m.shifts.find(a=>a.id===e),[f,N]=(0,n.useState)("checkIn"),[b,C]=(0,n.useState)(!1),[y,j]=(0,n.useState)("scan"),[k,g]=(0,n.useState)(null),[v,L]=(0,n.useState)(!1),[V,T]=(0,n.useState)(!1),[E,z]=(0,n.useState)({相符:5,管理:4,休息安全:4,工時薪資:5,再合作:5}),[R,w]=(0,n.useState)("");
      if(!x)return(0,a.jsx)("div",{
        "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:46:7","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":46,"columnNumber":7,"endLine":51,"endColumn":13,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":46,"column":11}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"46","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"46","data-real-column":"7","data-injected-source":"enter-next",
        className:"pt-10",
        children:(0,a.jsxs)(r.N,{
          "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:47:9","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":47,"columnNumber":9,"endLine":50,"endColumn":16,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":47,"column":14}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Card","data-line-number":"47","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"47","data-real-column":"9","data-injected-source":"enter-next",
          className:"p-6 text-center",
          children:[
            (0,a.jsx)("p",{
              "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:48:11","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":48,"columnNumber":11,"endLine":48,"endColumn":59,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":48,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"48","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"48","data-real-column":"11","data-injected-source":"enter-next",
              className:"text-[15px] font-bold",
              children:"找不到這個班次"
            }),
            (0,a.jsx)(r.K,{
              "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:49:11","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":49,"columnNumber":11,"endLine":49,"endColumn":64,"elementType":"Button","tagName":"button","attributes":[{"name":"href","hasValue":true,"line":49,"column":18},{"name":"className","hasValue":true,"line":49,"column":33}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"Button","data-line-number":"49","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"49","data-real-column":"11","data-injected-source":"enter-next",
              href:"/shifts",
              className:"mt-4",
              children:"回到上工"
            })
          ]
        })
      });
      let S=x.dateLabel.startsWith("今天"),B="upcoming"===x.status||"future"===x.status,K=Math.round(x.rate*x.hours),Q=x.workerConfirmedHours&&x.employerConfirmedHours,A=e=>{
        N(e),j("scan"),g(null),C(!0)
      };
      return(0,a.jsxs)("div",{
        "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:68:5","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":68,"columnNumber":5,"endLine":554,"endColumn":11,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":68,"column":9}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"68","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"68","data-real-column":"5","data-injected-source":"enter-next",
        className:"pb-4",
        children:[
          (0,a.jsx)(r.F,{
            "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:69:7","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":69,"columnNumber":7,"endLine":69,"endColumn":80,"elementType":"ScreenHeader","tagName":"screenheader","attributes":[{"name":"title","hasValue":true,"line":69,"column":20},{"name":"back","hasValue":true,"line":69,"column":33},{"name":"eyebrow","hasValue":true,"line":69,"column":48}],"hasChildren":false,"parentElement":"div"}',"data-element-type":"ScreenHeader","data-line-number":"69","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"69","data-real-column":"7","data-injected-source":"enter-next",
            title:"班次詳情",
            back:"/shifts",
            eyebrow:x.employerName
          }),
          (0,a.jsxs)(r.N,{
            "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:71:7","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":71,"columnNumber":7,"endLine":93,"endColumn":14,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":71,"column":12}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Card","data-line-number":"71","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"71","data-real-column":"7","data-injected-source":"enter-next",
            className:"p-4",
            children:[
              (0,a.jsxs)("div",{
                "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:72:9","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":72,"columnNumber":9,"endLine":80,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":72,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"72","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"72","data-real-column":"9","data-injected-source":"enter-next",
                className:"flex items-start justify-between gap-2",
                children:[
                  (0,a.jsxs)("div",{
                    "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:73:11","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":73,"columnNumber":11,"endLine":76,"endColumn":17,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"73","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"73","data-real-column":"11","data-injected-source":"enter-next",
                    children:[
                      (0,a.jsx)("h2",{
                        "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:74:13","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":74,"columnNumber":13,"endLine":74,"endColumn":82,"elementType":"h2","tagName":"h2","attributes":[{"name":"className","hasValue":true,"line":74,"column":16}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"h2","data-line-number":"74","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"74","data-real-column":"13","data-injected-source":"enter-next",
                        className:"text-[19px] font-bold leading-snug",
                        children:x.title
                      }),
                      (0,a.jsxs)("p",{
                        "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:75:13","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":75,"columnNumber":13,"endLine":75,"endColumn":112,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":75,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"75","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"75","data-real-column":"13","data-injected-source":"enter-next",
                        className:"mt-1 text-[11.5px] text-ink/[0.55]",
                        children:[x.dateLabel," · ",x.start,"–",x.end]
                      })
                    ]
                  }),
                  (0,a.jsx)(r.Z,{
                    "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:77:11","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":77,"columnNumber":11,"endLine":79,"endColumn":18,"elementType":"Pill","tagName":"pill","attributes":[{"name":"tone","hasValue":true,"line":77,"column":16}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Pill","data-line-number":"77","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"77","data-real-column":"11","data-injected-source":"enter-next",
                    tone:"upcoming"===x.status?"lime":"disputed"===x.status?"flame":"outline",
                    children:i[x.status]
                  })
                ]
              }),
              (0,a.jsx)(r.V,{
                "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:81:9","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":81,"columnNumber":9,"endLine":81,"endColumn":37,"elementType":"Divider","tagName":"divider","attributes":[{"name":"className","hasValue":true,"line":81,"column":17}],"hasChildren":false,"parentElement":"Card"}',"data-element-type":"Divider","data-line-number":"81","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"81","data-real-column":"9","data-injected-source":"enter-next",
                className:"my-3"
              }),
              (0,a.jsxs)("div",{
                "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:82:9","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":82,"columnNumber":9,"endLine":92,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":82,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"82","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"82","data-real-column":"9","data-injected-source":"enter-next",
                className:"flex items-end justify-between",
                children:[
                  (0,a.jsxs)("div",{
                    "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:83:11","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":83,"columnNumber":11,"endLine":87,"endColumn":17,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"83","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"83","data-real-column":"11","data-injected-source":"enter-next",
                    children:[
                      (0,a.jsx)("p",{
                        "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:84:13","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":84,"columnNumber":13,"endLine":84,"endColumn":101,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":84,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"84","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"84","data-real-column":"13","data-injected-source":"enter-next",
                        className:"font-mono text-[9px] uppercase tracking-[0.14em] text-ink/[0.45]",
                        children:"預估薪資"
                      }),
                      (0,a.jsx)("p",{
                        "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:85:13","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":85,"columnNumber":13,"endLine":85,"endColumn":82,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":85,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"85","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"85","data-real-column":"13","data-injected-source":"enter-next",
                        className:"text-[22px] font-bold leading-tight",
                        children:(0,r.z)(K)
                      }),
                      (0,a.jsxs)("p",{
                        "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:86:13","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":86,"columnNumber":13,"endLine":86,"endColumn":115,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":86,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"86","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"86","data-real-column":"13","data-injected-source":"enter-next",
                        className:"mt-0.5 text-[10.5px] text-muted-foreground",
                        children:[(0,r.z)(x.rate),"/時 × ",x.hours," 小時"]
                      })
                    ]
                  }),
                  (0,a.jsxs)("div",{
                    "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:88:11","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":88,"columnNumber":11,"endLine":91,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":88,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"88","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"88","data-real-column":"11","data-injected-source":"enter-next",
                    className:"text-right",
                    children:[
                      (0,a.jsx)("p",{
                        "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:89:13","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":89,"columnNumber":13,"endLine":89,"endColumn":101,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":89,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"89","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"89","data-real-column":"13","data-injected-source":"enter-next",
                        className:"font-mono text-[9px] uppercase tracking-[0.14em] text-ink/[0.45]",
                        children:"保障狀態"
                      }),
                      (0,a.jsx)("p",{
                        "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:90:13","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":90,"columnNumber":13,"endLine":90,"endColumn":84,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":90,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"90","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"90","data-real-column":"13","data-injected-source":"enter-next",
                        className:"mt-1 text-[12px] font-medium",
                        children:x.insuranceStatus
                      })
                    ]
                  })
                ]
              })
            ]
          }),
          "checkedIn"===x.check?(0,a.jsxs)(r.N,{
            "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:96:9","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":96,"columnNumber":9,"endLine":127,"endColumn":16,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":96,"column":14}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"96","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"96","data-real-column":"9","data-injected-source":"enter-next",
            className:"mt-3 overflow-hidden bg-ink text-paper",
            children:[
              (0,a.jsxs)("div",{
                "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:97:11","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":97,"columnNumber":11,"endLine":121,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":97,"column":15}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"97","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"97","data-real-column":"11","data-injected-source":"enter-next",
                className:"px-4 py-4",
                children:[
                  (0,a.jsxs)("div",{
                    "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:98:13","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":98,"columnNumber":13,"endLine":103,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":98,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"98","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"98","data-real-column":"13","data-injected-source":"enter-next",
                    className:"flex items-center justify-between",
                    children:[
                      (0,a.jsx)("p",{
                        "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:99:15","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":99,"columnNumber":15,"endLine":99,"endColumn":100,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":99,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"99","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"99","data-real-column":"15","data-injected-source":"enter-next",
                        className:"font-mono text-[9px] uppercase tracking-[0.18em] text-paper/65",
                        children:"上工中"
                      }),
                      (0,a.jsxs)("span",{
                        "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:100:15","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":100,"columnNumber":15,"endLine":102,"endColumn":22,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":100,"column":20}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"100","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"100","data-real-column":"15","data-injected-source":"enter-next",
                        className:"flex items-center gap-1.5 text-[11px] text-lime",
                        children:[
                          (0,a.jsx)("span",{
                            "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:101:17","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":101,"columnNumber":17,"endLine":101,"endColumn":81,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":101,"column":22}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"span","data-line-number":"101","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"101","data-real-column":"17","data-injected-source":"enter-next",
                            className:"size-1.5 animate-pulse rounded-full bg-lime"
                          }),
                          " 已報到"
                        ]
                      })
                    ]
                  }),
                  (0,a.jsx)("p",{
                    "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:104:13","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":104,"columnNumber":13,"endLine":104,"endColumn":77,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":104,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"104","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"104","data-real-column":"13","data-injected-source":"enter-next",
                    className:"mt-2 text-[26px] font-bold leading-none",
                    children:"18:04"
                  }),
                  (0,a.jsxs)("p",{
                    "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:105:13","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":105,"columnNumber":13,"endLine":105,"endColumn":95,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":105,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"105","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"105","data-real-column":"13","data-injected-source":"enter-next",
                    className:"mt-1 text-[11.5px] text-paper/60",
                    children:["預定下工 ",x.end,"，記得掃描店家的下工 QR。"]
                  }),
                  (0,a.jsxs)("div",{
                    "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:106:13","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":106,"columnNumber":13,"endLine":120,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":106,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"106","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"106","data-real-column":"13","data-injected-source":"enter-next",
                    className:"mt-3 flex gap-2",
                    children:[
                      (0,a.jsxs)("a",{
                        "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:107:15","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":107,"columnNumber":15,"endLine":112,"endColumn":19,"elementType":"a","tagName":"a","attributes":[{"name":"href","hasValue":true,"line":108,"column":16},{"name":"className","hasValue":true,"line":109,"column":16}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"a","data-line-number":"107","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"107","data-real-column":"15","data-injected-source":"enter-next",
                        href:`tel:${x.contactPhone}`,
                        className:"flex flex-1 items-center justify-center gap-1.5 rounded-full border border-paper/25 py-2.5 text-[12px]",
                        children:[
                          (0,a.jsx)(s.q,{
                            "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:111:17","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":111,"columnNumber":17,"endLine":111,"endColumn":42,"elementType":"RiUser3Line","tagName":"riuser3line","attributes":[{"name":"size","hasValue":true,"line":111,"column":29}],"hasChildren":false,"parentElement":"a"}',"data-element-type":"RiUser3Line","data-line-number":"111","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"111","data-real-column":"17","data-injected-source":"enter-next",
                            size:14
                          }),
                          " 聯繫店家"
                        ]
                      }),
                      (0,a.jsxs)("button",{
                        "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:113:15","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":113,"columnNumber":15,"endLine":119,"endColumn":24,"elementType":"button","tagName":"button","attributes":[{"name":"type","hasValue":true,"line":114,"column":16},{"name":"onClick","hasValue":true,"line":115,"column":16},{"name":"className","hasValue":true,"line":116,"column":16}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"button","data-line-number":"113","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"113","data-real-column":"15","data-injected-source":"enter-next",
                        type:"button",
                        onClick:()=>h(x.id,{note:"已回報工作異常（示範）：現場人力比公告少 1 人，已保留時間紀錄。"}),
                        className:"flex flex-1 items-center justify-center gap-1.5 rounded-full border border-paper/25 py-2.5 text-[12px]",
                        children:[
                          (0,a.jsx)(s.w,{
                            "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:118:17","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":118,"columnNumber":17,"endLine":118,"endColumn":42,"elementType":"RiAlertLine","tagName":"rialertline","attributes":[{"name":"size","hasValue":true,"line":118,"column":29}],"hasChildren":false,"parentElement":"button"}',"data-element-type":"RiAlertLine","data-line-number":"118","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"118","data-real-column":"17","data-injected-source":"enter-next",
                            size:14
                          }),
                          " 回報異常"
                        ]
                      })
                    ]
                  })
                ]
              }),
              (0,a.jsx)("div",{
                "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:122:11","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":122,"columnNumber":11,"endLine":126,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":122,"column":15}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"122","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"122","data-real-column":"11","data-injected-source":"enter-next",
                className:"border-t border-paper/[0.15] px-4 py-3",
                children:(0,a.jsxs)(r.K,{
                  "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:123:13","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":123,"columnNumber":13,"endLine":125,"endColumn":22,"elementType":"Button","tagName":"button","attributes":[{"name":"className","hasValue":true,"line":123,"column":20},{"name":"onClick","hasValue":true,"line":123,"column":39}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"123","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"123","data-real-column":"13","data-injected-source":"enter-next",
                  className:"w-full",
                  onClick:()=>A("checkOut"),
                  children:[
                    (0,a.jsx)(s.O,{
                      "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:124:15","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":124,"columnNumber":15,"endLine":124,"endColumn":42,"elementType":"RiQrScan2Line","tagName":"riqrscan2line","attributes":[{"name":"size","hasValue":true,"line":124,"column":29}],"hasChildren":false,"parentElement":"Button"}',"data-element-type":"RiQrScan2Line","data-line-number":"124","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"124","data-real-column":"15","data-injected-source":"enter-next",
                      size:16
                    }),
                    " 下工打卡"
                  ]
                })
              })
            ]
          }):null,
          B&&"idle"===x.check?(0,a.jsxs)(a.Fragment,{
            children:[
              (0,a.jsxs)("section",{
                "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:132:11","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":132,"columnNumber":11,"endLine":157,"endColumn":21,"elementType":"section","tagName":"section","attributes":[{"name":"className","hasValue":true,"line":132,"column":19},{"name":"aria-label","hasValue":true,"line":132,"column":36}],"hasChildren":true,"parentElement":null}',"data-element-type":"section","data-line-number":"132","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"132","data-real-column":"11","data-injected-source":"enter-next",
                className:"mt-4",
                "aria-label":"行前確認",
                children:[
                  (0,a.jsx)(r.Q,{
                    "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:133:13","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":133,"columnNumber":13,"endLine":133,"endColumn":32,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"section"}',"data-element-type":"Label","data-line-number":"133","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"133","data-real-column":"13","data-injected-source":"enter-next",
                    children:"行前確認"
                  }),
                  (0,a.jsx)(r.N,{
                    "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:134:13","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":134,"columnNumber":13,"endLine":156,"endColumn":20,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":134,"column":18}],"hasChildren":true,"parentElement":"section"}',"data-element-type":"Card","data-line-number":"134","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"134","data-real-column":"13","data-injected-source":"enter-next",
                    className:"mt-2 divide-y divide-ink/[0.08] px-4 py-1",
                    children:[
                      {title:"日期與時間",text:`${x.dateLabel} ${x.start}–${x.end}`,done:!0},
                      {title:"地點與集合",text:`${x.location}｜${x.meetingPoint}`,done:!0},
                      {title:"服裝與攜帶",text:`${x.dressCode}｜攜帶 ${x.bring.join("、")}`,done:!1},
                      {
                        title:"加保／保障",
                        text:`${x.insuranceStatus} \xb7 報到前請再確認一次`,
                        done:"已完成"===x.insuranceStatus||"尚未需要"===x.insuranceStatus
                      }
                    ].map(e=>(0,a.jsxs)("div",{
                      "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:141:17","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":141,"columnNumber":17,"endLine":154,"endColumn":23,"elementType":"div","tagName":"div","attributes":[{"name":"key","hasValue":true,"line":141,"column":21},{"name":"className","hasValue":true,"line":141,"column":38}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"141","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"141","data-real-column":"17","data-injected-source":"enter-next",
                      className:"flex items-start gap-3 py-2.5",
                      children:[
                        (0,a.jsx)("span",{
                          "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:142:19","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":142,"columnNumber":19,"endLine":149,"endColumn":26,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":143,"column":20}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"142","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"142","data-real-column":"19","data-injected-source":"enter-next",
                          className:(0,c.f)("mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full",e.done?"bg-ink text-paper":"border border-ink/20 text-ink/[0.35]"),
                          children:e.done?(0,a.jsx)(s.D,{
                            "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:148:34","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":148,"columnNumber":34,"endLine":148,"endColumn":59,"elementType":"RiCheckLine","tagName":"richeckline","attributes":[{"name":"size","hasValue":true,"line":148,"column":46}],"hasChildren":false,"parentElement":null}',"data-element-type":"RiCheckLine","data-line-number":"148","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"148","data-real-column":"34","data-injected-source":"enter-next",
                            size:13
                          }):(0,a.jsx)(s.u,{
                            "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:148:62","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":148,"columnNumber":62,"endLine":148,"endColumn":94,"elementType":"RiErrorWarningLine","tagName":"rierrorwarningline","attributes":[{"name":"size","hasValue":true,"line":148,"column":81}],"hasChildren":false,"parentElement":null}',"data-element-type":"RiErrorWarningLine","data-line-number":"148","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"148","data-real-column":"62","data-injected-source":"enter-next",
                            size:12
                          })
                        }),
                        (0,a.jsxs)("div",{
                          "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:150:19","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":150,"columnNumber":19,"endLine":153,"endColumn":25,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":150,"column":23}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"150","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"150","data-real-column":"19","data-injected-source":"enter-next",
                          className:"min-w-0 flex-1",
                          children:[
                            (0,a.jsx)("p",{
                              "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:151:21","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":151,"columnNumber":21,"endLine":151,"endColumn":78,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":151,"column":23}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"151","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"151","data-real-column":"21","data-injected-source":"enter-next",
                              className:"text-[12.5px] font-medium",
                              children:e.title
                            }),
                            (0,a.jsx)("p",{
                              "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:152:21","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":152,"columnNumber":21,"endLine":152,"endColumn":102,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":152,"column":23}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"152","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"152","data-real-column":"21","data-injected-source":"enter-next",
                              className:"mt-0.5 text-[11px] leading-relaxed text-ink/[0.55]",
                              children:e.text
                            })
                          ]
                        })
                      ]
                    },e.title))
                  })
                ]
              }),
              (0,a.jsxs)("div",{
                "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:159:11","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":159,"columnNumber":11,"endLine":174,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":159,"column":15}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"159","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"159","data-real-column":"11","data-injected-source":"enter-next",
                className:"mt-3 flex gap-2",
                children:[
                  (0,a.jsxs)("a",{
                    "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:160:13","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":160,"columnNumber":13,"endLine":167,"endColumn":17,"elementType":"a","tagName":"a","attributes":[{"name":"href","hasValue":true,"line":161,"column":14},{"name":"target","hasValue":true,"line":162,"column":14},{"name":"rel","hasValue":true,"line":163,"column":14},{"name":"className","hasValue":true,"line":164,"column":14}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"a","data-line-number":"160","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"160","data-real-column":"13","data-injected-source":"enter-next",
                    href:`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(x.location)}`,
                    target:"_blank",
                    rel:"noreferrer",
                    className:"flex flex-1 items-center justify-center gap-1.5 rounded-full border border-ink/20 py-2.5 text-[12px]",
                    children:[
                      (0,a.jsx)(s.V,{
                        "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:166:15","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":166,"columnNumber":15,"endLine":166,"endColumn":42,"elementType":"RiMapPin2Line","tagName":"rimappin2line","attributes":[{"name":"size","hasValue":true,"line":166,"column":29}],"hasChildren":false,"parentElement":"a"}',"data-element-type":"RiMapPin2Line","data-line-number":"166","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"166","data-real-column":"15","data-injected-source":"enter-next",
                        size:14
                      }),
                      " 開啟導航"
                    ]
                  }),
                  (0,a.jsxs)("a",{
                    "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:168:13","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":168,"columnNumber":13,"endLine":173,"endColumn":17,"elementType":"a","tagName":"a","attributes":[{"name":"href","hasValue":true,"line":169,"column":14},{"name":"className","hasValue":true,"line":170,"column":14}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"a","data-line-number":"168","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"168","data-real-column":"13","data-injected-source":"enter-next",
                    href:`tel:${x.contactPhone}`,
                    className:"flex flex-1 items-center justify-center gap-1.5 rounded-full border border-ink/20 py-2.5 text-[12px]",
                    children:[
                      (0,a.jsx)(s.q,{
                        "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:172:15","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":172,"columnNumber":15,"endLine":172,"endColumn":40,"elementType":"RiUser3Line","tagName":"riuser3line","attributes":[{"name":"size","hasValue":true,"line":172,"column":27}],"hasChildren":false,"parentElement":"a"}',"data-element-type":"RiUser3Line","data-line-number":"172","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"172","data-real-column":"15","data-injected-source":"enter-next",
                        size:14
                      }),
                      " ",
                      x.contactName
                    ]
                  })
                ]
              }),
              (0,a.jsxs)(r.N,{
                "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:176:11","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":176,"columnNumber":11,"endLine":191,"endColumn":18,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":176,"column":16}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"176","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"176","data-real-column":"11","data-injected-source":"enter-next",
                className:"mt-3 p-4",
                children:[
                  (0,a.jsxs)("div",{
                    "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:177:13","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":177,"columnNumber":13,"endLine":187,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":177,"column":17}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"177","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"177","data-real-column":"13","data-injected-source":"enter-next",
                    className:"flex items-start justify-between",
                    children:[
                      (0,a.jsxs)("div",{
                        "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:178:15","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":178,"columnNumber":15,"endLine":185,"endColumn":21,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"178","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"178","data-real-column":"15","data-injected-source":"enter-next",
                        children:[
                          (0,a.jsx)("p",{
                            "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:179:17","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":179,"columnNumber":17,"endLine":179,"endColumn":69,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":179,"column":19}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"179","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"179","data-real-column":"17","data-injected-source":"enter-next",
                            className:"text-[12.5px] font-semibold",
                            children:"取消這個班"
                          }),
                          (0,a.jsx)("p",{
                            "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:180:17","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":180,"columnNumber":17,"endLine":184,"endColumn":21,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":180,"column":19}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"180","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"180","data-real-column":"17","data-injected-source":"enter-next",
                            className:"mt-1 text-[11px] leading-relaxed text-ink/[0.55]",
                            children:S?"已接近上工時間（4 小時內），取消會留下紀錄並通知店家。":"目前仍在正常取消期限內（班前 24 小時以上）。"
                          })
                        ]
                      }),
                      (0,a.jsx)(r.Z,{
                        "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:186:15","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":186,"columnNumber":15,"endLine":186,"endColumn":89,"elementType":"Pill","tagName":"pill","attributes":[{"name":"tone","hasValue":true,"line":186,"column":20}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Pill","data-line-number":"186","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"186","data-real-column":"15","data-injected-source":"enter-next",
                        tone:S?"flame":"muted",
                        children:S?"接近上工":"期限內"
                      })
                    ]
                  }),
                  (0,a.jsx)(r.K,{
                    "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:188:13","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":188,"columnNumber":13,"endLine":190,"endColumn":22,"elementType":"Button","tagName":"button","attributes":[{"name":"variant","hasValue":true,"line":188,"column":20},{"name":"size","hasValue":true,"line":188,"column":38},{"name":"className","hasValue":true,"line":188,"column":48},{"name":"onClick","hasValue":true,"line":188,"column":74}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"Button","data-line-number":"188","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"188","data-real-column":"13","data-injected-source":"enter-next",
                    variant:"outline",
                    size:"sm",
                    className:"mt-2.5 w-full",
                    onClick:()=>L(!0),
                    children:"班前取消"
                  })
                ]
              }),
              (0,a.jsxs)("div",{
                "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:193:11","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":193,"columnNumber":11,"endLine":206,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":193,"column":15}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"193","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"193","data-real-column":"11","data-injected-source":"enter-next",
                className:"sticky bottom-0 z-20 -mx-5 mt-4 border-t border-ink/10 bg-background/[0.92] px-5 py-3 backdrop-blur",
                children:[
                  (0,a.jsxs)(r.K,{
                    "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:194:13","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":194,"columnNumber":13,"endLine":202,"endColumn":22,"elementType":"Button","tagName":"button","attributes":[{"name":"size","hasValue":true,"line":195,"column":14},{"name":"className","hasValue":true,"line":196,"column":14},{"name":"disabled","hasValue":true,"line":197,"column":14},{"name":"onClick","hasValue":true,"line":198,"column":14}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"194","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"194","data-real-column":"13","data-injected-source":"enter-next",
                    size:"lg",
                    className:"w-full",
                    disabled:!S,
                    onClick:()=>A("checkIn"),
                    children:[
                      (0,a.jsx)(s.O,{
                        "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:200:15","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":200,"columnNumber":15,"endLine":200,"endColumn":42,"elementType":"RiQrScan2Line","tagName":"riqrscan2line","attributes":[{"name":"size","hasValue":true,"line":200,"column":29}],"hasChildren":false,"parentElement":"Button"}',"data-element-type":"RiQrScan2Line","data-line-number":"200","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"200","data-real-column":"15","data-injected-source":"enter-next",
                        size:18
                      }),
                      S?"到店報到":"班前 30 分鐘開放報到"
                    ]
                  }),
                  S?null:(0,a.jsx)("p",{
                    "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:204:15","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":204,"columnNumber":15,"endLine":204,"endColumn":105,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":204,"column":17}],"hasChildren":true,"parentElement":null}',"data-element-type":"p","data-line-number":"204","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"204","data-real-column":"15","data-injected-source":"enter-next",
                    className:"mt-1.5 text-center text-[10.5px] text-ink/60",
                    children:"報到按鈕會在班前 30 分鐘開啟，請先完成行前確認。"
                  })
                ]
              })
            ]
          }):null,
          "checkedOut"===x.check?(0,a.jsxs)(a.Fragment,{
            children:[
              (0,a.jsxs)("section",{
                "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:212:11","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":212,"columnNumber":11,"endLine":258,"endColumn":21,"elementType":"section","tagName":"section","attributes":[{"name":"className","hasValue":true,"line":212,"column":19},{"name":"aria-label","hasValue":true,"line":212,"column":36}],"hasChildren":true,"parentElement":null}',"data-element-type":"section","data-line-number":"212","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"212","data-real-column":"11","data-injected-source":"enter-next",
                className:"mt-4",
                "aria-label":"工時確認",
                children:[
                  (0,a.jsx)(r.Q,{
                    "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:213:13","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":213,"columnNumber":13,"endLine":213,"endColumn":32,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"section"}',"data-element-type":"Label","data-line-number":"213","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"213","data-real-column":"13","data-injected-source":"enter-next",
                    children:"工時確認"
                  }),
                  (0,a.jsxs)(r.N,{
                    "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:214:13","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":214,"columnNumber":13,"endLine":257,"endColumn":20,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":214,"column":18}],"hasChildren":true,"parentElement":"section"}',"data-element-type":"Card","data-line-number":"214","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"214","data-real-column":"13","data-injected-source":"enter-next",
                    className:"mt-2 p-4",
                    children:[
                      (0,a.jsxs)("div",{
                        "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:215:15","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":215,"columnNumber":15,"endLine":229,"endColumn":21,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":215,"column":19}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"215","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"215","data-real-column":"15","data-injected-source":"enter-next",
                        className:"flex items-end justify-between",
                        children:[
                          (0,a.jsxs)("div",{
                            "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:216:17","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":216,"columnNumber":17,"endLine":220,"endColumn":23,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"216","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"216","data-real-column":"17","data-injected-source":"enter-next",
                            children:[
                              (0,a.jsx)("p",{
                                "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:217:19","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":217,"columnNumber":19,"endLine":217,"endColumn":66,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":217,"column":21}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"217","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"217","data-real-column":"19","data-injected-source":"enter-next",
                                className:"text-[11px] text-ink/65",
                                children:"記錄工時"
                              }),
                              (0,a.jsxs)("p",{
                                "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:218:19","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":218,"columnNumber":19,"endLine":218,"endColumn":90,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":218,"column":21}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"218","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"218","data-real-column":"19","data-injected-source":"enter-next",
                                className:"text-[24px] font-bold leading-tight",
                                children:[x.hours," 小時"]
                              }),
                              (0,a.jsxs)("p",{
                                "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:219:19","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":219,"columnNumber":19,"endLine":219,"endColumn":121,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":219,"column":21}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"219","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"219","data-real-column":"19","data-injected-source":"enter-next",
                                className:"text-[11px] text-muted-foreground",
                                children:[x.start,"–",x.end," · ",(0,r.z)(x.rate),"/時"]
                              })
                            ]
                          }),
                          (0,a.jsxs)("div",{
                            "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:221:17","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":221,"columnNumber":17,"endLine":228,"endColumn":23,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":221,"column":21}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"221","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"221","data-real-column":"17","data-injected-source":"enter-next",
                            className:"text-right text-[11.5px]",
                            children:[
                              (0,a.jsx)("p",{
                                "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:222:19","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":222,"columnNumber":19,"endLine":224,"endColumn":23,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":222,"column":21}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"222","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"222","data-real-column":"19","data-injected-source":"enter-next",
                                className:x.employerConfirmedHours?"text-ink":"text-ink/[0.45]",
                                children:x.employerConfirmedHours?"店家已確認":"等待店家確認"
                              }),
                              (0,a.jsx)("p",{
                                "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:225:19","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":225,"columnNumber":19,"endLine":227,"endColumn":23,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":225,"column":21}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"225","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"225","data-real-column":"19","data-injected-source":"enter-next",
                                className:x.workerConfirmedHours?"text-ink":"text-ink/[0.45]",
                                children:x.workerConfirmedHours?"你已確認":"你尚未確認"
                              })
                            ]
                          })
                        ]
                      }),
                      (0,a.jsx)(r.V,{
                        "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:230:15","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":230,"columnNumber":15,"endLine":230,"endColumn":43,"elementType":"Divider","tagName":"divider","attributes":[{"name":"className","hasValue":true,"line":230,"column":23}],"hasChildren":false,"parentElement":"Card"}',"data-element-type":"Divider","data-line-number":"230","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"230","data-real-column":"15","data-injected-source":"enter-next",
                        className:"my-3"
                      }),
                      Q?(0,a.jsxs)("div",{
                        "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:232:17","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":232,"columnNumber":17,"endLine":239,"endColumn":23,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":232,"column":21}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"232","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"232","data-real-column":"17","data-injected-source":"enter-next",
                        className:"rounded-2xl bg-lime px-3.5 py-3",
                        children:[
                          (0,a.jsxs)("p",{
                            "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:233:19","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":233,"columnNumber":19,"endLine":235,"endColumn":23,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":233,"column":21}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"233","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"233","data-real-column":"19","data-injected-source":"enter-next",
                            className:"flex items-center gap-1.5 text-[12.5px] font-semibold",
                            children:[
                              (0,a.jsx)(s.n,{
                                "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:234:21","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":234,"columnNumber":21,"endLine":234,"endColumn":48,"elementType":"RiWallet3Line","tagName":"riwallet3line","attributes":[{"name":"size","hasValue":true,"line":234,"column":35}],"hasChildren":false,"parentElement":"p"}',"data-element-type":"RiWallet3Line","data-line-number":"234","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"234","data-real-column":"21","data-injected-source":"enter-next",
                                size:15
                              }),
                              " 薪資 ",
                              (0,r.z)(K),
                              " 已轉為可提領"
                            ]
                          }),
                          (0,a.jsxs)(t.default,{
                            "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:236:19","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":236,"columnNumber":19,"endLine":238,"endColumn":26,"elementType":"Link","tagName":"link","attributes":[{"name":"href","hasValue":true,"line":236,"column":24},{"name":"className","hasValue":true,"line":236,"column":42}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Link","data-line-number":"236","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"236","data-real-column":"19","data-injected-source":"enter-next",
                            href:"/me/wallet",
                            className:"mt-1 inline-flex items-center text-[11.5px] underline decoration-ink/30",
                            children:[
                              "前往錢包提領 ",
                              (0,a.jsx)(s.s,{
                                "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:237:28","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":237,"columnNumber":28,"endLine":237,"endColumn":59,"elementType":"RiArrowRightSLine","tagName":"riarrowrightsline","attributes":[{"name":"size","hasValue":true,"line":237,"column":46}],"hasChildren":false,"parentElement":"Link"}',"data-element-type":"RiArrowRightSLine","data-line-number":"237","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"237","data-real-column":"28","data-injected-source":"enter-next",
                                size:13
                              })
                            ]
                          })
                        ]
                      }):"disputed"===x.status?(0,a.jsxs)("div",{
                        "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:241:17","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":241,"columnNumber":17,"endLine":247,"endColumn":23,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":241,"column":21}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"241","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"241","data-real-column":"17","data-injected-source":"enter-next",
                        className:"rounded-2xl bg-flame/10 px-3.5 py-3 text-[11.5px] leading-relaxed",
                        children:[
                          (0,a.jsx)("p",{
                            "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:242:19","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":242,"columnNumber":19,"endLine":242,"endColumn":75,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":242,"column":21}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"242","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"242","data-real-column":"19","data-injected-source":"enter-next",
                            className:"font-semibold text-flame",
                            children:"工時有爭議，薪資暫停結算"
                          }),
                          (0,a.jsx)("p",{
                            "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:243:19","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":243,"columnNumber":19,"endLine":243,"endColumn":71,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":243,"column":21}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"243","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"243","data-real-column":"19","data-injected-source":"enter-next",
                            className:"mt-1 text-ink/[0.65]",
                            children:x.note
                          }),
                          (0,a.jsxs)(t.default,{
                            "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:244:19","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":244,"columnNumber":19,"endLine":246,"endColumn":26,"elementType":"Link","tagName":"link","attributes":[{"name":"href","hasValue":true,"line":244,"column":24},{"name":"className","hasValue":true,"line":244,"column":41}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Link","data-line-number":"244","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"244","data-real-column":"19","data-injected-source":"enter-next",
                            href:"/disputes",
                            className:"mt-1.5 inline-flex items-center underline decoration-ink/25",
                            children:[
                              "查看申訴進度 ",
                              (0,a.jsx)(s.s,{
                                "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:245:28","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":245,"columnNumber":28,"endLine":245,"endColumn":59,"elementType":"RiArrowRightSLine","tagName":"riarrowrightsline","attributes":[{"name":"size","hasValue":true,"line":245,"column":46}],"hasChildren":false,"parentElement":"Link"}',"data-element-type":"RiArrowRightSLine","data-line-number":"245","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"245","data-real-column":"28","data-injected-source":"enter-next",
                                size:13
                              })
                            ]
                          })
                        ]
                      }):(0,a.jsx)(r.K,{
                        "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:249:17","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":249,"columnNumber":17,"endLine":255,"endColumn":26,"elementType":"Button","tagName":"button","attributes":[{"name":"className","hasValue":true,"line":250,"column":18},{"name":"disabled","hasValue":true,"line":251,"column":18},{"name":"onClick","hasValue":true,"line":252,"column":18}],"hasChildren":true,"parentElement":null}',"data-element-type":"Button","data-line-number":"249","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"249","data-real-column":"17","data-injected-source":"enter-next",
                        className:"w-full",
                        disabled:x.workerConfirmedHours,
                        onClick:()=>u(x.id,"worker"),
                        children:x.workerConfirmedHours?"已確認，等待店家":`確認 ${x.hours} 小時`
                      })
                    ]
                  })
                ]
              }),
              (0,a.jsxs)("section",{
                "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:260:11","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":260,"columnNumber":11,"endLine":309,"endColumn":21,"elementType":"section","tagName":"section","attributes":[{"name":"className","hasValue":true,"line":260,"column":19},{"name":"aria-label","hasValue":true,"line":260,"column":36}],"hasChildren":true,"parentElement":null}',"data-element-type":"section","data-line-number":"260","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"260","data-real-column":"11","data-injected-source":"enter-next",
                className:"mt-4",
                "aria-label":"評價與回饋",
                children:[
                  (0,a.jsx)(r.Q,{
                    "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:261:13","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":261,"columnNumber":13,"endLine":261,"endColumn":33,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"section"}',"data-element-type":"Label","data-line-number":"261","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"261","data-real-column":"13","data-injected-source":"enter-next",
                    children:"評價與回饋"
                  }),
                  x.review?.submitted?(0,a.jsxs)(r.N,{
                    "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:263:15","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":263,"columnNumber":15,"endLine":297,"endColumn":22,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":263,"column":20}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"263","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"263","data-real-column":"15","data-injected-source":"enter-next",
                    className:"mt-2 p-4",
                    children:[
                      (0,a.jsxs)("div",{
                        "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:264:17","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":264,"columnNumber":17,"endLine":269,"endColumn":23,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":264,"column":21}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"264","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"264","data-real-column":"17","data-injected-source":"enter-next",
                        className:"flex items-center justify-between",
                        children:[
                          (0,a.jsx)("p",{
                            "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:265:19","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":265,"columnNumber":19,"endLine":265,"endColumn":73,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":265,"column":21}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"265","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"265","data-real-column":"19","data-injected-source":"enter-next",
                            className:"text-[12.5px] font-semibold",
                            children:"你給店家的評價"
                          }),
                          (0,a.jsxs)("span",{
                            "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:266:19","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":266,"columnNumber":19,"endLine":268,"endColumn":26,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":266,"column":24}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"266","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"266","data-real-column":"19","data-injected-source":"enter-next",
                            className:"flex items-center gap-0.5 text-[12px]",
                            children:[
                              (0,a.jsx)(s.F,{
                                "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:267:21","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":267,"columnNumber":21,"endLine":267,"endColumn":45,"elementType":"RiStarFill","tagName":"ristarfill","attributes":[{"name":"size","hasValue":true,"line":267,"column":32}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"RiStarFill","data-line-number":"267","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"267","data-real-column":"21","data-injected-source":"enter-next",
                                size:12
                              }),
                              " 4.8"
                            ]
                          })
                        ]
                      }),
                      (0,a.jsx)("div",{
                        "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:270:17","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":270,"columnNumber":17,"endLine":277,"endColumn":23,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":270,"column":21}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"270","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"270","data-real-column":"17","data-injected-source":"enter-next",
                        className:"mt-2 space-y-1 text-[11.5px] text-ink/[0.65]",
                        children:Object.entries(x.review.scores).map(([e,t])=>(0,a.jsxs)("div",{
                          "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:272:21","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":272,"columnNumber":21,"endLine":275,"endColumn":27,"elementType":"div","tagName":"div","attributes":[{"name":"key","hasValue":true,"line":272,"column":25},{"name":"className","hasValue":true,"line":272,"column":35}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"272","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"272","data-real-column":"21","data-injected-source":"enter-next",
                          className:"flex justify-between",
                          children:[
                            (0,a.jsx)("span",{
                              "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:273:23","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":273,"columnNumber":23,"endLine":273,"endColumn":41,"elementType":"span","tagName":"span","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"273","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"273","data-real-column":"23","data-injected-source":"enter-next",
                              children:e
                            }),
                            (0,a.jsxs)("span",{
                              "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:274:23","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":274,"columnNumber":23,"endLine":274,"endColumn":69,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":274,"column":28}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"274","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"274","data-real-column":"23","data-injected-source":"enter-next",
                              className:"font-mono",
                              children:[t," / 5"]
                            })
                          ]
                        },e))
                      }),
                      x.review.note?(0,a.jsxs)("p",{
                        "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:278:38","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":278,"columnNumber":38,"endLine":278,"endColumn":111,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":278,"column":40}],"hasChildren":true,"parentElement":null}',"data-element-type":"p","data-line-number":"278","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"278","data-real-column":"38","data-injected-source":"enter-next",
                        className:"mt-2 text-[11px] text-ink/[0.55]",
                        children:["「",x.review.note,"」"]
                      }):null,
                      (0,a.jsx)(r.V,{
                        "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:279:17","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":279,"columnNumber":17,"endLine":279,"endColumn":45,"elementType":"Divider","tagName":"divider","attributes":[{"name":"className","hasValue":true,"line":279,"column":25}],"hasChildren":false,"parentElement":"Card"}',"data-element-type":"Divider","data-line-number":"279","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"279","data-real-column":"17","data-injected-source":"enter-next",
                        className:"my-3"
                      }),
                      (0,a.jsx)("p",{
                        "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:280:17","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":280,"columnNumber":17,"endLine":280,"endColumn":71,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":280,"column":19}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"280","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"280","data-real-column":"17","data-injected-source":"enter-next",
                        className:"text-[12.5px] font-semibold",
                        children:"店家給你的回饋"
                      }),
                      (0,a.jsx)("div",{
                        "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:281:17","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":281,"columnNumber":17,"endLine":292,"endColumn":23,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":281,"column":21}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"281","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"281","data-real-column":"17","data-injected-source":"enter-next",
                        className:"mt-2 grid grid-cols-3 gap-2 text-center",
                        children:[["準時",x.review.feedback.punctuality],["熟練",x.review.feedback.skill],["合作",x.review.feedback.teamwork]].map(([e,t])=>(0,a.jsxs)("div",{
                          "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:287:21","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":287,"columnNumber":21,"endLine":290,"endColumn":27,"elementType":"div","tagName":"div","attributes":[{"name":"key","hasValue":true,"line":287,"column":25},{"name":"className","hasValue":true,"line":287,"column":47}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"287","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"287","data-real-column":"21","data-injected-source":"enter-next",
                          className:"rounded-xl bg-secondary/70 px-2 py-2",
                          children:[
                            (0,a.jsxs)("p",{
                              "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:288:23","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":288,"columnNumber":23,"endLine":288,"endColumn":83,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":288,"column":25}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"288","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"288","data-real-column":"23","data-injected-source":"enter-next",
                              className:"font-mono text-[13px] font-bold",
                              children:[t,"/5"]
                            }),
                            (0,a.jsx)("p",{
                              "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:289:23","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":289,"columnNumber":23,"endLine":289,"endColumn":73,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":289,"column":25}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"289","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"289","data-real-column":"23","data-injected-source":"enter-next",
                              className:"text-[10px] text-ink/65",
                              children:e
                            })
                          ]
                        },e))
                      }),
                      (0,a.jsxs)("p",{
                        "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:293:17","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":293,"columnNumber":17,"endLine":296,"endColumn":21,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":293,"column":19}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"293","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"293","data-real-column":"17","data-injected-source":"enter-next",
                        className:"mt-2 text-[11px] leading-relaxed text-ink/[0.55]",
                        children:[
                          "「",
                          x.review.feedback.note,
                          "」",
                          x.review.feedback.inviteAgain?(0,a.jsx)("span",{
                            "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:295:56","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":295,"columnNumber":56,"endLine":295,"endColumn":113,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":295,"column":61}],"hasChildren":true,"parentElement":null}',"data-element-type":"span","data-line-number":"295","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"295","data-real-column":"56","data-injected-source":"enter-next",
                            className:"ml-1 font-medium text-ink",
                            children:"願意再次邀請"
                          }):null
                        ]
                      })
                    ]
                  }):(0,a.jsxs)(r.N,{
                    "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:299:15","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":299,"columnNumber":15,"endLine":307,"endColumn":22,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":299,"column":20}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"299","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"299","data-real-column":"15","data-injected-source":"enter-next",
                    className:"mt-2 p-4",
                    children:[
                      (0,a.jsx)("p",{
                        "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:300:17","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":300,"columnNumber":17,"endLine":300,"endColumn":78,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":300,"column":19}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"300","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"300","data-real-column":"17","data-injected-source":"enter-next",
                        className:"text-[12.5px] font-semibold",
                        children:"這個班已經完成，留下評價吧。"
                      }),
                      (0,a.jsx)("p",{
                        "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:301:17","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":301,"columnNumber":17,"endLine":303,"endColumn":21,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":301,"column":19}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"301","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"301","data-real-column":"17","data-injected-source":"enter-next",
                        className:"mt-1 text-[11.5px] leading-relaxed text-ink/[0.55]",
                        children:"五個面向各一顆星到五顆星，送出後可以看到店家給你的回饋。"
                      }),
                      (0,a.jsx)(r.K,{
                        "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:304:17","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":304,"columnNumber":17,"endLine":306,"endColumn":26,"elementType":"Button","tagName":"button","attributes":[{"name":"className","hasValue":true,"line":304,"column":24},{"name":"onClick","hasValue":true,"line":304,"column":50}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"Button","data-line-number":"304","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"304","data-real-column":"17","data-injected-source":"enter-next",
                        className:"mt-2.5 w-full",
                        onClick:()=>T(!0),
                        children:"評價店家"
                      })
                    ]
                  })
                ]
              })
            ]
          }):null,
          "disputed"===x.status?(0,a.jsxs)(r.N,{
            "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:314:9","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":314,"columnNumber":9,"endLine":322,"endColumn":16,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":314,"column":14}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"314","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"314","data-real-column":"9","data-injected-source":"enter-next",
            className:"mt-3 border-flame/30 bg-flame/[0.08] p-4",
            children:[
              (0,a.jsxs)("p",{
                "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:315:11","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":315,"columnNumber":11,"endLine":317,"endColumn":15,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":315,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"315","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"315","data-real-column":"11","data-injected-source":"enter-next",
                className:"flex items-center gap-1.5 text-[12.5px] font-semibold text-flame",
                children:[
                  (0,a.jsx)(s.w,{
                    "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:316:13","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":316,"columnNumber":13,"endLine":316,"endColumn":38,"elementType":"RiAlertLine","tagName":"rialertline","attributes":[{"name":"size","hasValue":true,"line":316,"column":25}],"hasChildren":false,"parentElement":"p"}',"data-element-type":"RiAlertLine","data-line-number":"316","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"316","data-real-column":"13","data-injected-source":"enter-next",
                    size:15
                  }),
                  " 這個班次有爭議"
                ]
              }),
              (0,a.jsx)("p",{
                "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:318:11","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":318,"columnNumber":11,"endLine":318,"endColumn":93,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":318,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"318","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"318","data-real-column":"11","data-injected-source":"enter-next",
                className:"mt-1 text-[11.5px] leading-relaxed text-ink/[0.65]",
                children:x.note
              }),
              (0,a.jsx)(r.K,{
                "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:319:11","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":319,"columnNumber":11,"endLine":321,"endColumn":20,"elementType":"Button","tagName":"button","attributes":[{"name":"variant","hasValue":true,"line":319,"column":18},{"name":"size","hasValue":true,"line":319,"column":36},{"name":"className","hasValue":true,"line":319,"column":46},{"name":"href","hasValue":true,"line":319,"column":63}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"Button","data-line-number":"319","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"319","data-real-column":"11","data-injected-source":"enter-next",
                variant:"outline",
                size:"sm",
                className:"mt-2",
                href:"/disputes",
                children:"查看申訴流程"
              })
            ]
          }):null,
          "cancelled"===x.status?(0,a.jsxs)(r.N,{
            "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:326:9","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":326,"columnNumber":9,"endLine":329,"endColumn":16,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":326,"column":14}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"326","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"326","data-real-column":"9","data-injected-source":"enter-next",
            className:"mt-3 p-4",
            children:[
              (0,a.jsx)("p",{
                "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:327:11","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":327,"columnNumber":11,"endLine":327,"endColumn":64,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":327,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"327","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"327","data-real-column":"11","data-injected-source":"enter-next",
                className:"text-[12.5px] font-semibold",
                children:"已取消的班次"
              }),
              (0,a.jsx)("p",{
                "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:328:11","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":328,"columnNumber":11,"endLine":328,"endColumn":89,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":328,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"328","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"328","data-real-column":"11","data-injected-source":"enter-next",
                className:"mt-1 text-[11.5px] leading-relaxed text-ink/60",
                children:x.note
              })
            ]
          }):null,
          (0,a.jsxs)(r.N,{
            "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:332:7","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":332,"columnNumber":7,"endLine":341,"endColumn":14,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":332,"column":12}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Card","data-line-number":"332","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"332","data-real-column":"7","data-injected-source":"enter-next",
            className:"mt-4 p-4",
            children:[
              (0,a.jsx)(r.Q,{
                "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:333:9","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":333,"columnNumber":9,"endLine":333,"endColumn":28,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"Label","data-line-number":"333","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"333","data-real-column":"9","data-injected-source":"enter-next",
                children:"班次資訊"
              }),
              (0,a.jsxs)("div",{
                "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:334:9","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":334,"columnNumber":9,"endLine":339,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":334,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"334","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"334","data-real-column":"9","data-injected-source":"enter-next",
                className:"mt-2 space-y-1.5 text-[11.5px] text-ink/[0.65]",
                children:[
                  (0,a.jsxs)("p",{
                    "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:335:11","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":335,"columnNumber":11,"endLine":335,"endColumn":154,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":335,"column":13}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"335","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"335","data-real-column":"11","data-injected-source":"enter-next",
                    className:"flex gap-2",
                    children:[
                      (0,a.jsx)(s.c,{
                        "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:335:37","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":335,"columnNumber":37,"endLine":335,"endColumn":89,"elementType":"RiTimeLine","tagName":"ritimeline","attributes":[{"name":"size","hasValue":true,"line":335,"column":48},{"name":"className","hasValue":true,"line":335,"column":58}],"hasChildren":false,"parentElement":"p"}',"data-element-type":"RiTimeLine","data-line-number":"335","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"335","data-real-column":"37","data-injected-source":"enter-next",
                        size:13,
                        className:"mt-0.5 shrink-0"
                      }),
                      x.dateLabel,
                      " ",
                      x.start,
                      "–",
                      x.end,
                      "（",
                      x.hours,
                      " 小時）"
                    ]
                  }),
                  (0,a.jsxs)("p",{
                    "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:336:11","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":336,"columnNumber":11,"endLine":336,"endColumn":112,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":336,"column":13}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"336","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"336","data-real-column":"11","data-injected-source":"enter-next",
                    className:"flex gap-2",
                    children:[
                      (0,a.jsx)(s.V,{
                        "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:336:37","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":336,"columnNumber":37,"endLine":336,"endColumn":92,"elementType":"RiMapPin2Line","tagName":"rimappin2line","attributes":[{"name":"size","hasValue":true,"line":336,"column":51},{"name":"className","hasValue":true,"line":336,"column":61}],"hasChildren":false,"parentElement":"p"}',"data-element-type":"RiMapPin2Line","data-line-number":"336","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"336","data-real-column":"37","data-injected-source":"enter-next",
                        size:13,
                        className:"mt-0.5 shrink-0"
                      }),
                      x.location
                    ]
                  }),
                  (0,a.jsxs)("p",{
                    "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:337:11","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":337,"columnNumber":11,"endLine":337,"endColumn":136,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":337,"column":13}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"337","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"337","data-real-column":"11","data-injected-source":"enter-next",
                    className:"flex gap-2",
                    children:[
                      (0,a.jsx)(s.q,{
                        "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:337:37","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":337,"columnNumber":37,"endLine":337,"endColumn":90,"elementType":"RiUser3Line","tagName":"riuser3line","attributes":[{"name":"size","hasValue":true,"line":337,"column":49},{"name":"className","hasValue":true,"line":337,"column":59}],"hasChildren":false,"parentElement":"p"}',"data-element-type":"RiUser3Line","data-line-number":"337","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"337","data-real-column":"37","data-injected-source":"enter-next",
                        size:13,
                        className:"mt-0.5 shrink-0"
                      }),
                      x.contactName,
                      " · ",
                      x.contactPhone
                    ]
                  }),
                  (0,a.jsxs)("p",{
                    "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:338:11","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":338,"columnNumber":11,"endLine":338,"endColumn":126,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":338,"column":13}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"338","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"338","data-real-column":"11","data-injected-source":"enter-next",
                    className:"flex gap-2",
                    children:[
                      (0,a.jsx)(s.z,{
                        "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:338:37","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":338,"columnNumber":37,"endLine":338,"endColumn":96,"elementType":"RiShieldCheckLine","tagName":"rishieldcheckline","attributes":[{"name":"size","hasValue":true,"line":338,"column":55},{"name":"className","hasValue":true,"line":338,"column":65}],"hasChildren":false,"parentElement":"p"}',"data-element-type":"RiShieldCheckLine","data-line-number":"338","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"338","data-real-column":"37","data-injected-source":"enter-next",
                        size:13,
                        className:"mt-0.5 shrink-0"
                      }),
                      "保障：",
                      x.insuranceStatus
                    ]
                  })
                ]
              }),
              (0,a.jsx)("p",{
                "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:340:9","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":340,"columnNumber":9,"endLine":340,"endColumn":127,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":340,"column":11}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"340","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"340","data-real-column":"9","data-injected-source":"enter-next",
                className:"mt-2 rounded-2xl bg-secondary/60 px-3 py-2 text-[11px] leading-relaxed text-ink/[0.55]",
                children:x.note
              })
            ]
          }),
          (0,a.jsx)(r.j,{
            "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:343:7","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":343,"columnNumber":7,"endLine":461,"endColumn":15,"elementType":"Sheet","tagName":"sheet","attributes":[{"name":"open","hasValue":true,"line":344,"column":8},{"name":"onClose","hasValue":true,"line":345,"column":8},{"name":"title","hasValue":true,"line":346,"column":8}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Sheet","data-line-number":"343","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"343","data-real-column":"7","data-injected-source":"enter-next",
            open:b,
            onClose:()=>C(!1),
            title:"success"===y?"完成打卡":"checkIn"===f?"掃描報到 QR":"掃描下工 QR",
            children:"scan"===y?(0,a.jsxs)("div",{
              "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:349:11","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":349,"columnNumber":11,"endLine":424,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":349,"column":15}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"349","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"349","data-real-column":"11","data-injected-source":"enter-next",
              className:"space-y-3",
              children:[
                (0,a.jsxs)("div",{
                  "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:350:13","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":350,"columnNumber":13,"endLine":360,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":350,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"350","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"350","data-real-column":"13","data-injected-source":"enter-next",
                  className:"relative flex h-[220px] flex-col items-center justify-center overflow-hidden rounded-[24px] bg-ink text-paper",
                  children:[
                    (0,a.jsxs)("div",{
                      "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:351:15","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":351,"columnNumber":15,"endLine":357,"endColumn":21,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":351,"column":19}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"351","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"351","data-real-column":"15","data-injected-source":"enter-next",
                      className:"relative size-[150px] rounded-2xl border-2 border-lime/70",
                      children:[
                        (0,a.jsx)("span",{
                          "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:352:17","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":352,"columnNumber":17,"endLine":352,"endColumn":96,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":352,"column":22}],"hasChildren":false,"parentElement":"div"}',"data-element-type":"span","data-line-number":"352","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"352","data-real-column":"17","data-injected-source":"enter-next",
                          className:"absolute left-2 right-2 top-1/2 h-px animate-pulse bg-lime"
                        }),
                        (0,a.jsx)("span",{
                          "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:353:17","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":353,"columnNumber":17,"endLine":353,"endColumn":119,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":353,"column":22}],"hasChildren":false,"parentElement":"div"}',"data-element-type":"span","data-line-number":"353","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"353","data-real-column":"17","data-injected-source":"enter-next",
                          className:"absolute -left-px -top-px size-5 rounded-tl-2xl border-l-2 border-t-2 border-lime"
                        }),
                        (0,a.jsx)("span",{
                          "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:354:17","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":354,"columnNumber":17,"endLine":354,"endColumn":120,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":354,"column":22}],"hasChildren":false,"parentElement":"div"}',"data-element-type":"span","data-line-number":"354","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"354","data-real-column":"17","data-injected-source":"enter-next",
                          className:"absolute -right-px -top-px size-5 rounded-tr-2xl border-r-2 border-t-2 border-lime"
                        }),
                        (0,a.jsx)("span",{
                          "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:355:17","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":355,"columnNumber":17,"endLine":355,"endColumn":122,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":355,"column":22}],"hasChildren":false,"parentElement":"div"}',"data-element-type":"span","data-line-number":"355","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"355","data-real-column":"17","data-injected-source":"enter-next",
                          className:"absolute -bottom-px -left-px size-5 rounded-bl-2xl border-b-2 border-l-2 border-lime"
                        }),
                        (0,a.jsx)("span",{
                          "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:356:17","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":356,"columnNumber":17,"endLine":356,"endColumn":123,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":356,"column":22}],"hasChildren":false,"parentElement":"div"}',"data-element-type":"span","data-line-number":"356","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"356","data-real-column":"17","data-injected-source":"enter-next",
                          className:"absolute -bottom-px -right-px size-5 rounded-br-2xl border-b-2 border-r-2 border-lime"
                        })
                      ]
                    }),
                    (0,a.jsx)("p",{
                      "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:358:15","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":358,"columnNumber":15,"endLine":358,"endColumn":77,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":358,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"358","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"358","data-real-column":"15","data-injected-source":"enter-next",
                      className:"mt-3 text-[12px] text-paper/70",
                      children:"對準店家的當日動態 QR"
                    }),
                    (0,a.jsx)("p",{
                      "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:359:15","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":359,"columnNumber":15,"endLine":359,"endColumn":110,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":359,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"359","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"359","data-real-column":"15","data-injected-source":"enter-next",
                      className:"font-mono text-[9px] uppercase tracking-[0.18em] text-paper/[0.35]",
                      children:"示範：不會開啟相機"
                    })
                  ]
                }),
                (0,a.jsxs)(r.K,{
                  "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:361:13","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":361,"columnNumber":13,"endLine":367,"endColumn":22,"elementType":"Button","tagName":"button","attributes":[{"name":"className","hasValue":true,"line":361,"column":20},{"name":"onClick","hasValue":true,"line":361,"column":39}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"361","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"361","data-real-column":"13","data-injected-source":"enter-next",
                  className:"w-full",
                  onClick:()=>{
                    "checkIn"===f?d(x.id):o(x.id),j("success")
                  },
                  children:[
                    (0,a.jsx)(s.O,{
                      "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:366:15","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":366,"columnNumber":15,"endLine":366,"endColumn":42,"elementType":"RiQrScan2Line","tagName":"riqrscan2line","attributes":[{"name":"size","hasValue":true,"line":366,"column":29}],"hasChildren":false,"parentElement":"Button"}',"data-element-type":"RiQrScan2Line","data-line-number":"366","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"366","data-real-column":"15","data-injected-source":"enter-next",
                      size:16
                    }),
                    " 示範掃描成功"
                  ]
                }),
                (0,a.jsx)(r.K,{
                  "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:368:13","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":368,"columnNumber":13,"endLine":370,"endColumn":22,"elementType":"Button","tagName":"button","attributes":[{"name":"variant","hasValue":true,"line":368,"column":20},{"name":"className","hasValue":true,"line":368,"column":38},{"name":"onClick","hasValue":true,"line":368,"column":57}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"368","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"368","data-real-column":"13","data-injected-source":"enter-next",
                  variant:"outline",
                  className:"w-full",
                  onClick:()=>g("choose"),
                  children:"無法報到？回報異常"
                }),
                k?(0,a.jsxs)("div",{
                  "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:372:15","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":372,"columnNumber":15,"endLine":418,"endColumn":21,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":372,"column":19}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"372","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"372","data-real-column":"15","data-injected-source":"enter-next",
                  className:"space-y-2 rounded-2xl border border-ink/[0.12] p-3",
                  children:[
                    (0,a.jsx)("p",{
                      "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:373:17","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":373,"columnNumber":17,"endLine":373,"endColumn":69,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":373,"column":19}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"373","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"373","data-real-column":"17","data-injected-source":"enter-next",
                      className:"text-[11.5px] font-medium",
                      children:"是哪一種狀況？"
                    }),
                    [{key:"qr",label:"QR Code 無法掃描"},{key:"gps",label:"定位異常"},{key:"noqr",label:"店家未提供 QR Code"},{key:"other",label:"其他現場異常"}].map(e=>(0,a.jsxs)("button",{
                      "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:380:19","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":380,"columnNumber":19,"endLine":391,"endColumn":28,"elementType":"button","tagName":"button","attributes":[{"name":"key","hasValue":true,"line":381,"column":20},{"name":"type","hasValue":true,"line":382,"column":20},{"name":"onClick","hasValue":true,"line":383,"column":20},{"name":"className","hasValue":true,"line":384,"column":20}],"hasChildren":true,"parentElement":null}',"data-element-type":"button","data-line-number":"380","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"380","data-real-column":"19","data-injected-source":"enter-next",
                      type:"button",
                      onClick:()=>g(e.key),
                      className:(0,c.f)("flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left text-[12px]",k===e.key?"border-ink bg-lime/40":"border-ink/[0.15]"),
                      children:[
                        e.label,
                        k===e.key?(0,a.jsx)(s.D,{
                          "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:390:48","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":390,"columnNumber":48,"endLine":390,"endColumn":73,"elementType":"RiCheckLine","tagName":"richeckline","attributes":[{"name":"size","hasValue":true,"line":390,"column":60}],"hasChildren":false,"parentElement":null}',"data-element-type":"RiCheckLine","data-line-number":"390","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"390","data-real-column":"48","data-injected-source":"enter-next",
                          size:14
                        }):(0,a.jsx)(s.s,{
                          "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:390:76","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":390,"columnNumber":76,"endLine":390,"endColumn":131,"elementType":"RiArrowRightSLine","tagName":"riarrowrightsline","attributes":[{"name":"size","hasValue":true,"line":390,"column":94},{"name":"className","hasValue":true,"line":390,"column":104}],"hasChildren":false,"parentElement":null}',"data-element-type":"RiArrowRightSLine","data-line-number":"390","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"390","data-real-column":"76","data-injected-source":"enter-next",
                          size:14,
                          className:"text-ink/65"
                        })
                      ]
                    },e.key)),
                    "choose"!==k?(0,a.jsxs)(a.Fragment,{
                      children:[
                        (0,a.jsx)("div",{
                          "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:395:21","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":395,"columnNumber":21,"endLine":403,"endColumn":27,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":395,"column":25}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"395","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"395","data-real-column":"21","data-injected-source":"enter-next",
                          className:"rounded-xl bg-secondary/70 px-3 py-2 text-[11px] leading-relaxed text-ink/60",
                          children:"gps"===k?"請走到店門口再試一次；仍失敗時，系統會改用時間與店家確認紀錄。":"noqr"===k?"請聯絡店家確認報到方式，並保留對話截圖。":"qr"===k?"請確認鏡頭清潔與光線，或請店家重新產生 QR。":"請描述現場狀況，平台會保留時間與位置紀錄。"
                        }),
                        (0,a.jsx)(r.K,{
                          "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:404:21","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":404,"columnNumber":21,"endLine":415,"endColumn":30,"elementType":"Button","tagName":"button","attributes":[{"name":"variant","hasValue":true,"line":405,"column":22},{"name":"className","hasValue":true,"line":406,"column":22},{"name":"onClick","hasValue":true,"line":407,"column":22}],"hasChildren":true,"parentElement":null}',"data-element-type":"Button","data-line-number":"404","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"404","data-real-column":"21","data-injected-source":"enter-next",
                          variant:"ink",
                          className:"w-full",
                          onClick:()=>{
                            h(x.id,{note:"已回報無法報到（示範），保留時間、位置與訊息紀錄，等待店家與平台確認。"}),j("failed")
                          },
                          children:"回報異常並保留證據"
                        })
                      ]
                    }):null
                  ]
                }):(0,a.jsx)("p",{
                  "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:420:15","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":420,"columnNumber":15,"endLine":422,"endColumn":19,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":420,"column":17}],"hasChildren":true,"parentElement":null}',"data-element-type":"p","data-line-number":"420","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"420","data-real-column":"15","data-injected-source":"enter-next",
                  className:"text-center text-[10.5px] leading-relaxed text-ink/60",
                  children:"無法報到時請先回報，不要直接離開。紀錄會用於後續的未到判定。"
                })
              ]
            }):"success"===y?(0,a.jsxs)("div",{
              "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:426:11","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":426,"columnNumber":11,"endLine":444,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":426,"column":15}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"426","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"426","data-real-column":"11","data-injected-source":"enter-next",
              className:"space-y-3",
              children:[
                (0,a.jsxs)("div",{
                  "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:427:13","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":427,"columnNumber":13,"endLine":439,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":427,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"427","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"427","data-real-column":"13","data-injected-source":"enter-next",
                  className:"rounded-[24px] bg-lime px-4 py-5 text-center",
                  children:[
                    (0,a.jsx)("span",{
                      "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:428:15","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":428,"columnNumber":15,"endLine":430,"endColumn":22,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":428,"column":20}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"428","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"428","data-real-column":"15","data-injected-source":"enter-next",
                      className:"mx-auto flex size-12 items-center justify-center rounded-full bg-ink text-lime",
                      children:(0,a.jsx)(s.D,{
                        "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:429:17","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":429,"columnNumber":17,"endLine":429,"endColumn":42,"elementType":"RiCheckLine","tagName":"richeckline","attributes":[{"name":"size","hasValue":true,"line":429,"column":29}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"RiCheckLine","data-line-number":"429","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"429","data-real-column":"17","data-injected-source":"enter-next",
                        size:24
                      })
                    }),
                    (0,a.jsx)("p",{
                      "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:431:15","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":431,"columnNumber":15,"endLine":433,"endColumn":19,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":431,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"431","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"431","data-real-column":"15","data-injected-source":"enter-next",
                      className:"mt-3 text-[17px] font-bold",
                      children:"checkIn"===f?"報到成功，18:04 開始計算":"下工打卡完成"
                    }),
                    (0,a.jsx)("p",{
                      "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:434:15","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":434,"columnNumber":15,"endLine":438,"endColumn":19,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":434,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"434","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"434","data-real-column":"15","data-injected-source":"enter-next",
                      className:"mt-1 text-[11.5px] text-ink/[0.65]",
                      children:"checkIn"===f?"已記錄時間與位置。離開前記得確認下工方式。":"已送出工時，等待店家確認後薪資會轉為可提領。"
                    })
                  ]
                }),
                (0,a.jsx)(r.K,{
                  "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:440:13","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":440,"columnNumber":13,"endLine":442,"endColumn":22,"elementType":"Button","tagName":"button","attributes":[{"name":"className","hasValue":true,"line":440,"column":20},{"name":"onClick","hasValue":true,"line":440,"column":39}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"440","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"440","data-real-column":"13","data-injected-source":"enter-next",
                  className:"w-full",
                  onClick:()=>C(!1),
                  children:"回到班次"
                }),
                (0,a.jsx)("p",{
                  "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:443:13","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":443,"columnNumber":13,"endLine":443,"endColumn":97,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":443,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"443","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"443","data-real-column":"13","data-injected-source":"enter-next",
                  className:"text-center text-[10px] text-ink/60",
                  children:(0,a.jsx)(r.R,{
                    "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:443:64","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":443,"columnNumber":64,"endLine":443,"endColumn":93,"elementType":"DemoBadge","tagName":"demobadge","attributes":[],"hasChildren":true,"parentElement":"p"}',"data-element-type":"DemoBadge","data-line-number":"443","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"443","data-real-column":"64","data-injected-source":"enter-next",
                    children:"示範打卡紀錄"
                  })
                })
              ]
            }):(0,a.jsxs)("div",{
              "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:446:11","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":446,"columnNumber":11,"endLine":459,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":446,"column":15}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"446","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"446","data-real-column":"11","data-injected-source":"enter-next",
              className:"space-y-3",
              children:[
                (0,a.jsxs)("div",{
                  "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:447:13","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":447,"columnNumber":13,"endLine":454,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":447,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"447","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"447","data-real-column":"13","data-injected-source":"enter-next",
                  className:"rounded-[24px] border border-flame/30 bg-flame/[0.08] px-4 py-4",
                  children:[
                    (0,a.jsxs)("p",{
                      "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:448:15","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":448,"columnNumber":15,"endLine":450,"endColumn":19,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":448,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"448","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"448","data-real-column":"15","data-injected-source":"enter-next",
                      className:"flex items-center gap-1.5 text-[13px] font-semibold text-flame",
                      children:[
                        (0,a.jsx)(s.w,{
                          "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:449:17","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":449,"columnNumber":17,"endLine":449,"endColumn":42,"elementType":"RiAlertLine","tagName":"rialertline","attributes":[{"name":"size","hasValue":true,"line":449,"column":29}],"hasChildren":false,"parentElement":"p"}',"data-element-type":"RiAlertLine","data-line-number":"449","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"449","data-real-column":"17","data-injected-source":"enter-next",
                          size:16
                        }),
                        " 已回報，紀錄已保留"
                      ]
                    }),
                    (0,a.jsx)("p",{
                      "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:451:15","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":451,"columnNumber":15,"endLine":453,"endColumn":19,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":451,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"451","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"451","data-real-column":"15","data-injected-source":"enter-next",
                      className:"mt-1.5 text-[11.5px] leading-relaxed text-ink/[0.65]",
                      children:"平台會比對 QR、時間、定位與訊息紀錄，並通知店家。若被回報未到，你可以在 48 小時內提出申訴。"
                    })
                  ]
                }),
                (0,a.jsx)(r.K,{
                  "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:455:13","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":455,"columnNumber":13,"endLine":455,"endColumn":104,"elementType":"Button","tagName":"button","attributes":[{"name":"variant","hasValue":true,"line":455,"column":20},{"name":"className","hasValue":true,"line":455,"column":38},{"name":"onClick","hasValue":true,"line":455,"column":57}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"455","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"455","data-real-column":"13","data-injected-source":"enter-next",
                  variant:"outline",
                  className:"w-full",
                  onClick:()=>C(!1),
                  children:"關閉"
                }),
                (0,a.jsxs)(r.K,{
                  "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:456:13","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":456,"columnNumber":13,"endLine":458,"endColumn":22,"elementType":"Button","tagName":"button","attributes":[{"name":"variant","hasValue":true,"line":456,"column":20},{"name":"className","hasValue":true,"line":456,"column":36},{"name":"href","hasValue":true,"line":456,"column":55}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"456","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"456","data-real-column":"13","data-injected-source":"enter-next",
                  variant:"ghost",
                  className:"w-full",
                  href:"/disputes",
                  children:[
                    "查看爭議與申訴 ",
                    (0,a.jsx)(s.s,{
                      "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:457:23","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":457,"columnNumber":23,"endLine":457,"endColumn":54,"elementType":"RiArrowRightSLine","tagName":"riarrowrightsline","attributes":[{"name":"size","hasValue":true,"line":457,"column":41}],"hasChildren":false,"parentElement":"Button"}',"data-element-type":"RiArrowRightSLine","data-line-number":"457","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"457","data-real-column":"23","data-injected-source":"enter-next",
                      size:14
                    })
                  ]
                })
              ]
            })
          }),
          (0,a.jsx)(r.j,{
            "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:463:7","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":463,"columnNumber":7,"endLine":499,"endColumn":15,"elementType":"Sheet","tagName":"sheet","attributes":[{"name":"open","hasValue":true,"line":464,"column":8},{"name":"onClose","hasValue":true,"line":465,"column":8},{"name":"title","hasValue":true,"line":466,"column":8},{"name":"footer","hasValue":true,"line":467,"column":8}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Sheet","data-line-number":"463","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"463","data-real-column":"7","data-injected-source":"enter-next",
            open:v,
            onClose:()=>L(!1),
            title:S?"接近上工時間取消":"取消班次",
            footer:(0,a.jsxs)("div",{
              "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:468:11","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":468,"columnNumber":11,"endLine":485,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":468,"column":15}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"468","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"468","data-real-column":"11","data-injected-source":"enter-next",
              className:"flex gap-2",
              children:[
                (0,a.jsx)(r.K,{
                  "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:469:13","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":469,"columnNumber":13,"endLine":469,"endColumn":108,"elementType":"Button","tagName":"button","attributes":[{"name":"variant","hasValue":true,"line":469,"column":20},{"name":"className","hasValue":true,"line":469,"column":38},{"name":"onClick","hasValue":true,"line":469,"column":57}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"469","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"469","data-real-column":"13","data-injected-source":"enter-next",
                  variant:"outline",
                  className:"flex-1",
                  onClick:()=>L(!1),
                  children:"保留班次"
                }),
                (0,a.jsx)(r.K,{
                  "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:470:13","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":470,"columnNumber":13,"endLine":484,"endColumn":22,"elementType":"Button","tagName":"button","attributes":[{"name":"variant","hasValue":true,"line":471,"column":14},{"name":"className","hasValue":true,"line":472,"column":14},{"name":"onClick","hasValue":true,"line":473,"column":14}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"470","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"470","data-real-column":"13","data-injected-source":"enter-next",
                  variant:"danger",
                  className:"flex-1",
                  onClick:()=>{
                    h(x.id,{status:"cancelled",note:S?"你在接近上工時間取消，已通知店家。留下紀錄，不公開扣分。":"你在班前 24 小時以上取消，留下紀錄，不公開扣分。"}),L(!1)
                  },
                  children:"確認取消"
                })
              ]
            }),
            children:(0,a.jsxs)("div",{
              "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:488:9","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":488,"columnNumber":9,"endLine":498,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":488,"column":13}],"hasChildren":true,"parentElement":"Sheet"}',"data-element-type":"div","data-line-number":"488","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"488","data-real-column":"9","data-injected-source":"enter-next",
              className:"space-y-2.5 text-[12px] leading-relaxed text-ink/70",
              children:[
                (0,a.jsx)("p",{
                  "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:489:11","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":489,"columnNumber":11,"endLine":489,"endColumn":81,"elementType":"p","tagName":"p","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"489","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"489","data-real-column":"11","data-injected-source":"enter-next",
                  children:S?"這個班再過幾個小時就要開始，店家可能來不及補人。":"距離上工還有時間，店家仍有機會找到替補。"
                }),
                (0,a.jsxs)("div",{
                  "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:490:11","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":490,"columnNumber":11,"endLine":497,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":490,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"490","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"490","data-real-column":"11","data-injected-source":"enter-next",
                  className:"rounded-2xl bg-secondary/70 px-3.5 py-3",
                  children:[
                    (0,a.jsx)("p",{
                      "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:491:13","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":491,"columnNumber":13,"endLine":491,"endColumn":50,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":491,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"491","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"491","data-real-column":"13","data-injected-source":"enter-next",
                      className:"font-medium",
                      children:"會發生什麼事"
                    }),
                    (0,a.jsxs)("ul",{
                      "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:492:13","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":492,"columnNumber":13,"endLine":496,"endColumn":18,"elementType":"ul","tagName":"ul","attributes":[{"name":"className","hasValue":true,"line":492,"column":16}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"ul","data-line-number":"492","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"492","data-real-column":"13","data-injected-source":"enter-next",
                      className:"mt-1.5 space-y-1 text-[11.5px] text-ink/60",
                      children:[
                        (0,a.jsx)("li",{
                          "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:493:15","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":493,"columnNumber":15,"endLine":493,"endColumn":43,"elementType":"li","tagName":"li","attributes":[],"hasChildren":true,"parentElement":"ul"}',"data-element-type":"li","data-line-number":"493","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"493","data-real-column":"15","data-injected-source":"enter-next",
                          children:"· 班次移出「待上工」，狀態改為已取消"
                        }),
                        (0,a.jsx)("li",{
                          "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:494:15","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":494,"columnNumber":15,"endLine":494,"endColumn":33,"elementType":"li","tagName":"li","attributes":[],"hasChildren":true,"parentElement":"ul"}',"data-element-type":"li","data-line-number":"494","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"494","data-real-column":"15","data-injected-source":"enter-next",
                          children:"· 店家會收到通知"
                        }),
                        (0,a.jsxs)("li",{
                          "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:495:15","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":495,"columnNumber":15,"endLine":495,"endColumn":75,"elementType":"li","tagName":"li","attributes":[],"hasChildren":true,"parentElement":"ul"}',"data-element-type":"li","data-line-number":"495","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"495","data-real-column":"15","data-injected-source":"enter-next",
                          children:["· ",S?"留下紀錄，可能影響短期邀請排序":"早期取消只留下紀錄，不公開扣分"]
                        })
                      ]
                    })
                  ]
                })
              ]
            })
          }),
          (0,a.jsxs)(r.j,{
            "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:501:7","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":501,"columnNumber":7,"endLine":549,"endColumn":15,"elementType":"Sheet","tagName":"sheet","attributes":[{"name":"open","hasValue":true,"line":502,"column":8},{"name":"onClose","hasValue":true,"line":503,"column":8},{"name":"title","hasValue":true,"line":504,"column":8},{"name":"footer","hasValue":true,"line":505,"column":8}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Sheet","data-line-number":"501","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"501","data-real-column":"7","data-injected-source":"enter-next",
            open:V,
            onClose:()=>T(!1),
            title:"評價店家",
            footer:(0,a.jsx)(r.K,{
              "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:506:11","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":506,"columnNumber":11,"endLine":514,"endColumn":20,"elementType":"Button","tagName":"button","attributes":[{"name":"className","hasValue":true,"line":507,"column":12},{"name":"onClick","hasValue":true,"line":508,"column":12}],"hasChildren":true,"parentElement":null}',"data-element-type":"Button","data-line-number":"506","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"506","data-real-column":"11","data-injected-source":"enter-next",
              className:"w-full",
              onClick:()=>{
                p(x.id,E,R),T(!1)
              },
              children:"送出評價並看店家回饋"
            }),
            children:[
              (0,a.jsx)("p",{
                "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:517:9","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":517,"columnNumber":9,"endLine":519,"endColumn":13,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":517,"column":11}],"hasChildren":true,"parentElement":"Sheet"}',"data-element-type":"p","data-line-number":"517","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"517","data-real-column":"9","data-injected-source":"enter-next",
                className:"text-[11.5px] leading-relaxed text-ink/[0.55]",
                children:"評價會匿名呈現摘要，不會顯示你的姓名。店家也會留下對你的回饋。"
              }),
              (0,a.jsx)("div",{
                "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:520:9","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":520,"columnNumber":9,"endLine":535,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":520,"column":13}],"hasChildren":true,"parentElement":"Sheet"}',"data-element-type":"div","data-line-number":"520","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"520","data-real-column":"9","data-injected-source":"enter-next",
                className:"mt-2 divide-y divide-ink/[0.08]",
                children:[["相符","工作內容是否相符"],["管理","現場管理與尊重"],["休息安全","休息與安全"],["工時薪資","工時與薪資流程"],["再合作","是否願意再合作"]].map(([e,t])=>(0,a.jsx)(r.s,{
                  "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:528:13","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":528,"columnNumber":13,"endLine":533,"endColumn":15,"elementType":"StarInput","tagName":"starinput","attributes":[{"name":"key","hasValue":true,"line":529,"column":14},{"name":"label","hasValue":true,"line":530,"column":14},{"name":"value","hasValue":true,"line":531,"column":14},{"name":"onChange","hasValue":true,"line":532,"column":14}],"hasChildren":false,"parentElement":null}',"data-element-type":"StarInput","data-line-number":"528","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"528","data-real-column":"13","data-injected-source":"enter-next",
                  label:t,
                  value:E[e]??5,
                  onChange:a=>z({...E,[e]:a})
                },e))
              }),
              (0,a.jsxs)("label",{
                "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:536:9","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":536,"columnNumber":9,"endLine":545,"endColumn":17,"elementType":"label","tagName":"label","attributes":[{"name":"className","hasValue":true,"line":536,"column":15}],"hasChildren":true,"parentElement":"Sheet"}',"data-element-type":"label","data-line-number":"536","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"536","data-real-column":"9","data-injected-source":"enter-next",
                className:"mt-2 block",
                children:[
                  (0,a.jsx)("span",{
                    "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:537:11","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":537,"columnNumber":11,"endLine":537,"endColumn":75,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":537,"column":16}],"hasChildren":true,"parentElement":"label"}',"data-element-type":"span","data-line-number":"537","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"537","data-real-column":"11","data-injected-source":"enter-next",
                    className:"text-[11.5px] text-ink/[0.55]",
                    children:"想補充的事（選填）"
                  }),
                  (0,a.jsx)("textarea",{
                    "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:538:11","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":538,"columnNumber":11,"endLine":544,"endColumn":13,"elementType":"textarea","tagName":"textarea","attributes":[{"name":"value","hasValue":true,"line":539,"column":12},{"name":"onChange","hasValue":true,"line":540,"column":12},{"name":"rows","hasValue":true,"line":541,"column":12},{"name":"className","hasValue":true,"line":542,"column":12},{"name":"placeholder","hasValue":true,"line":543,"column":12}],"hasChildren":false,"parentElement":"label"}',"data-element-type":"textarea","data-line-number":"538","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"538","data-real-column":"11","data-injected-source":"enter-next",
                    value:R,
                    onChange:e=>w(e.target.value),
                    rows:3,
                    className:"mt-1.5 w-full resize-none rounded-2xl border border-ink/[0.15] bg-card px-3 py-2.5 text-[12.5px] outline-none",
                    placeholder:"例如：休息時間有照時間，幹部說明清楚"
                  })
                ]
              }),
              (0,a.jsxs)("p",{
                "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:546:9","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":546,"columnNumber":9,"endLine":548,"endColumn":13,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":546,"column":11}],"hasChildren":true,"parentElement":"Sheet"}',"data-element-type":"p","data-line-number":"546","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"546","data-real-column":"9","data-injected-source":"enter-next",
                className:"mt-2 flex items-center gap-1.5 text-[10.5px] text-ink/60",
                children:[
                  (0,a.jsx)(s.E,{
                    "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:547:11","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":547,"columnNumber":11,"endLine":547,"endColumn":37,"elementType":"RiCameraLine","tagName":"ricameraline","attributes":[{"name":"size","hasValue":true,"line":547,"column":24}],"hasChildren":false,"parentElement":"p"}',"data-element-type":"RiCameraLine","data-line-number":"547","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"547","data-real-column":"11","data-injected-source":"enter-next",
                    size:12
                  }),
                  " 需要反映安全或騷擾事件，請走申訴流程並附證據。"
                ]
              })
            ]
          }),
          (0,a.jsxs)("div",{
            "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:551:7","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":551,"columnNumber":7,"endLine":553,"endColumn":13,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":551,"column":11}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"551","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"551","data-real-column":"7","data-injected-source":"enter-next",
            className:"mt-3 flex items-center justify-center gap-2 text-[10.5px] text-ink/[0.35]",
            children:[
              (0,a.jsx)(s.b,{
                "data-source-location":"src/components/app/screens/shift-detail-screen.tsx:552:9","data-source-stack":'{"fileName":"src/components/app/screens/shift-detail-screen.tsx","lineNumber":552,"columnNumber":9,"endLine":552,"endColumn":34,"elementType":"RiCloseLine","tagName":"ricloseline","attributes":[{"name":"size","hasValue":true,"line":552,"column":21}],"hasChildren":false,"parentElement":"div"}',"data-element-type":"RiCloseLine","data-line-number":"552","data-real-file":"src/components/app/screens/shift-detail-screen.tsx","data-real-line":"552","data-real-column":"9","data-injected-source":"enter-next",
                size:12
              }),
              " 查詢紀錄保留於此裝置"
            ]
          })
        ]
      })
    }
  ])
};
