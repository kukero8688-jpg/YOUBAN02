// Compiled module from src/components/app/screens/messages-screen.tsx.
export default e=>{
  "use strict";
  var a=e.i(50629),n=e.i(40635),t=e.i(25778),s=e.i(12694),l=e.i(20013),r=e.i(47221);
  let c=["我已經在路上了","請問集合地點在哪裡？","現場狀況需要協助","我無法準時抵達"];
  e.s([
    "MessagesScreen",
    0,
    function(){
      let{state:e,sendMessage:m,markThreadRead:o,toggleBlock:i}=(0,s.useDemo)(),[p,u]=(0,n.useState)(null),[d,x]=(0,n.useState)("全部"),[h,b]=(0,n.useState)(""),[N,f]=(0,n.useState)(!1),[g,y]=(0,n.useState)(!1),C=e.threads.filter(e=>"店家"===d?"employer"===e.kind:"系統"!==d||"system"===e.kind||"support"===e.kind),j=e.threads.find(e=>e.id===p)??null;
      return j?(0,a.jsxs)("div",{
        "data-source-location":"src/components/app/screens/messages-screen.tsx:39:7","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":39,"columnNumber":7,"endLine":177,"endColumn":13,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":39,"column":11}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"39","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"39","data-real-column":"7","data-injected-source":"enter-next",
        className:"pb-4",
        children:[
          (0,a.jsxs)("div",{
            "data-source-location":"src/components/app/screens/messages-screen.tsx:40:9","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":40,"columnNumber":9,"endLine":60,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":40,"column":13}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"40","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"40","data-real-column":"9","data-injected-source":"enter-next",
            className:"sticky top-0 z-20 -mx-5 flex items-center gap-3 border-b border-ink/10 bg-background/[0.92] px-5 py-2.5 backdrop-blur",
            children:[
              (0,a.jsx)("button",{
                "data-source-location":"src/components/app/screens/messages-screen.tsx:41:11","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":41,"columnNumber":11,"endLine":48,"endColumn":20,"elementType":"button","tagName":"button","attributes":[{"name":"type","hasValue":true,"line":42,"column":12},{"name":"onClick","hasValue":true,"line":43,"column":12},{"name":"className","hasValue":true,"line":44,"column":12},{"name":"aria-label","hasValue":true,"line":45,"column":12}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"button","data-line-number":"41","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"41","data-real-column":"11","data-injected-source":"enter-next",
                type:"button",
                onClick:()=>u(null),
                className:"flex size-9 items-center justify-center rounded-full border border-ink/[0.12] bg-card",
                "aria-label":"回到訊息列表",
                children:(0,a.jsx)(t.J,{
                  "data-source-location":"src/components/app/screens/messages-screen.tsx:47:13","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":47,"columnNumber":13,"endLine":47,"endColumn":42,"elementType":"RiArrowLeftLine","tagName":"riarrowleftline","attributes":[{"name":"size","hasValue":true,"line":47,"column":29}],"hasChildren":false,"parentElement":"button"}',"data-element-type":"RiArrowLeftLine","data-line-number":"47","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"47","data-real-column":"13","data-injected-source":"enter-next",
                  size:17
                })
              }),
              (0,a.jsxs)("div",{
                "data-source-location":"src/components/app/screens/messages-screen.tsx:49:11","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":49,"columnNumber":11,"endLine":52,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":49,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"49","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"49","data-real-column":"11","data-injected-source":"enter-next",
                className:"min-w-0 flex-1",
                children:[
                  (0,a.jsx)("p",{
                    "data-source-location":"src/components/app/screens/messages-screen.tsx:50:13","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":50,"columnNumber":13,"endLine":50,"endColumn":78,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":50,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"50","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"50","data-real-column":"13","data-injected-source":"enter-next",
                    className:"truncate text-[14px] font-bold",
                    children:j.name
                  }),
                  (0,a.jsx)("p",{
                    "data-source-location":"src/components/app/screens/messages-screen.tsx:51:13","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":51,"columnNumber":13,"endLine":51,"endColumn":86,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":51,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"51","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"51","data-real-column":"13","data-injected-source":"enter-next",
                    className:"truncate text-[10.5px] text-ink/65",
                    children:j.subtitle
                  })
                ]
              }),
              (0,a.jsx)("button",{
                "data-source-location":"src/components/app/screens/messages-screen.tsx:53:11","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":53,"columnNumber":11,"endLine":59,"endColumn":20,"elementType":"button","tagName":"button","attributes":[{"name":"type","hasValue":true,"line":54,"column":12},{"name":"onClick","hasValue":true,"line":55,"column":12},{"name":"className","hasValue":true,"line":56,"column":12}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"button","data-line-number":"53","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"53","data-real-column":"11","data-injected-source":"enter-next",
                type:"button",
                onClick:()=>f(!0),
                className:"rounded-full border border-ink/[0.12] px-2.5 py-1.5 text-[11px] text-ink/60",
                children:"更多"
              })
            ]
          }),
          "employer"===j.kind?(0,a.jsx)("div",{
            "data-source-location":"src/components/app/screens/messages-screen.tsx:63:11","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":63,"columnNumber":11,"endLine":70,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":63,"column":15}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"63","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"63","data-real-column":"11","data-injected-source":"enter-next",
            className:"mb-3 flex flex-wrap gap-1.5",
            children:["行前問題","到店聯絡","工作異常"].map(e=>(0,a.jsxs)(l.Z,{
              "data-source-location":"src/components/app/screens/messages-screen.tsx:65:15","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":65,"columnNumber":15,"endLine":68,"endColumn":22,"elementType":"Pill","tagName":"pill","attributes":[{"name":"key","hasValue":true,"line":65,"column":20},{"name":"tone","hasValue":true,"line":65,"column":32}],"hasChildren":true,"parentElement":null}',"data-element-type":"Pill","data-line-number":"65","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"65","data-real-column":"15","data-injected-source":"enter-next",
              tone:"outline",
              children:[
                (0,a.jsx)(t.M,{
                  "data-source-location":"src/components/app/screens/messages-screen.tsx:66:17","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":66,"columnNumber":17,"endLine":66,"endColumn":42,"elementType":"RiChat3Line","tagName":"richat3line","attributes":[{"name":"size","hasValue":true,"line":66,"column":29}],"hasChildren":false,"parentElement":"Pill"}',"data-element-type":"RiChat3Line","data-line-number":"66","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"66","data-real-column":"17","data-injected-source":"enter-next",
                  size:11
                }),
                e
              ]
            },e))
          }):null,
          (0,a.jsx)("div",{
            "data-source-location":"src/components/app/screens/messages-screen.tsx:73:9","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":73,"columnNumber":9,"endLine":94,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":73,"column":13}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"73","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"73","data-real-column":"9","data-injected-source":"enter-next",
            className:"space-y-2.5",
            children:j.messages.map(e=>(0,a.jsx)("div",{
              "data-source-location":"src/components/app/screens/messages-screen.tsx:75:13","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":75,"columnNumber":13,"endLine":92,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"key","hasValue":true,"line":76,"column":14},{"name":"className","hasValue":true,"line":77,"column":14}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"75","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"75","data-real-column":"13","data-injected-source":"enter-next",
              className:(0,r.f)("flex","me"===e.from?"justify-end":"justify-start"),
              children:(0,a.jsxs)("div",{
                "data-source-location":"src/components/app/screens/messages-screen.tsx:79:15","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":79,"columnNumber":15,"endLine":91,"endColumn":21,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":80,"column":16}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"79","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"79","data-real-column":"15","data-injected-source":"enter-next",
                className:(0,r.f)("max-w-[78%] rounded-[18px] px-3.5 py-2.5 text-[12.5px] leading-relaxed","me"===e.from?"rounded-br-md bg-ink text-paper":"rounded-bl-md bg-card text-ink ink-line"),
                children:[
                  (0,a.jsx)("p",{
                    "data-source-location":"src/components/app/screens/messages-screen.tsx:87:17","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":87,"columnNumber":17,"endLine":87,"endColumn":38,"elementType":"p","tagName":"p","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"87","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"87","data-real-column":"17","data-injected-source":"enter-next",
                    children:e.text
                  }),
                  (0,a.jsx)("p",{
                    "data-source-location":"src/components/app/screens/messages-screen.tsx:88:17","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":88,"columnNumber":17,"endLine":90,"endColumn":21,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":88,"column":19}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"88","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"88","data-real-column":"17","data-injected-source":"enter-next",
                    className:(0,r.f)("mt-1 font-mono text-[9px]","me"===e.from?"text-paper/[0.45]":"text-ink/[0.35]"),
                    children:e.time
                  })
                ]
              })
            },e.id))
          }),
          j.blocked?(0,a.jsx)(l.N,{
            "data-source-location":"src/components/app/screens/messages-screen.tsx:97:11","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":97,"columnNumber":11,"endLine":99,"endColumn":18,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":97,"column":16}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"97","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"97","data-real-column":"11","data-injected-source":"enter-next",
            className:"mt-3 p-3 text-center text-[11.5px] text-ink/[0.55]",
            children:"已封鎖此對話。解除後才能繼續傳訊息。"
          }):(0,a.jsxs)(a.Fragment,{
            children:[
              (0,a.jsx)("div",{
                "data-source-location":"src/components/app/screens/messages-screen.tsx:102:13","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":102,"columnNumber":13,"endLine":113,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":102,"column":17}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"102","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"102","data-real-column":"13","data-injected-source":"enter-next",
                className:"no-scrollbar mt-3 flex gap-1.5 overflow-x-auto",
                children:c.map(e=>(0,a.jsx)("button",{
                  "data-source-location":"src/components/app/screens/messages-screen.tsx:104:17","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":104,"columnNumber":17,"endLine":111,"endColumn":26,"elementType":"button","tagName":"button","attributes":[{"name":"key","hasValue":true,"line":105,"column":18},{"name":"type","hasValue":true,"line":106,"column":18},{"name":"onClick","hasValue":true,"line":107,"column":18},{"name":"className","hasValue":true,"line":108,"column":18}],"hasChildren":true,"parentElement":null}',"data-element-type":"button","data-line-number":"104","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"104","data-real-column":"17","data-injected-source":"enter-next",
                  type:"button",
                  onClick:()=>b(e),
                  className:"shrink-0 rounded-full border border-ink/[0.15] bg-card px-3 py-1.5 text-[11px] text-ink/60",
                  children:e
                },e))
              }),
              (0,a.jsxs)("div",{
                "data-source-location":"src/components/app/screens/messages-screen.tsx:114:13","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":114,"columnNumber":13,"endLine":140,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":114,"column":17}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"114","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"114","data-real-column":"13","data-injected-source":"enter-next",
                className:"sticky bottom-0 z-20 -mx-5 mt-3 flex items-center gap-2 border-t border-ink/10 bg-background/[0.92] px-5 py-2.5 backdrop-blur",
                children:[
                  (0,a.jsx)("input",{
                    "data-source-location":"src/components/app/screens/messages-screen.tsx:115:15","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":115,"columnNumber":15,"endLine":127,"endColumn":17,"elementType":"input","tagName":"input","attributes":[{"name":"value","hasValue":true,"line":116,"column":16},{"name":"onChange","hasValue":true,"line":117,"column":16},{"name":"onKeyDown","hasValue":true,"line":118,"column":16},{"name":"placeholder","hasValue":true,"line":124,"column":16},{"name":"aria-label","hasValue":true,"line":125,"column":16},{"name":"className","hasValue":true,"line":126,"column":16}],"hasChildren":false,"parentElement":"div"}',"data-element-type":"input","data-line-number":"115","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"115","data-real-column":"15","data-injected-source":"enter-next",
                    value:h,
                    onChange:e=>b(e.target.value),
                    onKeyDown:e=>{
                      "Enter"===e.key&&h.trim()&&(m(j.id,h.trim()),b(""))
                    },
                    placeholder:"support"===j.kind?"描述你的問題":"輸入訊息",
                    "aria-label":"訊息內容",
                    className:"h-10 flex-1 rounded-full border border-ink/[0.15] bg-card px-4 text-[12.5px] outline-none"
                  }),
                  (0,a.jsx)("button",{
                    "data-source-location":"src/components/app/screens/messages-screen.tsx:128:15","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":128,"columnNumber":15,"endLine":139,"endColumn":24,"elementType":"button","tagName":"button","attributes":[{"name":"type","hasValue":true,"line":129,"column":16},{"name":"aria-label","hasValue":true,"line":130,"column":16},{"name":"onClick","hasValue":true,"line":131,"column":16},{"name":"className","hasValue":true,"line":136,"column":16}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"button","data-line-number":"128","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"128","data-real-column":"15","data-injected-source":"enter-next",
                    type:"button",
                    "aria-label":"送出訊息",
                    onClick:()=>{
                      h.trim()&&(m(j.id,h.trim()),b(""))
                    },
                    className:"flex size-10 items-center justify-center rounded-full bg-ink text-paper",
                    children:(0,a.jsx)(t.y,{
                      "data-source-location":"src/components/app/screens/messages-screen.tsx:138:17","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":138,"columnNumber":17,"endLine":138,"endColumn":47,"elementType":"RiSendPlane2Line","tagName":"risendplane2line","attributes":[{"name":"size","hasValue":true,"line":138,"column":34}],"hasChildren":false,"parentElement":"button"}',"data-element-type":"RiSendPlane2Line","data-line-number":"138","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"138","data-real-column":"17","data-injected-source":"enter-next",
                      size:16
                    })
                  })
                ]
              })
            ]
          }),
          (0,a.jsx)(l.j,{
            "data-source-location":"src/components/app/screens/messages-screen.tsx:144:9","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":144,"columnNumber":9,"endLine":176,"endColumn":17,"elementType":"Sheet","tagName":"sheet","attributes":[{"name":"open","hasValue":true,"line":145,"column":10},{"name":"onClose","hasValue":true,"line":146,"column":10},{"name":"title","hasValue":true,"line":147,"column":10},{"name":"footer","hasValue":true,"line":148,"column":10}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Sheet","data-line-number":"144","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"144","data-real-column":"9","data-injected-source":"enter-next",
            open:N,
            onClose:()=>f(!1),
            title:"對話設定",
            footer:(0,a.jsx)(l.K,{
              "data-source-location":"src/components/app/screens/messages-screen.tsx:148:19","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":148,"columnNumber":19,"endLine":148,"endColumn":113,"elementType":"Button","tagName":"button","attributes":[{"name":"variant","hasValue":true,"line":148,"column":26},{"name":"className","hasValue":true,"line":148,"column":44},{"name":"onClick","hasValue":true,"line":148,"column":63}],"hasChildren":true,"parentElement":null}',"data-element-type":"Button","data-line-number":"148","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"148","data-real-column":"19","data-injected-source":"enter-next",
              variant:"outline",
              className:"w-full",
              onClick:()=>f(!1),
              children:"關閉"
            }),
            children:(0,a.jsxs)("div",{
              "data-source-location":"src/components/app/screens/messages-screen.tsx:150:11","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":150,"columnNumber":11,"endLine":175,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":150,"column":15}],"hasChildren":true,"parentElement":"Sheet"}',"data-element-type":"div","data-line-number":"150","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"150","data-real-column":"11","data-injected-source":"enter-next",
              className:"space-y-2",
              children:[
                (0,a.jsxs)("button",{
                  "data-source-location":"src/components/app/screens/messages-screen.tsx:151:13","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":151,"columnNumber":13,"endLine":158,"endColumn":22,"elementType":"button","tagName":"button","attributes":[{"name":"type","hasValue":true,"line":152,"column":14},{"name":"onClick","hasValue":true,"line":153,"column":14},{"name":"className","hasValue":true,"line":154,"column":14}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"button","data-line-number":"151","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"151","data-real-column":"13","data-injected-source":"enter-next",
                  type:"button",
                  onClick:()=>i(j.id),
                  className:"flex w-full items-center justify-between rounded-2xl border border-ink/[0.12] px-3.5 py-3 text-left text-[12.5px]",
                  children:[
                    j.blocked?"解除封鎖":"封鎖此對話",
                    (0,a.jsx)(t.q,{
                      "data-source-location":"src/components/app/screens/messages-screen.tsx:157:15","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":157,"columnNumber":15,"endLine":157,"endColumn":64,"elementType":"RiUser3Line","tagName":"riuser3line","attributes":[{"name":"size","hasValue":true,"line":157,"column":27},{"name":"className","hasValue":true,"line":157,"column":37}],"hasChildren":false,"parentElement":"button"}',"data-element-type":"RiUser3Line","data-line-number":"157","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"157","data-real-column":"15","data-injected-source":"enter-next",
                      size:15,
                      className:"text-ink/60"
                    })
                  ]
                }),
                (0,a.jsxs)("button",{
                  "data-source-location":"src/components/app/screens/messages-screen.tsx:159:13","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":159,"columnNumber":13,"endLine":166,"endColumn":22,"elementType":"button","tagName":"button","attributes":[{"name":"type","hasValue":true,"line":160,"column":14},{"name":"onClick","hasValue":true,"line":161,"column":14},{"name":"className","hasValue":true,"line":162,"column":14}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"button","data-line-number":"159","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"159","data-real-column":"13","data-injected-source":"enter-next",
                  type:"button",
                  onClick:()=>y(!0),
                  className:"flex w-full items-center justify-between rounded-2xl border border-ink/[0.12] px-3.5 py-3 text-left text-[12.5px]",
                  children:[
                    "檢舉不當內容",
                    (0,a.jsx)(t.u,{
                      "data-source-location":"src/components/app/screens/messages-screen.tsx:165:15","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":165,"columnNumber":15,"endLine":165,"endColumn":70,"elementType":"RiErrorWarningLine","tagName":"rierrorwarningline","attributes":[{"name":"size","hasValue":true,"line":165,"column":34},{"name":"className","hasValue":true,"line":165,"column":44}],"hasChildren":false,"parentElement":"button"}',"data-element-type":"RiErrorWarningLine","data-line-number":"165","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"165","data-real-column":"15","data-injected-source":"enter-next",
                      size:15,
                      className:"text-flame"
                    })
                  ]
                }),
                (0,a.jsx)("p",{
                  "data-source-location":"src/components/app/screens/messages-screen.tsx:167:13","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":167,"columnNumber":13,"endLine":169,"endColumn":17,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":167,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"167","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"167","data-real-column":"13","data-injected-source":"enter-next",
                  className:"text-[11px] leading-relaxed text-ink/65",
                  children:"封鎖後對方無法再傳訊息，進行中的班次仍會保留聯絡方式。檢舉會交由客服審核。"
                }),
                g?(0,a.jsxs)("p",{
                  "data-source-location":"src/components/app/screens/messages-screen.tsx:171:15","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":171,"columnNumber":15,"endLine":173,"endColumn":19,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":171,"column":17}],"hasChildren":true,"parentElement":null}',"data-element-type":"p","data-line-number":"171","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"171","data-real-column":"15","data-injected-source":"enter-next",
                  className:"flex items-center gap-1.5 rounded-2xl bg-lime/40 px-3 py-2 text-[11.5px]",
                  children:[
                    (0,a.jsx)(t.z,{
                      "data-source-location":"src/components/app/screens/messages-screen.tsx:172:17","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":172,"columnNumber":17,"endLine":172,"endColumn":48,"elementType":"RiShieldCheckLine","tagName":"rishieldcheckline","attributes":[{"name":"size","hasValue":true,"line":172,"column":35}],"hasChildren":false,"parentElement":"p"}',"data-element-type":"RiShieldCheckLine","data-line-number":"172","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"172","data-real-column":"17","data-injected-source":"enter-next",
                      size:14
                    }),
                    " 已送出檢舉（示範），客服會回覆處理結果。"
                  ]
                }):null
              ]
            })
          })
        ]
      }):(0,a.jsxs)("div",{
        "data-source-location":"src/components/app/screens/messages-screen.tsx:182:5","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":182,"columnNumber":5,"endLine":284,"endColumn":11,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":182,"column":9}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"182","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"182","data-real-column":"5","data-injected-source":"enter-next",
        className:"pb-2",
        children:[
          (0,a.jsxs)("header",{
            "data-source-location":"src/components/app/screens/messages-screen.tsx:183:7","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":183,"columnNumber":7,"endLine":186,"endColumn":16,"elementType":"header","tagName":"header","attributes":[{"name":"className","hasValue":true,"line":183,"column":14}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"header","data-line-number":"183","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"183","data-real-column":"7","data-injected-source":"enter-next",
            className:"pb-3 pt-1",
            children:[
              (0,a.jsx)(l.Q,{
                "data-source-location":"src/components/app/screens/messages-screen.tsx:184:9","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":184,"columnNumber":9,"endLine":184,"endColumn":35,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"header"}',"data-element-type":"Label","data-line-number":"184","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"184","data-real-column":"9","data-injected-source":"enter-next",
                children:"訊息 MESSAGES"
              }),
              (0,a.jsx)("h1",{
                "data-source-location":"src/components/app/screens/messages-screen.tsx:185:9","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":185,"columnNumber":9,"endLine":185,"endColumn":78,"elementType":"h1","tagName":"h1","attributes":[{"name":"className","hasValue":true,"line":185,"column":12}],"hasChildren":true,"parentElement":"header"}',"data-element-type":"h1","data-line-number":"185","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"185","data-real-column":"9","data-injected-source":"enter-next",
                className:"mt-1 text-[21px] font-bold leading-tight",
                children:"店家與系統通知"
              })
            ]
          }),
          (0,a.jsx)("div",{
            "data-source-location":"src/components/app/screens/messages-screen.tsx:188:7","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":188,"columnNumber":7,"endLine":202,"endColumn":13,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":188,"column":11}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"188","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"188","data-real-column":"7","data-injected-source":"enter-next",
            className:"mb-3 flex gap-1.5",
            children:["全部","店家","系統"].map(e=>(0,a.jsx)("button",{
              "data-source-location":"src/components/app/screens/messages-screen.tsx:190:11","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":190,"columnNumber":11,"endLine":200,"endColumn":20,"elementType":"button","tagName":"button","attributes":[{"name":"key","hasValue":true,"line":191,"column":12},{"name":"type","hasValue":true,"line":192,"column":12},{"name":"onClick","hasValue":true,"line":193,"column":12},{"name":"className","hasValue":true,"line":194,"column":12}],"hasChildren":true,"parentElement":null}',"data-element-type":"button","data-line-number":"190","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"190","data-real-column":"11","data-injected-source":"enter-next",
              type:"button",
              onClick:()=>x(e),
              className:(0,r.f)("h-8 rounded-full border px-3.5 text-[12px]",d===e?"border-ink bg-ink text-paper":"border-ink/[0.15] bg-card text-ink/60"),
              children:e
            },e))
          }),
          (0,a.jsx)("div",{
            "data-source-location":"src/components/app/screens/messages-screen.tsx:204:7","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":204,"columnNumber":7,"endLine":248,"endColumn":13,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":204,"column":11}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"204","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"204","data-real-column":"7","data-injected-source":"enter-next",
            className:"space-y-2.5",
            children:C.map(e=>(0,a.jsxs)("button",{
              "data-source-location":"src/components/app/screens/messages-screen.tsx:206:11","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":206,"columnNumber":11,"endLine":246,"endColumn":20,"elementType":"button","tagName":"button","attributes":[{"name":"key","hasValue":true,"line":207,"column":12},{"name":"type","hasValue":true,"line":208,"column":12},{"name":"onClick","hasValue":true,"line":209,"column":12},{"name":"className","hasValue":true,"line":213,"column":12}],"hasChildren":true,"parentElement":null}',"data-element-type":"button","data-line-number":"206","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"206","data-real-column":"11","data-injected-source":"enter-next",
              type:"button",
              onClick:()=>{
                u(e.id),o(e.id)
              },
              className:"flex w-full items-start gap-3 rounded-[22px] bg-card px-3.5 py-3.5 text-left ink-line",
              children:[
                (0,a.jsx)("span",{
                  "data-source-location":"src/components/app/screens/messages-screen.tsx:215:13","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":215,"columnNumber":13,"endLine":228,"endColumn":20,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":216,"column":14}],"hasChildren":true,"parentElement":"button"}',"data-element-type":"span","data-line-number":"215","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"215","data-real-column":"13","data-injected-source":"enter-next",
                  className:(0,r.f)("flex size-10 shrink-0 items-center justify-center rounded-full","employer"===e.kind?"bg-lime/50":"support"===e.kind?"bg-secondary":"bg-ink text-paper"),
                  children:"employer"===e.kind?(0,a.jsx)(t.M,{
                    "data-source-location":"src/components/app/screens/messages-screen.tsx:222:17","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":222,"columnNumber":17,"endLine":222,"endColumn":42,"elementType":"RiChat3Line","tagName":"richat3line","attributes":[{"name":"size","hasValue":true,"line":222,"column":29}],"hasChildren":false,"parentElement":null}',"data-element-type":"RiChat3Line","data-line-number":"222","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"222","data-real-column":"17","data-injected-source":"enter-next",
                    size:17
                  }):"support"===e.kind?(0,a.jsx)(t.G,{
                    "data-source-location":"src/components/app/screens/messages-screen.tsx:224:17","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":224,"columnNumber":17,"endLine":224,"endColumn":53,"elementType":"RiCustomerService2Line","tagName":"ricustomerservice2line","attributes":[{"name":"size","hasValue":true,"line":224,"column":40}],"hasChildren":false,"parentElement":null}',"data-element-type":"RiCustomerService2Line","data-line-number":"224","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"224","data-real-column":"17","data-injected-source":"enter-next",
                    size:17
                  }):(0,a.jsx)(t.X,{
                    "data-source-location":"src/components/app/screens/messages-screen.tsx:226:17","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":226,"columnNumber":17,"endLine":226,"endColumn":50,"elementType":"RiNotification3Line","tagName":"rinotification3line","attributes":[{"name":"size","hasValue":true,"line":226,"column":37}],"hasChildren":false,"parentElement":null}',"data-element-type":"RiNotification3Line","data-line-number":"226","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"226","data-real-column":"17","data-injected-source":"enter-next",
                    size:17
                  })
                }),
                (0,a.jsxs)("div",{
                  "data-source-location":"src/components/app/screens/messages-screen.tsx:229:13","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":229,"columnNumber":13,"endLine":240,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":229,"column":17}],"hasChildren":true,"parentElement":"button"}',"data-element-type":"div","data-line-number":"229","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"229","data-real-column":"13","data-injected-source":"enter-next",
                  className:"min-w-0 flex-1",
                  children:[
                    (0,a.jsxs)("div",{
                      "data-source-location":"src/components/app/screens/messages-screen.tsx:230:15","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":230,"columnNumber":15,"endLine":235,"endColumn":21,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":230,"column":19}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"230","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"230","data-real-column":"15","data-injected-source":"enter-next",
                      className:"flex items-center justify-between gap-2",
                      children:[
                        (0,a.jsx)("p",{
                          "data-source-location":"src/components/app/screens/messages-screen.tsx:231:17","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":231,"columnNumber":17,"endLine":231,"endColumn":84,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":231,"column":19}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"231","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"231","data-real-column":"17","data-injected-source":"enter-next",
                          className:"truncate text-[13px] font-semibold",
                          children:e.name
                        }),
                        (0,a.jsx)("span",{
                          "data-source-location":"src/components/app/screens/messages-screen.tsx:232:17","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":232,"columnNumber":17,"endLine":234,"endColumn":24,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":232,"column":22}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"232","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"232","data-real-column":"17","data-injected-source":"enter-next",
                          className:"shrink-0 font-mono text-[9.5px] text-ink/[0.35]",
                          children:e.messages[e.messages.length-1]?.time
                        })
                      ]
                    }),
                    (0,a.jsx)("p",{
                      "data-source-location":"src/components/app/screens/messages-screen.tsx:236:15","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":236,"columnNumber":15,"endLine":236,"endColumn":95,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":236,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"236","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"236","data-real-column":"15","data-injected-source":"enter-next",
                      className:"mt-0.5 truncate text-[11px] text-ink/[0.55]",
                      children:e.subtitle
                    }),
                    (0,a.jsx)("p",{
                      "data-source-location":"src/components/app/screens/messages-screen.tsx:237:15","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":237,"columnNumber":15,"endLine":239,"endColumn":19,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":237,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"237","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"237","data-real-column":"15","data-injected-source":"enter-next",
                      className:"mt-1 truncate text-[11.5px] text-ink/[0.45]",
                      children:e.messages[e.messages.length-1]?.text
                    })
                  ]
                }),
                e.unread?(0,a.jsx)("span",{
                  "data-source-location":"src/components/app/screens/messages-screen.tsx:242:15","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":242,"columnNumber":15,"endLine":244,"endColumn":22,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":242,"column":20}],"hasChildren":true,"parentElement":null}',"data-element-type":"span","data-line-number":"242","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"242","data-real-column":"15","data-injected-source":"enter-next",
                  className:"mt-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-flame px-1 font-mono text-[9px] text-white",
                  children:e.unread
                }):null
              ]
            },e.id))
          }),
          (0,a.jsxs)(l.N,{
            "data-source-location":"src/components/app/screens/messages-screen.tsx:250:7","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":250,"columnNumber":7,"endLine":274,"endColumn":14,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":250,"column":12}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Card","data-line-number":"250","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"250","data-real-column":"7","data-injected-source":"enter-next",
            className:"mt-4 p-4",
            children:[
              (0,a.jsxs)("div",{
                "data-source-location":"src/components/app/screens/messages-screen.tsx:251:9","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":251,"columnNumber":9,"endLine":254,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":251,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"251","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"251","data-real-column":"9","data-injected-source":"enter-next",
                className:"flex items-center justify-between",
                children:[
                  (0,a.jsx)("p",{
                    "data-source-location":"src/components/app/screens/messages-screen.tsx:252:11","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":252,"columnNumber":11,"endLine":252,"endColumn":62,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":252,"column":13}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"252","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"252","data-real-column":"11","data-injected-source":"enter-next",
                    className:"text-[12.5px] font-semibold",
                    children:"客服支援"
                  }),
                  (0,a.jsx)(l.R,{
                    "data-source-location":"src/components/app/screens/messages-screen.tsx:253:11","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":253,"columnNumber":11,"endLine":253,"endColumn":36,"elementType":"DemoBadge","tagName":"demobadge","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"DemoBadge","data-line-number":"253","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"253","data-real-column":"11","data-injected-source":"enter-next",
                    children:"示範"
                  })
                ]
              }),
              (0,a.jsx)("p",{
                "data-source-location":"src/components/app/screens/messages-screen.tsx:255:9","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":255,"columnNumber":9,"endLine":257,"endColumn":13,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":255,"column":11}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"255","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"255","data-real-column":"9","data-injected-source":"enter-next",
                className:"mt-1 text-[11.5px] leading-relaxed text-muted-foreground",
                children:"工時未確認、保障資料或安全事件，都可以從這裡找客服。回覆時間約 1 個工作日。"
              }),
              (0,a.jsx)("div",{
                "data-source-location":"src/components/app/screens/messages-screen.tsx:258:9","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":258,"columnNumber":9,"endLine":262,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":258,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"258","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"258","data-real-column":"9","data-injected-source":"enter-next",
                className:"mt-2 flex flex-wrap gap-1.5",
                children:["薪資未入帳","無法報到","安全事件"].map(e=>(0,a.jsx)(l.Z,{
                  "data-source-location":"src/components/app/screens/messages-screen.tsx:260:13","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":260,"columnNumber":13,"endLine":260,"endColumn":60,"elementType":"Pill","tagName":"pill","attributes":[{"name":"key","hasValue":true,"line":260,"column":18},{"name":"tone","hasValue":true,"line":260,"column":30}],"hasChildren":true,"parentElement":null}',"data-element-type":"Pill","data-line-number":"260","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"260","data-real-column":"13","data-injected-source":"enter-next",
                  tone:"outline",
                  children:e
                },e))
              }),
              (0,a.jsxs)("button",{
                "data-source-location":"src/components/app/screens/messages-screen.tsx:263:9","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":263,"columnNumber":9,"endLine":273,"endColumn":18,"elementType":"button","tagName":"button","attributes":[{"name":"type","hasValue":true,"line":264,"column":10},{"name":"onClick","hasValue":true,"line":265,"column":10},{"name":"className","hasValue":true,"line":269,"column":10}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"button","data-line-number":"263","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"263","data-real-column":"9","data-injected-source":"enter-next",
                type:"button",
                onClick:()=>{
                  let a=e.threads.find(e=>"support"===e.kind);
                  a&&u(a.id)
                },
                className:"mt-3 flex w-full items-center justify-between rounded-2xl bg-secondary/70 px-3.5 py-2.5 text-[12px]",
                children:[
                  "開啟客服對話",
                  (0,a.jsx)(t.s,{
                    "data-source-location":"src/components/app/screens/messages-screen.tsx:272:11","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":272,"columnNumber":11,"endLine":272,"endColumn":66,"elementType":"RiArrowRightSLine","tagName":"riarrowrightsline","attributes":[{"name":"size","hasValue":true,"line":272,"column":29},{"name":"className","hasValue":true,"line":272,"column":39}],"hasChildren":false,"parentElement":"button"}',"data-element-type":"RiArrowRightSLine","data-line-number":"272","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"272","data-real-column":"11","data-injected-source":"enter-next",
                    size:14,
                    className:"text-ink/60"
                  })
                ]
              })
            ]
          }),
          (0,a.jsxs)(l.N,{
            "data-source-location":"src/components/app/screens/messages-screen.tsx:276:7","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":276,"columnNumber":7,"endLine":283,"endColumn":14,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":276,"column":12}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Card","data-line-number":"276","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"276","data-real-column":"7","data-injected-source":"enter-next",
            className:"mt-3 flex items-start gap-3 p-4",
            children:[
              (0,a.jsx)("span",{
                "data-source-location":"src/components/app/screens/messages-screen.tsx:277:9","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":277,"columnNumber":9,"endLine":279,"endColumn":16,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":277,"column":14}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"span","data-line-number":"277","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"277","data-real-column":"9","data-injected-source":"enter-next",
                className:"flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary",
                children:(0,a.jsx)(t.w,{
                  "data-source-location":"src/components/app/screens/messages-screen.tsx:278:11","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":278,"columnNumber":11,"endLine":278,"endColumn":36,"elementType":"RiAlertLine","tagName":"rialertline","attributes":[{"name":"size","hasValue":true,"line":278,"column":23}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"RiAlertLine","data-line-number":"278","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"278","data-real-column":"11","data-injected-source":"enter-next",
                  size:16
                })
              }),
              (0,a.jsx)("p",{
                "data-source-location":"src/components/app/screens/messages-screen.tsx:280:9","data-source-stack":'{"fileName":"src/components/app/screens/messages-screen.tsx","lineNumber":280,"columnNumber":9,"endLine":282,"endColumn":13,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":280,"column":11}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"280","data-real-file":"src/components/app/screens/messages-screen.tsx","data-real-line":"280","data-real-column":"9","data-injected-source":"enter-next",
                className:"text-[11px] leading-relaxed text-ink/[0.55]",
                children:"平台不會在對話中要求你提供密碼、驗證碼或銀行帳戶密碼。遇到要求匯款或代墊，請立即檢舉。"
              })
            ]
          })
        ]
      })
    }
  ])
};
