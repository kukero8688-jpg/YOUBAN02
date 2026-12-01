// Compiled module from src/components/app/screens/employer-console.tsx.
export default e=>{
  "use strict";
  var a=e.i(50629),n=e.i(83331),t=e.i(40635),s=e.i(25778),l=e.i(12694),r=e.i(53864),o=e.i(20013),c=e.i(47221);
  let m=[
    {key:"overview",label:"總覽",icon:s.I},
    {key:"post",label:"發布職缺",icon:s.B},
    {key:"applicants",label:"應徵者管理",icon:s.U},
    {key:"attendance",label:"出勤與工時",icon:s.Y},
    {key:"insurance",label:"加保資料",icon:s.z}
  ],p=["餐飲","活動","零售","物流","展場"];
  e.s([
    "EmployerConsole",
    0,
    function(){
      let{state:e,decideApplicant:d,confirmHours:i,issueQr:u,postJob:x,reportNoShow:N}=(0,l.useDemo)(),[y,b]=(0,t.useState)("overview"),[h,f]=(0,t.useState)(!1),[C,j]=(0,t.useState)({name:r.P.name,taxId:r.P.taxId,owner:r.P.owner,payout:r.P.payout}),[k,g]=(0,t.useState)(!1),[v,L]=(0,t.useState)(null),[V,T]=(0,t.useState)(""),[E,w]=(0,t.useState)(!1),
      [z,P]=(0,t.useState)({
        title:"",
        category:"餐飲",
        date:"2026-12-09",
        start:"18:00",
        end:"22:00",
        rate:"220",
        headcount:"2",
        district:"大安區",
        description:"",
        insurance:!0
      }),S=e.jobs.find(e=>"job-1"===e.id)??e.jobs[0],R=e.shifts.find(e=>"shift-1"===e.id),B=e.applicants.filter(e=>"待審"===e.status),Q=e.applicants.filter(e=>"錄取"===e.status).length,K=e.qrTokens["shift-1"];
      return(0,a.jsxs)("div",{
        "data-source-location":"src/components/app/screens/employer-console.tsx:111:5","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":111,"columnNumber":5,"endLine":554,"endColumn":11,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":111,"column":9}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"111","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"111","data-real-column":"5","data-injected-source":"enter-next",
        className:"min-h-[100dvh] bg-[#E8E2D4] pb-10",
        children:[
          (0,a.jsx)("header",{
            "data-source-location":"src/components/app/screens/employer-console.tsx:112:7","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":112,"columnNumber":7,"endLine":134,"endColumn":16,"elementType":"header","tagName":"header","attributes":[{"name":"className","hasValue":true,"line":112,"column":14}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"header","data-line-number":"112","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"112","data-real-column":"7","data-injected-source":"enter-next",
            className:"border-b border-ink/10 bg-card/80 backdrop-blur",
            children:(0,a.jsxs)("div",{
              "data-source-location":"src/components/app/screens/employer-console.tsx:113:9","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":113,"columnNumber":9,"endLine":133,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":113,"column":13}],"hasChildren":true,"parentElement":"header"}',"data-element-type":"div","data-line-number":"113","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"113","data-real-column":"9","data-injected-source":"enter-next",
              className:"mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5",
              children:[
                (0,a.jsxs)("div",{
                  "data-source-location":"src/components/app/screens/employer-console.tsx:114:11","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":114,"columnNumber":11,"endLine":120,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":114,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"114","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"114","data-real-column":"11","data-injected-source":"enter-next",
                  className:"flex items-center gap-3",
                  children:[
                    (0,a.jsx)("span",{
                      "data-source-location":"src/components/app/screens/employer-console.tsx:115:13","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":115,"columnNumber":13,"endLine":115,"endColumn":118,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":115,"column":18}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"115","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"115","data-real-column":"13","data-injected-source":"enter-next",
                      className:"flex size-9 items-center justify-center rounded-2xl bg-ink font-bold text-lime",
                      children:"班"
                    }),
                    (0,a.jsxs)("div",{
                      "data-source-location":"src/components/app/screens/employer-console.tsx:116:13","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":116,"columnNumber":13,"endLine":119,"endColumn":19,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"116","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"116","data-real-column":"13","data-injected-source":"enter-next",
                      children:[
                        (0,a.jsx)("h1",{
                          "data-source-location":"src/components/app/screens/employer-console.tsx:117:15","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":117,"columnNumber":15,"endLine":117,"endColumn":80,"elementType":"h1","tagName":"h1","attributes":[{"name":"className","hasValue":true,"line":117,"column":18}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"h1","data-line-number":"117","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"117","data-real-column":"15","data-injected-source":"enter-next",
                          className:"text-[15px] font-bold leading-none",
                          children:"有班 · 商家後台"
                        }),
                        (0,a.jsx)("p",{
                          "data-source-location":"src/components/app/screens/employer-console.tsx:118:15","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":118,"columnNumber":15,"endLine":118,"endColumn":125,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":118,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"118","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"118","data-real-column":"15","data-injected-source":"enter-next",
                          className:"mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-ink/[0.45]",
                          children:"EMPLOYER CONSOLE · 示範"
                        })
                      ]
                    })
                  ]
                }),
                (0,a.jsxs)("div",{
                  "data-source-location":"src/components/app/screens/employer-console.tsx:121:11","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":121,"columnNumber":11,"endLine":132,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":121,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"121","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"121","data-real-column":"11","data-injected-source":"enter-next",
                  className:"flex items-center gap-2",
                  children:[
                    (0,a.jsxs)("span",{
                      "data-source-location":"src/components/app/screens/employer-console.tsx:122:13","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":122,"columnNumber":13,"endLine":124,"endColumn":20,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":122,"column":18}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"122","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"122","data-real-column":"13","data-injected-source":"enter-next",
                      className:"hidden items-center gap-1 rounded-full bg-lime px-2.5 py-1 text-[10.5px] sm:flex",
                      children:[
                        (0,a.jsx)(s.z,{
                          "data-source-location":"src/components/app/screens/employer-console.tsx:123:15","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":123,"columnNumber":15,"endLine":123,"endColumn":46,"elementType":"RiShieldCheckLine","tagName":"rishieldcheckline","attributes":[{"name":"size","hasValue":true,"line":123,"column":33}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"RiShieldCheckLine","data-line-number":"123","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"123","data-real-column":"15","data-injected-source":"enter-next",
                          size:12
                        }),
                        " 已驗證店家"
                      ]
                    }),
                    (0,a.jsxs)(n.default,{
                      "data-source-location":"src/components/app/screens/employer-console.tsx:125:13","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":125,"columnNumber":13,"endLine":131,"endColumn":20,"elementType":"Link","tagName":"link","attributes":[{"name":"href","hasValue":true,"line":126,"column":14},{"name":"className","hasValue":true,"line":127,"column":14}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Link","data-line-number":"125","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"125","data-real-column":"13","data-injected-source":"enter-next",
                      href:"/jobs",
                      className:"flex items-center gap-1.5 rounded-full border border-ink/[0.15] px-3 py-1.5 text-[11.5px] text-ink/70",
                      children:[
                        (0,a.jsx)(s.J,{
                          "data-source-location":"src/components/app/screens/employer-console.tsx:129:15","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":129,"columnNumber":15,"endLine":129,"endColumn":44,"elementType":"RiArrowLeftLine","tagName":"riarrowleftline","attributes":[{"name":"size","hasValue":true,"line":129,"column":31}],"hasChildren":false,"parentElement":"Link"}',"data-element-type":"RiArrowLeftLine","data-line-number":"129","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"129","data-real-column":"15","data-injected-source":"enter-next",
                          size:13
                        }),
                        "回到工作者 App"
                      ]
                    })
                  ]
                })
              ]
            })
          }),
          (0,a.jsxs)("main",{
            "data-source-location":"src/components/app/screens/employer-console.tsx:136:7","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":136,"columnNumber":7,"endLine":522,"endColumn":14,"elementType":"main","tagName":"main","attributes":[{"name":"id","hasValue":true,"line":136,"column":12},{"name":"className","hasValue":true,"line":136,"column":22}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"main","data-line-number":"136","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"136","data-real-column":"7","data-injected-source":"enter-next",
            id:"main",
            className:"mx-auto flex max-w-6xl flex-col gap-5 px-5 pt-5 lg:flex-row",
            children:[
              (0,a.jsx)("nav",{
                "data-source-location":"src/components/app/screens/employer-console.tsx:137:9","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":137,"columnNumber":9,"endLine":160,"endColumn":15,"elementType":"nav","tagName":"nav","attributes":[{"name":"aria-label","hasValue":true,"line":137,"column":13},{"name":"className","hasValue":true,"line":137,"column":33}],"hasChildren":true,"parentElement":"main"}',"data-element-type":"nav","data-line-number":"137","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"137","data-real-column":"9","data-injected-source":"enter-next",
                "aria-label":"商家後台導覽",
                className:"flex gap-1.5 overflow-x-auto lg:w-[210px] lg:flex-col lg:overflow-visible",
                children:m.map(e=>{
                  let n=e.icon;
                  return(0,a.jsxs)("button",{
                    "data-source-location":"src/components/app/screens/employer-console.tsx:141:15","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":141,"columnNumber":15,"endLine":157,"endColumn":24,"elementType":"button","tagName":"button","attributes":[{"name":"key","hasValue":true,"line":142,"column":16},{"name":"type","hasValue":true,"line":143,"column":16},{"name":"onClick","hasValue":true,"line":144,"column":16},{"name":"className","hasValue":true,"line":145,"column":16}],"hasChildren":true,"parentElement":null}',"data-element-type":"button","data-line-number":"141","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"141","data-real-column":"15","data-injected-source":"enter-next",
                    type:"button",
                    onClick:()=>b(e.key),
                    className:(0,c.f)("flex shrink-0 items-center gap-2 rounded-xl px-3 py-2.5 text-left text-[12.5px] transition",y===e.key?"bg-ink font-medium text-paper":"text-ink/60 hover:bg-card"),
                    children:[
                      (0,a.jsx)(n,{
                        "data-source-location":"src/components/app/screens/employer-console.tsx:150:17","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":150,"columnNumber":17,"endLine":150,"endColumn":35,"elementType":"Icon","tagName":"icon","attributes":[{"name":"size","hasValue":true,"line":150,"column":22}],"hasChildren":false,"parentElement":"button"}',"data-element-type":"Icon","data-line-number":"150","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"150","data-real-column":"17","data-injected-source":"enter-next",
                        size:15
                      }),
                      e.label,
                      "applicants"===e.key&&B.length?(0,a.jsx)("span",{
                        "data-source-location":"src/components/app/screens/employer-console.tsx:153:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":153,"columnNumber":19,"endLine":155,"endColumn":26,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":153,"column":24}],"hasChildren":true,"parentElement":null}',"data-element-type":"span","data-line-number":"153","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"153","data-real-column":"19","data-injected-source":"enter-next",
                        className:"ml-auto flex size-4 items-center justify-center rounded-full bg-flame font-mono text-[9px] text-white",
                        children:B.length
                      }):null
                    ]
                  },e.key)
                })
              }),
              (0,a.jsxs)("div",{
                "data-source-location":"src/components/app/screens/employer-console.tsx:162:9","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":162,"columnNumber":9,"endLine":521,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":162,"column":13}],"hasChildren":true,"parentElement":"main"}',"data-element-type":"div","data-line-number":"162","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"162","data-real-column":"9","data-injected-source":"enter-next",
                className:"min-w-0 flex-1",
                children:[
                  "overview"===y?(0,a.jsxs)(a.Fragment,{
                    children:[
                      (0,a.jsxs)("div",{
                        "data-source-location":"src/components/app/screens/employer-console.tsx:165:15","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":165,"columnNumber":15,"endLine":181,"endColumn":21,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":165,"column":19}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"165","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"165","data-real-column":"15","data-injected-source":"enter-next",
                        className:"grid gap-3 sm:grid-cols-3",
                        children:[
                          (0,a.jsxs)(o.N,{
                            "data-source-location":"src/components/app/screens/employer-console.tsx:166:17","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":166,"columnNumber":17,"endLine":170,"endColumn":24,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":166,"column":22}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Card","data-line-number":"166","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"166","data-real-column":"17","data-injected-source":"enter-next",
                            className:"p-4",
                            children:[
                              (0,a.jsx)(o.Q,{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:167:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":167,"columnNumber":19,"endLine":167,"endColumn":39,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"Label","data-line-number":"167","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"167","data-real-column":"19","data-injected-source":"enter-next",
                                children:"今天待上工"
                              }),
                              (0,a.jsx)("p",{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:168:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":168,"columnNumber":19,"endLine":168,"endColumn":81,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":168,"column":21}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"168","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"168","data-real-column":"19","data-injected-source":"enter-next",
                                className:"mt-1 text-[22px] font-bold leading-none",
                                children:"1 班"
                              }),
                              (0,a.jsx)("p",{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:169:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":169,"columnNumber":19,"endLine":169,"endColumn":82,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":169,"column":21}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"169","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"169","data-real-column":"19","data-injected-source":"enter-next",
                                className:"mt-1 text-[11px] text-ink/65",
                                children:"晚班外場 · 18:00 開始"
                              })
                            ]
                          }),
                          (0,a.jsxs)(o.N,{
                            "data-source-location":"src/components/app/screens/employer-console.tsx:171:17","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":171,"columnNumber":17,"endLine":175,"endColumn":24,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":171,"column":22}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Card","data-line-number":"171","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"171","data-real-column":"17","data-injected-source":"enter-next",
                            className:"p-4",
                            children:[
                              (0,a.jsx)(o.Q,{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:172:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":172,"columnNumber":19,"endLine":172,"endColumn":39,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"Label","data-line-number":"172","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"172","data-real-column":"19","data-injected-source":"enter-next",
                                children:"待審應徵者"
                              }),
                              (0,a.jsxs)("p",{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:173:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":173,"columnNumber":19,"endLine":173,"endColumn":96,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":173,"column":21}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"173","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"173","data-real-column":"19","data-injected-source":"enter-next",
                                className:"mt-1 text-[22px] font-bold leading-none",
                                children:[B.length," 人"]
                              }),
                              (0,a.jsxs)("p",{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:174:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":174,"columnNumber":19,"endLine":174,"endColumn":88,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":174,"column":21}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"174","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"174","data-real-column":"19","data-injected-source":"enter-next",
                                className:"mt-1 text-[11px] text-ink/65",
                                children:["已錄取 ",Q," 人"]
                              })
                            ]
                          }),
                          (0,a.jsxs)(o.N,{
                            "data-source-location":"src/components/app/screens/employer-console.tsx:176:17","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":176,"columnNumber":17,"endLine":180,"endColumn":24,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":176,"column":22}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Card","data-line-number":"176","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"176","data-real-column":"17","data-injected-source":"enter-next",
                            className:"p-4",
                            children:[
                              (0,a.jsx)(o.Q,{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:177:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":177,"columnNumber":19,"endLine":177,"endColumn":40,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"Label","data-line-number":"177","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"177","data-real-column":"19","data-injected-source":"enter-next",
                                children:"本月薪資結算"
                              }),
                              (0,a.jsx)("p",{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:178:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":178,"columnNumber":19,"endLine":178,"endColumn":93,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":178,"column":21}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"178","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"178","data-real-column":"19","data-injected-source":"enter-next",
                                className:"mt-1 text-[22px] font-bold leading-none",
                                children:(0,o.z)(26400)
                              }),
                              (0,a.jsx)("p",{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:179:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":179,"columnNumber":19,"endLine":179,"endColumn":75,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":179,"column":21}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"179","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"179","data-real-column":"19","data-injected-source":"enter-next",
                                className:"mt-1 text-[11px] text-ink/65",
                                children:"2 筆待確認工時"
                              })
                            ]
                          })
                        ]
                      }),
                      (0,a.jsxs)(o.N,{
                        "data-source-location":"src/components/app/screens/employer-console.tsx:183:15","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":183,"columnNumber":15,"endLine":194,"endColumn":22,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":183,"column":20}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"183","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"183","data-real-column":"15","data-injected-source":"enter-next",
                        className:"mt-3 p-5",
                        children:[
                          (0,a.jsxs)("div",{
                            "data-source-location":"src/components/app/screens/employer-console.tsx:184:17","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":184,"columnNumber":17,"endLine":191,"endColumn":23,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":184,"column":21}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"184","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"184","data-real-column":"17","data-injected-source":"enter-next",
                            className:"flex flex-wrap items-center justify-between gap-3",
                            children:[
                              (0,a.jsxs)("div",{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:185:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":185,"columnNumber":19,"endLine":189,"endColumn":25,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"185","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"185","data-real-column":"19","data-injected-source":"enter-next",
                                children:[
                                  (0,a.jsx)(o.Q,{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:186:21","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":186,"columnNumber":21,"endLine":186,"endColumn":40,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Label","data-line-number":"186","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"186","data-real-column":"21","data-injected-source":"enter-next",
                                    children:"店家資料"
                                  }),
                                  (0,a.jsx)("p",{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:187:21","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":187,"columnNumber":21,"endLine":187,"endColumn":89,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":187,"column":23}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"187","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"187","data-real-column":"21","data-injected-source":"enter-next",
                                    className:"mt-1 text-[17px] font-bold",
                                    children:r.P.name
                                  }),
                                  (0,a.jsxs)("p",{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:188:21","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":188,"columnNumber":21,"endLine":188,"endColumn":133,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":188,"column":23}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"188","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"188","data-real-column":"21","data-injected-source":"enter-next",
                                    className:"mt-0.5 text-[11.5px] text-ink/[0.55]",
                                    children:["統編 ",r.P.taxId," · 負責人 ",r.P.owner]
                                  })
                                ]
                              }),
                              (0,a.jsxs)(o.Z,{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:190:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":190,"columnNumber":19,"endLine":190,"endColumn":84,"elementType":"Pill","tagName":"pill","attributes":[{"name":"tone","hasValue":true,"line":190,"column":24}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Pill","data-line-number":"190","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"190","data-real-column":"19","data-injected-source":"enter-next",
                                tone:"lime",
                                children:[
                                  (0,a.jsx)(s.z,{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:190:37","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":190,"columnNumber":37,"endLine":190,"endColumn":68,"elementType":"RiShieldCheckLine","tagName":"rishieldcheckline","attributes":[{"name":"size","hasValue":true,"line":190,"column":55}],"hasChildren":false,"parentElement":"Pill"}',"data-element-type":"RiShieldCheckLine","data-line-number":"190","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"190","data-real-column":"37","data-injected-source":"enter-next",
                                    size:11
                                  }),
                                  " 統編與店家已驗證"
                                ]
                              })
                            ]
                          }),
                          (0,a.jsx)(o.V,{
                            "data-source-location":"src/components/app/screens/employer-console.tsx:192:17","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":192,"columnNumber":17,"endLine":192,"endColumn":45,"elementType":"Divider","tagName":"divider","attributes":[{"name":"className","hasValue":true,"line":192,"column":25}],"hasChildren":false,"parentElement":"Card"}',"data-element-type":"Divider","data-line-number":"192","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"192","data-real-column":"17","data-injected-source":"enter-next",
                            className:"my-3"
                          }),
                          (0,a.jsxs)("p",{
                            "data-source-location":"src/components/app/screens/employer-console.tsx:193:17","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":193,"columnNumber":17,"endLine":193,"endColumn":98,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":193,"column":19}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"193","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"193","data-real-column":"17","data-injected-source":"enter-next",
                            className:"text-[11.5px] text-ink/[0.55]",
                            children:["收款／薪資支付：",r.P.payout]
                          })
                        ]
                      }),
                      (0,a.jsxs)("div",{
                        "data-source-location":"src/components/app/screens/employer-console.tsx:196:15","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":196,"columnNumber":15,"endLine":220,"endColumn":21,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":196,"column":19}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"196","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"196","data-real-column":"15","data-injected-source":"enter-next",
                        className:"mt-3 grid gap-3 lg:grid-cols-2",
                        children:[
                          (0,a.jsxs)(o.N,{
                            "data-source-location":"src/components/app/screens/employer-console.tsx:197:17","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":197,"columnNumber":17,"endLine":208,"endColumn":24,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":197,"column":22}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Card","data-line-number":"197","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"197","data-real-column":"17","data-injected-source":"enter-next",
                            className:"p-4",
                            children:[
                              (0,a.jsxs)("div",{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:198:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":198,"columnNumber":19,"endLine":201,"endColumn":25,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":198,"column":23}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"198","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"198","data-real-column":"19","data-injected-source":"enter-next",
                                className:"flex items-center justify-between",
                                children:[
                                  (0,a.jsx)("p",{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:199:21","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":199,"columnNumber":21,"endLine":199,"endColumn":67,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":199,"column":23}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"199","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"199","data-real-column":"21","data-injected-source":"enter-next",
                                    className:"text-[13px] font-bold",
                                    children:"今天的班次"
                                  }),
                                  (0,a.jsx)(o.Z,{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:200:21","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":200,"columnNumber":21,"endLine":200,"endColumn":67,"elementType":"Pill","tagName":"pill","attributes":[{"name":"tone","hasValue":true,"line":200,"column":26}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Pill","data-line-number":"200","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"200","data-real-column":"21","data-injected-source":"enter-next",
                                    tone:"outline",
                                    children:R?.dateLabel
                                  })
                                ]
                              }),
                              (0,a.jsx)("p",{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:202:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":202,"columnNumber":19,"endLine":202,"endColumn":85,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":202,"column":21}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"202","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"202","data-real-column":"19","data-injected-source":"enter-next",
                                className:"mt-1.5 text-[12.5px] font-medium",
                                children:R?.title
                              }),
                              (0,a.jsxs)("p",{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:203:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":203,"columnNumber":19,"endLine":203,"endColumn":135,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":203,"column":21}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"203","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"203","data-real-column":"19","data-injected-source":"enter-next",
                                className:"mt-0.5 text-[11px] text-ink/65",
                                children:[R?.start,"–",R?.end," · 錄取 1 人 · ",(0,o.z)(R?.rate??0),"/時"]
                              }),
                              (0,a.jsxs)("div",{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:204:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":204,"columnNumber":19,"endLine":207,"endColumn":25,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":204,"column":23}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"204","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"204","data-real-column":"19","data-injected-source":"enter-next",
                                className:"mt-3 flex gap-2",
                                children:[
                                  (0,a.jsx)(o.K,{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:205:21","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":205,"columnNumber":21,"endLine":205,"endColumn":91,"elementType":"Button","tagName":"button","attributes":[{"name":"size","hasValue":true,"line":205,"column":28},{"name":"onClick","hasValue":true,"line":205,"column":38}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"205","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"205","data-real-column":"21","data-injected-source":"enter-next",
                                    size:"sm",
                                    onClick:()=>b("attendance"),
                                    children:"出勤與 QR"
                                  }),
                                  (0,a.jsx)(o.K,{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:206:21","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":206,"columnNumber":21,"endLine":206,"endColumn":107,"elementType":"Button","tagName":"button","attributes":[{"name":"size","hasValue":true,"line":206,"column":28},{"name":"variant","hasValue":true,"line":206,"column":38},{"name":"onClick","hasValue":true,"line":206,"column":56}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"206","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"206","data-real-column":"21","data-injected-source":"enter-next",
                                    size:"sm",
                                    variant:"outline",
                                    onClick:()=>b("applicants"),
                                    children:"看應徵者"
                                  })
                                ]
                              })
                            ]
                          }),
                          (0,a.jsxs)(o.N,{
                            "data-source-location":"src/components/app/screens/employer-console.tsx:209:17","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":209,"columnNumber":17,"endLine":219,"endColumn":24,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":209,"column":22}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Card","data-line-number":"209","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"209","data-real-column":"17","data-injected-source":"enter-next",
                            className:"p-4",
                            children:[
                              (0,a.jsxs)("div",{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:210:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":210,"columnNumber":19,"endLine":213,"endColumn":25,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":210,"column":23}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"210","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"210","data-real-column":"19","data-injected-source":"enter-next",
                                className:"flex items-center justify-between",
                                children:[
                                  (0,a.jsx)("p",{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:211:21","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":211,"columnNumber":21,"endLine":211,"endColumn":67,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":211,"column":23}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"211","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"211","data-real-column":"21","data-injected-source":"enter-next",
                                    className:"text-[13px] font-bold",
                                    children:"待處理事項"
                                  }),
                                  (0,a.jsxs)(o.Z,{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:212:21","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":212,"columnNumber":21,"endLine":212,"endColumn":76,"elementType":"Pill","tagName":"pill","attributes":[{"name":"tone","hasValue":true,"line":212,"column":26}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Pill","data-line-number":"212","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"212","data-real-column":"21","data-injected-source":"enter-next",
                                    tone:"flame",
                                    children:[
                                      (0,a.jsx)(s.w,{
                                        "data-source-location":"src/components/app/screens/employer-console.tsx:212:40","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":212,"columnNumber":40,"endLine":212,"endColumn":65,"elementType":"RiAlertLine","tagName":"rialertline","attributes":[{"name":"size","hasValue":true,"line":212,"column":52}],"hasChildren":false,"parentElement":"Pill"}',"data-element-type":"RiAlertLine","data-line-number":"212","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"212","data-real-column":"40","data-injected-source":"enter-next",
                                        size:10
                                      }),
                                      " 2 件"
                                    ]
                                  })
                                ]
                              }),
                              (0,a.jsxs)("ul",{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:214:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":214,"columnNumber":19,"endLine":217,"endColumn":24,"elementType":"ul","tagName":"ul","attributes":[{"name":"className","hasValue":true,"line":214,"column":22}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"ul","data-line-number":"214","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"214","data-real-column":"19","data-injected-source":"enter-next",
                                className:"mt-2 space-y-2 text-[11.5px] text-ink/[0.65]",
                                children:[
                                  (0,a.jsxs)("li",{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:215:21","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":215,"columnNumber":21,"endLine":215,"endColumn":140,"elementType":"li","tagName":"li","attributes":[{"name":"className","hasValue":true,"line":215,"column":24}],"hasChildren":true,"parentElement":"ul"}',"data-element-type":"li","data-line-number":"215","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"215","data-real-column":"21","data-injected-source":"enter-next",
                                    className:"flex items-start gap-2",
                                    children:[
                                      (0,a.jsx)("span",{
                                        "data-source-location":"src/components/app/screens/employer-console.tsx:215:60","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":215,"columnNumber":60,"endLine":215,"endColumn":125,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":215,"column":65}],"hasChildren":false,"parentElement":"li"}',"data-element-type":"span","data-line-number":"215","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"215","data-real-column":"60","data-injected-source":"enter-next",
                                        className:"mt-1.5 size-1 shrink-0 rounded-full bg-flame"
                                      }),
                                      "1 筆工時需要你確認"
                                    ]
                                  }),
                                  (0,a.jsxs)("li",{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:216:21","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":216,"columnNumber":21,"endLine":216,"endColumn":143,"elementType":"li","tagName":"li","attributes":[{"name":"className","hasValue":true,"line":216,"column":24}],"hasChildren":true,"parentElement":"ul"}',"data-element-type":"li","data-line-number":"216","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"216","data-real-column":"21","data-injected-source":"enter-next",
                                    className:"flex items-start gap-2",
                                    children:[
                                      (0,a.jsx)("span",{
                                        "data-source-location":"src/components/app/screens/employer-console.tsx:216:60","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":216,"columnNumber":60,"endLine":216,"endColumn":125,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":216,"column":65}],"hasChildren":false,"parentElement":"li"}',"data-element-type":"span","data-line-number":"216","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"216","data-real-column":"60","data-injected-source":"enter-next",
                                        className:"mt-1.5 size-1 shrink-0 rounded-full bg-flame"
                                      }),
                                      "1 位工作者需要補加保資料"
                                    ]
                                  })
                                ]
                              }),
                              (0,a.jsx)("p",{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:218:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":218,"columnNumber":19,"endLine":218,"endColumn":87,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":218,"column":21}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"218","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"218","data-real-column":"19","data-injected-source":"enter-next",
                                className:"mt-2 text-[10.5px] text-ink/60",
                                children:"處理後會同步到工作者的上工與錢包頁。"
                              })
                            ]
                          })
                        ]
                      })
                    ]
                  }):null,
                  "post"===y?(0,a.jsxs)("div",{
                    "data-source-location":"src/components/app/screens/employer-console.tsx:225:13","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":225,"columnNumber":13,"endLine":347,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":225,"column":17}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"225","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"225","data-real-column":"13","data-injected-source":"enter-next",
                    className:"grid gap-3 lg:grid-cols-[1.2fr_1fr]",
                    children:[
                      (0,a.jsxs)(o.N,{
                        "data-source-location":"src/components/app/screens/employer-console.tsx:226:15","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":226,"columnNumber":15,"endLine":322,"endColumn":22,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":226,"column":20}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Card","data-line-number":"226","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"226","data-real-column":"15","data-injected-source":"enter-next",
                        className:"p-5",
                        children:[
                          (0,a.jsx)(o.Q,{
                            "data-source-location":"src/components/app/screens/employer-console.tsx:227:17","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":227,"columnNumber":17,"endLine":227,"endColumn":36,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"Label","data-line-number":"227","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"227","data-real-column":"17","data-injected-source":"enter-next",
                            children:"發布職缺"
                          }),
                          (0,a.jsxs)("div",{
                            "data-source-location":"src/components/app/screens/employer-console.tsx:228:17","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":228,"columnNumber":17,"endLine":321,"endColumn":23,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":228,"column":21}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"228","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"228","data-real-column":"17","data-injected-source":"enter-next",
                            className:"mt-3 space-y-3",
                            children:[
                              (0,a.jsxs)("label",{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:229:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":229,"columnNumber":19,"endLine":237,"endColumn":27,"elementType":"label","tagName":"label","attributes":[{"name":"className","hasValue":true,"line":229,"column":25}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"label","data-line-number":"229","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"229","data-real-column":"19","data-injected-source":"enter-next",
                                className:"block",
                                children:[
                                  (0,a.jsx)("span",{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:230:21","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":230,"columnNumber":21,"endLine":230,"endColumn":80,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":230,"column":26}],"hasChildren":true,"parentElement":"label"}',"data-element-type":"span","data-line-number":"230","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"230","data-real-column":"21","data-injected-source":"enter-next",
                                    className:"text-[11.5px] text-ink/[0.55]",
                                    children:"職缺名稱"
                                  }),
                                  (0,a.jsx)("input",{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:231:21","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":231,"columnNumber":21,"endLine":236,"endColumn":23,"elementType":"input","tagName":"input","attributes":[{"name":"value","hasValue":true,"line":232,"column":22},{"name":"onChange","hasValue":true,"line":233,"column":22},{"name":"placeholder","hasValue":true,"line":234,"column":22},{"name":"className","hasValue":true,"line":235,"column":22}],"hasChildren":false,"parentElement":"label"}',"data-element-type":"input","data-line-number":"231","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"231","data-real-column":"21","data-injected-source":"enter-next",
                                    value:z.title,
                                    onChange:e=>P({...z,title:e.target.value}),
                                    placeholder:"例如：平日晚班外場",
                                    className:"mt-1 h-11 w-full rounded-xl border border-ink/[0.15] bg-card px-3 text-[12.5px] outline-none"
                                  })
                                ]
                              }),
                              (0,a.jsxs)("div",{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:238:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":238,"columnNumber":19,"endLine":255,"endColumn":25,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"238","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"238","data-real-column":"19","data-injected-source":"enter-next",
                                children:[
                                  (0,a.jsx)("span",{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:239:21","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":239,"columnNumber":21,"endLine":239,"endColumn":78,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":239,"column":26}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"239","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"239","data-real-column":"21","data-injected-source":"enter-next",
                                    className:"text-[11.5px] text-ink/[0.55]",
                                    children:"類別"
                                  }),
                                  (0,a.jsx)("div",{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:240:21","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":240,"columnNumber":21,"endLine":254,"endColumn":27,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":240,"column":25}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"240","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"240","data-real-column":"21","data-injected-source":"enter-next",
                                    className:"mt-1.5 flex flex-wrap gap-1.5",
                                    children:p.map(e=>(0,a.jsx)("button",{
                                      "data-source-location":"src/components/app/screens/employer-console.tsx:242:25","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":242,"columnNumber":25,"endLine":252,"endColumn":34,"elementType":"button","tagName":"button","attributes":[{"name":"key","hasValue":true,"line":243,"column":26},{"name":"type","hasValue":true,"line":244,"column":26},{"name":"onClick","hasValue":true,"line":245,"column":26},{"name":"className","hasValue":true,"line":246,"column":26}],"hasChildren":true,"parentElement":null}',"data-element-type":"button","data-line-number":"242","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"242","data-real-column":"25","data-injected-source":"enter-next",
                                      type:"button",
                                      onClick:()=>P({...z,category:e}),
                                      className:(0,c.f)("rounded-full border px-3 py-1.5 text-[11.5px]",z.category===e?"border-ink bg-lime font-medium":"border-ink/[0.15]"),
                                      children:e
                                    },e))
                                  })
                                ]
                              }),
                              (0,a.jsx)("div",{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:256:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":256,"columnNumber":19,"endLine":273,"endColumn":25,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":256,"column":23}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"256","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"256","data-real-column":"19","data-injected-source":"enter-next",
                                className:"grid grid-cols-2 gap-2 sm:grid-cols-4",
                                children:[["日期","date","date"],["開始","start","time"],["結束","end","time"],["人數","headcount","number"]].map(([e,n,t])=>(0,a.jsxs)("label",{
                                  "data-source-location":"src/components/app/screens/employer-console.tsx:263:23","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":263,"columnNumber":23,"endLine":271,"endColumn":31,"elementType":"label","tagName":"label","attributes":[{"name":"key","hasValue":true,"line":263,"column":29},{"name":"className","hasValue":true,"line":263,"column":39}],"hasChildren":true,"parentElement":null}',"data-element-type":"label","data-line-number":"263","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"263","data-real-column":"23","data-injected-source":"enter-next",
                                  className:"block",
                                  children:[
                                    (0,a.jsx)("span",{
                                      "data-source-location":"src/components/app/screens/employer-console.tsx:264:25","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":264,"columnNumber":25,"endLine":264,"endColumn":85,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":264,"column":30}],"hasChildren":true,"parentElement":"label"}',"data-element-type":"span","data-line-number":"264","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"264","data-real-column":"25","data-injected-source":"enter-next",
                                      className:"text-[11px] text-ink/[0.55]",
                                      children:e
                                    }),
                                    (0,a.jsx)("input",{
                                      "data-source-location":"src/components/app/screens/employer-console.tsx:265:25","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":265,"columnNumber":25,"endLine":270,"endColumn":27,"elementType":"input","tagName":"input","attributes":[{"name":"type","hasValue":true,"line":266,"column":26},{"name":"value","hasValue":true,"line":267,"column":26},{"name":"onChange","hasValue":true,"line":268,"column":26},{"name":"className","hasValue":true,"line":269,"column":26}],"hasChildren":false,"parentElement":"label"}',"data-element-type":"input","data-line-number":"265","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"265","data-real-column":"25","data-injected-source":"enter-next",
                                      type:t,
                                      value:z[n],
                                      onChange:e=>P({...z,[n]:e.target.value}),
                                      className:"mt-1 h-10 w-full rounded-xl border border-ink/[0.15] bg-card px-2 text-[12px] outline-none"
                                    })
                                  ]
                                },n))
                              }),
                              (0,a.jsxs)("div",{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:274:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":274,"columnNumber":19,"endLine":296,"endColumn":25,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":274,"column":23}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"274","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"274","data-real-column":"19","data-injected-source":"enter-next",
                                className:"grid grid-cols-2 gap-2",
                                children:[
                                  (0,a.jsxs)("label",{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:275:21","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":275,"columnNumber":21,"endLine":283,"endColumn":29,"elementType":"label","tagName":"label","attributes":[{"name":"className","hasValue":true,"line":275,"column":27}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"label","data-line-number":"275","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"275","data-real-column":"21","data-injected-source":"enter-next",
                                    className:"block",
                                    children:[
                                      (0,a.jsx)("span",{
                                        "data-source-location":"src/components/app/screens/employer-console.tsx:276:23","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":276,"columnNumber":23,"endLine":276,"endColumn":78,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":276,"column":28}],"hasChildren":true,"parentElement":"label"}',"data-element-type":"span","data-line-number":"276","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"276","data-real-column":"23","data-injected-source":"enter-next",
                                        className:"text-[11px] text-ink/[0.55]",
                                        children:"時薪"
                                      }),
                                      (0,a.jsx)("input",{
                                        "data-source-location":"src/components/app/screens/employer-console.tsx:277:23","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":277,"columnNumber":23,"endLine":282,"endColumn":25,"elementType":"input","tagName":"input","attributes":[{"name":"value","hasValue":true,"line":278,"column":24},{"name":"onChange","hasValue":true,"line":279,"column":24},{"name":"inputMode","hasValue":true,"line":280,"column":24},{"name":"className","hasValue":true,"line":281,"column":24}],"hasChildren":false,"parentElement":"label"}',"data-element-type":"input","data-line-number":"277","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"277","data-real-column":"23","data-injected-source":"enter-next",
                                        value:z.rate,
                                        onChange:e=>P({...z,rate:e.target.value}),
                                        inputMode:"numeric",
                                        className:"mt-1 h-10 w-full rounded-xl border border-ink/[0.15] bg-card px-2 font-mono text-[12px] outline-none"
                                      })
                                    ]
                                  }),
                                  (0,a.jsxs)("label",{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:284:21","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":284,"columnNumber":21,"endLine":295,"endColumn":29,"elementType":"label","tagName":"label","attributes":[{"name":"className","hasValue":true,"line":284,"column":27}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"label","data-line-number":"284","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"284","data-real-column":"21","data-injected-source":"enter-next",
                                    className:"block",
                                    children:[
                                      (0,a.jsx)("span",{
                                        "data-source-location":"src/components/app/screens/employer-console.tsx:285:23","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":285,"columnNumber":23,"endLine":285,"endColumn":78,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":285,"column":28}],"hasChildren":true,"parentElement":"label"}',"data-element-type":"span","data-line-number":"285","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"285","data-real-column":"23","data-injected-source":"enter-next",
                                        className:"text-[11px] text-ink/[0.55]",
                                        children:"區域"
                                      }),
                                      (0,a.jsx)("select",{
                                        "data-source-location":"src/components/app/screens/employer-console.tsx:286:23","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":286,"columnNumber":23,"endLine":294,"endColumn":32,"elementType":"select","tagName":"select","attributes":[{"name":"value","hasValue":true,"line":287,"column":24},{"name":"onChange","hasValue":true,"line":288,"column":24},{"name":"className","hasValue":true,"line":289,"column":24}],"hasChildren":true,"parentElement":"label"}',"data-element-type":"select","data-line-number":"286","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"286","data-real-column":"23","data-injected-source":"enter-next",
                                        value:z.district,
                                        onChange:e=>P({...z,district:e.target.value}),
                                        className:"mt-1 h-10 w-full rounded-xl border border-ink/[0.15] bg-card px-2 text-[12px] outline-none",
                                        children:["大安區","中山區","信義區","中正區"].map(e=>(0,a.jsx)("option",{
                                          "data-source-location":"src/components/app/screens/employer-console.tsx:292:27","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":292,"columnNumber":27,"endLine":292,"endColumn":61,"elementType":"option","tagName":"option","attributes":[{"name":"key","hasValue":true,"line":292,"column":34}],"hasChildren":true,"parentElement":null}',"data-element-type":"option","data-line-number":"292","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"292","data-real-column":"27","data-injected-source":"enter-next",
                                          children:e
                                        },e))
                                      })
                                    ]
                                  })
                                ]
                              }),
                              (0,a.jsxs)("label",{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:297:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":297,"columnNumber":19,"endLine":306,"endColumn":27,"elementType":"label","tagName":"label","attributes":[{"name":"className","hasValue":true,"line":297,"column":25}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"label","data-line-number":"297","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"297","data-real-column":"19","data-injected-source":"enter-next",
                                className:"block",
                                children:[
                                  (0,a.jsx)("span",{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:298:21","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":298,"columnNumber":21,"endLine":298,"endColumn":80,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":298,"column":26}],"hasChildren":true,"parentElement":"label"}',"data-element-type":"span","data-line-number":"298","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"298","data-real-column":"21","data-injected-source":"enter-next",
                                    className:"text-[11.5px] text-ink/[0.55]",
                                    children:"工作內容"
                                  }),
                                  (0,a.jsx)("textarea",{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:299:21","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":299,"columnNumber":21,"endLine":305,"endColumn":23,"elementType":"textarea","tagName":"textarea","attributes":[{"name":"value","hasValue":true,"line":300,"column":22},{"name":"onChange","hasValue":true,"line":301,"column":22},{"name":"rows","hasValue":true,"line":302,"column":22},{"name":"className","hasValue":true,"line":303,"column":22},{"name":"placeholder","hasValue":true,"line":304,"column":22}],"hasChildren":false,"parentElement":"label"}',"data-element-type":"textarea","data-line-number":"299","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"299","data-real-column":"21","data-injected-source":"enter-next",
                                    value:z.description,
                                    onChange:e=>P({...z,description:e.target.value}),
                                    rows:3,
                                    className:"mt-1 w-full resize-none rounded-xl border border-ink/[0.15] bg-card px-3 py-2 text-[12px] outline-none",
                                    placeholder:"說明現場分工、集合方式與休息規則"
                                  })
                                ]
                              }),
                              (0,a.jsxs)("button",{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:307:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":307,"columnNumber":19,"endLine":316,"endColumn":28,"elementType":"button","tagName":"button","attributes":[{"name":"type","hasValue":true,"line":308,"column":20},{"name":"onClick","hasValue":true,"line":309,"column":20},{"name":"className","hasValue":true,"line":310,"column":20}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"button","data-line-number":"307","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"307","data-real-column":"19","data-injected-source":"enter-next",
                                type:"button",
                                onClick:()=>P({...z,insurance:!z.insurance}),
                                className:"flex w-full items-center justify-between rounded-xl border border-ink/[0.12] px-3 py-2.5 text-[11.5px]",
                                children:[
                                  "需要工作者加保資料",
                                  (0,a.jsx)("span",{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:313:21","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":313,"columnNumber":21,"endLine":315,"endColumn":28,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":313,"column":26}],"hasChildren":true,"parentElement":"button"}',"data-element-type":"span","data-line-number":"313","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"313","data-real-column":"21","data-injected-source":"enter-next",
                                    className:(0,c.f)("flex h-5 w-9 items-center rounded-full p-0.5",z.insurance?"bg-ink":"bg-ink/[0.15]"),
                                    children:(0,a.jsx)("span",{
                                      "data-source-location":"src/components/app/screens/employer-console.tsx:314:23","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":314,"columnNumber":23,"endLine":314,"endColumn":127,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":314,"column":28}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"span","data-line-number":"314","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"314","data-real-column":"23","data-injected-source":"enter-next",
                                      className:(0,c.f)("size-4 rounded-full bg-card transition",z.insurance?"translate-x-4":"")
                                    })
                                  })
                                ]
                              }),
                              (0,a.jsx)(o.K,{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:317:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":317,"columnNumber":19,"endLine":319,"endColumn":28,"elementType":"Button","tagName":"button","attributes":[{"name":"className","hasValue":true,"line":317,"column":26},{"name":"disabled","hasValue":true,"line":317,"column":45},{"name":"onClick","hasValue":true,"line":317,"column":75}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"317","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"317","data-real-column":"19","data-injected-source":"enter-next",
                                className:"w-full",
                                disabled:!z.title.trim(),
                                onClick:()=>{
                                  z.title.trim()&&(x({
                                    id:`job-${Date.now()}`,
                                    employerId:"emp-1",
                                    title:z.title,
                                    category:z.category,
                                    city:"台北市",
                                    district:z.district,
                                    address:r.P.address,
                                    meetingPoint:"店門口右側員工入口",
                                    distanceKm:.8,
                                    date:z.date,
                                    dateLabel:`${z.date.slice(5,7)}/${z.date.slice(8,10)}`,
                                    start:z.start,
                                    end:z.end,
                                    rate:Number(z.rate)||200,
                                    headcount:Number(z.headcount)||1,
                                    urgent:!1,
                                    instant:!1,
                                    description:z.description||"由店家發布的示範職缺。",
                                    tasks:["現場支援","環境整理"],
                                    skills:["可久站"],
                                    requirements:["需年滿 18 歲"],
                                    dressCode:"黑色上衣、深色長褲",
                                    bring:["身分證件"],
                                    breakNote:"休息時間依現場安排",
                                    transport:"捷運大安站步行 6 分鐘",
                                    insuranceRequired:z.insurance,
                                    insuranceNote:z.insurance?"本班次需加保資料":"本班次不需額外加保",
                                    slots:[`全程 ${z.start}–${z.end}`],
                                    tags:["新發布"]
                                  }),f(!0),P({...z,title:"",description:""}))
                                },
                                children:"發布職缺"
                              }),
                              (0,a.jsx)("p",{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:320:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":320,"columnNumber":19,"endLine":320,"endColumn":89,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":320,"column":21}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"320","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"320","data-real-column":"19","data-injected-source":"enter-next",
                                className:"text-[10.5px] text-ink/60",
                                children:"示範職缺會立即出現在工作者找班列表，重整後仍保留。"
                              })
                            ]
                          })
                        ]
                      }),
                      (0,a.jsxs)("div",{
                        "data-source-location":"src/components/app/screens/employer-console.tsx:324:15","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":324,"columnNumber":15,"endLine":346,"endColumn":21,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":324,"column":19}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"324","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"324","data-real-column":"15","data-injected-source":"enter-next",
                        className:"space-y-3",
                        children:[
                          h?(0,a.jsxs)(o.N,{
                            "data-source-location":"src/components/app/screens/employer-console.tsx:326:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":326,"columnNumber":19,"endLine":333,"endColumn":26,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":326,"column":24}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"326","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"326","data-real-column":"19","data-injected-source":"enter-next",
                            className:"border-lime bg-lime/40 p-4",
                            children:[
                              (0,a.jsxs)("p",{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:327:21","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":327,"columnNumber":21,"endLine":329,"endColumn":25,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":327,"column":23}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"327","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"327","data-real-column":"21","data-injected-source":"enter-next",
                                className:"flex items-center gap-1.5 text-[12.5px] font-semibold",
                                children:[
                                  (0,a.jsx)(s.D,{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:328:23","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":328,"columnNumber":23,"endLine":328,"endColumn":48,"elementType":"RiCheckLine","tagName":"richeckline","attributes":[{"name":"size","hasValue":true,"line":328,"column":35}],"hasChildren":false,"parentElement":"p"}',"data-element-type":"RiCheckLine","data-line-number":"328","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"328","data-real-column":"23","data-injected-source":"enter-next",
                                    size:15
                                  }),
                                  " 已發布，工作者端可看到"
                                ]
                              }),
                              (0,a.jsxs)(n.default,{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:330:21","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":330,"columnNumber":21,"endLine":332,"endColumn":28,"elementType":"Link","tagName":"link","attributes":[{"name":"href","hasValue":true,"line":330,"column":26},{"name":"className","hasValue":true,"line":330,"column":39}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"Link","data-line-number":"330","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"330","data-real-column":"21","data-injected-source":"enter-next",
                                href:"/jobs",
                                className:"mt-1 inline-flex items-center text-[11.5px] underline",
                                children:[
                                  "到找班頁查看 ",
                                  (0,a.jsx)(s.t,{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:331:30","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":331,"columnNumber":30,"endLine":331,"endColumn":62,"elementType":"RiArrowRightUpLine","tagName":"riarrowrightupline","attributes":[{"name":"size","hasValue":true,"line":331,"column":49}],"hasChildren":false,"parentElement":"Link"}',"data-element-type":"RiArrowRightUpLine","data-line-number":"331","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"331","data-real-column":"30","data-injected-source":"enter-next",
                                    size:12
                                  })
                                ]
                              })
                            ]
                          }):null,
                          (0,a.jsxs)(o.N,{
                            "data-source-location":"src/components/app/screens/employer-console.tsx:335:17","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":335,"columnNumber":17,"endLine":345,"endColumn":24,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":335,"column":22}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Card","data-line-number":"335","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"335","data-real-column":"17","data-injected-source":"enter-next",
                            className:"p-4",
                            children:[
                              (0,a.jsx)(o.Q,{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:336:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":336,"columnNumber":19,"endLine":336,"endColumn":41,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"Label","data-line-number":"336","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"336","data-real-column":"19","data-injected-source":"enter-next",
                                children:"目前上架的職缺"
                              }),
                              (0,a.jsx)("div",{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:337:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":337,"columnNumber":19,"endLine":344,"endColumn":25,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":337,"column":23}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"337","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"337","data-real-column":"19","data-injected-source":"enter-next",
                                className:"mt-2 space-y-2",
                                children:e.jobs.slice(0,3).map(e=>(0,a.jsxs)("div",{
                                  "data-source-location":"src/components/app/screens/employer-console.tsx:339:23","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":339,"columnNumber":23,"endLine":342,"endColumn":29,"elementType":"div","tagName":"div","attributes":[{"name":"key","hasValue":true,"line":339,"column":27},{"name":"className","hasValue":true,"line":339,"column":41}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"339","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"339","data-real-column":"23","data-injected-source":"enter-next",
                                  className:"rounded-xl bg-secondary/60 px-3 py-2.5",
                                  children:[
                                    (0,a.jsx)("p",{
                                      "data-source-location":"src/components/app/screens/employer-console.tsx:340:25","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":340,"columnNumber":25,"endLine":340,"endColumn":80,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":340,"column":27}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"340","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"340","data-real-column":"25","data-injected-source":"enter-next",
                                      className:"text-[12px] font-medium",
                                      children:e.title
                                    }),
                                    (0,a.jsxs)("p",{
                                      "data-source-location":"src/components/app/screens/employer-console.tsx:341:25","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":341,"columnNumber":25,"endLine":341,"endColumn":161,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":341,"column":27}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"341","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"341","data-real-column":"25","data-injected-source":"enter-next",
                                      className:"mt-0.5 text-[10.5px] text-ink/65",
                                      children:[e.dateLabel," ",e.start,"–",e.end," · ",(0,o.z)(e.rate),"/時 · ",e.headcount," 人"]
                                    })
                                  ]
                                },e.id))
                              })
                            ]
                          })
                        ]
                      })
                    ]
                  }):null,
                  "applicants"===y?(0,a.jsxs)(o.N,{
                    "data-source-location":"src/components/app/screens/employer-console.tsx:351:13","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":351,"columnNumber":13,"endLine":415,"endColumn":20,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":351,"column":18}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"351","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"351","data-real-column":"13","data-injected-source":"enter-next",
                    className:"p-4",
                    children:[
                      (0,a.jsxs)("div",{
                        "data-source-location":"src/components/app/screens/employer-console.tsx:352:15","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":352,"columnNumber":15,"endLine":358,"endColumn":21,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":352,"column":19}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"352","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"352","data-real-column":"15","data-injected-source":"enter-next",
                        className:"flex flex-wrap items-center justify-between gap-2",
                        children:[
                          (0,a.jsxs)("div",{
                            "data-source-location":"src/components/app/screens/employer-console.tsx:353:17","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":353,"columnNumber":17,"endLine":356,"endColumn":23,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"353","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"353","data-real-column":"17","data-injected-source":"enter-next",
                            children:[
                              (0,a.jsxs)(o.Q,{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:354:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":354,"columnNumber":19,"endLine":354,"endColumn":54,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Label","data-line-number":"354","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"354","data-real-column":"19","data-injected-source":"enter-next",
                                children:["應徵者管理 · ",S?.title]
                              }),
                              (0,a.jsx)("p",{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:355:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":355,"columnNumber":19,"endLine":355,"endColumn":91,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":355,"column":21}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"355","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"355","data-real-column":"19","data-injected-source":"enter-next",
                                className:"mt-1 text-[11.5px] text-ink/65",
                                children:"只顯示可驗證的信任資訊，不提供單一分數排名。"
                              })
                            ]
                          }),
                          (0,a.jsxs)(o.Z,{
                            "data-source-location":"src/components/app/screens/employer-console.tsx:357:17","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":357,"columnNumber":17,"endLine":357,"endColumn":64,"elementType":"Pill","tagName":"pill","attributes":[{"name":"tone","hasValue":true,"line":357,"column":22}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Pill","data-line-number":"357","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"357","data-real-column":"17","data-injected-source":"enter-next",
                            tone:"outline",
                            children:["待審 ",B.length]
                          })
                        ]
                      }),
                      (0,a.jsx)("div",{
                        "data-source-location":"src/components/app/screens/employer-console.tsx:359:15","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":359,"columnNumber":15,"endLine":413,"endColumn":21,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":359,"column":19}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"359","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"359","data-real-column":"15","data-injected-source":"enter-next",
                        className:"mt-3 space-y-2.5",
                        children:e.applicants.map(e=>(0,a.jsxs)("div",{
                          "data-source-location":"src/components/app/screens/employer-console.tsx:361:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":361,"columnNumber":19,"endLine":411,"endColumn":25,"elementType":"div","tagName":"div","attributes":[{"name":"key","hasValue":true,"line":361,"column":23},{"name":"className","hasValue":true,"line":361,"column":42}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"361","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"361","data-real-column":"19","data-injected-source":"enter-next",
                          className:"rounded-2xl border border-ink/[0.12] p-3.5",
                          children:[
                            (0,a.jsxs)("div",{
                              "data-source-location":"src/components/app/screens/employer-console.tsx:362:21","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":362,"columnNumber":21,"endLine":375,"endColumn":27,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":362,"column":25}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"362","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"362","data-real-column":"21","data-injected-source":"enter-next",
                              className:"flex flex-wrap items-start justify-between gap-2",
                              children:[
                                (0,a.jsxs)("div",{
                                  "data-source-location":"src/components/app/screens/employer-console.tsx:363:23","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":363,"columnNumber":23,"endLine":371,"endColumn":29,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":363,"column":27}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"363","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"363","data-real-column":"23","data-injected-source":"enter-next",
                                  className:"flex items-center gap-2.5",
                                  children:[
                                    (0,a.jsx)("span",{
                                      "data-source-location":"src/components/app/screens/employer-console.tsx:364:25","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":364,"columnNumber":25,"endLine":366,"endColumn":32,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":364,"column":30}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"364","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"364","data-real-column":"25","data-injected-source":"enter-next",
                                      className:"flex size-9 items-center justify-center rounded-full bg-secondary text-[12px] font-bold",
                                      children:e.name.slice(0,1)
                                    }),
                                    (0,a.jsxs)("div",{
                                      "data-source-location":"src/components/app/screens/employer-console.tsx:367:25","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":367,"columnNumber":25,"endLine":370,"endColumn":31,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"367","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"367","data-real-column":"25","data-injected-source":"enter-next",
                                      children:[
                                        (0,a.jsx)("p",{
                                          "data-source-location":"src/components/app/screens/employer-console.tsx:368:27","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":368,"columnNumber":27,"endLine":368,"endColumn":88,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":368,"column":29}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"368","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"368","data-real-column":"27","data-injected-source":"enter-next",
                                          className:"text-[13px] font-semibold",
                                          children:e.name
                                        }),
                                        (0,a.jsx)("p",{
                                          "data-source-location":"src/components/app/screens/employer-console.tsx:369:27","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":369,"columnNumber":27,"endLine":369,"endColumn":92,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":369,"column":29}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"369","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"369","data-real-column":"27","data-injected-source":"enter-next",
                                          className:"text-[10.5px] text-ink/65",
                                          children:e.headline
                                        })
                                      ]
                                    })
                                  ]
                                }),
                                (0,a.jsx)(o.Z,{
                                  "data-source-location":"src/components/app/screens/employer-console.tsx:372:23","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":372,"columnNumber":23,"endLine":374,"endColumn":30,"elementType":"Pill","tagName":"pill","attributes":[{"name":"tone","hasValue":true,"line":372,"column":28}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Pill","data-line-number":"372","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"372","data-real-column":"23","data-injected-source":"enter-next",
                                  tone:"錄取"===e.status?"lime":"婉拒"===e.status?"muted":"outline",
                                  children:e.status
                                })
                              ]
                            }),
                            (0,a.jsxs)("div",{
                              "data-source-location":"src/components/app/screens/employer-console.tsx:376:21","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":376,"columnNumber":21,"endLine":389,"endColumn":27,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":376,"column":25}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"376","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"376","data-real-column":"21","data-injected-source":"enter-next",
                              className:"mt-2.5 grid grid-cols-3 gap-2 text-center",
                              children:[
                                (0,a.jsxs)("div",{
                                  "data-source-location":"src/components/app/screens/employer-console.tsx:377:23","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":377,"columnNumber":23,"endLine":380,"endColumn":29,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":377,"column":27}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"377","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"377","data-real-column":"23","data-injected-source":"enter-next",
                                  className:"rounded-lg bg-secondary/60 py-1.5",
                                  children:[
                                    (0,a.jsx)("p",{
                                      "data-source-location":"src/components/app/screens/employer-console.tsx:378:25","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":378,"columnNumber":25,"endLine":378,"endColumn":103,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":378,"column":27}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"378","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"378","data-real-column":"25","data-injected-source":"enter-next",
                                      className:"font-mono text-[12px] font-bold",
                                      children:e.completedShifts
                                    }),
                                    (0,a.jsx)("p",{
                                      "data-source-location":"src/components/app/screens/employer-console.tsx:379:25","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":379,"columnNumber":25,"endLine":379,"endColumn":77,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":379,"column":27}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"379","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"379","data-real-column":"25","data-injected-source":"enter-next",
                                      className:"text-[9.5px] text-ink/[0.45]",
                                      children:"完成班次"
                                    })
                                  ]
                                }),
                                (0,a.jsxs)("div",{
                                  "data-source-location":"src/components/app/screens/employer-console.tsx:381:23","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":381,"columnNumber":23,"endLine":384,"endColumn":29,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":381,"column":27}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"381","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"381","data-real-column":"23","data-injected-source":"enter-next",
                                  className:"rounded-lg bg-secondary/60 py-1.5",
                                  children:[
                                    (0,a.jsxs)("p",{
                                      "data-source-location":"src/components/app/screens/employer-console.tsx:382:25","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":382,"columnNumber":25,"endLine":382,"endColumn":99,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":382,"column":27}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"382","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"382","data-real-column":"25","data-injected-source":"enter-next",
                                      className:"font-mono text-[12px] font-bold",
                                      children:[e.onTimeRate,"%"]
                                    }),
                                    (0,a.jsx)("p",{
                                      "data-source-location":"src/components/app/screens/employer-console.tsx:383:25","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":383,"columnNumber":25,"endLine":383,"endColumn":76,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":383,"column":27}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"383","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"383","data-real-column":"25","data-injected-source":"enter-next",
                                      className:"text-[9.5px] text-ink/[0.45]",
                                      children:"準時率"
                                    })
                                  ]
                                }),
                                (0,a.jsxs)("div",{
                                  "data-source-location":"src/components/app/screens/employer-console.tsx:385:23","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":385,"columnNumber":23,"endLine":388,"endColumn":29,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":385,"column":27}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"385","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"385","data-real-column":"23","data-injected-source":"enter-next",
                                  className:"rounded-lg bg-secondary/60 py-1.5",
                                  children:[
                                    (0,a.jsx)("p",{
                                      "data-source-location":"src/components/app/screens/employer-console.tsx:386:25","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":386,"columnNumber":25,"endLine":386,"endColumn":99,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":386,"column":27}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"386","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"386","data-real-column":"25","data-injected-source":"enter-next",
                                      className:"font-mono text-[12px] font-bold",
                                      children:e.repeatHires
                                    }),
                                    (0,a.jsx)("p",{
                                      "data-source-location":"src/components/app/screens/employer-console.tsx:387:25","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":387,"columnNumber":25,"endLine":387,"endColumn":77,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":387,"column":27}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"387","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"387","data-real-column":"25","data-injected-source":"enter-next",
                                      className:"text-[9.5px] text-ink/[0.45]",
                                      children:"回任次數"
                                    })
                                  ]
                                })
                              ]
                            }),
                            (0,a.jsxs)("div",{
                              "data-source-location":"src/components/app/screens/employer-console.tsx:390:21","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":390,"columnNumber":21,"endLine":395,"endColumn":27,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":390,"column":25}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"390","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"390","data-real-column":"21","data-injected-source":"enter-next",
                              className:"mt-2 flex flex-wrap items-center gap-1.5",
                              children:[
                                e.badges.map(e=>(0,a.jsx)(o.Z,{
                                  "data-source-location":"src/components/app/screens/employer-console.tsx:392:25","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":392,"columnNumber":25,"endLine":392,"endColumn":70,"elementType":"Pill","tagName":"pill","attributes":[{"name":"key","hasValue":true,"line":392,"column":30},{"name":"tone","hasValue":true,"line":392,"column":42}],"hasChildren":true,"parentElement":null}',"data-element-type":"Pill","data-line-number":"392","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"392","data-real-column":"25","data-injected-source":"enter-next",
                                  tone:"muted",
                                  children:e
                                },e)),
                                (0,a.jsx)("span",{
                                  "data-source-location":"src/components/app/screens/employer-console.tsx:394:23","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":394,"columnNumber":23,"endLine":394,"endColumn":94,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":394,"column":28}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"394","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"394","data-real-column":"23","data-injected-source":"enter-next",
                                  className:"text-[10.5px] text-ink/[0.45]",
                                  children:e.note
                                })
                              ]
                            }),
                            (0,a.jsxs)("div",{
                              "data-source-location":"src/components/app/screens/employer-console.tsx:396:21","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":396,"columnNumber":21,"endLine":400,"endColumn":27,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":396,"column":25}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"396","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"396","data-real-column":"21","data-injected-source":"enter-next",
                              className:"mt-2.5 flex gap-2",
                              children:[
                                (0,a.jsx)(o.K,{
                                  "data-source-location":"src/components/app/screens/employer-console.tsx:397:23","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":397,"columnNumber":23,"endLine":397,"endColumn":123,"elementType":"Button","tagName":"button","attributes":[{"name":"size","hasValue":true,"line":397,"column":30},{"name":"className","hasValue":true,"line":397,"column":40},{"name":"onClick","hasValue":true,"line":397,"column":59}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"397","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"397","data-real-column":"23","data-injected-source":"enter-next",
                                  size:"sm",
                                  className:"flex-1",
                                  onClick:()=>d(e.id,"錄取"),
                                  children:"錄取"
                                }),
                                (0,a.jsx)(o.K,{
                                  "data-source-location":"src/components/app/screens/employer-console.tsx:398:23","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":398,"columnNumber":23,"endLine":398,"endColumn":141,"elementType":"Button","tagName":"button","attributes":[{"name":"size","hasValue":true,"line":398,"column":30},{"name":"variant","hasValue":true,"line":398,"column":40},{"name":"className","hasValue":true,"line":398,"column":58},{"name":"onClick","hasValue":true,"line":398,"column":77}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"398","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"398","data-real-column":"23","data-injected-source":"enter-next",
                                  size:"sm",
                                  variant:"outline",
                                  className:"flex-1",
                                  onClick:()=>d(e.id,"候補"),
                                  children:"候補"
                                }),
                                (0,a.jsx)(o.K,{
                                  "data-source-location":"src/components/app/screens/employer-console.tsx:399:23","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":399,"columnNumber":23,"endLine":399,"endColumn":139,"elementType":"Button","tagName":"button","attributes":[{"name":"size","hasValue":true,"line":399,"column":30},{"name":"variant","hasValue":true,"line":399,"column":40},{"name":"className","hasValue":true,"line":399,"column":56},{"name":"onClick","hasValue":true,"line":399,"column":75}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"399","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"399","data-real-column":"23","data-injected-source":"enter-next",
                                  size:"sm",
                                  variant:"ghost",
                                  className:"flex-1",
                                  onClick:()=>d(e.id,"婉拒"),
                                  children:"婉拒"
                                })
                              ]
                            }),
                            (0,a.jsxs)("div",{
                              "data-source-location":"src/components/app/screens/employer-console.tsx:401:21","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":401,"columnNumber":21,"endLine":410,"endColumn":27,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":401,"column":25}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"401","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"401","data-real-column":"21","data-injected-source":"enter-next",
                              className:"mt-1.5 flex items-center justify-between gap-2",
                              children:[
                                (0,a.jsx)("button",{
                                  "data-source-location":"src/components/app/screens/employer-console.tsx:402:23","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":402,"columnNumber":23,"endLine":408,"endColumn":32,"elementType":"button","tagName":"button","attributes":[{"name":"type","hasValue":true,"line":403,"column":24},{"name":"onClick","hasValue":true,"line":404,"column":24},{"name":"className","hasValue":true,"line":405,"column":24}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"button","data-line-number":"402","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"402","data-real-column":"23","data-injected-source":"enter-next",
                                  type:"button",
                                  onClick:()=>L(e.id),
                                  className:"text-[11px] underline decoration-ink/25",
                                  children:"發送回任邀請"
                                }),
                                v===e.id?(0,a.jsx)("span",{
                                  "data-source-location":"src/components/app/screens/employer-console.tsx:409:51","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":409,"columnNumber":51,"endLine":409,"endColumn":109,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":409,"column":56}],"hasChildren":true,"parentElement":null}',"data-element-type":"span","data-line-number":"409","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"409","data-real-column":"51","data-injected-source":"enter-next",
                                  className:"text-[10.5px] text-ink/60",
                                  children:"已送出（示範）"
                                }):null
                              ]
                            })
                          ]
                        },e.id))
                      }),
                      (0,a.jsx)("p",{
                        "data-source-location":"src/components/app/screens/employer-console.tsx:414:15","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":414,"columnNumber":15,"endLine":414,"endColumn":98,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":414,"column":17}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"414","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"414","data-real-column":"15","data-injected-source":"enter-next",
                        className:"mt-3 text-[10.5px] text-ink/[0.45]",
                        children:"發送回任邀請會沿用同一個職缺與時段，工作者可在邀請頁接受。"
                      })
                    ]
                  }):null,
                  "attendance"===y?(0,a.jsxs)("div",{
                    "data-source-location":"src/components/app/screens/employer-console.tsx:419:13","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":419,"columnNumber":13,"endLine":475,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":419,"column":17}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"419","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"419","data-real-column":"13","data-injected-source":"enter-next",
                    className:"grid gap-3 lg:grid-cols-[1.1fr_1fr]",
                    children:[
                      (0,a.jsxs)(o.N,{
                        "data-source-location":"src/components/app/screens/employer-console.tsx:420:15","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":420,"columnNumber":15,"endLine":462,"endColumn":22,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":420,"column":20}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Card","data-line-number":"420","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"420","data-real-column":"15","data-injected-source":"enter-next",
                        className:"p-5",
                        children:[
                          (0,a.jsxs)("div",{
                            "data-source-location":"src/components/app/screens/employer-console.tsx:421:17","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":421,"columnNumber":17,"endLine":424,"endColumn":23,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":421,"column":21}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"421","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"421","data-real-column":"17","data-injected-source":"enter-next",
                            className:"flex items-center justify-between",
                            children:[
                              (0,a.jsx)(o.Q,{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:422:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":422,"columnNumber":19,"endLine":422,"endColumn":39,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Label","data-line-number":"422","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"422","data-real-column":"19","data-injected-source":"enter-next",
                                children:"今天的出勤"
                              }),
                              (0,a.jsxs)(o.Z,{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:423:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":423,"columnNumber":19,"endLine":423,"endColumn":86,"elementType":"Pill","tagName":"pill","attributes":[{"name":"tone","hasValue":true,"line":423,"column":24}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Pill","data-line-number":"423","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"423","data-real-column":"19","data-injected-source":"enter-next",
                                tone:"lime",
                                children:[
                                  (0,a.jsx)(s.c,{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:423:37","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":423,"columnNumber":37,"endLine":423,"endColumn":61,"elementType":"RiTimeLine","tagName":"ritimeline","attributes":[{"name":"size","hasValue":true,"line":423,"column":48}],"hasChildren":false,"parentElement":"Pill"}',"data-element-type":"RiTimeLine","data-line-number":"423","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"423","data-real-column":"37","data-injected-source":"enter-next",
                                    size:10
                                  }),
                                  " ",
                                  R?.start,
                                  " 開始"
                                ]
                              })
                            ]
                          }),
                          (0,a.jsx)("p",{
                            "data-source-location":"src/components/app/screens/employer-console.tsx:425:17","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":425,"columnNumber":17,"endLine":425,"endColumn":79,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":425,"column":19}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"425","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"425","data-real-column":"17","data-injected-source":"enter-next",
                            className:"mt-1.5 text-[15px] font-bold",
                            children:R?.title
                          }),
                          (0,a.jsxs)("p",{
                            "data-source-location":"src/components/app/screens/employer-console.tsx:426:17","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":426,"columnNumber":17,"endLine":426,"endColumn":119,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":426,"column":19}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"426","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"426","data-real-column":"17","data-injected-source":"enter-next",
                            className:"text-[11.5px] text-ink/65",
                            children:[R?.dateLabel," · ",R?.start,"–",R?.end," · 錄取 1 人"]
                          }),
                          (0,a.jsxs)("div",{
                            "data-source-location":"src/components/app/screens/employer-console.tsx:428:17","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":428,"columnNumber":17,"endLine":442,"endColumn":23,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":428,"column":21}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"428","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"428","data-real-column":"17","data-injected-source":"enter-next",
                            className:"mt-4 rounded-2xl bg-ink p-4 text-paper",
                            children:[
                              (0,a.jsxs)("div",{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:429:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":429,"columnNumber":19,"endLine":438,"endColumn":25,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":429,"column":23}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"429","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"429","data-real-column":"19","data-injected-source":"enter-next",
                                className:"flex items-start justify-between",
                                children:[
                                  (0,a.jsxs)("div",{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:430:21","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":430,"columnNumber":21,"endLine":434,"endColumn":27,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"430","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"430","data-real-column":"21","data-injected-source":"enter-next",
                                    children:[
                                      (0,a.jsx)("p",{
                                        "data-source-location":"src/components/app/screens/employer-console.tsx:431:23","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":431,"columnNumber":23,"endLine":431,"endColumn":116,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":431,"column":25}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"431","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"431","data-real-column":"23","data-injected-source":"enter-next",
                                        className:"font-mono text-[9px] uppercase tracking-[0.16em] text-paper/[0.45]",
                                        children:"當日動態 QR"
                                      }),
                                      (0,a.jsx)("p",{
                                        "data-source-location":"src/components/app/screens/employer-console.tsx:432:23","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":432,"columnNumber":23,"endLine":432,"endColumn":88,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":432,"column":25}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"432","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"432","data-real-column":"23","data-injected-source":"enter-next",
                                        className:"mt-1 text-[15px] font-bold",
                                        children:K??"尚未產生"
                                      }),
                                      (0,a.jsx)("p",{
                                        "data-source-location":"src/components/app/screens/employer-console.tsx:433:23","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":433,"columnNumber":23,"endLine":433,"endColumn":122,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":433,"column":25}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"433","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"433","data-real-column":"23","data-injected-source":"enter-next",
                                        className:"mt-1 text-[10.5px] text-paper/65",
                                        children:K?"15 分鐘內有效，示範不會真的驗證":"產生後給到場工作者掃描"
                                      })
                                    ]
                                  }),
                                  (0,a.jsx)("span",{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:435:21","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":435,"columnNumber":21,"endLine":437,"endColumn":28,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":435,"column":26}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"435","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"435","data-real-column":"21","data-injected-source":"enter-next",
                                    className:"flex size-14 items-center justify-center rounded-xl bg-paper/10",
                                    children:(0,a.jsx)(s.Y,{
                                      "data-source-location":"src/components/app/screens/employer-console.tsx:436:23","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":436,"columnNumber":23,"endLine":436,"endColumn":71,"elementType":"RiQrCodeLine","tagName":"riqrcodeline","attributes":[{"name":"size","hasValue":true,"line":436,"column":36},{"name":"className","hasValue":true,"line":436,"column":46}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"RiQrCodeLine","data-line-number":"436","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"436","data-real-column":"23","data-injected-source":"enter-next",
                                      size:30,
                                      className:"text-lime"
                                    })
                                  })
                                ]
                              }),
                              (0,a.jsx)(o.K,{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:439:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":439,"columnNumber":19,"endLine":441,"endColumn":28,"elementType":"Button","tagName":"button","attributes":[{"name":"size","hasValue":true,"line":439,"column":26},{"name":"className","hasValue":true,"line":439,"column":36},{"name":"onClick","hasValue":true,"line":439,"column":60}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"439","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"439","data-real-column":"19","data-injected-source":"enter-next",
                                size:"sm",
                                className:"mt-3 w-full",
                                onClick:()=>u("shift-1"),
                                children:K?"重新產生 QR":"產生當日 QR"
                              })
                            ]
                          }),
                          (0,a.jsxs)("div",{
                            "data-source-location":"src/components/app/screens/employer-console.tsx:444:17","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":444,"columnNumber":17,"endLine":449,"endColumn":23,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":444,"column":21}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"444","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"444","data-real-column":"17","data-injected-source":"enter-next",
                            className:"mt-3 space-y-1.5 text-[11.5px] text-ink/[0.65]",
                            children:[
                              (0,a.jsxs)("p",{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:445:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":445,"columnNumber":19,"endLine":445,"endColumn":175,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":445,"column":21}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"445","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"445","data-real-column":"19","data-injected-source":"enter-next",
                                className:"flex justify-between",
                                children:[
                                  (0,a.jsx)("span",{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:445:55","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":445,"columnNumber":55,"endLine":445,"endColumn":71,"elementType":"span","tagName":"span","attributes":[],"hasChildren":true,"parentElement":"p"}',"data-element-type":"span","data-line-number":"445","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"445","data-real-column":"55","data-injected-source":"enter-next",
                                    children:"林蔚"
                                  }),
                                  (0,a.jsx)("span",{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:445:71","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":445,"columnNumber":71,"endLine":445,"endColumn":171,"elementType":"span","tagName":"span","attributes":[],"hasChildren":true,"parentElement":"p"}',"data-element-type":"span","data-line-number":"445","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"445","data-real-column":"71","data-injected-source":"enter-next",
                                    children:R?.check==="idle"?"尚未報到":R?.check==="checkedIn"?"已報到 18:04":"已下工"
                                  })
                                ]
                              }),
                              (0,a.jsxs)("p",{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:446:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":446,"columnNumber":19,"endLine":446,"endColumn":106,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":446,"column":21}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"446","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"446","data-real-column":"19","data-injected-source":"enter-next",
                                className:"flex justify-between",
                                children:[
                                  (0,a.jsx)("span",{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:446:55","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":446,"columnNumber":55,"endLine":446,"endColumn":72,"elementType":"span","tagName":"span","attributes":[],"hasChildren":true,"parentElement":"p"}',"data-element-type":"span","data-line-number":"446","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"446","data-real-column":"55","data-injected-source":"enter-next",
                                    children:"表定工時"
                                  }),
                                  (0,a.jsxs)("span",{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:446:72","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":446,"columnNumber":72,"endLine":446,"endColumn":102,"elementType":"span","tagName":"span","attributes":[],"hasChildren":true,"parentElement":"p"}',"data-element-type":"span","data-line-number":"446","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"446","data-real-column":"72","data-injected-source":"enter-next",
                                    children:[R?.hours," 小時"]
                                  })
                                ]
                              }),
                              (0,a.jsxs)("p",{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:447:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":447,"columnNumber":19,"endLine":447,"endColumn":136,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":447,"column":21}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"447","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"447","data-real-column":"19","data-injected-source":"enter-next",
                                className:"flex justify-between",
                                children:[
                                  (0,a.jsx)("span",{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:447:55","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":447,"columnNumber":55,"endLine":447,"endColumn":72,"elementType":"span","tagName":"span","attributes":[],"hasChildren":true,"parentElement":"p"}',"data-element-type":"span","data-line-number":"447","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"447","data-real-column":"55","data-injected-source":"enter-next",
                                    children:"店家確認"
                                  }),
                                  (0,a.jsx)("span",{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:447:72","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":447,"columnNumber":72,"endLine":447,"endColumn":132,"elementType":"span","tagName":"span","attributes":[],"hasChildren":true,"parentElement":"p"}',"data-element-type":"span","data-line-number":"447","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"447","data-real-column":"72","data-injected-source":"enter-next",
                                    children:R?.employerConfirmedHours?"已確認":"未確認"
                                  })
                                ]
                              }),
                              (0,a.jsxs)("p",{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:448:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":448,"columnNumber":19,"endLine":448,"endColumn":135,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":448,"column":21}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"448","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"448","data-real-column":"19","data-injected-source":"enter-next",
                                className:"flex justify-between",
                                children:[
                                  (0,a.jsx)("span",{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:448:55","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":448,"columnNumber":55,"endLine":448,"endColumn":73,"elementType":"span","tagName":"span","attributes":[],"hasChildren":true,"parentElement":"p"}',"data-element-type":"span","data-line-number":"448","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"448","data-real-column":"55","data-injected-source":"enter-next",
                                    children:"工作者確認"
                                  }),
                                  (0,a.jsx)("span",{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:448:73","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":448,"columnNumber":73,"endLine":448,"endColumn":131,"elementType":"span","tagName":"span","attributes":[],"hasChildren":true,"parentElement":"p"}',"data-element-type":"span","data-line-number":"448","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"448","data-real-column":"73","data-injected-source":"enter-next",
                                    children:R?.workerConfirmedHours?"已確認":"未確認"
                                  })
                                ]
                              })
                            ]
                          }),
                          (0,a.jsxs)("div",{
                            "data-source-location":"src/components/app/screens/employer-console.tsx:451:17","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":451,"columnNumber":17,"endLine":458,"endColumn":23,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":451,"column":21}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"451","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"451","data-real-column":"17","data-injected-source":"enter-next",
                            className:"mt-3 flex gap-2",
                            children:[
                              (0,a.jsx)(o.K,{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:452:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":452,"columnNumber":19,"endLine":454,"endColumn":28,"elementType":"Button","tagName":"button","attributes":[{"name":"size","hasValue":true,"line":452,"column":26},{"name":"className","hasValue":true,"line":452,"column":36},{"name":"onClick","hasValue":true,"line":452,"column":55}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"452","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"452","data-real-column":"19","data-injected-source":"enter-next",
                                size:"sm",
                                className:"flex-1",
                                onClick:()=>i("shift-1","employer"),
                                children:"確認實際工時"
                              }),
                              (0,a.jsx)(o.K,{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:455:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":455,"columnNumber":19,"endLine":457,"endColumn":28,"elementType":"Button","tagName":"button","attributes":[{"name":"size","hasValue":true,"line":455,"column":26},{"name":"variant","hasValue":true,"line":455,"column":36},{"name":"className","hasValue":true,"line":455,"column":54},{"name":"onClick","hasValue":true,"line":455,"column":73}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"455","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"455","data-real-column":"19","data-injected-source":"enter-next",
                                size:"sm",
                                variant:"outline",
                                className:"flex-1",
                                onClick:()=>w(!0),
                                children:"回報未到"
                              })
                            ]
                          }),
                          (0,a.jsx)("p",{
                            "data-source-location":"src/components/app/screens/employer-console.tsx:459:17","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":459,"columnNumber":17,"endLine":461,"endColumn":21,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":459,"column":19}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"459","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"459","data-real-column":"17","data-injected-source":"enter-next",
                            className:"mt-2 text-[10.5px] leading-relaxed text-ink/[0.45]",
                            children:"雙方都確認後，工作者端薪資會轉為可提領。回報未到需要填寫原因與佐證，工作者可在 48 小時內申訴。"
                          })
                        ]
                      }),
                      (0,a.jsxs)(o.N,{
                        "data-source-location":"src/components/app/screens/employer-console.tsx:464:15","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":464,"columnNumber":15,"endLine":474,"endColumn":22,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":464,"column":20}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Card","data-line-number":"464","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"464","data-real-column":"15","data-injected-source":"enter-next",
                        className:"p-5",
                        children:[
                          (0,a.jsx)(o.Q,{
                            "data-source-location":"src/components/app/screens/employer-console.tsx:465:17","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":465,"columnNumber":17,"endLine":465,"endColumn":39,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"Label","data-line-number":"465","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"465","data-real-column":"17","data-injected-source":"enter-next",
                            children:"工時與薪資結算"
                          }),
                          (0,a.jsxs)("div",{
                            "data-source-location":"src/components/app/screens/employer-console.tsx:466:17","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":466,"columnNumber":17,"endLine":470,"endColumn":23,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":466,"column":21}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"466","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"466","data-real-column":"17","data-injected-source":"enter-next",
                            className:"mt-2 space-y-2",
                            children:[
                              (0,a.jsx)(o.M,{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:467:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":467,"columnNumber":19,"endLine":467,"endColumn":74,"elementType":"Stat","tagName":"stat","attributes":[{"name":"label","hasValue":true,"line":467,"column":24},{"name":"value","hasValue":true,"line":467,"column":37}],"hasChildren":false,"parentElement":"div"}',"data-element-type":"Stat","data-line-number":"467","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"467","data-real-column":"19","data-injected-source":"enter-next",
                                label:"實際工時",
                                value:`${R?.hours??0} 小時`
                              }),
                              (0,a.jsx)(o.M,{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:468:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":468,"columnNumber":19,"endLine":468,"endColumn":108,"elementType":"Stat","tagName":"stat","attributes":[{"name":"label","hasValue":true,"line":468,"column":24},{"name":"value","hasValue":true,"line":468,"column":37}],"hasChildren":false,"parentElement":"div"}',"data-element-type":"Stat","data-line-number":"468","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"468","data-real-column":"19","data-injected-source":"enter-next",
                                label:"預估薪資",
                                value:(0,o.z)(Math.round((R?.rate??0)*(R?.hours??0)))
                              }),
                              (0,a.jsx)(o.M,{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:469:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":469,"columnNumber":19,"endLine":469,"endColumn":94,"elementType":"Stat","tagName":"stat","attributes":[{"name":"label","hasValue":true,"line":469,"column":24},{"name":"value","hasValue":true,"line":469,"column":37}],"hasChildren":false,"parentElement":"div"}',"data-element-type":"Stat","data-line-number":"469","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"469","data-real-column":"19","data-injected-source":"enter-next",
                                label:"結算狀態",
                                value:R?.employerConfirmedHours?"已確認":"待確認"
                              })
                            ]
                          }),
                          (0,a.jsx)("p",{
                            "data-source-location":"src/components/app/screens/employer-console.tsx:471:17","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":471,"columnNumber":17,"endLine":473,"endColumn":21,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":471,"column":19}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"471","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"471","data-real-column":"17","data-injected-source":"enter-next",
                            className:"mt-3 text-[10.5px] leading-relaxed text-ink/[0.45]",
                            children:"工時有落差時，先確認紀錄再結算；有爭議請走平台流程，不要在對話中私下要求撤回。"
                          })
                        ]
                      })
                    ]
                  }):null,
                  "insurance"===y?(0,a.jsxs)(o.N,{
                    "data-source-location":"src/components/app/screens/employer-console.tsx:479:13","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":479,"columnNumber":13,"endLine":519,"endColumn":20,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":479,"column":18}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"479","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"479","data-real-column":"13","data-injected-source":"enter-next",
                    className:"p-5",
                    children:[
                      (0,a.jsx)(o.Q,{
                        "data-source-location":"src/components/app/screens/employer-console.tsx:480:15","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":480,"columnNumber":15,"endLine":480,"endColumn":36,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"Label","data-line-number":"480","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"480","data-real-column":"15","data-injected-source":"enter-next",
                        children:"加保資料填寫"
                      }),
                      (0,a.jsx)("p",{
                        "data-source-location":"src/components/app/screens/employer-console.tsx:481:15","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":481,"columnNumber":15,"endLine":481,"endColumn":103,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":481,"column":17}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"481","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"481","data-real-column":"15","data-injected-source":"enter-next",
                        className:"mt-1 text-[11.5px] text-ink/65",
                        children:"選擇已錄取工作者，填寫日期、時段、薪資與內容；狀態會同步到工作者的保障中心。"
                      }),
                      (0,a.jsx)("div",{
                        "data-source-location":"src/components/app/screens/employer-console.tsx:482:15","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":482,"columnNumber":15,"endLine":515,"endColumn":21,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":482,"column":19}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"482","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"482","data-real-column":"15","data-injected-source":"enter-next",
                        className:"mt-3 overflow-x-auto",
                        children:(0,a.jsxs)("table",{
                          "data-source-location":"src/components/app/screens/employer-console.tsx:483:17","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":483,"columnNumber":17,"endLine":514,"endColumn":25,"elementType":"table","tagName":"table","attributes":[{"name":"className","hasValue":true,"line":483,"column":23}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"table","data-line-number":"483","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"483","data-real-column":"17","data-injected-source":"enter-next",
                          className:"w-full min-w-[520px] text-left text-[11.5px]",
                          children:[
                            (0,a.jsx)("thead",{
                              "data-source-location":"src/components/app/screens/employer-console.tsx:484:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":484,"columnNumber":19,"endLine":492,"endColumn":27,"elementType":"thead","tagName":"thead","attributes":[{"name":"className","hasValue":true,"line":484,"column":25}],"hasChildren":true,"parentElement":"table"}',"data-element-type":"thead","data-line-number":"484","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"484","data-real-column":"19","data-injected-source":"enter-next",
                              className:"font-mono text-[9.5px] uppercase tracking-[0.12em] text-ink/60",
                              children:(0,a.jsxs)("tr",{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:485:21","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":485,"columnNumber":21,"endLine":491,"endColumn":26,"elementType":"tr","tagName":"tr","attributes":[],"hasChildren":true,"parentElement":"thead"}',"data-element-type":"tr","data-line-number":"485","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"485","data-real-column":"21","data-injected-source":"enter-next",
                                children:[
                                  (0,a.jsx)("th",{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:486:23","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":486,"columnNumber":23,"endLine":486,"endColumn":52,"elementType":"th","tagName":"th","attributes":[{"name":"className","hasValue":true,"line":486,"column":26}],"hasChildren":true,"parentElement":"tr"}',"data-element-type":"th","data-line-number":"486","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"486","data-real-column":"23","data-injected-source":"enter-next",
                                    className:"py-2",
                                    children:"工作者"
                                  }),
                                  (0,a.jsx)("th",{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:487:23","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":487,"columnNumber":23,"endLine":487,"endColumn":51,"elementType":"th","tagName":"th","attributes":[{"name":"className","hasValue":true,"line":487,"column":26}],"hasChildren":true,"parentElement":"tr"}',"data-element-type":"th","data-line-number":"487","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"487","data-real-column":"23","data-injected-source":"enter-next",
                                    className:"py-2",
                                    children:"班次"
                                  }),
                                  (0,a.jsx)("th",{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:488:23","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":488,"columnNumber":23,"endLine":488,"endColumn":51,"elementType":"th","tagName":"th","attributes":[{"name":"className","hasValue":true,"line":488,"column":26}],"hasChildren":true,"parentElement":"tr"}',"data-element-type":"th","data-line-number":"488","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"488","data-real-column":"23","data-injected-source":"enter-next",
                                    className:"py-2",
                                    children:"資料"
                                  }),
                                  (0,a.jsx)("th",{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:489:23","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":489,"columnNumber":23,"endLine":489,"endColumn":51,"elementType":"th","tagName":"th","attributes":[{"name":"className","hasValue":true,"line":489,"column":26}],"hasChildren":true,"parentElement":"tr"}',"data-element-type":"th","data-line-number":"489","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"489","data-real-column":"23","data-injected-source":"enter-next",
                                    className:"py-2",
                                    children:"狀態"
                                  }),
                                  (0,a.jsx)("th",{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:490:23","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":490,"columnNumber":23,"endLine":490,"endColumn":51,"elementType":"th","tagName":"th","attributes":[{"name":"className","hasValue":true,"line":490,"column":26}],"hasChildren":true,"parentElement":"tr"}',"data-element-type":"th","data-line-number":"490","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"490","data-real-column":"23","data-injected-source":"enter-next",
                                    className:"py-2",
                                    children:"動作"
                                  })
                                ]
                              })
                            }),
                            (0,a.jsx)("tbody",{
                              "data-source-location":"src/components/app/screens/employer-console.tsx:493:19","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":493,"columnNumber":19,"endLine":513,"endColumn":27,"elementType":"tbody","tagName":"tbody","attributes":[{"name":"className","hasValue":true,"line":493,"column":25}],"hasChildren":true,"parentElement":"table"}',"data-element-type":"tbody","data-line-number":"493","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"493","data-real-column":"19","data-injected-source":"enter-next",
                              className:"divide-y divide-ink/[0.08]",
                              children:e.shifts.filter(e=>"尚未需要"!==e.insuranceStatus).map(e=>(0,a.jsxs)("tr",{
                                "data-source-location":"src/components/app/screens/employer-console.tsx:497:25","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":497,"columnNumber":25,"endLine":511,"endColumn":30,"elementType":"tr","tagName":"tr","attributes":[{"name":"key","hasValue":true,"line":497,"column":28}],"hasChildren":true,"parentElement":null}',"data-element-type":"tr","data-line-number":"497","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"497","data-real-column":"25","data-injected-source":"enter-next",
                                children:[
                                  (0,a.jsx)("td",{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:498:27","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":498,"columnNumber":27,"endLine":498,"endColumn":58,"elementType":"td","tagName":"td","attributes":[{"name":"className","hasValue":true,"line":498,"column":30}],"hasChildren":true,"parentElement":"tr"}',"data-element-type":"td","data-line-number":"498","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"498","data-real-column":"27","data-injected-source":"enter-next",
                                    className:"py-2.5",
                                    children:"林蔚"
                                  }),
                                  (0,a.jsxs)("td",{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:499:27","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":499,"columnNumber":27,"endLine":499,"endColumn":97,"elementType":"td","tagName":"td","attributes":[{"name":"className","hasValue":true,"line":499,"column":30}],"hasChildren":true,"parentElement":"tr"}',"data-element-type":"td","data-line-number":"499","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"499","data-real-column":"27","data-injected-source":"enter-next",
                                    className:"py-2.5",
                                    children:[e.dateLabel," · ",e.start,"–",e.end]
                                  }),
                                  (0,a.jsx)("td",{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:500:27","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":500,"columnNumber":27,"endLine":500,"endColumn":104,"elementType":"td","tagName":"td","attributes":[{"name":"className","hasValue":true,"line":500,"column":30}],"hasChildren":true,"parentElement":"tr"}',"data-element-type":"td","data-line-number":"500","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"500","data-real-column":"27","data-injected-source":"enter-next",
                                    className:"py-2.5",
                                    children:"已完成"===e.insuranceStatus?"完整":"缺帳戶資料"
                                  }),
                                  (0,a.jsx)("td",{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:501:27","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":501,"columnNumber":27,"endLine":505,"endColumn":32,"elementType":"td","tagName":"td","attributes":[{"name":"className","hasValue":true,"line":501,"column":30}],"hasChildren":true,"parentElement":"tr"}',"data-element-type":"td","data-line-number":"501","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"501","data-real-column":"27","data-injected-source":"enter-next",
                                    className:"py-2.5",
                                    children:(0,a.jsx)(o.Z,{
                                      "data-source-location":"src/components/app/screens/employer-console.tsx:502:29","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":502,"columnNumber":29,"endLine":504,"endColumn":36,"elementType":"Pill","tagName":"pill","attributes":[{"name":"tone","hasValue":true,"line":502,"column":34}],"hasChildren":true,"parentElement":"td"}',"data-element-type":"Pill","data-line-number":"502","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"502","data-real-column":"29","data-injected-source":"enter-next",
                                      tone:"已完成"===e.insuranceStatus?"lime":"需要補件"===e.insuranceStatus?"flame":"outline",
                                      children:e.insuranceStatus
                                    })
                                  }),
                                  (0,a.jsx)("td",{
                                    "data-source-location":"src/components/app/screens/employer-console.tsx:506:27","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":506,"columnNumber":27,"endLine":510,"endColumn":32,"elementType":"td","tagName":"td","attributes":[{"name":"className","hasValue":true,"line":506,"column":30}],"hasChildren":true,"parentElement":"tr"}',"data-element-type":"td","data-line-number":"506","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"506","data-real-column":"27","data-injected-source":"enter-next",
                                    className:"py-2.5",
                                    children:(0,a.jsx)("button",{
                                      "data-source-location":"src/components/app/screens/employer-console.tsx:507:29","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":507,"columnNumber":29,"endLine":509,"endColumn":38,"elementType":"button","tagName":"button","attributes":[{"name":"type","hasValue":true,"line":507,"column":36},{"name":"className","hasValue":true,"line":507,"column":50},{"name":"onClick","hasValue":true,"line":507,"column":102}],"hasChildren":true,"parentElement":"td"}',"data-element-type":"button","data-line-number":"507","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"507","data-real-column":"29","data-injected-source":"enter-next",
                                      type:"button",
                                      className:"text-[11px] underline decoration-ink/25",
                                      onClick:()=>i(e.id,"employer"),
                                      children:"標記已確認"
                                    })
                                  })
                                ]
                              },e.id))
                            })
                          ]
                        })
                      }),
                      (0,a.jsx)("div",{
                        "data-source-location":"src/components/app/screens/employer-console.tsx:516:15","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":516,"columnNumber":15,"endLine":518,"endColumn":21,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":516,"column":19}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"516","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"516","data-real-column":"15","data-injected-source":"enter-next",
                        className:"mt-4 rounded-2xl bg-secondary/70 px-3.5 py-3 text-[10.5px] leading-relaxed text-ink/[0.55]",
                        children:"MVP 只做資料填寫與狀態管理（送件／待補件／完成），不宣稱已串接政府加保系統。"
                      })
                    ]
                  }):null
                ]
              })
            ]
          }),
          (0,a.jsxs)(o.j,{
            "data-source-location":"src/components/app/screens/employer-console.tsx:524:7","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":524,"columnNumber":7,"endLine":553,"endColumn":15,"elementType":"Sheet","tagName":"sheet","attributes":[{"name":"open","hasValue":true,"line":525,"column":8},{"name":"onClose","hasValue":true,"line":526,"column":8},{"name":"title","hasValue":true,"line":527,"column":8},{"name":"footer","hasValue":true,"line":528,"column":8}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Sheet","data-line-number":"524","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"524","data-real-column":"7","data-injected-source":"enter-next",
            open:E,
            onClose:()=>w(!1),
            title:"回報工作者未到",
            footer:(0,a.jsx)(o.K,{
              "data-source-location":"src/components/app/screens/employer-console.tsx:529:11","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":529,"columnNumber":11,"endLine":539,"endColumn":20,"elementType":"Button","tagName":"button","attributes":[{"name":"className","hasValue":true,"line":530,"column":12},{"name":"disabled","hasValue":true,"line":531,"column":12},{"name":"onClick","hasValue":true,"line":532,"column":12}],"hasChildren":true,"parentElement":null}',"data-element-type":"Button","data-line-number":"529","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"529","data-real-column":"11","data-injected-source":"enter-next",
              className:"w-full",
              disabled:V.trim().length<4,
              onClick:()=>{
                N("shift-1",V.trim()),T(""),w(!1)
              },
              children:"送出未到回報"
            }),
            children:[
              (0,a.jsx)("p",{
                "data-source-location":"src/components/app/screens/employer-console.tsx:542:9","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":542,"columnNumber":9,"endLine":544,"endColumn":13,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":542,"column":11}],"hasChildren":true,"parentElement":"Sheet"}',"data-element-type":"p","data-line-number":"542","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"542","data-real-column":"9","data-injected-source":"enter-next",
                className:"text-[11.5px] leading-relaxed text-ink/60",
                children:"系統會比對 QR、時間、定位與訊息紀錄，通知工作者後給予 48 小時申訴期。請勿在對話中要求撤回或私下賠償。"
              }),
              (0,a.jsx)("textarea",{
                "data-source-location":"src/components/app/screens/employer-console.tsx:545:9","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":545,"columnNumber":9,"endLine":551,"endColumn":11,"elementType":"textarea","tagName":"textarea","attributes":[{"name":"value","hasValue":true,"line":546,"column":10},{"name":"onChange","hasValue":true,"line":547,"column":10},{"name":"rows","hasValue":true,"line":548,"column":10},{"name":"placeholder","hasValue":true,"line":549,"column":10},{"name":"className","hasValue":true,"line":550,"column":10}],"hasChildren":false,"parentElement":"Sheet"}',"data-element-type":"textarea","data-line-number":"545","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"545","data-real-column":"9","data-injected-source":"enter-next",
                value:V,
                onChange:e=>T(e.target.value),
                rows:3,
                placeholder:"說明現場狀況，例如：18:30 仍未到，訊息未讀，店內無其他人力",
                className:"mt-3 w-full resize-none rounded-2xl border border-ink/[0.15] bg-card px-3 py-2.5 text-[12px] outline-none"
              }),
              (0,a.jsx)("p",{
                "data-source-location":"src/components/app/screens/employer-console.tsx:552:9","data-source-stack":'{"fileName":"src/components/app/screens/employer-console.tsx","lineNumber":552,"columnNumber":9,"endLine":552,"endColumn":80,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":552,"column":11}],"hasChildren":true,"parentElement":"Sheet"}',"data-element-type":"p","data-line-number":"552","data-real-file":"src/components/app/screens/employer-console.tsx","data-real-line":"552","data-real-column":"9","data-injected-source":"enter-next",
                className:"mt-2 text-[10.5px] text-ink/60",
                children:"示範：案件會出現在工作者端的爭議與申訴頁。"
              })
            ]
          })
        ]
      })
    }
  ])
};
