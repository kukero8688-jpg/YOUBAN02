// Compiled module from src/components/app/screens/entry-flow.tsx.
export default e=>{
  "use strict";
  var n=e.i(50629),a=e.i(96364),t=e.i(40635),l=e.i(25778),s=e.i(12694),r=e.i(42235),c=e.i(20013),o=e.i(47221);
  let m=["大安區","中山區","信義區","中正區","松山區","板橋區","中和區","南港區"];
  function i({checked:e,onChange:a,label:t,required:s,onOpen:r}){
    return(0,n.jsxs)("div",{
      "data-source-location":"src/components/app/screens/entry-flow.tsx:542:5","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":542,"columnNumber":5,"endLine":566,"endColumn":11,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":542,"column":9}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"542","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"542","data-real-column":"5","data-injected-source":"enter-next",
      className:"flex items-start gap-2.5",
      children:[
        (0,n.jsx)("button",{
          "data-source-location":"src/components/app/screens/entry-flow.tsx:543:7","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":543,"columnNumber":7,"endLine":554,"endColumn":16,"elementType":"button","tagName":"button","attributes":[{"name":"type","hasValue":true,"line":544,"column":8},{"name":"onClick","hasValue":true,"line":545,"column":8},{"name":"aria-pressed","hasValue":true,"line":546,"column":8},{"name":"className","hasValue":true,"line":547,"column":8},{"name":"aria-label","hasValue":true,"line":551,"column":8}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"button","data-line-number":"543","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"543","data-real-column":"7","data-injected-source":"enter-next",
          type:"button",
          onClick:()=>a(!e),
          "aria-pressed":e,
          className:(0,o.f)("mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border",e?"border-ink bg-ink text-paper":"border-ink/25"),
          "aria-label":t,
          children:e?(0,n.jsx)(l.D,{
            "data-source-location":"src/components/app/screens/entry-flow.tsx:553:20","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":553,"columnNumber":20,"endLine":553,"endColumn":45,"elementType":"RiCheckLine","tagName":"richeckline","attributes":[{"name":"size","hasValue":true,"line":553,"column":32}],"hasChildren":false,"parentElement":null}',"data-element-type":"RiCheckLine","data-line-number":"553","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"553","data-real-column":"20","data-injected-source":"enter-next",
            size:13
          }):null
        }),
        (0,n.jsxs)("div",{
          "data-source-location":"src/components/app/screens/entry-flow.tsx:555:7","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":555,"columnNumber":7,"endLine":565,"endColumn":13,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":555,"column":11}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"555","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"555","data-real-column":"7","data-injected-source":"enter-next",
          className:"flex-1",
          children:[
            (0,n.jsxs)("p",{
              "data-source-location":"src/components/app/screens/entry-flow.tsx:556:9","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":556,"columnNumber":9,"endLine":559,"endColumn":13,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":556,"column":11}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"556","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"556","data-real-column":"9","data-injected-source":"enter-next",
              className:"text-[11.5px] leading-snug",
              children:[
                t,
                s?(0,n.jsx)("span",{
                  "data-source-location":"src/components/app/screens/entry-flow.tsx:558:23","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":558,"columnNumber":23,"endLine":558,"endColumn":66,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":558,"column":28}],"hasChildren":true,"parentElement":null}',"data-element-type":"span","data-line-number":"558","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"558","data-real-column":"23","data-injected-source":"enter-next",
                  className:"ml-1 text-flame",
                  children:"必選"
                }):null
              ]
            }),
            r?(0,n.jsx)("button",{
              "data-source-location":"src/components/app/screens/entry-flow.tsx:561:11","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":561,"columnNumber":11,"endLine":563,"endColumn":20,"elementType":"button","tagName":"button","attributes":[{"name":"type","hasValue":true,"line":561,"column":18},{"name":"onClick","hasValue":true,"line":561,"column":32},{"name":"className","hasValue":true,"line":561,"column":49}],"hasChildren":true,"parentElement":null}',"data-element-type":"button","data-line-number":"561","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"561","data-real-column":"11","data-injected-source":"enter-next",
              type:"button",
              onClick:r,
              className:"mt-0.5 text-[10.5px] text-ink/[0.45] underline decoration-ink/20",
              children:"查看內容"
            }):null
          ]
        })
      ]
    })
  }
  e.s([
    "EntryFlow",
    0,
    function(){
      let e=(0,a.useRouter)(),{state:u,completeOnboarding:d,signIn:p,startDemoSession:x,completeProfile:f}=(0,s.useDemo)(),[y,N]=(0,t.useState)("splash"),[b,h]=(0,t.useState)(0),[w,C]=(0,t.useState)(""),[j,g]=(0,t.useState)(""),[k,v]=(0,t.useState)(""),[V,L]=(0,t.useState)(""),[T,E]=(0,t.useState)(!1),[B,R]=(0,t.useState)(!1),[z,S]=(0,t.useState)(!1),[D,K]=(0,t.useState)(null),[A,M]=(0,t.useState)(""),[P,Q]=(0,t.useState)([]),[F,O]=(0,t.useState)(!1),[q,I]=(0,t.useState)(""),[U,Z]=(0,t.useState)(!1),$=()=>{
        x(),e.push("/jobs")
      };
      if("splash"===y)return(0,n.jsx)(r.BareShell,{
        "data-source-location":"src/components/app/screens/entry-flow.tsx:108:7","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":108,"columnNumber":7,"endLine":162,"endColumn":19,"elementType":"BareShell","tagName":"bareshell","attributes":[],"hasChildren":true,"parentElement":null}',"data-element-type":"BareShell","data-line-number":"108","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"108","data-real-column":"7","data-injected-source":"enter-next",
        children:(0,n.jsxs)("div",{
          "data-source-location":"src/components/app/screens/entry-flow.tsx:109:9","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":109,"columnNumber":9,"endLine":161,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":109,"column":13}],"hasChildren":true,"parentElement":"BareShell"}',"data-element-type":"div","data-line-number":"109","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"109","data-real-column":"9","data-injected-source":"enter-next",
          className:"flex flex-1 flex-col",
          children:[
            (0,n.jsxs)("div",{
              "data-source-location":"src/components/app/screens/entry-flow.tsx:110:11","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":110,"columnNumber":11,"endLine":113,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":110,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"110","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"110","data-real-column":"11","data-injected-source":"enter-next",
              className:"flex items-center justify-between pt-2",
              children:[
                (0,n.jsx)(c.Q,{
                  "data-source-location":"src/components/app/screens/entry-flow.tsx:111:13","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":111,"columnNumber":13,"endLine":111,"endColumn":41,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Label","data-line-number":"111","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"111","data-real-column":"13","data-injected-source":"enter-next",
                  children:"YOUBAN · 打工找班"
                }),
                (0,n.jsx)(c.R,{
                  "data-source-location":"src/components/app/screens/entry-flow.tsx:112:13","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":112,"columnNumber":13,"endLine":112,"endColumn":40,"elementType":"DemoBadge","tagName":"demobadge","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"DemoBadge","data-line-number":"112","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"112","data-real-column":"13","data-injected-source":"enter-next",
                  children:"示範原型"
                })
              ]
            }),
            (0,n.jsxs)("div",{
              "data-source-location":"src/components/app/screens/entry-flow.tsx:114:11","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":114,"columnNumber":11,"endLine":145,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":114,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"114","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"114","data-real-column":"11","data-injected-source":"enter-next",
              className:"flex flex-1 flex-col justify-center py-8",
              children:[
                (0,n.jsx)("div",{
                  "data-source-location":"src/components/app/screens/entry-flow.tsx:115:13","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":115,"columnNumber":13,"endLine":115,"endColumn":132,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":115,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"115","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"115","data-real-column":"13","data-injected-source":"enter-next",
                  className:"flex size-16 items-center justify-center rounded-[22px] bg-ink text-[26px] font-bold text-lime",
                  children:"班"
                }),
                (0,n.jsxs)("h1",{
                  "data-source-location":"src/components/app/screens/entry-flow.tsx:116:13","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":116,"columnNumber":13,"endLine":120,"endColumn":18,"elementType":"h1","tagName":"h1","attributes":[{"name":"className","hasValue":true,"line":116,"column":16}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"h1","data-line-number":"116","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"116","data-real-column":"13","data-injected-source":"enter-next",
                  className:"mt-6 text-[40px] font-bold leading-[1.05] tracking-tight",
                  children:[
                    "今天有空，",
                    (0,n.jsx)("br",{
                      "data-source-location":"src/components/app/screens/entry-flow.tsx:118:15","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":118,"columnNumber":15,"endLine":118,"endColumn":21,"elementType":"br","tagName":"br","attributes":[],"hasChildren":false,"parentElement":"h1"}',"data-element-type":"br","data-line-number":"118","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"118","data-real-column":"15","data-injected-source":"enter-next"
                    }),
                    "就有班。"
                  ]
                }),
                (0,n.jsx)("p",{
                  "data-source-location":"src/components/app/screens/entry-flow.tsx:121:13","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":121,"columnNumber":13,"endLine":123,"endColumn":17,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":121,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"121","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"121","data-real-column":"13","data-injected-source":"enter-next",
                  className:"mt-4 max-w-[270px] text-[13.5px] leading-relaxed text-ink/60",
                  children:"時薪與地點先看清楚，上工前有提醒、到場有紀錄、薪資進度一路看得到。"
                }),
                (0,n.jsxs)("div",{
                  "data-source-location":"src/components/app/screens/entry-flow.tsx:125:13","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":125,"columnNumber":13,"endLine":144,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":125,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"125","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"125","data-real-column":"13","data-injected-source":"enter-next",
                  className:"mt-7 space-y-2.5",
                  children:[
                    (0,n.jsxs)("div",{
                      "data-source-location":"src/components/app/screens/entry-flow.tsx:126:15","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":126,"columnNumber":15,"endLine":134,"endColumn":21,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":126,"column":19}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"126","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"126","data-real-column":"15","data-injected-source":"enter-next",
                      className:"flex items-center gap-3 rounded-2xl bg-card px-3.5 py-3 ink-line",
                      children:[
                        (0,n.jsx)("span",{
                          "data-source-location":"src/components/app/screens/entry-flow.tsx:127:17","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":127,"columnNumber":17,"endLine":129,"endColumn":24,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":127,"column":22}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"127","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"127","data-real-column":"17","data-injected-source":"enter-next",
                          className:"flex size-9 items-center justify-center rounded-full bg-lime",
                          children:(0,n.jsx)(l.j,{
                            "data-source-location":"src/components/app/screens/entry-flow.tsx:128:19","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":128,"columnNumber":19,"endLine":128,"endColumn":56,"elementType":"RiMoneyDollarCircleLine","tagName":"rimoneydollarcircleline","attributes":[{"name":"size","hasValue":true,"line":128,"column":43}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"RiMoneyDollarCircleLine","data-line-number":"128","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"128","data-real-column":"19","data-injected-source":"enter-next",
                            size:18
                          })
                        }),
                        (0,n.jsxs)("div",{
                          "data-source-location":"src/components/app/screens/entry-flow.tsx:130:17","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":130,"columnNumber":17,"endLine":133,"endColumn":23,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"130","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"130","data-real-column":"17","data-injected-source":"enter-next",
                          children:[
                            (0,n.jsx)("p",{
                              "data-source-location":"src/components/app/screens/entry-flow.tsx:131:19","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":131,"columnNumber":19,"endLine":131,"endColumn":87,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":131,"column":21}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"131","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"131","data-real-column":"19","data-injected-source":"enter-next",
                              className:"text-[12.5px] font-semibold",
                              children:"晚班外場 · 今天 18:00–22:00"
                            }),
                            (0,n.jsxs)("p",{
                              "data-source-location":"src/components/app/screens/entry-flow.tsx:132:19","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":132,"columnNumber":19,"endLine":132,"endColumn":95,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":132,"column":21}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"132","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"132","data-real-column":"19","data-injected-source":"enter-next",
                              className:"text-[11px] text-ink/[0.55]",
                              children:["大安區 · 0.8 km · ",(0,c.z)(220),"/時"]
                            })
                          ]
                        })
                      ]
                    }),
                    (0,n.jsxs)("div",{
                      "data-source-location":"src/components/app/screens/entry-flow.tsx:135:15","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":135,"columnNumber":15,"endLine":143,"endColumn":21,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":135,"column":19}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"135","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"135","data-real-column":"15","data-injected-source":"enter-next",
                      className:"flex items-center gap-3 rounded-2xl bg-card px-3.5 py-3 ink-line",
                      children:[
                        (0,n.jsx)("span",{
                          "data-source-location":"src/components/app/screens/entry-flow.tsx:136:17","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":136,"columnNumber":17,"endLine":138,"endColumn":24,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":136,"column":22}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"136","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"136","data-real-column":"17","data-injected-source":"enter-next",
                          className:"flex size-9 items-center justify-center rounded-full bg-secondary",
                          children:(0,n.jsx)(l.z,{
                            "data-source-location":"src/components/app/screens/entry-flow.tsx:137:19","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":137,"columnNumber":19,"endLine":137,"endColumn":50,"elementType":"RiShieldCheckLine","tagName":"rishieldcheckline","attributes":[{"name":"size","hasValue":true,"line":137,"column":37}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"RiShieldCheckLine","data-line-number":"137","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"137","data-real-column":"19","data-injected-source":"enter-next",
                            size:18
                          })
                        }),
                        (0,n.jsxs)("div",{
                          "data-source-location":"src/components/app/screens/entry-flow.tsx:139:17","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":139,"columnNumber":17,"endLine":142,"endColumn":23,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"139","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"139","data-real-column":"17","data-injected-source":"enter-next",
                          children:[
                            (0,n.jsx)("p",{
                              "data-source-location":"src/components/app/screens/entry-flow.tsx:140:19","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":140,"columnNumber":19,"endLine":140,"endColumn":77,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":140,"column":21}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"140","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"140","data-real-column":"19","data-injected-source":"enter-next",
                              className:"text-[12.5px] font-semibold",
                              children:"保障與工時一起留下紀錄"
                            }),
                            (0,n.jsx)("p",{
                              "data-source-location":"src/components/app/screens/entry-flow.tsx:141:19","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":141,"columnNumber":19,"endLine":141,"endColumn":87,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":141,"column":21}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"141","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"141","data-real-column":"19","data-injected-source":"enter-next",
                              className:"text-[11px] text-ink/[0.55]",
                              children:"行前提醒 · QR 報到 · 雙方確認工時"
                            })
                          ]
                        })
                      ]
                    })
                  ]
                })
              ]
            }),
            (0,n.jsxs)("div",{
              "data-source-location":"src/components/app/screens/entry-flow.tsx:147:11","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":147,"columnNumber":11,"endLine":160,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":147,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"147","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"147","data-real-column":"11","data-injected-source":"enter-next",
              className:"space-y-2 pb-2",
              children:[
                (0,n.jsxs)(c.K,{
                  "data-source-location":"src/components/app/screens/entry-flow.tsx:148:13","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":148,"columnNumber":13,"endLine":151,"endColumn":22,"elementType":"Button","tagName":"button","attributes":[{"name":"size","hasValue":true,"line":148,"column":20},{"name":"className","hasValue":true,"line":148,"column":30},{"name":"onClick","hasValue":true,"line":148,"column":49}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"148","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"148","data-real-column":"13","data-injected-source":"enter-next",
                  size:"lg",
                  className:"w-full",
                  onClick:()=>{
                    u.signedIn&&u.profileComplete?e.push("/jobs"):u.signedIn?N("setup"):N(u.onboardingSeen?"login":"onboarding")
                  },
                  children:[
                    u.signedIn&&u.profileComplete?"繼續找班":"開始找班",
                    (0,n.jsx)(l.a,{
                      "data-source-location":"src/components/app/screens/entry-flow.tsx:150:15","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":150,"columnNumber":15,"endLine":150,"endColumn":45,"elementType":"RiArrowRightLine","tagName":"riarrowrightline","attributes":[{"name":"size","hasValue":true,"line":150,"column":32}],"hasChildren":false,"parentElement":"Button"}',"data-element-type":"RiArrowRightLine","data-line-number":"150","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"150","data-real-column":"15","data-injected-source":"enter-next",
                      size:18
                    })
                  ]
                }),
                (0,n.jsx)(c.K,{
                  "data-source-location":"src/components/app/screens/entry-flow.tsx:152:13","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":152,"columnNumber":13,"endLine":154,"endColumn":22,"elementType":"Button","tagName":"button","attributes":[{"name":"variant","hasValue":true,"line":152,"column":20},{"name":"size","hasValue":true,"line":152,"column":38},{"name":"className","hasValue":true,"line":152,"column":48},{"name":"onClick","hasValue":true,"line":152,"column":67}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"152","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"152","data-real-column":"13","data-injected-source":"enter-next",
                  variant:"outline",
                  size:"lg",
                  className:"w-full",
                  onClick:$,
                  children:"使用示範帳號直接進入"
                }),
                (0,n.jsxs)("p",{
                  "data-source-location":"src/components/app/screens/entry-flow.tsx:155:13","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":155,"columnNumber":13,"endLine":159,"endColumn":17,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":155,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"155","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"155","data-real-column":"13","data-injected-source":"enter-next",
                  className:"pt-1 text-center text-[10.5px] leading-relaxed text-ink/60",
                  children:[
                    "示範帳號已填好資料與班次，最適合快速看完整流程。",
                    (0,n.jsx)("br",{
                      "data-source-location":"src/components/app/screens/entry-flow.tsx:157:15","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":157,"columnNumber":15,"endLine":157,"endColumn":21,"elementType":"br","tagName":"br","attributes":[],"hasChildren":false,"parentElement":"p"}',"data-element-type":"br","data-line-number":"157","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"157","data-real-column":"15","data-injected-source":"enter-next"
                    }),
                    "所有職缺、店家與交易皆為虛構資料。"
                  ]
                })
              ]
            })
          ]
        })
      });
      if("onboarding"===y){
        let e=[
          {
            kicker:"01 / 現在就能找班",
            title:"時薪、地點、工作內容，一次看清楚。",
            text:"用日期、時段、距離與類別篩選，看到的就是當天真的能去的班。",
            art:(0,n.jsxs)(c.N,{
              "data-source-location":"src/components/app/screens/entry-flow.tsx:173:11","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":173,"columnNumber":11,"endLine":188,"endColumn":18,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":173,"column":16}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"173","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"173","data-real-column":"11","data-injected-source":"enter-next",
              className:"mt-6 p-3.5",
              children:[
                (0,n.jsxs)("div",{
                  "data-source-location":"src/components/app/screens/entry-flow.tsx:174:13","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":174,"columnNumber":13,"endLine":179,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":174,"column":17}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"174","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"174","data-real-column":"13","data-injected-source":"enter-next",
                  className:"flex items-center justify-between text-[11px] text-ink/[0.55]",
                  children:[
                    (0,n.jsx)("span",{
                      "data-source-location":"src/components/app/screens/entry-flow.tsx:175:15","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":175,"columnNumber":15,"endLine":175,"endColumn":38,"elementType":"span","tagName":"span","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"175","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"175","data-real-column":"15","data-injected-source":"enter-next",
                      children:"好初食堂 · 已驗證"
                    }),
                    (0,n.jsxs)(c.Z,{
                      "data-source-location":"src/components/app/screens/entry-flow.tsx:176:15","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":176,"columnNumber":15,"endLine":178,"endColumn":22,"elementType":"Pill","tagName":"pill","attributes":[{"name":"tone","hasValue":true,"line":176,"column":20}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Pill","data-line-number":"176","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"176","data-real-column":"15","data-injected-source":"enter-next",
                      tone:"flame",
                      children:[
                        (0,n.jsx)(l.T,{
                          "data-source-location":"src/components/app/screens/entry-flow.tsx:177:17","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":177,"columnNumber":17,"endLine":177,"endColumn":47,"elementType":"RiFlashlightFill","tagName":"riflashlightfill","attributes":[{"name":"size","hasValue":true,"line":177,"column":34}],"hasChildren":false,"parentElement":"Pill"}',"data-element-type":"RiFlashlightFill","data-line-number":"177","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"177","data-real-column":"17","data-injected-source":"enter-next",
                          size:10
                        }),
                        " 急件"
                      ]
                    })
                  ]
                }),
                (0,n.jsx)("p",{
                  "data-source-location":"src/components/app/screens/entry-flow.tsx:180:13","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":180,"columnNumber":13,"endLine":180,"endColumn":69,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":180,"column":15}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"180","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"180","data-real-column":"13","data-injected-source":"enter-next",
                  className:"mt-1.5 text-[14px] font-bold",
                  children:"晚班外場服務人員"
                }),
                (0,n.jsxs)("div",{
                  "data-source-location":"src/components/app/screens/entry-flow.tsx:181:13","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":181,"columnNumber":13,"endLine":184,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":181,"column":17}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"181","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"181","data-real-column":"13","data-injected-source":"enter-next",
                  className:"mt-2 flex items-center gap-3 text-[11px] text-ink/60",
                  children:[
                    (0,n.jsxs)("span",{
                      "data-source-location":"src/components/app/screens/entry-flow.tsx:182:15","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":182,"columnNumber":15,"endLine":182,"endColumn":102,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":182,"column":20}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"182","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"182","data-real-column":"15","data-injected-source":"enter-next",
                      className:"flex items-center gap-1",
                      children:[
                        (0,n.jsx)(l.c,{
                          "data-source-location":"src/components/app/screens/entry-flow.tsx:182:57","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":182,"columnNumber":57,"endLine":182,"endColumn":81,"elementType":"RiTimeLine","tagName":"ritimeline","attributes":[{"name":"size","hasValue":true,"line":182,"column":68}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"RiTimeLine","data-line-number":"182","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"182","data-real-column":"57","data-injected-source":"enter-next",
                          size:12
                        }),
                        "今天 18:00–22:00"
                      ]
                    }),
                    (0,n.jsxs)("span",{
                      "data-source-location":"src/components/app/screens/entry-flow.tsx:183:15","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":183,"columnNumber":15,"endLine":183,"endColumn":97,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":183,"column":20}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"183","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"183","data-real-column":"15","data-injected-source":"enter-next",
                      className:"flex items-center gap-1",
                      children:[
                        (0,n.jsx)(l.V,{
                          "data-source-location":"src/components/app/screens/entry-flow.tsx:183:57","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":183,"columnNumber":57,"endLine":183,"endColumn":84,"elementType":"RiMapPin2Line","tagName":"rimappin2line","attributes":[{"name":"size","hasValue":true,"line":183,"column":71}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"RiMapPin2Line","data-line-number":"183","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"183","data-real-column":"57","data-injected-source":"enter-next",
                          size:12
                        }),
                        "0.8 km"
                      ]
                    })
                  ]
                }),
                (0,n.jsxs)("p",{
                  "data-source-location":"src/components/app/screens/entry-flow.tsx:185:13","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":185,"columnNumber":13,"endLine":187,"endColumn":17,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":185,"column":15}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"185","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"185","data-real-column":"13","data-injected-source":"enter-next",
                  className:"mt-2.5 text-[18px] font-bold",
                  children:[
                    (0,c.z)(220),
                    (0,n.jsx)("span",{
                      "data-source-location":"src/components/app/screens/entry-flow.tsx:186:27","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":186,"columnNumber":27,"endLine":186,"endColumn":96,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":186,"column":32}],"hasChildren":true,"parentElement":"p"}',"data-element-type":"span","data-line-number":"186","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"186","data-real-column":"27","data-injected-source":"enter-next",
                      className:"ml-1 text-[10px] font-medium text-ink/65",
                      children:"/ 時"
                    })
                  ]
                })
              ]
            })
          },
          {
            kicker:"02 / 每一次上工，都有清楚保障",
            title:"行前提醒、到場紀錄、薪資進度。",
            text:"掃 QR 報到、下工後雙方確認工時，薪資從待確認到可提領都有紀錄。",
            art:(0,n.jsx)("div",{
              "data-source-location":"src/components/app/screens/entry-flow.tsx:196:11","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":196,"columnNumber":11,"endLine":210,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":196,"column":15}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"196","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"196","data-real-column":"11","data-injected-source":"enter-next",
              className:"mt-6 space-y-2",
              children:[
                {
                  icon:(0,n.jsx)(l.X,{
                    "data-source-location":"src/components/app/screens/entry-flow.tsx:198:23","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":198,"columnNumber":23,"endLine":198,"endColumn":56,"elementType":"RiNotification3Line","tagName":"rinotification3line","attributes":[{"name":"size","hasValue":true,"line":198,"column":43}],"hasChildren":false,"parentElement":null}',"data-element-type":"RiNotification3Line","data-line-number":"198","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"198","data-real-column":"23","data-injected-source":"enter-next",
                    size:15
                  }),
                  title:"班前 24 小時提醒",
                  text:"地點、服裝、攜帶物再一次確認"
                },
                {
                  icon:(0,n.jsx)(l.L,{
                    "data-source-location":"src/components/app/screens/entry-flow.tsx:199:23","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":199,"columnNumber":23,"endLine":199,"endColumn":56,"elementType":"RiCalendarCheckLine","tagName":"ricalendarcheckline","attributes":[{"name":"size","hasValue":true,"line":199,"column":43}],"hasChildren":false,"parentElement":null}',"data-element-type":"RiCalendarCheckLine","data-line-number":"199","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"199","data-real-column":"23","data-injected-source":"enter-next",
                    size:15
                  }),
                  title:"到場掃 QR 報到",
                  text:"時間與位置留下紀錄，避免爭議"
                },
                {
                  icon:(0,n.jsx)(l.j,{
                    "data-source-location":"src/components/app/screens/entry-flow.tsx:200:23","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":200,"columnNumber":23,"endLine":200,"endColumn":60,"elementType":"RiMoneyDollarCircleLine","tagName":"rimoneydollarcircleline","attributes":[{"name":"size","hasValue":true,"line":200,"column":47}],"hasChildren":false,"parentElement":null}',"data-element-type":"RiMoneyDollarCircleLine","data-line-number":"200","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"200","data-real-column":"23","data-injected-source":"enter-next",
                    size:15
                  }),
                  title:"雙方確認工時",
                  text:"薪資待確認 → 可提領，看得到進度"
                }
              ].map(e=>(0,n.jsxs)("div",{
                "data-source-location":"src/components/app/screens/entry-flow.tsx:202:15","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":202,"columnNumber":15,"endLine":208,"endColumn":21,"elementType":"div","tagName":"div","attributes":[{"name":"key","hasValue":true,"line":202,"column":19},{"name":"className","hasValue":true,"line":202,"column":36}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"202","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"202","data-real-column":"15","data-injected-source":"enter-next",
                className:"flex items-start gap-3 rounded-2xl bg-card px-3.5 py-3 ink-line",
                children:[
                  (0,n.jsx)("span",{
                    "data-source-location":"src/components/app/screens/entry-flow.tsx:203:17","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":203,"columnNumber":17,"endLine":203,"endColumn":126,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":203,"column":22}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"203","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"203","data-real-column":"17","data-injected-source":"enter-next",
                    className:"flex size-8 shrink-0 items-center justify-center rounded-full bg-lime/50",
                    children:e.icon
                  }),
                  (0,n.jsxs)("div",{
                    "data-source-location":"src/components/app/screens/entry-flow.tsx:204:17","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":204,"columnNumber":17,"endLine":207,"endColumn":23,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"204","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"204","data-real-column":"17","data-injected-source":"enter-next",
                    children:[
                      (0,n.jsx)("p",{
                        "data-source-location":"src/components/app/screens/entry-flow.tsx:205:19","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":205,"columnNumber":19,"endLine":205,"endColumn":78,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":205,"column":21}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"205","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"205","data-real-column":"19","data-injected-source":"enter-next",
                        className:"text-[12.5px] font-semibold",
                        children:e.title
                      }),
                      (0,n.jsx)("p",{
                        "data-source-location":"src/components/app/screens/entry-flow.tsx:206:19","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":206,"columnNumber":19,"endLine":206,"endColumn":77,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":206,"column":21}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"206","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"206","data-real-column":"19","data-injected-source":"enter-next",
                        className:"text-[11px] text-ink/[0.55]",
                        children:e.text
                      })
                    ]
                  })
                ]
              },e.title))
            })
          }
        ],a=e[b];
        return(0,n.jsx)(r.BareShell,{
          "data-source-location":"src/components/app/screens/entry-flow.tsx:216:7","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":216,"columnNumber":7,"endLine":249,"endColumn":19,"elementType":"BareShell","tagName":"bareshell","attributes":[],"hasChildren":true,"parentElement":null}',"data-element-type":"BareShell","data-line-number":"216","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"216","data-real-column":"7","data-injected-source":"enter-next",
          children:(0,n.jsxs)("div",{
            "data-source-location":"src/components/app/screens/entry-flow.tsx:217:9","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":217,"columnNumber":9,"endLine":248,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":217,"column":13}],"hasChildren":true,"parentElement":"BareShell"}',"data-element-type":"div","data-line-number":"217","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"217","data-real-column":"9","data-injected-source":"enter-next",
            className:"flex flex-1 flex-col py-2",
            children:[
              (0,n.jsxs)("div",{
                "data-source-location":"src/components/app/screens/entry-flow.tsx:218:11","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":218,"columnNumber":11,"endLine":223,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":218,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"218","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"218","data-real-column":"11","data-injected-source":"enter-next",
                className:"flex items-center justify-between",
                children:[
                  (0,n.jsx)(c.Q,{
                    "data-source-location":"src/components/app/screens/entry-flow.tsx:219:13","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":219,"columnNumber":13,"endLine":219,"endColumn":44,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Label","data-line-number":"219","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"219","data-real-column":"13","data-injected-source":"enter-next",
                    children:a.kicker
                  }),
                  (0,n.jsx)("button",{
                    "data-source-location":"src/components/app/screens/entry-flow.tsx:220:13","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":220,"columnNumber":13,"endLine":222,"endColumn":22,"elementType":"button","tagName":"button","attributes":[{"name":"type","hasValue":true,"line":220,"column":20},{"name":"onClick","hasValue":true,"line":220,"column":34},{"name":"className","hasValue":true,"line":220,"column":67}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"button","data-line-number":"220","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"220","data-real-column":"13","data-injected-source":"enter-next",
                    type:"button",
                    onClick:()=>N("login"),
                    className:"text-[12px] text-ink/[0.45]",
                    children:"略過"
                  })
                ]
              }),
              (0,n.jsxs)("div",{
                "data-source-location":"src/components/app/screens/entry-flow.tsx:224:11","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":224,"columnNumber":11,"endLine":228,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":224,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"224","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"224","data-real-column":"11","data-injected-source":"enter-next",
                className:"flex flex-1 flex-col justify-center",
                children:[
                  (0,n.jsx)("h1",{
                    "data-source-location":"src/components/app/screens/entry-flow.tsx:225:13","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":225,"columnNumber":13,"endLine":225,"endColumn":106,"elementType":"h1","tagName":"h1","attributes":[{"name":"className","hasValue":true,"line":225,"column":16}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"h1","data-line-number":"225","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"225","data-real-column":"13","data-injected-source":"enter-next",
                    className:"mt-4 text-[30px] font-bold leading-[1.15] tracking-tight",
                    children:a.title
                  }),
                  (0,n.jsx)("p",{
                    "data-source-location":"src/components/app/screens/entry-flow.tsx:226:13","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":226,"columnNumber":13,"endLine":226,"endColumn":91,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":226,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"226","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"226","data-real-column":"13","data-injected-source":"enter-next",
                    className:"mt-3 text-[13px] leading-relaxed text-ink/60",
                    children:a.text
                  }),
                  a.art
                ]
              }),
              (0,n.jsxs)("div",{
                "data-source-location":"src/components/app/screens/entry-flow.tsx:229:11","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":229,"columnNumber":11,"endLine":247,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":229,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"229","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"229","data-real-column":"11","data-injected-source":"enter-next",
                className:"flex items-center justify-between pb-2",
                children:[
                  (0,n.jsx)("div",{
                    "data-source-location":"src/components/app/screens/entry-flow.tsx:230:13","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":230,"columnNumber":13,"endLine":237,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":230,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"230","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"230","data-real-column":"13","data-injected-source":"enter-next",
                    className:"flex gap-1.5",
                    children:e.map((e,a)=>(0,n.jsx)("span",{
                      "data-source-location":"src/components/app/screens/entry-flow.tsx:232:17","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":232,"columnNumber":17,"endLine":235,"endColumn":19,"elementType":"span","tagName":"span","attributes":[{"name":"key","hasValue":true,"line":233,"column":18},{"name":"className","hasValue":true,"line":234,"column":18}],"hasChildren":false,"parentElement":null}',"data-element-type":"span","data-line-number":"232","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"232","data-real-column":"17","data-injected-source":"enter-next",
                      className:(0,o.f)("h-1.5 rounded-full transition-all",a===b?"w-6 bg-ink":"w-1.5 bg-ink/20")
                    },a))
                  }),
                  (0,n.jsxs)("div",{
                    "data-source-location":"src/components/app/screens/entry-flow.tsx:238:13","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":238,"columnNumber":13,"endLine":246,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":238,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"238","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"238","data-real-column":"13","data-injected-source":"enter-next",
                    className:"flex gap-2",
                    children:[
                      (0,n.jsx)(c.K,{
                        "data-source-location":"src/components/app/screens/entry-flow.tsx:239:15","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":239,"columnNumber":15,"endLine":241,"endColumn":24,"elementType":"Button","tagName":"button","attributes":[{"name":"variant","hasValue":true,"line":239,"column":22},{"name":"onClick","hasValue":true,"line":239,"column":40}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"239","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"239","data-real-column":"15","data-injected-source":"enter-next",
                        variant:"outline",
                        onClick:()=>0===b?N("login"):h(0),
                        children:0===b?"我有帳號":"上一步"
                      }),
                      (0,n.jsxs)(c.K,{
                        "data-source-location":"src/components/app/screens/entry-flow.tsx:242:15","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":242,"columnNumber":15,"endLine":245,"endColumn":24,"elementType":"Button","tagName":"button","attributes":[{"name":"onClick","hasValue":true,"line":242,"column":22}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"242","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"242","data-real-column":"15","data-injected-source":"enter-next",
                        onClick:()=>0===b?h(1):N("login"),
                        children:[
                          0===b?"下一頁":"開始找班",
                          (0,n.jsx)(l.a,{
                            "data-source-location":"src/components/app/screens/entry-flow.tsx:244:17","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":244,"columnNumber":17,"endLine":244,"endColumn":47,"elementType":"RiArrowRightLine","tagName":"riarrowrightline","attributes":[{"name":"size","hasValue":true,"line":244,"column":34}],"hasChildren":false,"parentElement":"Button"}',"data-element-type":"RiArrowRightLine","data-line-number":"244","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"244","data-real-column":"17","data-injected-source":"enter-next",
                            size:16
                          })
                        ]
                      })
                    ]
                  })
                ]
              })
            ]
          })
        })
      }
      return"login"===y||"otp"===y?(0,n.jsxs)(r.BareShell,{
        "data-source-location":"src/components/app/screens/entry-flow.tsx:255:7","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":255,"columnNumber":7,"endLine":385,"endColumn":19,"elementType":"BareShell","tagName":"bareshell","attributes":[],"hasChildren":true,"parentElement":null}',"data-element-type":"BareShell","data-line-number":"255","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"255","data-real-column":"7","data-injected-source":"enter-next",
        children:[
          (0,n.jsxs)("div",{
            "data-source-location":"src/components/app/screens/entry-flow.tsx:256:9","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":256,"columnNumber":9,"endLine":360,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":256,"column":13}],"hasChildren":true,"parentElement":"BareShell"}',"data-element-type":"div","data-line-number":"256","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"256","data-real-column":"9","data-injected-source":"enter-next",
            className:"flex flex-1 flex-col py-2",
            children:[
              (0,n.jsx)("button",{
                "data-source-location":"src/components/app/screens/entry-flow.tsx:257:11","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":257,"columnNumber":11,"endLine":259,"endColumn":20,"elementType":"button","tagName":"button","attributes":[{"name":"type","hasValue":true,"line":257,"column":18},{"name":"onClick","hasValue":true,"line":257,"column":32},{"name":"className","hasValue":true,"line":257,"column":66}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"button","data-line-number":"257","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"257","data-real-column":"11","data-injected-source":"enter-next",
                type:"button",
                onClick:()=>N("splash"),
                className:"w-fit text-[12px] text-ink/[0.45]",
                children:"← 回到首頁"
              }),
              (0,n.jsxs)("div",{
                "data-source-location":"src/components/app/screens/entry-flow.tsx:260:11","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":260,"columnNumber":11,"endLine":270,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":260,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"260","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"260","data-real-column":"11","data-injected-source":"enter-next",
                className:"mt-6",
                children:[
                  (0,n.jsx)(c.Q,{
                    "data-source-location":"src/components/app/screens/entry-flow.tsx:261:13","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":261,"columnNumber":13,"endLine":261,"endColumn":67,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Label","data-line-number":"261","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"261","data-real-column":"13","data-injected-source":"enter-next",
                    children:"login"===y?"帳號登入與註冊":"簡訊驗證"
                  }),
                  (0,n.jsx)("h1",{
                    "data-source-location":"src/components/app/screens/entry-flow.tsx:262:13","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":262,"columnNumber":13,"endLine":264,"endColumn":18,"elementType":"h1","tagName":"h1","attributes":[{"name":"className","hasValue":true,"line":262,"column":16}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"h1","data-line-number":"262","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"262","data-real-column":"13","data-injected-source":"enter-next",
                    className:"mt-2 text-[27px] font-bold leading-tight",
                    children:"login"===y?"用手機號碼開始":"輸入 6 位驗證碼"
                  }),
                  (0,n.jsx)("p",{
                    "data-source-location":"src/components/app/screens/entry-flow.tsx:265:13","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":265,"columnNumber":13,"endLine":269,"endColumn":17,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":265,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"265","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"265","data-real-column":"13","data-injected-source":"enter-next",
                    className:"mt-2 text-[12.5px] leading-relaxed text-ink/[0.55]",
                    children:"login"===y?"一個號碼就是一個帳號，之後的班次、訊息與薪資都在這裡。":`驗證碼已發送到 0${w.replace(/\D/g,"").replace(/^0/,"")}。`
                  })
                ]
              }),
              "login"===y?(0,n.jsxs)("div",{
                "data-source-location":"src/components/app/screens/entry-flow.tsx:273:13","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":273,"columnNumber":13,"endLine":322,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":273,"column":17}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"273","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"273","data-real-column":"13","data-injected-source":"enter-next",
                className:"mt-6 space-y-4",
                children:[
                  (0,n.jsxs)("label",{
                    "data-source-location":"src/components/app/screens/entry-flow.tsx:274:15","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":274,"columnNumber":15,"endLine":287,"endColumn":23,"elementType":"label","tagName":"label","attributes":[{"name":"className","hasValue":true,"line":274,"column":21}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"label","data-line-number":"274","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"274","data-real-column":"15","data-injected-source":"enter-next",
                    className:"block",
                    children:[
                      (0,n.jsx)("span",{
                        "data-source-location":"src/components/app/screens/entry-flow.tsx:275:17","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":275,"columnNumber":17,"endLine":275,"endColumn":70,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":275,"column":22}],"hasChildren":true,"parentElement":"label"}',"data-element-type":"span","data-line-number":"275","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"275","data-real-column":"17","data-injected-source":"enter-next",
                        className:"text-[12px] font-medium",
                        children:"手機號碼"
                      }),
                      (0,n.jsxs)("div",{
                        "data-source-location":"src/components/app/screens/entry-flow.tsx:276:17","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":276,"columnNumber":17,"endLine":286,"endColumn":23,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":276,"column":21}],"hasChildren":true,"parentElement":"label"}',"data-element-type":"div","data-line-number":"276","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"276","data-real-column":"17","data-injected-source":"enter-next",
                        className:"mt-1.5 flex h-12 items-center gap-2 rounded-2xl border border-ink/[0.15] bg-card px-3.5",
                        children:[
                          (0,n.jsx)("span",{
                            "data-source-location":"src/components/app/screens/entry-flow.tsx:277:19","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":277,"columnNumber":19,"endLine":277,"endColumn":86,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":277,"column":24}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"277","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"277","data-real-column":"19","data-injected-source":"enter-next",
                            className:"font-mono text-[12px] text-ink/[0.45]",
                            children:"+886"
                          }),
                          (0,n.jsx)("input",{
                            "data-source-location":"src/components/app/screens/entry-flow.tsx:278:19","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":278,"columnNumber":19,"endLine":285,"endColumn":21,"elementType":"input","tagName":"input","attributes":[{"name":"value","hasValue":true,"line":279,"column":20},{"name":"onChange","hasValue":true,"line":280,"column":20},{"name":"inputMode","hasValue":true,"line":281,"column":20},{"name":"placeholder","hasValue":true,"line":282,"column":20},{"name":"aria-label","hasValue":true,"line":283,"column":20},{"name":"className","hasValue":true,"line":284,"column":20}],"hasChildren":false,"parentElement":"div"}',"data-element-type":"input","data-line-number":"278","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"278","data-real-column":"19","data-injected-source":"enter-next",
                            value:w,
                            onChange:e=>C(e.target.value),
                            inputMode:"numeric",
                            placeholder:"912 345 678",
                            "aria-label":"手機號碼",
                            className:"h-full w-full bg-transparent text-[15px] tracking-wide outline-none placeholder:text-ink/65"
                          })
                        ]
                      })
                    ]
                  }),
                  (0,n.jsxs)("div",{
                    "data-source-location":"src/components/app/screens/entry-flow.tsx:289:15","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":289,"columnNumber":15,"endLine":309,"endColumn":21,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":289,"column":19}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"289","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"289","data-real-column":"15","data-injected-source":"enter-next",
                    className:"space-y-2 rounded-2xl bg-card px-3.5 py-3 ink-line",
                    children:[
                      (0,n.jsx)(i,{
                        "data-source-location":"src/components/app/screens/entry-flow.tsx:290:17","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":290,"columnNumber":17,"endLine":296,"endColumn":19,"elementType":"ConsentRow","tagName":"consentrow","attributes":[{"name":"checked","hasValue":true,"line":291,"column":18},{"name":"onChange","hasValue":true,"line":292,"column":18},{"name":"required","hasValue":false,"line":293,"column":18},{"name":"label","hasValue":true,"line":294,"column":18},{"name":"onOpen","hasValue":true,"line":295,"column":18}],"hasChildren":false,"parentElement":"div"}',"data-element-type":"ConsentRow","data-line-number":"290","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"290","data-real-column":"17","data-injected-source":"enter-next",
                        checked:T,
                        onChange:E,
                        required:!0,
                        label:"我已閱讀並同意服務條款",
                        onOpen:()=>K("terms")
                      }),
                      (0,n.jsx)(i,{
                        "data-source-location":"src/components/app/screens/entry-flow.tsx:297:17","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":297,"columnNumber":17,"endLine":303,"endColumn":19,"elementType":"ConsentRow","tagName":"consentrow","attributes":[{"name":"checked","hasValue":true,"line":298,"column":18},{"name":"onChange","hasValue":true,"line":299,"column":18},{"name":"required","hasValue":false,"line":300,"column":18},{"name":"label","hasValue":true,"line":301,"column":18},{"name":"onOpen","hasValue":true,"line":302,"column":18}],"hasChildren":false,"parentElement":"div"}',"data-element-type":"ConsentRow","data-line-number":"297","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"297","data-real-column":"17","data-injected-source":"enter-next",
                        checked:B,
                        onChange:R,
                        required:!0,
                        label:"我已閱讀並同意隱私權政策",
                        onOpen:()=>K("privacy")
                      }),
                      (0,n.jsx)(i,{
                        "data-source-location":"src/components/app/screens/entry-flow.tsx:304:17","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":304,"columnNumber":17,"endLine":308,"endColumn":19,"elementType":"ConsentRow","tagName":"consentrow","attributes":[{"name":"checked","hasValue":true,"line":305,"column":18},{"name":"onChange","hasValue":true,"line":306,"column":18},{"name":"label","hasValue":true,"line":307,"column":18}],"hasChildren":false,"parentElement":"div"}',"data-element-type":"ConsentRow","data-line-number":"304","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"304","data-real-column":"17","data-injected-source":"enter-next",
                        checked:z,
                        onChange:S,
                        label:"我想要收到職缺與活動通知（選填）"
                      })
                    ]
                  }),
                  V?(0,n.jsx)("p",{
                    "data-source-location":"src/components/app/screens/entry-flow.tsx:311:24","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":311,"columnNumber":24,"endLine":311,"endColumn":81,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":311,"column":26}],"hasChildren":true,"parentElement":null}',"data-element-type":"p","data-line-number":"311","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"311","data-real-column":"24","data-injected-source":"enter-next",
                    className:"text-[11.5px] text-destructive",
                    children:V
                  }):null,
                  (0,n.jsxs)(c.K,{
                    "data-source-location":"src/components/app/screens/entry-flow.tsx:313:15","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":313,"columnNumber":15,"endLine":316,"endColumn":24,"elementType":"Button","tagName":"button","attributes":[{"name":"size","hasValue":true,"line":313,"column":22},{"name":"className","hasValue":true,"line":313,"column":32},{"name":"onClick","hasValue":true,"line":313,"column":51}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"313","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"313","data-real-column":"15","data-injected-source":"enter-next",
                    size:"lg",
                    className:"w-full",
                    onClick:()=>{
                      10!==w.replace(/\D/g,"").length?L("請輸入 10 位手機號碼"):T&&B?(L(""),N("otp")):L("需要同意服務條款與隱私權政策")
                    },
                    children:[
                      "發送驗證碼",
                      (0,n.jsx)(l.a,{
                        "data-source-location":"src/components/app/screens/entry-flow.tsx:315:17","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":315,"columnNumber":17,"endLine":315,"endColumn":47,"elementType":"RiArrowRightLine","tagName":"riarrowrightline","attributes":[{"name":"size","hasValue":true,"line":315,"column":34}],"hasChildren":false,"parentElement":"Button"}',"data-element-type":"RiArrowRightLine","data-line-number":"315","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"315","data-real-column":"17","data-injected-source":"enter-next",
                        size:18
                      })
                    ]
                  }),
                  (0,n.jsxs)("p",{
                    "data-source-location":"src/components/app/screens/entry-flow.tsx:317:15","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":317,"columnNumber":15,"endLine":321,"endColumn":19,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":317,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"317","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"317","data-real-column":"15","data-injected-source":"enter-next",
                    className:"text-center text-[10.5px] leading-relaxed text-ink/60",
                    children:[
                      "簡訊驗證為示範，不會真的發送簡訊。",
                      (0,n.jsx)("br",{
                        "data-source-location":"src/components/app/screens/entry-flow.tsx:319:17","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":319,"columnNumber":17,"endLine":319,"endColumn":23,"elementType":"br","tagName":"br","attributes":[],"hasChildren":false,"parentElement":"p"}',"data-element-type":"br","data-line-number":"319","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"319","data-real-column":"17","data-injected-source":"enter-next"
                      }),
                      "行銷通知預設關閉，之後可在「我的 → 通知設定」調整。"
                    ]
                  })
                ]
              }):(0,n.jsxs)("div",{
                "data-source-location":"src/components/app/screens/entry-flow.tsx:324:13","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":324,"columnNumber":13,"endLine":352,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":324,"column":17}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"324","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"324","data-real-column":"13","data-injected-source":"enter-next",
                className:"mt-6 space-y-4",
                children:[
                  (0,n.jsxs)("div",{
                    "data-source-location":"src/components/app/screens/entry-flow.tsx:325:15","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":325,"columnNumber":15,"endLine":328,"endColumn":21,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":325,"column":19}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"325","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"325","data-real-column":"15","data-injected-source":"enter-next",
                    className:"rounded-2xl border border-dashed border-ink/25 bg-lime/20 px-3.5 py-2.5 text-[11.5px]",
                    children:[
                      (0,n.jsx)("span",{
                        "data-source-location":"src/components/app/screens/entry-flow.tsx:326:17","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":326,"columnNumber":17,"endLine":326,"endColumn":109,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":326,"column":22}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"326","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"326","data-real-column":"17","data-injected-source":"enter-next",
                        className:"font-mono text-[10px] uppercase tracking-[0.14em] text-ink/65",
                        children:"示範驗證碼"
                      }),
                      (0,n.jsx)("p",{
                        "data-source-location":"src/components/app/screens/entry-flow.tsx:327:17","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":327,"columnNumber":17,"endLine":327,"endColumn":88,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":327,"column":19}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"327","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"327","data-real-column":"17","data-injected-source":"enter-next",
                        className:"mt-0.5 text-[15px] font-bold tracking-[0.3em]",
                        children:"123456"
                      })
                    ]
                  }),
                  (0,n.jsxs)("label",{
                    "data-source-location":"src/components/app/screens/entry-flow.tsx:329:15","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":329,"columnNumber":15,"endLine":339,"endColumn":23,"elementType":"label","tagName":"label","attributes":[{"name":"className","hasValue":true,"line":329,"column":21}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"label","data-line-number":"329","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"329","data-real-column":"15","data-injected-source":"enter-next",
                    className:"block",
                    children:[
                      (0,n.jsx)("span",{
                        "data-source-location":"src/components/app/screens/entry-flow.tsx:330:17","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":330,"columnNumber":17,"endLine":330,"endColumn":69,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":330,"column":22}],"hasChildren":true,"parentElement":"label"}',"data-element-type":"span","data-line-number":"330","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"330","data-real-column":"17","data-injected-source":"enter-next",
                        className:"text-[12px] font-medium",
                        children:"驗證碼"
                      }),
                      (0,n.jsx)("input",{
                        "data-source-location":"src/components/app/screens/entry-flow.tsx:331:17","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":331,"columnNumber":17,"endLine":338,"endColumn":19,"elementType":"input","tagName":"input","attributes":[{"name":"value","hasValue":true,"line":332,"column":18},{"name":"onChange","hasValue":true,"line":333,"column":18},{"name":"inputMode","hasValue":true,"line":334,"column":18},{"name":"placeholder","hasValue":true,"line":335,"column":18},{"name":"aria-label","hasValue":true,"line":336,"column":18},{"name":"className","hasValue":true,"line":337,"column":18}],"hasChildren":false,"parentElement":"label"}',"data-element-type":"input","data-line-number":"331","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"331","data-real-column":"17","data-injected-source":"enter-next",
                        value:k,
                        onChange:e=>v(e.target.value.replace(/\D/g,"").slice(0,6)),
                        inputMode:"numeric",
                        placeholder:"000000",
                        "aria-label":"驗證碼",
                        className:"mt-1.5 h-14 w-full rounded-2xl border border-ink/[0.15] bg-card px-4 text-center font-mono text-[22px] tracking-[0.5em] outline-none placeholder:text-ink/20"
                      })
                    ]
                  }),
                  V?(0,n.jsx)("p",{
                    "data-source-location":"src/components/app/screens/entry-flow.tsx:340:24","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":340,"columnNumber":24,"endLine":340,"endColumn":81,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":340,"column":26}],"hasChildren":true,"parentElement":null}',"data-element-type":"p","data-line-number":"340","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"340","data-real-column":"24","data-injected-source":"enter-next",
                    className:"text-[11.5px] text-destructive",
                    children:V
                  }):null,
                  (0,n.jsx)(c.K,{
                    "data-source-location":"src/components/app/screens/entry-flow.tsx:341:15","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":341,"columnNumber":15,"endLine":343,"endColumn":24,"elementType":"Button","tagName":"button","attributes":[{"name":"size","hasValue":true,"line":341,"column":22},{"name":"className","hasValue":true,"line":341,"column":32},{"name":"disabled","hasValue":true,"line":341,"column":51},{"name":"onClick","hasValue":true,"line":341,"column":80}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"341","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"341","data-real-column":"15","data-injected-source":"enter-next",
                    size:"lg",
                    className:"w-full",
                    disabled:6!==k.length,
                    onClick:()=>{
                      "123456"!==k?L("驗證碼不正確，示範驗證碼為 123456"):(p(`0${w.replace(/^0/,"").replace(/\s/g,"")}`),L(""),N("setup"))
                    },
                    children:"驗證並繼續"
                  }),
                  (0,n.jsxs)("div",{
                    "data-source-location":"src/components/app/screens/entry-flow.tsx:344:15","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":344,"columnNumber":15,"endLine":351,"endColumn":21,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":344,"column":19}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"344","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"344","data-real-column":"15","data-injected-source":"enter-next",
                    className:"flex items-center justify-between text-[11.5px] text-ink/65",
                    children:[
                      (0,n.jsx)("button",{
                        "data-source-location":"src/components/app/screens/entry-flow.tsx:345:17","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":345,"columnNumber":17,"endLine":347,"endColumn":26,"elementType":"button","tagName":"button","attributes":[{"name":"type","hasValue":true,"line":345,"column":24},{"name":"onClick","hasValue":true,"line":345,"column":38},{"name":"className","hasValue":true,"line":345,"column":72}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"button","data-line-number":"345","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"345","data-real-column":"17","data-injected-source":"enter-next",
                        type:"button",
                        onClick:()=>v("123456"),
                        className:"underline decoration-ink/25",
                        children:"重新發送驗證碼"
                      }),
                      (0,n.jsx)("button",{
                        "data-source-location":"src/components/app/screens/entry-flow.tsx:348:17","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":348,"columnNumber":17,"endLine":350,"endColumn":26,"elementType":"button","tagName":"button","attributes":[{"name":"type","hasValue":true,"line":348,"column":24},{"name":"onClick","hasValue":true,"line":348,"column":38},{"name":"className","hasValue":true,"line":348,"column":71}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"button","data-line-number":"348","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"348","data-real-column":"17","data-injected-source":"enter-next",
                        type:"button",
                        onClick:()=>N("login"),
                        className:"underline decoration-ink/25",
                        children:"修改手機號碼"
                      })
                    ]
                  })
                ]
              }),
              (0,n.jsx)("div",{
                "data-source-location":"src/components/app/screens/entry-flow.tsx:355:11","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":355,"columnNumber":11,"endLine":359,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":355,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"355","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"355","data-real-column":"11","data-injected-source":"enter-next",
                className:"mt-auto pt-8",
                children:(0,n.jsx)(c.K,{
                  "data-source-location":"src/components/app/screens/entry-flow.tsx:356:13","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":356,"columnNumber":13,"endLine":358,"endColumn":22,"elementType":"Button","tagName":"button","attributes":[{"name":"variant","hasValue":true,"line":356,"column":20},{"name":"className","hasValue":true,"line":356,"column":36},{"name":"onClick","hasValue":true,"line":356,"column":55}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"356","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"356","data-real-column":"13","data-injected-source":"enter-next",
                  variant:"ghost",
                  className:"w-full",
                  onClick:$,
                  children:"跳過註冊，使用示範帳號"
                })
              })
            ]
          }),
          (0,n.jsx)(c.j,{
            "data-source-location":"src/components/app/screens/entry-flow.tsx:362:9","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":362,"columnNumber":9,"endLine":384,"endColumn":17,"elementType":"Sheet","tagName":"sheet","attributes":[{"name":"open","hasValue":true,"line":363,"column":10},{"name":"onClose","hasValue":true,"line":364,"column":10},{"name":"title","hasValue":true,"line":365,"column":10}],"hasChildren":true,"parentElement":"BareShell"}',"data-element-type":"Sheet","data-line-number":"362","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"362","data-real-column":"9","data-injected-source":"enter-next",
            open:null!==D,
            onClose:()=>K(null),
            title:"terms"===D?"服務條款（示範摘要）":"隱私權政策（示範摘要）",
            children:(0,n.jsx)("div",{
              "data-source-location":"src/components/app/screens/entry-flow.tsx:367:11","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":367,"columnNumber":11,"endLine":383,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":367,"column":15}],"hasChildren":true,"parentElement":"Sheet"}',"data-element-type":"div","data-line-number":"367","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"367","data-real-column":"11","data-injected-source":"enter-next",
              className:"space-y-2.5 text-[12px] leading-relaxed text-ink/70",
              children:"terms"===D?(0,n.jsxs)(n.Fragment,{
                children:[
                  (0,n.jsx)("p",{
                    "data-source-location":"src/components/app/screens/entry-flow.tsx:370:17","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":370,"columnNumber":17,"endLine":370,"endColumn":58,"elementType":"p","tagName":"p","attributes":[],"hasChildren":true,"parentElement":null}',"data-element-type":"p","data-line-number":"370","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"370","data-real-column":"17","data-injected-source":"enter-next",
                    children:"1. 平台提供班次媒合、報到紀錄與薪資狀態追蹤，不代為決定雇用條件。"
                  }),
                  (0,n.jsx)("p",{
                    "data-source-location":"src/components/app/screens/entry-flow.tsx:371:17","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":371,"columnNumber":17,"endLine":371,"endColumn":58,"elementType":"p","tagName":"p","attributes":[],"hasChildren":true,"parentElement":null}',"data-element-type":"p","data-line-number":"371","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"371","data-real-column":"17","data-injected-source":"enter-next",
                    children:"2. 應徵前請確認可上工時間；無法前往時，請在班前 24 小時取消。"
                  }),
                  (0,n.jsx)("p",{
                    "data-source-location":"src/components/app/screens/entry-flow.tsx:372:17","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":372,"columnNumber":17,"endLine":372,"endColumn":58,"elementType":"p","tagName":"p","attributes":[],"hasChildren":true,"parentElement":null}',"data-element-type":"p","data-line-number":"372","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"372","data-real-column":"17","data-injected-source":"enter-next",
                    children:"3. 爭議申訴需在 48 小時內提出，並提供 QR、時間或對話紀錄。"
                  }),
                  (0,n.jsx)("p",{
                    "data-source-location":"src/components/app/screens/entry-flow.tsx:373:17","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":373,"columnNumber":17,"endLine":373,"endColumn":46,"elementType":"p","tagName":"p","attributes":[],"hasChildren":true,"parentElement":null}',"data-element-type":"p","data-line-number":"373","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"373","data-real-column":"17","data-injected-source":"enter-next",
                    children:"4. 本原型為示範，不構成任何真實勞務契約。"
                  })
                ]
              }):(0,n.jsxs)(n.Fragment,{
                children:[
                  (0,n.jsx)("p",{
                    "data-source-location":"src/components/app/screens/entry-flow.tsx:377:17","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":377,"columnNumber":17,"endLine":377,"endColumn":60,"elementType":"p","tagName":"p","attributes":[],"hasChildren":true,"parentElement":null}',"data-element-type":"p","data-line-number":"377","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"377","data-real-column":"17","data-injected-source":"enter-next",
                    children:"1. 我們只收集完成媒合所需的資料：手機、出生日期、找班區域、班次紀錄。"
                  }),
                  (0,n.jsx)("p",{
                    "data-source-location":"src/components/app/screens/entry-flow.tsx:378:17","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":378,"columnNumber":17,"endLine":378,"endColumn":55,"elementType":"p","tagName":"p","attributes":[],"hasChildren":true,"parentElement":null}',"data-element-type":"p","data-line-number":"378","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"378","data-real-column":"17","data-injected-source":"enter-next",
                    children:"2. 定位與相機權限只在實際使用時詢問，可隨時在系統設定關閉。"
                  }),
                  (0,n.jsx)("p",{
                    "data-source-location":"src/components/app/screens/entry-flow.tsx:379:17","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":379,"columnNumber":17,"endLine":379,"endColumn":59,"elementType":"p","tagName":"p","attributes":[],"hasChildren":true,"parentElement":null}',"data-element-type":"p","data-line-number":"379","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"379","data-real-column":"17","data-injected-source":"enter-next",
                    children:"3. 店家只會在看到你的應徵後取得必要資訊，完整聯絡方式於錄取後提供。"
                  }),
                  (0,n.jsx)("p",{
                    "data-source-location":"src/components/app/screens/entry-flow.tsx:380:17","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":380,"columnNumber":17,"endLine":380,"endColumn":48,"elementType":"p","tagName":"p","attributes":[],"hasChildren":true,"parentElement":null}',"data-element-type":"p","data-line-number":"380","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"380","data-real-column":"17","data-injected-source":"enter-next",
                    children:"4. 示範資料只存在這台裝置的瀏覽器，不會上傳。"
                  })
                ]
              })
            })
          })
        ]
      }):"setup"===y?(0,n.jsx)(r.BareShell,{
        "data-source-location":"src/components/app/screens/entry-flow.tsx:391:7","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":391,"columnNumber":7,"endLine":478,"endColumn":19,"elementType":"BareShell","tagName":"bareshell","attributes":[],"hasChildren":true,"parentElement":null}',"data-element-type":"BareShell","data-line-number":"391","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"391","data-real-column":"7","data-injected-source":"enter-next",
        children:(0,n.jsxs)("div",{
          "data-source-location":"src/components/app/screens/entry-flow.tsx:392:9","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":392,"columnNumber":9,"endLine":477,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":392,"column":13}],"hasChildren":true,"parentElement":"BareShell"}',"data-element-type":"div","data-line-number":"392","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"392","data-real-column":"9","data-injected-source":"enter-next",
          className:"flex flex-1 flex-col py-2",
          children:[
            (0,n.jsx)(c.Q,{
              "data-source-location":"src/components/app/screens/entry-flow.tsx:393:11","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":393,"columnNumber":11,"endLine":393,"endColumn":32,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Label","data-line-number":"393","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"393","data-real-column":"11","data-injected-source":"enter-next",
              children:"基本資格設定"
            }),
            (0,n.jsxs)("h1",{
              "data-source-location":"src/components/app/screens/entry-flow.tsx:394:11","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":394,"columnNumber":11,"endLine":398,"endColumn":16,"elementType":"h1","tagName":"h1","attributes":[{"name":"className","hasValue":true,"line":394,"column":14}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"h1","data-line-number":"394","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"394","data-real-column":"11","data-injected-source":"enter-next",
              className:"mt-2 text-[26px] font-bold leading-tight",
              children:[
                "先確認年齡，",
                (0,n.jsx)("br",{
                  "data-source-location":"src/components/app/screens/entry-flow.tsx:396:13","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":396,"columnNumber":13,"endLine":396,"endColumn":19,"elementType":"br","tagName":"br","attributes":[],"hasChildren":false,"parentElement":"h1"}',"data-element-type":"br","data-line-number":"396","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"396","data-real-column":"13","data-injected-source":"enter-next"
                }),
                "再選想找班的地方。"
              ]
            }),
            (0,n.jsx)("p",{
              "data-source-location":"src/components/app/screens/entry-flow.tsx:399:11","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":399,"columnNumber":11,"endLine":401,"endColumn":15,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":399,"column":13}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"399","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"399","data-real-column":"11","data-injected-source":"enter-next",
              className:"mt-2 text-[12px] leading-relaxed text-ink/[0.55]",
              children:"出生日期只用來確認可應徵的職缺，不會公開顯示。"
            }),
            (0,n.jsxs)("div",{
              "data-source-location":"src/components/app/screens/entry-flow.tsx:403:11","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":403,"columnNumber":11,"endLine":466,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":403,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"403","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"403","data-real-column":"11","data-injected-source":"enter-next",
              className:"mt-6 space-y-5",
              children:[
                (0,n.jsxs)("label",{
                  "data-source-location":"src/components/app/screens/entry-flow.tsx:404:13","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":404,"columnNumber":13,"endLine":413,"endColumn":21,"elementType":"label","tagName":"label","attributes":[{"name":"className","hasValue":true,"line":404,"column":19}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"label","data-line-number":"404","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"404","data-real-column":"13","data-injected-source":"enter-next",
                  className:"block",
                  children:[
                    (0,n.jsx)("span",{
                      "data-source-location":"src/components/app/screens/entry-flow.tsx:405:15","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":405,"columnNumber":15,"endLine":405,"endColumn":72,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":405,"column":20}],"hasChildren":true,"parentElement":"label"}',"data-element-type":"span","data-line-number":"405","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"405","data-real-column":"15","data-injected-source":"enter-next",
                      className:"text-[12px] font-medium",
                      children:"出生日期（必填）"
                    }),
                    (0,n.jsx)("input",{
                      "data-source-location":"src/components/app/screens/entry-flow.tsx:406:15","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":406,"columnNumber":15,"endLine":411,"endColumn":17,"elementType":"input","tagName":"input","attributes":[{"name":"type","hasValue":true,"line":407,"column":16},{"name":"value","hasValue":true,"line":408,"column":16},{"name":"onChange","hasValue":true,"line":409,"column":16},{"name":"className","hasValue":true,"line":410,"column":16}],"hasChildren":false,"parentElement":"label"}',"data-element-type":"input","data-line-number":"406","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"406","data-real-column":"15","data-injected-source":"enter-next",
                      type:"date",
                      value:A,
                      onChange:e=>M(e.target.value),
                      className:"mt-1.5 h-12 w-full rounded-2xl border border-ink/[0.15] bg-card px-3.5 text-[14px] outline-none"
                    }),
                    (0,n.jsx)("span",{
                      "data-source-location":"src/components/app/screens/entry-flow.tsx:412:15","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":412,"columnNumber":15,"endLine":412,"endColumn":93,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":412,"column":20}],"hasChildren":true,"parentElement":"label"}',"data-element-type":"span","data-line-number":"412","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"412","data-real-column":"15","data-injected-source":"enter-next",
                      className:"mt-1 block text-[10.5px] text-ink/[0.45]",
                      children:"用於確認年齡與可應徵職缺"
                    })
                  ]
                }),
                (0,n.jsxs)("div",{
                  "data-source-location":"src/components/app/screens/entry-flow.tsx:415:13","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":415,"columnNumber":13,"endLine":463,"endColumn":19,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"415","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"415","data-real-column":"13","data-injected-source":"enter-next",
                  children:[
                    (0,n.jsxs)("div",{
                      "data-source-location":"src/components/app/screens/entry-flow.tsx:416:15","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":416,"columnNumber":15,"endLine":429,"endColumn":21,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":416,"column":19}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"416","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"416","data-real-column":"15","data-injected-source":"enter-next",
                      className:"flex items-center justify-between",
                      children:[
                        (0,n.jsx)("span",{
                          "data-source-location":"src/components/app/screens/entry-flow.tsx:417:17","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":417,"columnNumber":17,"endLine":417,"endColumn":80,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":417,"column":22}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"417","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"417","data-real-column":"17","data-injected-source":"enter-next",
                          className:"text-[12px] font-medium",
                          children:"想在哪裡找班？（1–3 個）"
                        }),
                        (0,n.jsxs)("button",{
                          "data-source-location":"src/components/app/screens/entry-flow.tsx:418:17","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":418,"columnNumber":17,"endLine":428,"endColumn":26,"elementType":"button","tagName":"button","attributes":[{"name":"type","hasValue":true,"line":419,"column":18},{"name":"onClick","hasValue":true,"line":420,"column":18},{"name":"className","hasValue":true,"line":424,"column":18}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"button","data-line-number":"418","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"418","data-real-column":"17","data-injected-source":"enter-next",
                          type:"button",
                          onClick:()=>{
                            Q(["大安區"]),O(!0)
                          },
                          className:"flex items-center gap-1 text-[11px] text-ink/[0.55] underline decoration-ink/25",
                          children:[
                            (0,n.jsx)(l.V,{
                              "data-source-location":"src/components/app/screens/entry-flow.tsx:426:19","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":426,"columnNumber":19,"endLine":426,"endColumn":46,"elementType":"RiMapPin2Line","tagName":"rimappin2line","attributes":[{"name":"size","hasValue":true,"line":426,"column":33}],"hasChildren":false,"parentElement":"button"}',"data-element-type":"RiMapPin2Line","data-line-number":"426","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"426","data-real-column":"19","data-injected-source":"enter-next",
                              size:12
                            }),
                            "使用目前位置"
                          ]
                        })
                      ]
                    }),
                    (0,n.jsx)("div",{
                      "data-source-location":"src/components/app/screens/entry-flow.tsx:430:15","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":430,"columnNumber":15,"endLine":455,"endColumn":21,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":430,"column":19}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"430","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"430","data-real-column":"15","data-injected-source":"enter-next",
                      className:"mt-2 flex flex-wrap gap-1.5",
                      children:m.map(e=>{
                        let a=P.includes(e);
                        return(0,n.jsx)("button",{
                          "data-source-location":"src/components/app/screens/entry-flow.tsx:434:21","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":434,"columnNumber":21,"endLine":452,"endColumn":30,"elementType":"button","tagName":"button","attributes":[{"name":"key","hasValue":true,"line":435,"column":22},{"name":"type","hasValue":true,"line":436,"column":22},{"name":"onClick","hasValue":true,"line":437,"column":22},{"name":"className","hasValue":true,"line":446,"column":22}],"hasChildren":true,"parentElement":null}',"data-element-type":"button","data-line-number":"434","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"434","data-real-column":"21","data-injected-source":"enter-next",
                          type:"button",
                          onClick:()=>Q(n=>n.includes(e)?n.filter(n=>n!==e):n.length>=3?n:[...n,e]),
                          className:(0,o.f)("rounded-full border px-3 py-1.5 text-[12.5px]",a?"border-ink bg-lime font-medium":"border-ink/[0.15] bg-card"),
                          children:e
                        },e)
                      })
                    }),
                    F?(0,n.jsx)("p",{
                      "data-source-location":"src/components/app/screens/entry-flow.tsx:457:17","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":457,"columnNumber":17,"endLine":459,"endColumn":21,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":457,"column":19}],"hasChildren":true,"parentElement":null}',"data-element-type":"p","data-line-number":"457","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"457","data-real-column":"17","data-injected-source":"enter-next",
                      className:"mt-2 rounded-2xl bg-secondary/70 px-3 py-2 text-[11px] text-ink/60",
                      children:"已帶入「大安區」（示範）。正式版本會在這個動作時才詢問定位權限。"
                    }):(0,n.jsx)("p",{
                      "data-source-location":"src/components/app/screens/entry-flow.tsx:461:17","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":461,"columnNumber":17,"endLine":461,"endColumn":93,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":461,"column":19}],"hasChildren":true,"parentElement":null}',"data-element-type":"p","data-line-number":"461","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"461","data-real-column":"17","data-injected-source":"enter-next",
                      className:"mt-2 text-[10.5px] text-ink/60",
                      children:"常用區域可之後在「我的 → 可上工時段與偏好」修改。"
                    })
                  ]
                }),
                q?(0,n.jsx)("p",{
                  "data-source-location":"src/components/app/screens/entry-flow.tsx:465:27","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":465,"columnNumber":27,"endLine":465,"endColumn":89,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":465,"column":29}],"hasChildren":true,"parentElement":null}',"data-element-type":"p","data-line-number":"465","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"465","data-real-column":"27","data-injected-source":"enter-next",
                  className:"text-[11.5px] text-destructive",
                  children:q
                }):null
              ]
            }),
            (0,n.jsxs)("div",{
              "data-source-location":"src/components/app/screens/entry-flow.tsx:468:11","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":468,"columnNumber":11,"endLine":476,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":468,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"468","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"468","data-real-column":"11","data-injected-source":"enter-next",
              className:"mt-auto space-y-2 pt-8",
              children:[
                (0,n.jsxs)(c.K,{
                  "data-source-location":"src/components/app/screens/entry-flow.tsx:469:13","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":469,"columnNumber":13,"endLine":472,"endColumn":22,"elementType":"Button","tagName":"button","attributes":[{"name":"size","hasValue":true,"line":469,"column":20},{"name":"className","hasValue":true,"line":469,"column":30},{"name":"onClick","hasValue":true,"line":469,"column":49}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"469","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"469","data-real-column":"13","data-injected-source":"enter-next",
                  size:"lg",
                  className:"w-full",
                  onClick:()=>{
                    A?(new Date("2026-11-30").getTime()-new Date(A).getTime())/315576e5<16?I("需年滿 16 歲才能應徵打工班次，16 歲前可先瀏覽職缺。"):P.length?(I(""),f({birthdate:A,areas:P}),d(),N("ready"),Z(!0)):I("請至少選擇一個找班區域"):I("請填寫出生日期")
                  },
                  children:[
                    "完成，開始找班",
                    (0,n.jsx)(l.a,{
                      "data-source-location":"src/components/app/screens/entry-flow.tsx:471:15","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":471,"columnNumber":15,"endLine":471,"endColumn":45,"elementType":"RiArrowRightLine","tagName":"riarrowrightline","attributes":[{"name":"size","hasValue":true,"line":471,"column":32}],"hasChildren":false,"parentElement":"Button"}',"data-element-type":"RiArrowRightLine","data-line-number":"471","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"471","data-real-column":"15","data-injected-source":"enter-next",
                      size:18
                    })
                  ]
                }),
                (0,n.jsx)(c.K,{
                  "data-source-location":"src/components/app/screens/entry-flow.tsx:473:13","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":473,"columnNumber":13,"endLine":475,"endColumn":22,"elementType":"Button","tagName":"button","attributes":[{"name":"variant","hasValue":true,"line":473,"column":20},{"name":"className","hasValue":true,"line":473,"column":36},{"name":"onClick","hasValue":true,"line":473,"column":55}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"473","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"473","data-real-column":"13","data-injected-source":"enter-next",
                  variant:"ghost",
                  className:"w-full",
                  onClick:$,
                  children:"使用示範資料跳過"
                })
              ]
            })
          ]
        })
      }):(0,n.jsxs)(r.BareShell,{
        "data-source-location":"src/components/app/screens/entry-flow.tsx:483:5","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":483,"columnNumber":5,"endLine":524,"endColumn":17,"elementType":"BareShell","tagName":"bareshell","attributes":[],"hasChildren":true,"parentElement":null}',"data-element-type":"BareShell","data-line-number":"483","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"483","data-real-column":"5","data-injected-source":"enter-next",
        children:[
          (0,n.jsxs)("div",{
            "data-source-location":"src/components/app/screens/entry-flow.tsx:484:7","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":484,"columnNumber":7,"endLine":506,"endColumn":13,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":484,"column":11}],"hasChildren":true,"parentElement":"BareShell"}',"data-element-type":"div","data-line-number":"484","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"484","data-real-column":"7","data-injected-source":"enter-next",
            className:"flex flex-1 flex-col justify-center py-6",
            children:[
              (0,n.jsx)("div",{
                "data-source-location":"src/components/app/screens/entry-flow.tsx:485:9","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":485,"columnNumber":9,"endLine":487,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":485,"column":13}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"485","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"485","data-real-column":"9","data-injected-source":"enter-next",
                className:"flex size-14 items-center justify-center rounded-full bg-lime",
                children:(0,n.jsx)(l.D,{
                  "data-source-location":"src/components/app/screens/entry-flow.tsx:486:11","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":486,"columnNumber":11,"endLine":486,"endColumn":36,"elementType":"RiCheckLine","tagName":"richeckline","attributes":[{"name":"size","hasValue":true,"line":486,"column":23}],"hasChildren":false,"parentElement":"div"}',"data-element-type":"RiCheckLine","data-line-number":"486","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"486","data-real-column":"11","data-injected-source":"enter-next",
                  size:28
                })
              }),
              (0,n.jsx)("h1",{
                "data-source-location":"src/components/app/screens/entry-flow.tsx:488:9","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":488,"columnNumber":9,"endLine":488,"endColumn":81,"elementType":"h1","tagName":"h1","attributes":[{"name":"className","hasValue":true,"line":488,"column":12}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"h1","data-line-number":"488","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"488","data-real-column":"9","data-injected-source":"enter-next",
                className:"mt-5 text-[27px] font-bold leading-tight",
                children:"資料完成，開始找班。"
              }),
              (0,n.jsx)("p",{
                "data-source-location":"src/components/app/screens/entry-flow.tsx:489:9","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":489,"columnNumber":9,"endLine":491,"endColumn":13,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":489,"column":11}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"489","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"489","data-real-column":"9","data-injected-source":"enter-next",
                className:"mt-2 text-[12.5px] leading-relaxed text-ink/[0.55]",
                children:"已依照你的年齡與區域篩選職缺。通知會在投遞、錄取或班次即將開始時才詢問。"
              }),
              (0,n.jsxs)(c.N,{
                "data-source-location":"src/components/app/screens/entry-flow.tsx:492:9","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":492,"columnNumber":9,"endLine":500,"endColumn":16,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":492,"column":14}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Card","data-line-number":"492","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"492","data-real-column":"9","data-injected-source":"enter-next",
                className:"mt-5 p-4",
                children:[
                  (0,n.jsx)(c.Q,{
                    "data-source-location":"src/components/app/screens/entry-flow.tsx:493:11","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":493,"columnNumber":11,"endLine":493,"endColumn":32,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"Label","data-line-number":"493","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"493","data-real-column":"11","data-injected-source":"enter-next",
                    children:"你的找班範圍"
                  }),
                  (0,n.jsx)("div",{
                    "data-source-location":"src/components/app/screens/entry-flow.tsx:494:11","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":494,"columnNumber":11,"endLine":498,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":494,"column":15}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"494","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"494","data-real-column":"11","data-injected-source":"enter-next",
                    className:"mt-2 flex flex-wrap gap-1.5",
                    children:P.map(e=>(0,n.jsx)(c.Z,{
                      "data-source-location":"src/components/app/screens/entry-flow.tsx:496:15","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":496,"columnNumber":15,"endLine":496,"endColumn":60,"elementType":"Pill","tagName":"pill","attributes":[{"name":"key","hasValue":true,"line":496,"column":20},{"name":"tone","hasValue":true,"line":496,"column":31}],"hasChildren":true,"parentElement":null}',"data-element-type":"Pill","data-line-number":"496","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"496","data-real-column":"15","data-injected-source":"enter-next",
                      tone:"outline",
                      children:e
                    },e))
                  }),
                  (0,n.jsx)("p",{
                    "data-source-location":"src/components/app/screens/entry-flow.tsx:499:11","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":499,"columnNumber":11,"endLine":499,"endColumn":94,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":499,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"499","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"499","data-real-column":"11","data-injected-source":"enter-next",
                    className:"mt-3 text-[11.5px] text-muted-foreground",
                    children:"可隨時在偏好設定調整，應徵時仍以單一班次為準。"
                  })
                ]
              }),
              (0,n.jsxs)(c.K,{
                "data-source-location":"src/components/app/screens/entry-flow.tsx:501:9","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":501,"columnNumber":9,"endLine":504,"endColumn":18,"elementType":"Button","tagName":"button","attributes":[{"name":"size","hasValue":true,"line":501,"column":16},{"name":"href","hasValue":true,"line":501,"column":26},{"name":"className","hasValue":true,"line":501,"column":39}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"501","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"501","data-real-column":"9","data-injected-source":"enter-next",
                size:"lg",
                href:"/jobs",
                className:"mt-6 w-full",
                children:[
                  "進入找班",
                  (0,n.jsx)(l.a,{
                    "data-source-location":"src/components/app/screens/entry-flow.tsx:503:11","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":503,"columnNumber":11,"endLine":503,"endColumn":41,"elementType":"RiArrowRightLine","tagName":"riarrowrightline","attributes":[{"name":"size","hasValue":true,"line":503,"column":28}],"hasChildren":false,"parentElement":"Button"}',"data-element-type":"RiArrowRightLine","data-line-number":"503","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"503","data-real-column":"11","data-injected-source":"enter-next",
                    size:18
                  })
                ]
              }),
              (0,n.jsx)("p",{
                "data-source-location":"src/components/app/screens/entry-flow.tsx:505:9","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":505,"columnNumber":9,"endLine":505,"endColumn":88,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":505,"column":11}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"505","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"505","data-real-column":"9","data-injected-source":"enter-next",
                className:"mt-2 text-center text-[10.5px] text-ink/60",
                children:"已登入示範帳號，資料存在這台裝置。"
              })
            ]
          }),
          (0,n.jsxs)(c.j,{
            "data-source-location":"src/components/app/screens/entry-flow.tsx:508:7","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":508,"columnNumber":7,"endLine":523,"endColumn":15,"elementType":"Sheet","tagName":"sheet","attributes":[{"name":"open","hasValue":true,"line":509,"column":8},{"name":"onClose","hasValue":true,"line":510,"column":8},{"name":"title","hasValue":true,"line":511,"column":8},{"name":"footer","hasValue":true,"line":512,"column":8}],"hasChildren":true,"parentElement":"BareShell"}',"data-element-type":"Sheet","data-line-number":"508","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"508","data-real-column":"7","data-injected-source":"enter-next",
            open:U,
            onClose:()=>Z(!1),
            title:"開啟班前提醒？",
            footer:(0,n.jsxs)("div",{
              "data-source-location":"src/components/app/screens/entry-flow.tsx:513:11","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":513,"columnNumber":11,"endLine":516,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":513,"column":15}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"513","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"513","data-real-column":"11","data-injected-source":"enter-next",
              className:"flex gap-2",
              children:[
                (0,n.jsx)(c.K,{
                  "data-source-location":"src/components/app/screens/entry-flow.tsx:514:13","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":514,"columnNumber":13,"endLine":514,"endColumn":108,"elementType":"Button","tagName":"button","attributes":[{"name":"variant","hasValue":true,"line":514,"column":20},{"name":"className","hasValue":true,"line":514,"column":38},{"name":"onClick","hasValue":true,"line":514,"column":57}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"514","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"514","data-real-column":"13","data-injected-source":"enter-next",
                  variant:"outline",
                  className:"flex-1",
                  onClick:()=>Z(!1),
                  children:"稍後再說"
                }),
                (0,n.jsx)(c.K,{
                  "data-source-location":"src/components/app/screens/entry-flow.tsx:515:13","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":515,"columnNumber":13,"endLine":515,"endColumn":90,"elementType":"Button","tagName":"button","attributes":[{"name":"className","hasValue":true,"line":515,"column":20},{"name":"onClick","hasValue":true,"line":515,"column":39}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"515","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"515","data-real-column":"13","data-injected-source":"enter-next",
                  className:"flex-1",
                  onClick:()=>Z(!1),
                  children:"開啟提醒"
                })
              ]
            }),
            children:[
              (0,n.jsx)("p",{
                "data-source-location":"src/components/app/screens/entry-flow.tsx:519:9","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":519,"columnNumber":9,"endLine":521,"endColumn":13,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":519,"column":11}],"hasChildren":true,"parentElement":"Sheet"}',"data-element-type":"p","data-line-number":"519","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"519","data-real-column":"9","data-injected-source":"enter-next",
                className:"text-[12px] leading-relaxed text-ink/[0.65]",
                children:"只在投遞成功、錄取或班次即將開始時通知你。行銷通知維持關閉，可以隨時在通知設定調整。"
              }),
              (0,n.jsx)("p",{
                "data-source-location":"src/components/app/screens/entry-flow.tsx:522:9","data-source-stack":'{"fileName":"src/components/app/screens/entry-flow.tsx","lineNumber":522,"columnNumber":9,"endLine":522,"endColumn":73,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":522,"column":11}],"hasChildren":true,"parentElement":"Sheet"}',"data-element-type":"p","data-line-number":"522","data-real-file":"src/components/app/screens/entry-flow.tsx","data-real-line":"522","data-real-column":"9","data-injected-source":"enter-next",
                className:"mt-2 text-[10.5px] text-ink/60",
                children:"示範：不會觸發系統通知權限。"
              })
            ]
          })
        ]
      })
    }
  ])
};
