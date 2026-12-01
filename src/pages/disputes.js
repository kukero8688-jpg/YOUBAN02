// Compiled module from src/components/app/screens/disputes-screen.tsx.
export default e=>{
  "use strict";
  var a=e.i(50629),n=e.i(83331),s=e.i(40635),t=e.i(25778),r=e.i(53864),l=e.i(12694),c=e.i(20013),i=e.i(47221);
  let m=["工時不符","現場與職缺不符","無法報到","安全事件"],u=["文字說明","現場照片","對話紀錄","時間紀錄"];
  e.s([
    "DisputesScreen",
    0,
    function(){
      let{state:e,addAppeal:d}=(0,l.useDemo)(),[p,o]=(0,s.useState)("工時不符"),[x,N]=(0,s.useState)(e.shifts[0]?.id??""),[b,h]=(0,s.useState)(""),[f,C]=(0,s.useState)(["文字說明","時間紀錄"]),[y,j]=(0,s.useState)(!1),k=e.disputes.filter(e=>"worker"===e.raisedBy),g=e.disputes.filter(e=>"employer"===e.raisedBy);
      return(0,a.jsxs)("div",{
        "data-source-location":"src/components/app/screens/disputes-screen.tsx:34:5","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":34,"columnNumber":5,"endLine":265,"endColumn":11,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":34,"column":9}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"34","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"34","data-real-column":"5","data-injected-source":"enter-next",
        className:"pb-4",
        children:[
          (0,a.jsx)(c.F,{
            "data-source-location":"src/components/app/screens/disputes-screen.tsx:35:7","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":35,"columnNumber":7,"endLine":35,"endColumn":72,"elementType":"ScreenHeader","tagName":"screenheader","attributes":[{"name":"title","hasValue":true,"line":35,"column":20},{"name":"back","hasValue":true,"line":35,"column":34},{"name":"eyebrow","hasValue":true,"line":35,"column":49}],"hasChildren":false,"parentElement":"div"}',"data-element-type":"ScreenHeader","data-line-number":"35","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"35","data-real-column":"7","data-injected-source":"enter-next",
            title:"爭議與申訴",
            back:"/shifts",
            eyebrow:"安全 SAFETY"
          }),
          (0,a.jsx)(c.N,{
            "data-source-location":"src/components/app/screens/disputes-screen.tsx:37:7","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":37,"columnNumber":7,"endLine":49,"endColumn":14,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":37,"column":12}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Card","data-line-number":"37","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"37","data-real-column":"7","data-injected-source":"enter-next",
            className:"p-4",
            children:(0,a.jsxs)("div",{
              "data-source-location":"src/components/app/screens/disputes-screen.tsx:38:9","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":38,"columnNumber":9,"endLine":48,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":38,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"38","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"38","data-real-column":"9","data-injected-source":"enter-next",
              className:"flex items-start gap-3",
              children:[
                (0,a.jsx)("span",{
                  "data-source-location":"src/components/app/screens/disputes-screen.tsx:39:11","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":39,"columnNumber":11,"endLine":41,"endColumn":18,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":39,"column":16}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"39","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"39","data-real-column":"11","data-injected-source":"enter-next",
                  className:"flex size-9 shrink-0 items-center justify-center rounded-full bg-lime",
                  children:(0,a.jsx)(t.z,{
                    "data-source-location":"src/components/app/screens/disputes-screen.tsx:40:13","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":40,"columnNumber":13,"endLine":40,"endColumn":44,"elementType":"RiShieldCheckLine","tagName":"rishieldcheckline","attributes":[{"name":"size","hasValue":true,"line":40,"column":31}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"RiShieldCheckLine","data-line-number":"40","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"40","data-real-column":"13","data-injected-source":"enter-next",
                    size:17
                  })
                }),
                (0,a.jsxs)("div",{
                  "data-source-location":"src/components/app/screens/disputes-screen.tsx:42:11","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":42,"columnNumber":11,"endLine":47,"endColumn":17,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"42","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"42","data-real-column":"11","data-injected-source":"enter-next",
                  children:[
                    (0,a.jsx)("p",{
                      "data-source-location":"src/components/app/screens/disputes-screen.tsx:43:13","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":43,"columnNumber":13,"endLine":43,"endColumn":71,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":43,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"43","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"43","data-real-column":"13","data-injected-source":"enter-next",
                      className:"text-[12.5px] font-semibold",
                      children:"先留下紀錄，再處理爭議"
                    }),
                    (0,a.jsx)("p",{
                      "data-source-location":"src/components/app/screens/disputes-screen.tsx:44:13","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":44,"columnNumber":13,"endLine":46,"endColumn":17,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":44,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"44","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"44","data-real-column":"13","data-injected-source":"enter-next",
                      className:"mt-1 text-[11px] leading-relaxed text-ink/[0.55]",
                      children:"平台會比對 QR 報到、時間、定位與訊息紀錄。文字、照片與對話都可以作為佐證，請勿在對話中私下和解。"
                    })
                  ]
                })
              ]
            })
          }),
          (0,a.jsx)("h2",{
            "data-source-location":"src/components/app/screens/disputes-screen.tsx:51:7","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":51,"columnNumber":7,"endLine":51,"endColumn":64,"elementType":"h2","tagName":"h2","attributes":[{"name":"className","hasValue":true,"line":51,"column":10}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"h2","data-line-number":"51","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"51","data-real-column":"7","data-injected-source":"enter-next",
            className:"mb-2 mt-5 text-[15px] font-bold",
            children:"我的申訴"
          }),
          (0,a.jsx)("div",{
            "data-source-location":"src/components/app/screens/disputes-screen.tsx:52:7","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":52,"columnNumber":7,"endLine":93,"endColumn":13,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":52,"column":11}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"52","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"52","data-real-column":"7","data-injected-source":"enter-next",
            className:"space-y-3",
            children:k.map(e=>(0,a.jsxs)(c.N,{
              "data-source-location":"src/components/app/screens/disputes-screen.tsx:54:11","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":54,"columnNumber":11,"endLine":91,"endColumn":18,"elementType":"Card","tagName":"card","attributes":[{"name":"key","hasValue":true,"line":54,"column":16},{"name":"className","hasValue":true,"line":54,"column":30}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"54","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"54","data-real-column":"11","data-injected-source":"enter-next",
              className:"p-4",
              children:[
                (0,a.jsxs)("div",{
                  "data-source-location":"src/components/app/screens/disputes-screen.tsx:55:13","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":55,"columnNumber":13,"endLine":62,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":55,"column":17}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"55","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"55","data-real-column":"13","data-injected-source":"enter-next",
                  className:"flex items-start justify-between gap-2",
                  children:[
                    (0,a.jsxs)("div",{
                      "data-source-location":"src/components/app/screens/disputes-screen.tsx:56:15","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":56,"columnNumber":15,"endLine":60,"endColumn":21,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"56","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"56","data-real-column":"15","data-injected-source":"enter-next",
                      children:[
                        (0,a.jsx)(c.Z,{
                          "data-source-location":"src/components/app/screens/disputes-screen.tsx:57:17","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":57,"columnNumber":17,"endLine":57,"endColumn":92,"elementType":"Pill","tagName":"pill","attributes":[{"name":"tone","hasValue":true,"line":57,"column":22}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Pill","data-line-number":"57","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"57","data-real-column":"17","data-injected-source":"enter-next",
                          tone:"已判定"===e.status?"muted":"flame",
                          children:e.status
                        }),
                        (0,a.jsxs)("p",{
                          "data-source-location":"src/components/app/screens/disputes-screen.tsx:58:17","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":58,"columnNumber":17,"endLine":58,"endColumn":98,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":58,"column":19}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"58","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"58","data-real-column":"17","data-injected-source":"enter-next",
                          className:"mt-1.5 text-[13px] font-bold",
                          children:[e.kind," · ",e.employerName]
                        }),
                        (0,a.jsxs)("p",{
                          "data-source-location":"src/components/app/screens/disputes-screen.tsx:59:17","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":59,"columnNumber":17,"endLine":59,"endColumn":92,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":59,"column":19}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"59","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"59","data-real-column":"17","data-injected-source":"enter-next",
                          className:"mt-0.5 text-[10.5px] text-ink/[0.45]",
                          children:["提出於 ",e.openedAt]
                        })
                      ]
                    }),
                    (0,a.jsx)(t.w,{
                      "data-source-location":"src/components/app/screens/disputes-screen.tsx:61:15","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":61,"columnNumber":15,"endLine":61,"endColumn":63,"elementType":"RiAlertLine","tagName":"rialertline","attributes":[{"name":"size","hasValue":true,"line":61,"column":27},{"name":"className","hasValue":true,"line":61,"column":37}],"hasChildren":false,"parentElement":"div"}',"data-element-type":"RiAlertLine","data-line-number":"61","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"61","data-real-column":"15","data-injected-source":"enter-next",
                      size:17,
                      className:"text-flame"
                    })
                  ]
                }),
                (0,a.jsx)("div",{
                  "data-source-location":"src/components/app/screens/disputes-screen.tsx:64:13","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":64,"columnNumber":13,"endLine":68,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":64,"column":17}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"64","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"64","data-real-column":"13","data-injected-source":"enter-next",
                  className:"mt-3 flex flex-wrap gap-1.5",
                  children:e.evidence.map(e=>(0,a.jsx)(c.Z,{
                    "data-source-location":"src/components/app/screens/disputes-screen.tsx:66:17","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":66,"columnNumber":17,"endLine":66,"endColumn":78,"elementType":"Pill","tagName":"pill","attributes":[{"name":"key","hasValue":true,"line":66,"column":22},{"name":"tone","hasValue":true,"line":66,"column":41}],"hasChildren":true,"parentElement":null}',"data-element-type":"Pill","data-line-number":"66","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"66","data-real-column":"17","data-injected-source":"enter-next",
                    tone:"outline",
                    children:e
                  },e))
                }),
                (0,a.jsx)(c.V,{
                  "data-source-location":"src/components/app/screens/disputes-screen.tsx:70:13","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":70,"columnNumber":13,"endLine":70,"endColumn":41,"elementType":"Divider","tagName":"divider","attributes":[{"name":"className","hasValue":true,"line":70,"column":21}],"hasChildren":false,"parentElement":"Card"}',"data-element-type":"Divider","data-line-number":"70","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"70","data-real-column":"13","data-injected-source":"enter-next",
                  className:"my-3"
                }),
                (0,a.jsx)("ol",{
                  "data-source-location":"src/components/app/screens/disputes-screen.tsx:71:13","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":71,"columnNumber":13,"endLine":83,"endColumn":18,"elementType":"ol","tagName":"ol","attributes":[{"name":"className","hasValue":true,"line":71,"column":16}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"ol","data-line-number":"71","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"71","data-real-column":"13","data-injected-source":"enter-next",
                  className:"space-y-2",
                  children:e.timeline.map(n=>(0,a.jsxs)("li",{
                    "data-source-location":"src/components/app/screens/disputes-screen.tsx:73:17","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":73,"columnNumber":17,"endLine":81,"endColumn":22,"elementType":"li","tagName":"li","attributes":[{"name":"key","hasValue":true,"line":73,"column":20},{"name":"className","hasValue":true,"line":73,"column":65}],"hasChildren":true,"parentElement":null}',"data-element-type":"li","data-line-number":"73","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"73","data-real-column":"17","data-injected-source":"enter-next",
                    className:"flex gap-2.5",
                    children:[
                      (0,a.jsx)("span",{
                        "data-source-location":"src/components/app/screens/disputes-screen.tsx:74:19","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":74,"columnNumber":19,"endLine":76,"endColumn":26,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":74,"column":24}],"hasChildren":true,"parentElement":"li"}',"data-element-type":"span","data-line-number":"74","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"74","data-real-column":"19","data-injected-source":"enter-next",
                        className:"mt-1 flex size-4 shrink-0 items-center justify-center rounded-full border border-ink/20",
                        children:(0,a.jsx)("span",{
                          "data-source-location":"src/components/app/screens/disputes-screen.tsx:75:21","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":75,"columnNumber":21,"endLine":75,"endColumn":73,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":75,"column":26}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"span","data-line-number":"75","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"75","data-real-column":"21","data-injected-source":"enter-next",
                          className:"size-1.5 rounded-full bg-ink/40"
                        })
                      }),
                      (0,a.jsxs)("div",{
                        "data-source-location":"src/components/app/screens/disputes-screen.tsx:77:19","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":77,"columnNumber":19,"endLine":80,"endColumn":25,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"li"}',"data-element-type":"div","data-line-number":"77","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"77","data-real-column":"19","data-injected-source":"enter-next",
                        children:[
                          (0,a.jsx)("p",{
                            "data-source-location":"src/components/app/screens/disputes-screen.tsx:78:21","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":78,"columnNumber":21,"endLine":78,"endColumn":85,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":78,"column":23}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"78","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"78","data-real-column":"21","data-injected-source":"enter-next",
                            className:"font-mono text-[9.5px] text-ink/60",
                            children:n.at
                          }),
                          (0,a.jsx)("p",{
                            "data-source-location":"src/components/app/screens/disputes-screen.tsx:79:21","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":79,"columnNumber":21,"endLine":79,"endColumn":91,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":79,"column":23}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"79","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"79","data-real-column":"21","data-injected-source":"enter-next",
                            className:"text-[11.5px] leading-snug text-ink/70",
                            children:n.text
                          })
                        ]
                      })
                    ]
                  },`${e.id}-${n.at}-${n.text}`))
                }),
                e.outcome?(0,a.jsxs)("p",{
                  "data-source-location":"src/components/app/screens/disputes-screen.tsx:85:15","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":85,"columnNumber":15,"endLine":87,"endColumn":19,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":85,"column":17}],"hasChildren":true,"parentElement":null}',"data-element-type":"p","data-line-number":"85","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"85","data-real-column":"15","data-injected-source":"enter-next",
                  className:"mt-2 flex items-center gap-1.5 rounded-xl bg-secondary/70 px-3 py-2 text-[11.5px] font-medium",
                  children:[
                    (0,a.jsx)(t.D,{
                      "data-source-location":"src/components/app/screens/disputes-screen.tsx:86:17","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":86,"columnNumber":17,"endLine":86,"endColumn":42,"elementType":"RiCheckLine","tagName":"richeckline","attributes":[{"name":"size","hasValue":true,"line":86,"column":29}],"hasChildren":false,"parentElement":"p"}',"data-element-type":"RiCheckLine","data-line-number":"86","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"86","data-real-column":"17","data-injected-source":"enter-next",
                      size:14
                    }),
                    " ",
                    e.outcome
                  ]
                }):(0,a.jsx)("p",{
                  "data-source-location":"src/components/app/screens/disputes-screen.tsx:89:15","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":89,"columnNumber":15,"endLine":89,"endColumn":97,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":89,"column":17}],"hasChildren":true,"parentElement":null}',"data-element-type":"p","data-line-number":"89","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"89","data-real-column":"15","data-injected-source":"enter-next",
                  className:"mt-2 text-[10.5px] text-ink/[0.45]",
                  children:"處理時間約 24–48 小時，有結果會用訊息與通知告知。"
                })
              ]
            },e.id))
          }),
          g.length?(0,a.jsxs)(a.Fragment,{
            children:[
              (0,a.jsx)("h2",{
                "data-source-location":"src/components/app/screens/disputes-screen.tsx:97:11","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":97,"columnNumber":11,"endLine":97,"endColumn":71,"elementType":"h2","tagName":"h2","attributes":[{"name":"className","hasValue":true,"line":97,"column":14}],"hasChildren":true,"parentElement":null}',"data-element-type":"h2","data-line-number":"97","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"97","data-real-column":"11","data-injected-source":"enter-next",
                className:"mb-2 mt-5 text-[15px] font-bold",
                children:"店家回報的案件"
              }),
              (0,a.jsx)("div",{
                "data-source-location":"src/components/app/screens/disputes-screen.tsx:98:11","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":98,"columnNumber":11,"endLine":128,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":98,"column":15}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"98","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"98","data-real-column":"11","data-injected-source":"enter-next",
                className:"space-y-2",
                children:g.map(e=>(0,a.jsxs)(c.N,{
                  "data-source-location":"src/components/app/screens/disputes-screen.tsx:100:15","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":100,"columnNumber":15,"endLine":126,"endColumn":22,"elementType":"Card","tagName":"card","attributes":[{"name":"key","hasValue":true,"line":100,"column":20},{"name":"className","hasValue":true,"line":100,"column":34}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"100","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"100","data-real-column":"15","data-injected-source":"enter-next",
                  className:"p-4",
                  children:[
                    (0,a.jsxs)("div",{
                      "data-source-location":"src/components/app/screens/disputes-screen.tsx:101:17","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":101,"columnNumber":17,"endLine":104,"endColumn":23,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":101,"column":21}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"101","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"101","data-real-column":"17","data-injected-source":"enter-next",
                      className:"flex items-center justify-between",
                      children:[
                        (0,a.jsxs)("p",{
                          "data-source-location":"src/components/app/screens/disputes-screen.tsx:102:19","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":102,"columnNumber":19,"endLine":102,"endColumn":99,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":102,"column":21}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"102","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"102","data-real-column":"19","data-injected-source":"enter-next",
                          className:"text-[12.5px] font-semibold",
                          children:[e.kind," · ",e.employerName]
                        }),
                        (0,a.jsx)(c.Z,{
                          "data-source-location":"src/components/app/screens/disputes-screen.tsx:103:19","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":103,"columnNumber":19,"endLine":103,"endColumn":96,"elementType":"Pill","tagName":"pill","attributes":[{"name":"tone","hasValue":true,"line":103,"column":24}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Pill","data-line-number":"103","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"103","data-real-column":"19","data-injected-source":"enter-next",
                          tone:"待補件"===e.status?"flame":"outline",
                          children:e.status
                        })
                      ]
                    }),
                    (0,a.jsx)("p",{
                      "data-source-location":"src/components/app/screens/disputes-screen.tsx:105:17","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":105,"columnNumber":17,"endLine":107,"endColumn":21,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":105,"column":19}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"105","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"105","data-real-column":"17","data-injected-source":"enter-next",
                      className:"mt-1 text-[11px] leading-relaxed text-ink/[0.55]",
                      children:"店家已回報未到並附上說明。你可以在 48 小時內提出申訴；逾期將依現有紀錄判定。"
                    }),
                    (0,a.jsxs)("div",{
                      "data-source-location":"src/components/app/screens/disputes-screen.tsx:108:17","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":108,"columnNumber":17,"endLine":125,"endColumn":23,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":108,"column":21}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"108","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"108","data-real-column":"17","data-injected-source":"enter-next",
                      className:"mt-2 flex gap-2",
                      children:[
                        (0,a.jsx)(c.K,{
                          "data-source-location":"src/components/app/screens/disputes-screen.tsx:109:19","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":109,"columnNumber":19,"endLine":121,"endColumn":28,"elementType":"Button","tagName":"button","attributes":[{"name":"size","hasValue":true,"line":110,"column":20},{"name":"variant","hasValue":true,"line":111,"column":20},{"name":"className","hasValue":true,"line":112,"column":20},{"name":"onClick","hasValue":true,"line":113,"column":20}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"109","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"109","data-real-column":"19","data-injected-source":"enter-next",
                          size:"sm",
                          variant:"outline",
                          className:"flex-1",
                          onClick:()=>{
                            o("無法報到"),N(e.shiftId),j(!1),window.scrollTo({top:0,behavior:"smooth"})
                          },
                          children:"提出申訴"
                        }),
                        (0,a.jsx)(c.K,{
                          "data-source-location":"src/components/app/screens/disputes-screen.tsx:122:19","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":122,"columnNumber":19,"endLine":124,"endColumn":28,"elementType":"Button","tagName":"button","attributes":[{"name":"size","hasValue":true,"line":122,"column":26},{"name":"variant","hasValue":true,"line":122,"column":36},{"name":"className","hasValue":true,"line":122,"column":52},{"name":"href","hasValue":true,"line":122,"column":71}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"122","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"122","data-real-column":"19","data-injected-source":"enter-next",
                          size:"sm",
                          variant:"ghost",
                          className:"flex-1",
                          href:`/shifts/${e.shiftId}`,
                          children:"查看班次"
                        })
                      ]
                    })
                  ]
                },e.id))
              })
            ]
          }):null,
          (0,a.jsx)("h2",{
            "data-source-location":"src/components/app/screens/disputes-screen.tsx:132:7","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":132,"columnNumber":7,"endLine":132,"endColumn":66,"elementType":"h2","tagName":"h2","attributes":[{"name":"className","hasValue":true,"line":132,"column":10}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"h2","data-line-number":"132","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"132","data-real-column":"7","data-injected-source":"enter-next",
            className:"mb-2 mt-5 text-[15px] font-bold",
            children:"提出新的申訴"
          }),
          (0,a.jsx)(c.N,{
            "data-source-location":"src/components/app/screens/disputes-screen.tsx:133:7","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":133,"columnNumber":7,"endLine":227,"endColumn":14,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":133,"column":12}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Card","data-line-number":"133","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"133","data-real-column":"7","data-injected-source":"enter-next",
            className:"p-4",
            children:y?(0,a.jsxs)("div",{
              "data-source-location":"src/components/app/screens/disputes-screen.tsx:135:11","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":135,"columnNumber":11,"endLine":142,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":135,"column":15}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"135","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"135","data-real-column":"11","data-injected-source":"enter-next",
              className:"rounded-2xl bg-lime/40 px-3.5 py-4",
              children:[
                (0,a.jsxs)("p",{
                  "data-source-location":"src/components/app/screens/disputes-screen.tsx:136:13","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":136,"columnNumber":13,"endLine":138,"endColumn":17,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":136,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"136","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"136","data-real-column":"13","data-injected-source":"enter-next",
                  className:"flex items-center gap-1.5 text-[12.5px] font-semibold",
                  children:[
                    (0,a.jsx)(t.D,{
                      "data-source-location":"src/components/app/screens/disputes-screen.tsx:137:15","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":137,"columnNumber":15,"endLine":137,"endColumn":40,"elementType":"RiCheckLine","tagName":"richeckline","attributes":[{"name":"size","hasValue":true,"line":137,"column":27}],"hasChildren":false,"parentElement":"p"}',"data-element-type":"RiCheckLine","data-line-number":"137","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"137","data-real-column":"15","data-injected-source":"enter-next",
                      size:15
                    }),
                    " 已送出，案件編號 ",
                    `YB-${e.disputes.length+1}`
                  ]
                }),
                (0,a.jsx)("p",{
                  "data-source-location":"src/components/app/screens/disputes-screen.tsx:139:13","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":139,"columnNumber":13,"endLine":141,"endColumn":17,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":139,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"139","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"139","data-real-column":"13","data-injected-source":"enter-next",
                  className:"mt-1 text-[11px] leading-relaxed text-ink/60",
                  children:"平台會先比對報到與工時紀錄，再請雙方補充說明。你可以在上方的「我的申訴」看到進度。"
                })
              ]
            }):(0,a.jsxs)(a.Fragment,{
              children:[
                (0,a.jsx)(c.Q,{
                  "data-source-location":"src/components/app/screens/disputes-screen.tsx:145:13","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":145,"columnNumber":13,"endLine":145,"endColumn":32,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":null}',"data-element-type":"Label","data-line-number":"145","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"145","data-real-column":"13","data-injected-source":"enter-next",
                  children:"問題類型"
                }),
                (0,a.jsx)("div",{
                  "data-source-location":"src/components/app/screens/disputes-screen.tsx:146:13","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":146,"columnNumber":13,"endLine":160,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":146,"column":17}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"146","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"146","data-real-column":"13","data-injected-source":"enter-next",
                  className:"mt-2 flex flex-wrap gap-1.5",
                  children:m.map(e=>(0,a.jsx)("button",{
                    "data-source-location":"src/components/app/screens/disputes-screen.tsx:148:17","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":148,"columnNumber":17,"endLine":158,"endColumn":26,"elementType":"button","tagName":"button","attributes":[{"name":"key","hasValue":true,"line":149,"column":18},{"name":"type","hasValue":true,"line":150,"column":18},{"name":"onClick","hasValue":true,"line":151,"column":18},{"name":"className","hasValue":true,"line":152,"column":18}],"hasChildren":true,"parentElement":null}',"data-element-type":"button","data-line-number":"148","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"148","data-real-column":"17","data-injected-source":"enter-next",
                    type:"button",
                    onClick:()=>o(e),
                    className:(0,i.f)("rounded-full border px-3 py-1.5 text-[11.5px]",p===e?"border-ink bg-lime font-medium":"border-ink/[0.15]"),
                    children:e
                  },e))
                }),
                (0,a.jsxs)("label",{
                  "data-source-location":"src/components/app/screens/disputes-screen.tsx:162:13","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":162,"columnNumber":13,"endLine":175,"endColumn":21,"elementType":"label","tagName":"label","attributes":[{"name":"className","hasValue":true,"line":162,"column":19}],"hasChildren":true,"parentElement":null}',"data-element-type":"label","data-line-number":"162","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"162","data-real-column":"13","data-injected-source":"enter-next",
                  className:"mt-3 block",
                  children:[
                    (0,a.jsx)("span",{
                      "data-source-location":"src/components/app/screens/disputes-screen.tsx:163:15","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":163,"columnNumber":15,"endLine":163,"endColumn":74,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":163,"column":20}],"hasChildren":true,"parentElement":"label"}',"data-element-type":"span","data-line-number":"163","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"163","data-real-column":"15","data-injected-source":"enter-next",
                      className:"text-[11.5px] text-ink/[0.55]",
                      children:"相關班次"
                    }),
                    (0,a.jsx)("select",{
                      "data-source-location":"src/components/app/screens/disputes-screen.tsx:164:15","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":164,"columnNumber":15,"endLine":174,"endColumn":24,"elementType":"select","tagName":"select","attributes":[{"name":"value","hasValue":true,"line":165,"column":16},{"name":"onChange","hasValue":true,"line":166,"column":16},{"name":"className","hasValue":true,"line":167,"column":16}],"hasChildren":true,"parentElement":"label"}',"data-element-type":"select","data-line-number":"164","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"164","data-real-column":"15","data-injected-source":"enter-next",
                      value:x,
                      onChange:e=>N(e.target.value),
                      className:"mt-1 h-11 w-full rounded-xl border border-ink/[0.15] bg-card px-3 text-[12px] outline-none",
                      children:e.shifts.map(e=>(0,a.jsxs)("option",{
                        "data-source-location":"src/components/app/screens/disputes-screen.tsx:170:19","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":170,"columnNumber":19,"endLine":172,"endColumn":28,"elementType":"option","tagName":"option","attributes":[{"name":"key","hasValue":true,"line":170,"column":26},{"name":"value","hasValue":true,"line":170,"column":41}],"hasChildren":true,"parentElement":null}',"data-element-type":"option","data-line-number":"170","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"170","data-real-column":"19","data-injected-source":"enter-next",
                        value:e.id,
                        children:[e.dateLabel," · ",e.employerName," · ",e.title]
                      },e.id))
                    })
                  ]
                }),
                (0,a.jsxs)("label",{
                  "data-source-location":"src/components/app/screens/disputes-screen.tsx:177:13","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":177,"columnNumber":13,"endLine":186,"endColumn":21,"elementType":"label","tagName":"label","attributes":[{"name":"className","hasValue":true,"line":177,"column":19}],"hasChildren":true,"parentElement":null}',"data-element-type":"label","data-line-number":"177","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"177","data-real-column":"13","data-injected-source":"enter-next",
                  className:"mt-3 block",
                  children:[
                    (0,a.jsx)("span",{
                      "data-source-location":"src/components/app/screens/disputes-screen.tsx:178:15","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":178,"columnNumber":15,"endLine":178,"endColumn":75,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":178,"column":20}],"hasChildren":true,"parentElement":"label"}',"data-element-type":"span","data-line-number":"178","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"178","data-real-column":"15","data-injected-source":"enter-next",
                      className:"text-[11.5px] text-ink/[0.55]",
                      children:"發生什麼事"
                    }),
                    (0,a.jsx)("textarea",{
                      "data-source-location":"src/components/app/screens/disputes-screen.tsx:179:15","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":179,"columnNumber":15,"endLine":185,"endColumn":17,"elementType":"textarea","tagName":"textarea","attributes":[{"name":"value","hasValue":true,"line":180,"column":16},{"name":"onChange","hasValue":true,"line":181,"column":16},{"name":"rows","hasValue":true,"line":182,"column":16},{"name":"placeholder","hasValue":true,"line":183,"column":16},{"name":"className","hasValue":true,"line":184,"column":16}],"hasChildren":false,"parentElement":"label"}',"data-element-type":"textarea","data-line-number":"179","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"179","data-real-column":"15","data-injected-source":"enter-next",
                      value:b,
                      onChange:e=>h(e.target.value),
                      rows:4,
                      placeholder:"例如：下工打卡記錄 02:04，店家只確認 3.5 小時，現場盤點表可佐證。",
                      className:"mt-1 w-full resize-none rounded-xl border border-ink/[0.15] bg-card px-3 py-2.5 text-[12px] leading-relaxed outline-none"
                    })
                  ]
                }),
                (0,a.jsxs)("div",{
                  "data-source-location":"src/components/app/screens/disputes-screen.tsx:188:13","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":188,"columnNumber":13,"endLine":213,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":188,"column":17}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"188","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"188","data-real-column":"13","data-injected-source":"enter-next",
                  className:"mt-3",
                  children:[
                    (0,a.jsx)(c.Q,{
                      "data-source-location":"src/components/app/screens/disputes-screen.tsx:189:15","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":189,"columnNumber":15,"endLine":189,"endColumn":38,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Label","data-line-number":"189","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"189","data-real-column":"15","data-injected-source":"enter-next",
                      children:"附上證據（示範）"
                    }),
                    (0,a.jsx)("div",{
                      "data-source-location":"src/components/app/screens/disputes-screen.tsx:190:15","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":190,"columnNumber":15,"endLine":211,"endColumn":21,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":190,"column":19}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"190","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"190","data-real-column":"15","data-injected-source":"enter-next",
                      className:"mt-2 grid grid-cols-2 gap-1.5",
                      children:u.map(e=>{
                        let n=f.includes(e);
                        return(0,a.jsxs)("button",{
                          "data-source-location":"src/components/app/screens/disputes-screen.tsx:194:21","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":194,"columnNumber":21,"endLine":208,"endColumn":30,"elementType":"button","tagName":"button","attributes":[{"name":"key","hasValue":true,"line":195,"column":22},{"name":"type","hasValue":true,"line":196,"column":22},{"name":"onClick","hasValue":true,"line":197,"column":22},{"name":"className","hasValue":true,"line":200,"column":22}],"hasChildren":true,"parentElement":null}',"data-element-type":"button","data-line-number":"194","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"194","data-real-column":"21","data-injected-source":"enter-next",
                          type:"button",
                          onClick:()=>C(n?f.filter(a=>a!==e):[...f,e]),
                          className:(0,i.f)("flex items-center gap-2 rounded-xl border px-3 py-2 text-[11.5px]",n?"border-ink bg-lime/40":"border-ink/[0.15]"),
                          children:[
                            "現場照片"===e?(0,a.jsx)(t.H,{
                              "data-source-location":"src/components/app/screens/disputes-screen.tsx:205:44","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":205,"columnNumber":44,"endLine":205,"endColumn":69,"elementType":"RiImageLine","tagName":"riimageline","attributes":[{"name":"size","hasValue":true,"line":205,"column":56}],"hasChildren":false,"parentElement":null}',"data-element-type":"RiImageLine","data-line-number":"205","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"205","data-real-column":"44","data-injected-source":"enter-next",
                              size:13
                            }):"文字說明"===e?(0,a.jsx)(t.x,{
                              "data-source-location":"src/components/app/screens/disputes-screen.tsx:205:92","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":205,"columnNumber":92,"endLine":205,"endColumn":120,"elementType":"RiFileTextLine","tagName":"rifiletextline","attributes":[{"name":"size","hasValue":true,"line":205,"column":107}],"hasChildren":false,"parentElement":null}',"data-element-type":"RiFileTextLine","data-line-number":"205","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"205","data-real-column":"92","data-injected-source":"enter-next",
                              size:13
                            }):(0,a.jsx)(t.c,{
                              "data-source-location":"src/components/app/screens/disputes-screen.tsx:205:123","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":205,"columnNumber":123,"endLine":205,"endColumn":147,"elementType":"RiTimeLine","tagName":"ritimeline","attributes":[{"name":"size","hasValue":true,"line":205,"column":134}],"hasChildren":false,"parentElement":null}',"data-element-type":"RiTimeLine","data-line-number":"205","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"205","data-real-column":"123","data-injected-source":"enter-next",
                              size:13
                            }),
                            e,
                            n?(0,a.jsx)(t.D,{
                              "data-source-location":"src/components/app/screens/disputes-screen.tsx:207:33","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":207,"columnNumber":33,"endLine":207,"endColumn":78,"elementType":"RiCheckLine","tagName":"richeckline","attributes":[{"name":"size","hasValue":true,"line":207,"column":45},{"name":"className","hasValue":true,"line":207,"column":55}],"hasChildren":false,"parentElement":null}',"data-element-type":"RiCheckLine","data-line-number":"207","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"207","data-real-column":"33","data-injected-source":"enter-next",
                              size:12,
                              className:"ml-auto"
                            }):null
                          ]
                        },e)
                      })
                    }),
                    (0,a.jsx)("p",{
                      "data-source-location":"src/components/app/screens/disputes-screen.tsx:212:15","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":212,"columnNumber":15,"endLine":212,"endColumn":89,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":212,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"212","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"212","data-real-column":"15","data-injected-source":"enter-next",
                      className:"mt-1.5 text-[10px] text-ink/60",
                      children:"示範不會真的上傳檔案，只會記錄你勾選的證據類型。"
                    })
                  ]
                }),
                (0,a.jsx)(c.K,{
                  "data-source-location":"src/components/app/screens/disputes-screen.tsx:215:13","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":215,"columnNumber":13,"endLine":224,"endColumn":22,"elementType":"Button","tagName":"button","attributes":[{"name":"className","hasValue":true,"line":216,"column":14},{"name":"disabled","hasValue":true,"line":217,"column":14},{"name":"onClick","hasValue":true,"line":218,"column":14}],"hasChildren":true,"parentElement":null}',"data-element-type":"Button","data-line-number":"215","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"215","data-real-column":"13","data-injected-source":"enter-next",
                  className:"mt-3 w-full",
                  disabled:b.trim().length<6,
                  onClick:()=>{
                    d({kind:p,shiftId:x,note:b.trim(),files:f}),j(!0)
                  },
                  children:"送出申訴"
                })
              ]
            })
          }),
          (0,a.jsx)("h2",{
            "data-source-location":"src/components/app/screens/disputes-screen.tsx:229:7","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":229,"columnNumber":7,"endLine":229,"endColumn":68,"elementType":"h2","tagName":"h2","attributes":[{"name":"className","hasValue":true,"line":229,"column":10}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"h2","data-line-number":"229","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"229","data-real-column":"7","data-injected-source":"enter-next",
            className:"mb-2 mt-5 text-[15px] font-bold",
            children:"店家回報未到之後"
          }),
          (0,a.jsxs)(c.N,{
            "data-source-location":"src/components/app/screens/disputes-screen.tsx:230:7","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":230,"columnNumber":7,"endLine":249,"endColumn":14,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":230,"column":12}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Card","data-line-number":"230","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"230","data-real-column":"7","data-injected-source":"enter-next",
            className:"p-4",
            children:[
              (0,a.jsx)("ol",{
                "data-source-location":"src/components/app/screens/disputes-screen.tsx:231:9","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":231,"columnNumber":9,"endLine":245,"endColumn":14,"elementType":"ol","tagName":"ol","attributes":[{"name":"className","hasValue":true,"line":231,"column":12}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"ol","data-line-number":"231","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"231","data-real-column":"9","data-injected-source":"enter-next",
                className:"space-y-2.5 text-[11.5px] leading-relaxed text-ink/70",
                children:["店家填寫原因與佐證，系統保留當下紀錄","系統比對 QR、時間、定位與訊息紀錄","通知工作者，可用 24–48 小時提出申訴","平台判定：確認未到、遲到、證據不足或店家端問題"].map((e,n)=>(0,a.jsxs)("li",{
                  "data-source-location":"src/components/app/screens/disputes-screen.tsx:238:13","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":238,"columnNumber":13,"endLine":243,"endColumn":18,"elementType":"li","tagName":"li","attributes":[{"name":"key","hasValue":true,"line":238,"column":16},{"name":"className","hasValue":true,"line":238,"column":27}],"hasChildren":true,"parentElement":null}',"data-element-type":"li","data-line-number":"238","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"238","data-real-column":"13","data-injected-source":"enter-next",
                  className:"flex gap-2.5",
                  children:[
                    (0,a.jsx)("span",{
                      "data-source-location":"src/components/app/screens/disputes-screen.tsx:239:15","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":239,"columnNumber":15,"endLine":241,"endColumn":22,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":239,"column":20}],"hasChildren":true,"parentElement":"li"}',"data-element-type":"span","data-line-number":"239","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"239","data-real-column":"15","data-injected-source":"enter-next",
                      className:"flex size-5 shrink-0 items-center justify-center rounded-full bg-ink font-mono text-[9px] text-paper",
                      children:n+1
                    }),
                    e
                  ]
                },e))
              }),
              (0,a.jsxs)(n.default,{
                "data-source-location":"src/components/app/screens/disputes-screen.tsx:246:9","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":246,"columnNumber":9,"endLine":248,"endColumn":16,"elementType":"Link","tagName":"link","attributes":[{"name":"href","hasValue":true,"line":246,"column":14},{"name":"className","hasValue":true,"line":246,"column":29}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"Link","data-line-number":"246","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"246","data-real-column":"9","data-injected-source":"enter-next",
                href:"/shifts",
                className:"mt-2 inline-flex items-center text-[11px] underline decoration-ink/25",
                children:[
                  "回到我的班次 ",
                  (0,a.jsx)(t.s,{
                    "data-source-location":"src/components/app/screens/disputes-screen.tsx:247:18","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":247,"columnNumber":18,"endLine":247,"endColumn":49,"elementType":"RiArrowRightSLine","tagName":"riarrowrightsline","attributes":[{"name":"size","hasValue":true,"line":247,"column":36}],"hasChildren":false,"parentElement":"Link"}',"data-element-type":"RiArrowRightSLine","data-line-number":"247","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"247","data-real-column":"18","data-injected-source":"enter-next",
                    size:12
                  })
                ]
              })
            ]
          }),
          (0,a.jsx)("h2",{
            "data-source-location":"src/components/app/screens/disputes-screen.tsx:251:7","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":251,"columnNumber":7,"endLine":251,"endColumn":64,"elementType":"h2","tagName":"h2","attributes":[{"name":"className","hasValue":true,"line":251,"column":10}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"h2","data-line-number":"251","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"251","data-real-column":"7","data-injected-source":"enter-next",
            className:"mb-2 mt-5 text-[15px] font-bold",
            children:"懲處原則"
          }),
          (0,a.jsx)(c.N,{
            "data-source-location":"src/components/app/screens/disputes-screen.tsx:252:7","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":252,"columnNumber":7,"endLine":259,"endColumn":14,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":252,"column":12}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Card","data-line-number":"252","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"252","data-real-column":"7","data-injected-source":"enter-next",
            className:"divide-y divide-ink/[0.08] px-4 py-1",
            children:r._.map(e=>(0,a.jsxs)("div",{
              "data-source-location":"src/components/app/screens/disputes-screen.tsx:254:11","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":254,"columnNumber":11,"endLine":257,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"key","hasValue":true,"line":254,"column":15},{"name":"className","hasValue":true,"line":254,"column":32}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"254","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"254","data-real-column":"11","data-injected-source":"enter-next",
              className:"py-2.5",
              children:[
                (0,a.jsx)("p",{
                  "data-source-location":"src/components/app/screens/disputes-screen.tsx:255:13","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":255,"columnNumber":13,"endLine":255,"endColumn":68,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":255,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"255","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"255","data-real-column":"13","data-injected-source":"enter-next",
                  className:"text-[12px] font-medium",
                  children:e.title
                }),
                (0,a.jsx)("p",{
                  "data-source-location":"src/components/app/screens/disputes-screen.tsx:256:13","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":256,"columnNumber":13,"endLine":256,"endColumn":94,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":256,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"256","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"256","data-real-column":"13","data-injected-source":"enter-next",
                  className:"mt-0.5 text-[11px] leading-relaxed text-ink/[0.55]",
                  children:e.text
                })
              ]
            },e.title))
          }),
          (0,a.jsxs)("div",{
            "data-source-location":"src/components/app/screens/disputes-screen.tsx:261:7","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":261,"columnNumber":7,"endLine":264,"endColumn":13,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":261,"column":11}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"261","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"261","data-real-column":"7","data-injected-source":"enter-next",
            className:"mt-3 flex items-center justify-between rounded-2xl border border-dashed border-ink/20 px-4 py-3 text-[11px] text-ink/65",
            children:[
              (0,a.jsx)("span",{
                "data-source-location":"src/components/app/screens/disputes-screen.tsx:262:9","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":262,"columnNumber":9,"endLine":262,"endColumn":42,"elementType":"span","tagName":"span","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"262","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"262","data-real-column":"9","data-injected-source":"enter-next",
                children:"永久停權僅限詐欺、偽造、暴力或多帳號濫用"
              }),
              (0,a.jsx)(c.R,{
                "data-source-location":"src/components/app/screens/disputes-screen.tsx:263:9","data-source-stack":'{"fileName":"src/components/app/screens/disputes-screen.tsx","lineNumber":263,"columnNumber":9,"endLine":263,"endColumn":34,"elementType":"DemoBadge","tagName":"demobadge","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"DemoBadge","data-line-number":"263","data-real-file":"src/components/app/screens/disputes-screen.tsx","data-real-line":"263","data-real-column":"9","data-injected-source":"enter-next",
                children:"原則"
              })
            ]
          })
        ]
      })
    }
  ])
};
