// Compiled module from src/components/app/screens/job-detail-screen.tsx.
export default e=>{
  "use strict";
  var a=e.i(50629),n=e.i(83331),t=e.i(40635),s=e.i(25778),l=e.i(53864),r=e.i(12694),c=e.i(33384),o=e.i(20013),i=e.i(47221);
  let m={
    offered:{title:"錄取，即刻確認",text:"店家已確認這個班次，班次已加入「上工」。行前確認會在班前 24 小時開放。"},
    waitlist:{title:"已送出，進入候補",text:"店家會在班前 24 小時確認名單。結果出來時會用通知與訊息告訴你。"},
    rejected:{title:"職缺已額滿",text:"這個班次剛好被排滿。收藏店家，下一次開班會先通知你。"},
    applied:{title:"已應徵",text:"等待店家回覆。"}
  };
  e.s([
    "JobDetailScreen",
    0,
    function({jobId:e}){
      let{state:d,toggleSaved:u,saveApplication:p}=(0,r.useDemo)(),b=d.jobs.find(a=>a.id===e)??l.Y.find(a=>a.id===e),[x,N]=(0,t.useState)(!1),[j,h]=(0,t.useState)(!1),[f,C]=(0,t.useState)(1),[y,k]=(0,t.useState)(""),[g,v]=(0,t.useState)(!1),[L,V]=(0,t.useState)(null),[T,E]=(0,t.useState)(!1),[askOther,setAskOther]=(0,t.useState)(!1),[customAsk,setCustomAsk]=(0,t.useState)(""),[shareMessage,setShareMessage]=(0,t.useState)("");
      if(!b)return(0,a.jsx)("div",{
        "data-source-location":"src/components/app/screens/job-detail-screen.tsx:71:7","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":71,"columnNumber":7,"endLine":77,"endColumn":13,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":71,"column":11}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"71","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"71","data-real-column":"7","data-injected-source":"enter-next",
        className:"pt-10",
        children:(0,a.jsxs)(o.N,{
          "data-source-location":"src/components/app/screens/job-detail-screen.tsx:72:9","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":72,"columnNumber":9,"endLine":76,"endColumn":16,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":72,"column":14}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Card","data-line-number":"72","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"72","data-real-column":"9","data-injected-source":"enter-next",
          className:"p-6 text-center",
          children:[
            (0,a.jsx)("p",{
              "data-source-location":"src/components/app/screens/job-detail-screen.tsx:73:11","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":73,"columnNumber":11,"endLine":73,"endColumn":59,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":73,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"73","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"73","data-real-column":"11","data-injected-source":"enter-next",
              className:"text-[15px] font-bold",
              children:"找不到這個職缺"
            }),
            (0,a.jsx)("p",{
              "data-source-location":"src/components/app/screens/job-detail-screen.tsx:74:11","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":74,"columnNumber":11,"endLine":74,"endColumn":79,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":74,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"74","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"74","data-real-column":"11","data-injected-source":"enter-next",
              className:"mt-1 text-[12px] text-muted-foreground",
              children:"它可能已關閉或移除。"
            }),
            (0,a.jsx)(o.K,{
              "data-source-location":"src/components/app/screens/job-detail-screen.tsx:75:11","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":75,"columnNumber":11,"endLine":75,"endColumn":62,"elementType":"Button","tagName":"button","attributes":[{"name":"href","hasValue":true,"line":75,"column":18},{"name":"className","hasValue":true,"line":75,"column":31}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"Button","data-line-number":"75","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"75","data-real-column":"11","data-injected-source":"enter-next",
              href:"/jobs",
              className:"mt-4",
              children:"回到找班"
            })
          ]
        })
      });
      let R=l.u.find(e=>e.id===b.employerId),z=d.savedJobIds.includes(b.id),S=(0,c.$)(b),w=Math.round(b.rate*S),B=d.applications[b.id];
      return(0,a.jsxs)("div",{
        "data-source-location":"src/components/app/screens/job-detail-screen.tsx:102:5","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":102,"columnNumber":5,"endLine":442,"endColumn":11,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":102,"column":9}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"102","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"102","data-real-column":"5","data-injected-source":"enter-next",
        className:"pb-4",
        children:[
          (0,a.jsx)(o.F,{
            "data-source-location":"src/components/app/screens/job-detail-screen.tsx:103:7","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":103,"columnNumber":7,"endLine":118,"endColumn":9,"elementType":"ScreenHeader","tagName":"screenheader","attributes":[{"name":"title","hasValue":true,"line":104,"column":8},{"name":"back","hasValue":true,"line":105,"column":8},{"name":"eyebrow","hasValue":true,"line":106,"column":8},{"name":"right","hasValue":true,"line":107,"column":8}],"hasChildren":false,"parentElement":"div"}',"data-element-type":"ScreenHeader","data-line-number":"103","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"103","data-real-column":"7","data-injected-source":"enter-next",
            title:"職缺詳情",
            back:"/jobs",
            eyebrow:b.category,
            right:(0,a.jsxs)("div",{className:"flex items-center gap-1",children:[(0,a.jsx)("button",{
              "data-source-location":"src/components/app/screens/job-detail-screen.tsx:108:11","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":108,"columnNumber":11,"endLine":116,"endColumn":20,"elementType":"button","tagName":"button","attributes":[{"name":"type","hasValue":true,"line":109,"column":12},{"name":"onClick","hasValue":true,"line":110,"column":12},{"name":"aria-pressed","hasValue":true,"line":111,"column":12},{"name":"aria-label","hasValue":true,"line":112,"column":12},{"name":"className","hasValue":true,"line":113,"column":12}],"hasChildren":true,"parentElement":null}',"data-element-type":"button","data-line-number":"108","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"108","data-real-column":"11","data-injected-source":"enter-next",
              type:"button",
              onClick:()=>u(b.id),
              "aria-pressed":z,
              "aria-label":z?"取消收藏":"收藏職缺",
              className:"flex size-9 items-center justify-center text-ink",
              children:z?(0,a.jsx)(s.K,{
                "data-source-location":"src/components/app/screens/job-detail-screen.tsx:115:22","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":115,"columnNumber":22,"endLine":115,"endColumn":50,"elementType":"RiBookmarkFill","tagName":"ribookmarkfill","attributes":[{"name":"size","hasValue":true,"line":115,"column":37}],"hasChildren":false,"parentElement":null}',"data-element-type":"RiBookmarkFill","data-line-number":"115","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"115","data-real-column":"22","data-injected-source":"enter-next",
                size:18
              }):(0,a.jsx)(s.i,{
                "data-source-location":"src/components/app/screens/job-detail-screen.tsx:115:53","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":115,"columnNumber":53,"endLine":115,"endColumn":81,"elementType":"RiBookmarkLine","tagName":"ribookmarkline","attributes":[{"name":"size","hasValue":true,"line":115,"column":68}],"hasChildren":false,"parentElement":null}',"data-element-type":"RiBookmarkLine","data-line-number":"115","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"115","data-real-column":"53","data-injected-source":"enter-next",
                size:18
              })
            }),(0,a.jsx)("button",{
              type:"button",
              "aria-label":"分享職缺",
              className:"flex size-9 items-center justify-center text-ink",
              onClick:async()=>{
                let url=window.location.href;
                setShareMessage("");
                try{
                  if(navigator.share){
                    await navigator.share({title:b.title,text:`${b.title}｜有班職缺`,url});
                  }else if(navigator.clipboard?.writeText){
                    await navigator.clipboard.writeText(url);
                    setShareMessage("職缺連結已複製");
                  }else{
                    setShareMessage("此瀏覽器不支援分享，請複製網址列連結。");
                  }
                }catch(error){
                  if(error?.name!=="AbortError"){
                    console.error("Could not share job",error);
                    setShareMessage("分享失敗，請複製網址列連結。");
                  }
                }
              },
              children:(0,a.jsxs)("svg",{
                viewBox:"0 0 24 24",
                fill:"currentColor",
                width:"18",
                height:"18",
                "aria-hidden":!0,
                children:(0,a.jsx)("path",{d:"M13 14H11C7.54202 14 4.53953 15.9502 3.03239 18.8107C3.01093 18.5433 3 18.2729 3 18C3 12.4772 7.47715 8 13 8V3L23 11L13 19V14Z"})
              })
            })]})
          }),
          shareMessage&&(0,a.jsx)("p",{className:"mb-2 text-right text-[11px] text-muted-foreground",role:"status",children:shareMessage}),
          /^job-[1-8]$/.test(b.id) ? (0,a.jsxs)("figure",{
            className:"job-detail-photo",
            children:[
              (0,a.jsx)("img",{
                src:`/images/jobs/${b.id}.jpg`,
                alt:"",
                width:510,
                height:382,
                decoding:"async"
              }),
            ]
          }) : null,
          (0,a.jsxs)(o.N,{
            "data-source-location":"src/components/app/screens/job-detail-screen.tsx:120:7","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":120,"columnNumber":7,"endLine":152,"endColumn":14,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":120,"column":12}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Card","data-line-number":"120","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"120","data-real-column":"7","data-injected-source":"enter-next",
            className:"p-4",
            children:[
              (0,a.jsxs)("div",{
                "data-source-location":"src/components/app/screens/job-detail-screen.tsx:121:9","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":121,"columnNumber":9,"endLine":128,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":121,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"121","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"121","data-real-column":"9","data-injected-source":"enter-next",
                className:"flex items-center gap-1.5 text-[11.5px] text-muted-foreground",
                children:[
                  (0,a.jsx)("span",{
                    "data-source-location":"src/components/app/screens/job-detail-screen.tsx:122:11","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":122,"columnNumber":11,"endLine":122,"endColumn":76,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":122,"column":16}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"122","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"122","data-real-column":"11","data-injected-source":"enter-next",
                    className:"font-medium text-ink/80",
                    children:R?.name
                  }),
                  R?.verified?(0,a.jsx)("span",{
                    "data-source-location":"src/components/app/screens/job-detail-screen.tsx:123:33","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":123,"columnNumber":33,"endLine":123,"endColumn":112,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":123,"column":38}],"hasChildren":true,"parentElement":null}',"data-element-type":"span","data-line-number":"123","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"123","data-real-column":"33","data-injected-source":"enter-next",
                    className:"rounded-full bg-secondary px-1.5 py-0.5 text-[9px]",
                    children:"已驗證"
                  }):null,
                  (0,a.jsxs)("span",{
                    "data-source-location":"src/components/app/screens/job-detail-screen.tsx:124:11","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":124,"columnNumber":11,"endLine":126,"endColumn":18,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":124,"column":16}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"124","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"124","data-real-column":"11","data-injected-source":"enter-next",
                    className:"flex items-center gap-0.5 text-ink/60",
                    children:[
                      (0,a.jsx)(s.F,{
                        "data-source-location":"src/components/app/screens/job-detail-screen.tsx:125:13","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":125,"columnNumber":13,"endLine":125,"endColumn":37,"elementType":"RiStarFill","tagName":"ristarfill","attributes":[{"name":"size","hasValue":true,"line":125,"column":24}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"RiStarFill","data-line-number":"125","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"125","data-real-column":"13","data-injected-source":"enter-next",
                        size:11
                      }),
                      " ",
                      R?.rating
                    ]
                  }),
                  (0,a.jsxs)("span",{
                    "data-source-location":"src/components/app/screens/job-detail-screen.tsx:127:11","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":127,"columnNumber":11,"endLine":127,"endColumn":45,"elementType":"span","tagName":"span","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"127","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"127","data-real-column":"11","data-injected-source":"enter-next",
                    children:["· ",R?.hires," 班"]
                  })
                ]
              }),
              (0,a.jsx)("h2",{
                "data-source-location":"src/components/app/screens/job-detail-screen.tsx:129:9","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":129,"columnNumber":9,"endLine":129,"endColumn":81,"elementType":"h2","tagName":"h2","attributes":[{"name":"className","hasValue":true,"line":129,"column":12}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"h2","data-line-number":"129","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"129","data-real-column":"9","data-injected-source":"enter-next",
                className:"mt-2 text-[21px] font-bold leading-snug",
                children:b.title
              }),
              (0,a.jsxs)("div",{
                "data-source-location":"src/components/app/screens/job-detail-screen.tsx:130:9","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":130,"columnNumber":9,"endLine":135,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":130,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"130","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"130","data-real-column":"9","data-injected-source":"enter-next",
                className:"mt-2 flex flex-wrap gap-1.5",
                children:[
                  b.urgent?(0,a.jsxs)(o.Z,{
                    "data-source-location":"src/components/app/screens/job-detail-screen.tsx:131:25","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":131,"columnNumber":25,"endLine":131,"endColumn":83,"elementType":"Pill","tagName":"pill","attributes":[{"name":"tone","hasValue":true,"line":131,"column":30}],"hasChildren":true,"parentElement":null}',"data-element-type":"Pill","data-line-number":"131","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"131","data-real-column":"25","data-injected-source":"enter-next",
                    tone:"flame",
                    children:[
                      (0,a.jsx)(s.T,{
                        "data-source-location":"src/components/app/screens/job-detail-screen.tsx:131:44","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":131,"columnNumber":44,"endLine":131,"endColumn":74,"elementType":"RiFlashlightFill","tagName":"riflashlightfill","attributes":[{"name":"size","hasValue":true,"line":131,"column":61}],"hasChildren":false,"parentElement":"Pill"}',"data-element-type":"RiFlashlightFill","data-line-number":"131","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"131","data-real-column":"44","data-injected-source":"enter-next",
                        size:10
                      }),
                      "急件"
                    ]
                  }):null,
                  b.tags.map(e=>(0,a.jsx)(o.Z,{
                    "data-source-location":"src/components/app/screens/job-detail-screen.tsx:133:13","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":133,"columnNumber":13,"endLine":133,"endColumn":54,"elementType":"Pill","tagName":"pill","attributes":[{"name":"key","hasValue":true,"line":133,"column":18},{"name":"tone","hasValue":true,"line":133,"column":28}],"hasChildren":true,"parentElement":null}',"data-element-type":"Pill","data-line-number":"133","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"133","data-real-column":"13","data-injected-source":"enter-next",
                    tone:"muted",
                    children:e
                  },e))
                ]
              }),
              (0,a.jsx)(o.V,{
                "data-source-location":"src/components/app/screens/job-detail-screen.tsx:136:9","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":136,"columnNumber":9,"endLine":136,"endColumn":39,"elementType":"Divider","tagName":"divider","attributes":[{"name":"className","hasValue":true,"line":136,"column":17}],"hasChildren":false,"parentElement":"Card"}',"data-element-type":"Divider","data-line-number":"136","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"136","data-real-column":"9","data-injected-source":"enter-next",
                className:"my-3.5"
              }),
              (0,a.jsxs)("div",{
                "data-source-location":"src/components/app/screens/job-detail-screen.tsx:137:9","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":137,"columnNumber":9,"endLine":151,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":137,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"137","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"137","data-real-column":"9","data-injected-source":"enter-next",
                className:"flex items-end justify-between",
                children:[
                  (0,a.jsxs)("div",{
                    "data-source-location":"src/components/app/screens/job-detail-screen.tsx:138:11","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":138,"columnNumber":11,"endLine":146,"endColumn":17,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"138","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"138","data-real-column":"11","data-injected-source":"enter-next",
                    children:[
                      (0,a.jsxs)("p",{
                        "data-source-location":"src/components/app/screens/job-detail-screen.tsx:139:13","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":139,"columnNumber":13,"endLine":142,"endColumn":17,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":139,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"139","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"139","data-real-column":"13","data-injected-source":"enter-next",
                        className:"text-[24px] font-bold leading-none",
                        children:[
                          (0,o.z)(b.rate),
                          (0,a.jsx)("span",{
                            "data-source-location":"src/components/app/screens/job-detail-screen.tsx:141:15","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":141,"columnNumber":15,"endLine":141,"endColumn":94,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":141,"column":20}],"hasChildren":true,"parentElement":"p"}',"data-element-type":"span","data-line-number":"141","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"141","data-real-column":"15","data-injected-source":"enter-next",
                            className:"ml-1 text-[11px] font-medium text-muted-foreground",
                            children:"/ 時"
                          })
                        ]
                      }),
                      (0,a.jsxs)("p",{
                        "data-source-location":"src/components/app/screens/job-detail-screen.tsx:143:13","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":143,"columnNumber":13,"endLine":145,"endColumn":17,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":143,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"143","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"143","data-real-column":"13","data-injected-source":"enter-next",
                        className:"mt-1.5 text-[11.5px] text-muted-foreground",
                        children:[b.dateLabel," · ",b.start,"–",b.end," · ",S," 小時"]
                      })
                    ]
                  }),
                  (0,a.jsxs)("div",{
                    "data-source-location":"src/components/app/screens/job-detail-screen.tsx:147:11","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":147,"columnNumber":11,"endLine":150,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":147,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"147","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"147","data-real-column":"11","data-injected-source":"enter-next",
                    className:"rounded-2xl bg-lime px-3 py-2 text-right",
                    children:[
                      (0,a.jsx)("p",{
                        "data-source-location":"src/components/app/screens/job-detail-screen.tsx:148:13","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":148,"columnNumber":13,"endLine":148,"endColumn":97,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":148,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"148","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"148","data-real-column":"13","data-injected-source":"enter-next",
                        className:"font-mono text-[9px] uppercase tracking-[0.12em] text-ink/65",
                        children:"預估薪資"
                      }),
                      (0,a.jsx)("p",{
                        "data-source-location":"src/components/app/screens/job-detail-screen.tsx:149:13","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":149,"columnNumber":13,"endLine":149,"endColumn":85,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":149,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"149","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"149","data-real-column":"13","data-injected-source":"enter-next",
                        className:"text-[19px] font-bold leading-tight",
                        children:(0,o.z)(w)
                      })
                    ]
                  })
                ]
              })
            ]
          }),
          (0,a.jsxs)(o.N,{
            "data-source-location":"src/components/app/screens/job-detail-screen.tsx:154:7","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":154,"columnNumber":7,"endLine":183,"endColumn":14,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":154,"column":12}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Card","data-line-number":"154","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"154","data-real-column":"7","data-injected-source":"enter-next",
            className:"mt-3 divide-y divide-ink/[0.08] px-4 py-1",
            children:[
              (0,a.jsx)(o.B,{
                "data-source-location":"src/components/app/screens/job-detail-screen.tsx:155:9","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":155,"columnNumber":9,"endLine":159,"endColumn":11,"elementType":"MetaRow","tagName":"metarow","attributes":[{"name":"icon","hasValue":true,"line":156,"column":10},{"name":"label","hasValue":true,"line":157,"column":10},{"name":"value","hasValue":true,"line":158,"column":10}],"hasChildren":false,"parentElement":"Card"}',"data-element-type":"MetaRow","data-line-number":"155","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"155","data-real-column":"9","data-injected-source":"enter-next",
                icon:(0,a.jsx)(s.c,{
                  "data-source-location":"src/components/app/screens/job-detail-screen.tsx:156:17","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":156,"columnNumber":17,"endLine":156,"endColumn":41,"elementType":"RiTimeLine","tagName":"ritimeline","attributes":[{"name":"size","hasValue":true,"line":156,"column":28}],"hasChildren":false,"parentElement":null}',"data-element-type":"RiTimeLine","data-line-number":"156","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"156","data-real-column":"17","data-injected-source":"enter-next",
                  size:15
                }),
                label:"上工時間",
                value:`${b.dateLabel} ${b.start}–${b.end}（${S} 小時）`
              }),
              (0,a.jsx)(o.B,{
                "data-source-location":"src/components/app/screens/job-detail-screen.tsx:160:9","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":160,"columnNumber":9,"endLine":169,"endColumn":11,"elementType":"MetaRow","tagName":"metarow","attributes":[{"name":"icon","hasValue":true,"line":161,"column":10},{"name":"label","hasValue":true,"line":162,"column":10},{"name":"value","hasValue":true,"line":163,"column":10}],"hasChildren":false,"parentElement":"Card"}',"data-element-type":"MetaRow","data-line-number":"160","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"160","data-real-column":"9","data-injected-source":"enter-next",
                icon:(0,a.jsx)(s.V,{
                  "data-source-location":"src/components/app/screens/job-detail-screen.tsx:161:17","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":161,"columnNumber":17,"endLine":161,"endColumn":44,"elementType":"RiMapPin2Line","tagName":"rimappin2line","attributes":[{"name":"size","hasValue":true,"line":161,"column":31}],"hasChildren":false,"parentElement":null}',"data-element-type":"RiMapPin2Line","data-line-number":"161","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"161","data-real-column":"17","data-injected-source":"enter-next",
                  size:15
                }),
                label:"地點與集合",
                value:(0,a.jsxs)(a.Fragment,{
                  children:[
                    b.city,
                    b.district,
                    b.address,
                    (0,a.jsxs)("span",{
                      "data-source-location":"src/components/app/screens/job-detail-screen.tsx:166:15","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":166,"columnNumber":15,"endLine":166,"endColumn":108,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":166,"column":20}],"hasChildren":true,"parentElement":null}',"data-element-type":"span","data-line-number":"166","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"166","data-real-column":"15","data-injected-source":"enter-next",
                      className:"mt-1 block text-[11.5px] text-muted-foreground",
                      children:["集合：",b.meetingPoint]
                    })
                  ]
                })
              }),
              (0,a.jsx)(o.B,{
                "data-source-location":"src/components/app/screens/job-detail-screen.tsx:170:9","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":170,"columnNumber":9,"endLine":170,"endColumn":84,"elementType":"MetaRow","tagName":"metarow","attributes":[{"name":"icon","hasValue":true,"line":170,"column":17},{"name":"label","hasValue":true,"line":170,"column":48},{"name":"value","hasValue":true,"line":170,"column":59}],"hasChildren":false,"parentElement":"Card"}',"data-element-type":"MetaRow","data-line-number":"170","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"170","data-real-column":"9","data-injected-source":"enter-next",
                icon:(0,a.jsx)(s.r,{
                  "data-source-location":"src/components/app/screens/job-detail-screen.tsx:170:24","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":170,"columnNumber":24,"endLine":170,"endColumn":47,"elementType":"RiBusLine","tagName":"ribusline","attributes":[{"name":"size","hasValue":true,"line":170,"column":34}],"hasChildren":false,"parentElement":null}',"data-element-type":"RiBusLine","data-line-number":"170","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"170","data-real-column":"24","data-injected-source":"enter-next",
                  size:15
                }),
                label:"交通",
                value:b.transport
              }),
              (0,a.jsx)(o.B,{
                "data-source-location":"src/components/app/screens/job-detail-screen.tsx:171:9","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":171,"columnNumber":9,"endLine":182,"endColumn":11,"elementType":"MetaRow","tagName":"metarow","attributes":[{"name":"icon","hasValue":true,"line":172,"column":10},{"name":"label","hasValue":true,"line":173,"column":10},{"name":"value","hasValue":true,"line":174,"column":10}],"hasChildren":false,"parentElement":"Card"}',"data-element-type":"MetaRow","data-line-number":"171","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"171","data-real-column":"9","data-injected-source":"enter-next",
                icon:(0,a.jsx)(s.P,{
                  "data-source-location":"src/components/app/screens/job-detail-screen.tsx:172:17","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":172,"columnNumber":17,"endLine":172,"endColumn":43,"elementType":"RiTShirtLine","tagName":"ritshirtline","attributes":[{"name":"size","hasValue":true,"line":172,"column":30}],"hasChildren":false,"parentElement":null}',"data-element-type":"RiTShirtLine","data-line-number":"172","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"172","data-real-column":"17","data-injected-source":"enter-next",
                  size:15
                }),
                label:"服裝與攜帶",
                value:(0,a.jsxs)(a.Fragment,{
                  children:[
                    b.dressCode,
                    (0,a.jsxs)("span",{
                      "data-source-location":"src/components/app/screens/job-detail-screen.tsx:177:15","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":177,"columnNumber":15,"endLine":179,"endColumn":22,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":177,"column":20}],"hasChildren":true,"parentElement":null}',"data-element-type":"span","data-line-number":"177","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"177","data-real-column":"15","data-injected-source":"enter-next",
                      className:"mt-1 block text-[11.5px] text-muted-foreground",
                      children:["攜帶：",b.bring.join("、")]
                    })
                  ]
                })
              })
            ]
          }),
          (0,a.jsxs)("section",{
            "data-source-location":"src/components/app/screens/job-detail-screen.tsx:185:7","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":185,"columnNumber":7,"endLine":196,"endColumn":17,"elementType":"section","tagName":"section","attributes":[{"name":"className","hasValue":true,"line":185,"column":15},{"name":"aria-label","hasValue":true,"line":185,"column":32}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"section","data-line-number":"185","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"185","data-real-column":"7","data-injected-source":"enter-next",
            className:"mt-5",
            "aria-label":"工作內容",
            children:[
              (0,a.jsx)(o.Q,{
                "data-source-location":"src/components/app/screens/job-detail-screen.tsx:186:9","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":186,"columnNumber":9,"endLine":186,"endColumn":28,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"section"}',"data-element-type":"Label","data-line-number":"186","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"186","data-real-column":"9","data-injected-source":"enter-next",
                children:"工作內容"
              }),
              (0,a.jsxs)("ul",{
                "data-source-location":"src/components/app/screens/job-detail-screen.tsx:187:9","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":187,"columnNumber":9,"endLine":187,"endColumn":90,"elementType":"ul","tagName":"ul","attributes":[{"name":"className","hasValue":true,"line":187,"column":11}],"hasChildren":true,"parentElement":"section"}',"data-element-type":"ul","data-line-number":"187","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"187","data-real-column":"9","data-injected-source":"enter-next",
                className:"mt-2 space-y-1.5 text-[13px] leading-relaxed text-ink/75",
                children:b.description.split("。").filter(Boolean).map((e,n)=>(0,a.jsxs)("li",{
                  className:"flex gap-2",
                  children:[
                    (0,a.jsx)("span",{className:"shrink-0 text-ink/45","aria-hidden":!0,children:"•"}),
                    (0,a.jsx)("span",{children:e+"。"})
                  ]
                },n))
              }),
              (0,a.jsx)("div",{
                "data-source-location":"src/components/app/screens/job-detail-screen.tsx:188:9","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":188,"columnNumber":9,"endLine":195,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":188,"column":13}],"hasChildren":true,"parentElement":"section"}',"data-element-type":"div","data-line-number":"188","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"188","data-real-column":"9","data-injected-source":"enter-next",
                className:"mt-3 flex flex-wrap gap-1.5",
                children:b.tasks.map(e=>(0,a.jsxs)(o.Z,{
                  "data-source-location":"src/components/app/screens/job-detail-screen.tsx:190:13","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":190,"columnNumber":13,"endLine":193,"endColumn":20,"elementType":"Pill","tagName":"pill","attributes":[{"name":"key","hasValue":true,"line":190,"column":18},{"name":"tone","hasValue":true,"line":190,"column":29}],"hasChildren":true,"parentElement":null}',"data-element-type":"Pill","data-line-number":"190","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"190","data-real-column":"13","data-injected-source":"enter-next",
                  tone:"outline",
                  children:[
                    (0,a.jsx)(s.D,{
                      "data-source-location":"src/components/app/screens/job-detail-screen.tsx:191:15","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":191,"columnNumber":15,"endLine":191,"endColumn":40,"elementType":"RiCheckLine","tagName":"richeckline","attributes":[{"name":"size","hasValue":true,"line":191,"column":27}],"hasChildren":false,"parentElement":"Pill"}',"data-element-type":"RiCheckLine","data-line-number":"191","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"191","data-real-column":"15","data-injected-source":"enter-next",
                      size:11
                    }),
                    e
                  ]
                },e))
              })
            ]
          }),
          (0,a.jsxs)("section",{
            "data-source-location":"src/components/app/screens/job-detail-screen.tsx:198:7","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":198,"columnNumber":7,"endLine":216,"endColumn":17,"elementType":"section","tagName":"section","attributes":[{"name":"className","hasValue":true,"line":198,"column":15},{"name":"aria-label","hasValue":true,"line":198,"column":32}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"section","data-line-number":"198","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"198","data-real-column":"7","data-injected-source":"enter-next",
            className:"mt-5",
            "aria-label":"所需技能與條件",
            children:[
              (0,a.jsx)(o.Q,{
                "data-source-location":"src/components/app/screens/job-detail-screen.tsx:199:9","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":199,"columnNumber":9,"endLine":199,"endColumn":31,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"section"}',"data-element-type":"Label","data-line-number":"199","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"199","data-real-column":"9","data-injected-source":"enter-next",
                children:"所需技能與條件"
              }),
              (0,a.jsx)("div",{
                "data-source-location":"src/components/app/screens/job-detail-screen.tsx:200:9","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":200,"columnNumber":9,"endLine":204,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":200,"column":13}],"hasChildren":true,"parentElement":"section"}',"data-element-type":"div","data-line-number":"200","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"200","data-real-column":"9","data-injected-source":"enter-next",
                className:"mt-2 flex flex-wrap gap-1.5",
                children:b.skills.map(e=>(0,a.jsx)(o.Z,{
                  "data-source-location":"src/components/app/screens/job-detail-screen.tsx:202:13","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":202,"columnNumber":13,"endLine":202,"endColumn":56,"elementType":"Pill","tagName":"pill","attributes":[{"name":"key","hasValue":true,"line":202,"column":18},{"name":"tone","hasValue":true,"line":202,"column":30}],"hasChildren":true,"parentElement":null}',"data-element-type":"Pill","data-line-number":"202","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"202","data-real-column":"13","data-injected-source":"enter-next",
                  tone:"ink",
                  children:e
                },e))
              }),
              (0,a.jsx)("ul",{
                "data-source-location":"src/components/app/screens/job-detail-screen.tsx:205:9","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":205,"columnNumber":9,"endLine":212,"endColumn":14,"elementType":"ul","tagName":"ul","attributes":[{"name":"className","hasValue":true,"line":205,"column":12}],"hasChildren":true,"parentElement":"section"}',"data-element-type":"ul","data-line-number":"205","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"205","data-real-column":"9","data-injected-source":"enter-next",
                className:"mt-2.5 space-y-1.5 text-[12.5px] text-ink/70",
                children:b.requirements.map(e=>(0,a.jsxs)("li",{
                  "data-source-location":"src/components/app/screens/job-detail-screen.tsx:207:13","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":207,"columnNumber":13,"endLine":210,"endColumn":18,"elementType":"li","tagName":"li","attributes":[{"name":"key","hasValue":true,"line":207,"column":16},{"name":"className","hasValue":true,"line":207,"column":34}],"hasChildren":true,"parentElement":null}',"data-element-type":"li","data-line-number":"207","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"207","data-real-column":"13","data-injected-source":"enter-next",
                  className:"flex gap-2",
                  children:[
                    (0,a.jsx)("span",{
                      "data-source-location":"src/components/app/screens/job-detail-screen.tsx:208:15","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":208,"columnNumber":15,"endLine":208,"endColumn":81,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":208,"column":20}],"hasChildren":false,"parentElement":"li"}',"data-element-type":"span","data-line-number":"208","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"208","data-real-column":"15","data-injected-source":"enter-next",
                      className:"mt-1.5 size-1 shrink-0 rounded-full bg-ink/40"
                    }),
                    e
                  ]
                },e))
              }),
              (0,a.jsxs)("p",{
                "data-source-location":"src/components/app/screens/job-detail-screen.tsx:213:9","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":213,"columnNumber":9,"endLine":215,"endColumn":13,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":213,"column":11}],"hasChildren":true,"parentElement":"section"}',"data-element-type":"p","data-line-number":"213","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"213","data-real-column":"9","data-injected-source":"enter-next",
                className:"mt-2 rounded-2xl bg-secondary/70 px-3 py-2 text-[11.5px] text-ink/60",
                children:["休息規則：",b.breakNote]
              })
            ]
          }),
          (0,a.jsxs)("section",{
            "data-source-location":"src/components/app/screens/job-detail-screen.tsx:218:7","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":218,"columnNumber":7,"endLine":235,"endColumn":17,"elementType":"section","tagName":"section","attributes":[{"name":"className","hasValue":true,"line":218,"column":15},{"name":"aria-label","hasValue":true,"line":218,"column":32}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"section","data-line-number":"218","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"218","data-real-column":"7","data-injected-source":"enter-next",
            className:"mt-5",
            "aria-label":"保障狀態",
            children:[
              (0,a.jsx)(o.Q,{
                "data-source-location":"src/components/app/screens/job-detail-screen.tsx:219:9","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":219,"columnNumber":9,"endLine":219,"endColumn":28,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"section"}',"data-element-type":"Label","data-line-number":"219","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"219","data-real-column":"9","data-injected-source":"enter-next",
                children:"保障狀態"
              }),
              (0,a.jsxs)(o.N,{
                "data-source-location":"src/components/app/screens/job-detail-screen.tsx:220:9","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":220,"columnNumber":9,"endLine":234,"endColumn":16,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":220,"column":14}],"hasChildren":true,"parentElement":"section"}',"data-element-type":"Card","data-line-number":"220","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"220","data-real-column":"9","data-injected-source":"enter-next",
                className:"mt-2 flex items-start gap-3 p-3.5",
                children:[
                  (0,a.jsx)("span",{
                    "data-source-location":"src/components/app/screens/job-detail-screen.tsx:221:11","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":221,"columnNumber":11,"endLine":223,"endColumn":18,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":221,"column":16}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"span","data-line-number":"221","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"221","data-real-column":"11","data-injected-source":"enter-next",
                    className:"flex size-9 shrink-0 items-center justify-center rounded-full bg-lime/40 text-ink",
                    children:(0,a.jsx)(s.z,{
                      "data-source-location":"src/components/app/screens/job-detail-screen.tsx:222:13","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":222,"columnNumber":13,"endLine":222,"endColumn":44,"elementType":"RiShieldCheckLine","tagName":"rishieldcheckline","attributes":[{"name":"size","hasValue":true,"line":222,"column":31}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"RiShieldCheckLine","data-line-number":"222","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"222","data-real-column":"13","data-injected-source":"enter-next",
                      size:17
                    })
                  }),
                  (0,a.jsxs)("div",{
                    "data-source-location":"src/components/app/screens/job-detail-screen.tsx:224:11","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":224,"columnNumber":11,"endLine":232,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":224,"column":15}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"224","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"224","data-real-column":"11","data-injected-source":"enter-next",
                    className:"flex-1",
                    children:[
                      (0,a.jsx)("p",{
                        "data-source-location":"src/components/app/screens/job-detail-screen.tsx:225:13","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":225,"columnNumber":13,"endLine":227,"endColumn":17,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":225,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"225","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"225","data-real-column":"13","data-injected-source":"enter-next",
                        className:"text-[13px] font-semibold",
                        children:b.insuranceRequired?"此班次需要加保資料":"此班次不需額外加保"
                      }),
                      (0,a.jsx)("p",{
                        "data-source-location":"src/components/app/screens/job-detail-screen.tsx:228:13","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":228,"columnNumber":13,"endLine":228,"endColumn":110,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":228,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"228","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"228","data-real-column":"13","data-injected-source":"enter-next",
                        className:"mt-0.5 text-[11.5px] leading-relaxed text-muted-foreground",
                        children:b.insuranceNote
                      }),
                      (0,a.jsxs)(n.default,{
                        "data-source-location":"src/components/app/screens/job-detail-screen.tsx:229:13","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":229,"columnNumber":13,"endLine":231,"endColumn":20,"elementType":"Link","tagName":"link","attributes":[{"name":"href","hasValue":true,"line":229,"column":18},{"name":"className","hasValue":true,"line":229,"column":39}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Link","data-line-number":"229","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"229","data-real-column":"13","data-injected-source":"enter-next",
                        href:"/me/insurance",
                        className:"mt-1.5 inline-flex items-center text-[11.5px] font-medium underline decoration-ink/30",
                        children:[
                          "前往保障中心 ",
                          (0,a.jsx)(s.s,{
                            "data-source-location":"src/components/app/screens/job-detail-screen.tsx:230:22","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":230,"columnNumber":22,"endLine":230,"endColumn":53,"elementType":"RiArrowRightSLine","tagName":"riarrowrightsline","attributes":[{"name":"size","hasValue":true,"line":230,"column":40}],"hasChildren":false,"parentElement":"Link"}',"data-element-type":"RiArrowRightSLine","data-line-number":"230","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"230","data-real-column":"22","data-injected-source":"enter-next",
                            size:13
                          })
                        ]
                      })
                    ]
                  }),
                  (0,a.jsx)(o.R,{
                    "data-source-location":"src/components/app/screens/job-detail-screen.tsx:233:11","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":233,"columnNumber":11,"endLine":233,"endColumn":36,"elementType":"DemoBadge","tagName":"demobadge","attributes":[],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"DemoBadge","data-line-number":"233","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"233","data-real-column":"11","data-injected-source":"enter-next",
                    children:"狀態"
                  })
                ]
              })
            ]
          }),
          (0,a.jsxs)("section",{
            "data-source-location":"src/components/app/screens/job-detail-screen.tsx:237:7","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":237,"columnNumber":7,"endLine":267,"endColumn":17,"elementType":"section","tagName":"section","attributes":[{"name":"className","hasValue":true,"line":237,"column":15},{"name":"aria-label","hasValue":true,"line":237,"column":32}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"section","data-line-number":"237","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"237","data-real-column":"7","data-injected-source":"enter-next",
            className:"mt-5",
            "aria-label":"店家信任資訊",
            children:[
              (0,a.jsx)(o.Q,{
                "data-source-location":"src/components/app/screens/job-detail-screen.tsx:238:9","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":238,"columnNumber":9,"endLine":238,"endColumn":30,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"section"}',"data-element-type":"Label","data-line-number":"238","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"238","data-real-column":"9","data-injected-source":"enter-next",
                children:"店家信任資訊"
              }),
              (0,a.jsxs)(o.N,{
                "data-source-location":"src/components/app/screens/job-detail-screen.tsx:239:9","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":239,"columnNumber":9,"endLine":266,"endColumn":16,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":239,"column":14}],"hasChildren":true,"parentElement":"section"}',"data-element-type":"Card","data-line-number":"239","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"239","data-real-column":"9","data-injected-source":"enter-next",
                className:"mt-2 p-4",
                children:[
                  (0,a.jsxs)("div",{
                    "data-source-location":"src/components/app/screens/job-detail-screen.tsx:240:11","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":240,"columnNumber":11,"endLine":249,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":240,"column":15}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"240","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"240","data-real-column":"11","data-injected-source":"enter-next",
                    className:"flex items-center justify-between",
                    children:[
                      (0,a.jsxs)("div",{
                        "data-source-location":"src/components/app/screens/job-detail-screen.tsx:241:13","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":241,"columnNumber":13,"endLine":247,"endColumn":19,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"241","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"241","data-real-column":"13","data-injected-source":"enter-next",
                        children:[
                          (0,a.jsx)("p",{
                            "data-source-location":"src/components/app/screens/job-detail-screen.tsx:242:15","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":242,"columnNumber":15,"endLine":242,"endColumn":72,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":242,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"242","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"242","data-real-column":"15","data-injected-source":"enter-next",
                            className:"text-[14px] font-bold",
                            children:R?.name
                          }),
                          (0,a.jsxs)("p",{
                            "data-source-location":"src/components/app/screens/job-detail-screen.tsx:243:15","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":243,"columnNumber":15,"endLine":246,"endColumn":19,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":243,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"243","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"243","data-real-column":"15","data-injected-source":"enter-next",
                            className:"mt-1 flex items-center gap-1.5 text-[11.5px] text-muted-foreground",
                            children:[
                              (0,a.jsx)(o.l,{
                                "data-source-location":"src/components/app/screens/job-detail-screen.tsx:244:17","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":244,"columnNumber":17,"endLine":244,"endColumn":66,"elementType":"Stars","tagName":"stars","attributes":[{"name":"value","hasValue":true,"line":244,"column":23},{"name":"size","hasValue":true,"line":244,"column":53}],"hasChildren":false,"parentElement":"p"}',"data-element-type":"Stars","data-line-number":"244","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"244","data-real-column":"17","data-injected-source":"enter-next",
                                value:R?.rating??0,
                                size:11
                              }),
                              R?.rating,
                              " · ",
                              R?.hires,
                              " 班完成 · 回覆率 ",
                              R?.responseRate,
                              "%"
                            ]
                          })
                        ]
                      }),
                      (0,a.jsxs)("span",{
                        "data-source-location":"src/components/app/screens/job-detail-screen.tsx:248:13","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":248,"columnNumber":13,"endLine":248,"endColumn":107,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":248,"column":18}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"248","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"248","data-real-column":"13","data-injected-source":"enter-next",
                        className:"rounded-full bg-secondary px-2 py-1 text-[10px]",
                        children:["自 ",R?.since," 年"]
                      })
                    ]
                  }),
                  (0,a.jsx)("p",{
                    "data-source-location":"src/components/app/screens/job-detail-screen.tsx:250:11","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":250,"columnNumber":11,"endLine":250,"endColumn":98,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":250,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"250","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"250","data-real-column":"11","data-injected-source":"enter-next",
                    className:"mt-2.5 text-[12px] leading-relaxed text-ink/[0.65]",
                    children:R?.blurb
                  }),
                  (0,a.jsx)(o.V,{
                    "data-source-location":"src/components/app/screens/job-detail-screen.tsx:251:11","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":251,"columnNumber":11,"endLine":251,"endColumn":39,"elementType":"Divider","tagName":"divider","attributes":[{"name":"className","hasValue":true,"line":251,"column":19}],"hasChildren":false,"parentElement":"Card"}',"data-element-type":"Divider","data-line-number":"251","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"251","data-real-column":"11","data-injected-source":"enter-next",
                    className:"my-3"
                  }),
                  (0,a.jsxs)("div",{
                    "data-source-location":"src/components/app/screens/job-detail-screen.tsx:252:11","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":252,"columnNumber":11,"endLine":265,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":252,"column":15}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"252","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"252","data-real-column":"11","data-injected-source":"enter-next",
                    className:"space-y-2.5 text-[11.5px]",
                    children:[
                      (0,a.jsxs)("div",{
                        "data-source-location":"src/components/app/screens/job-detail-screen.tsx:253:13","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":253,"columnNumber":13,"endLine":258,"endColumn":19,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"253","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"253","data-real-column":"13","data-injected-source":"enter-next",
                        children:[
                          (0,a.jsxs)("p",{
                            "data-source-location":"src/components/app/screens/job-detail-screen.tsx:254:15","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":254,"columnNumber":15,"endLine":256,"endColumn":19,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":254,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"254","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"254","data-real-column":"15","data-injected-source":"enter-next",
                            className:"flex items-center gap-1.5 font-medium",
                            children:[
                              (0,a.jsx)(o.l,{
                                "data-source-location":"src/components/app/screens/job-detail-screen.tsx:255:17","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":255,"columnNumber":17,"endLine":255,"endColumn":46,"elementType":"Stars","tagName":"stars","attributes":[{"name":"value","hasValue":true,"line":255,"column":23},{"name":"size","hasValue":true,"line":255,"column":33}],"hasChildren":false,"parentElement":"p"}',"data-element-type":"Stars","data-line-number":"255","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"255","data-real-column":"17","data-injected-source":"enter-next",
                                value:5,
                                size:10
                              }),
                              " 4 天前 · 外場支援"
                            ]
                          }),
                          (0,a.jsx)("p",{
                            "data-source-location":"src/components/app/screens/job-detail-screen.tsx:257:15","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":257,"columnNumber":15,"endLine":257,"endColumn":87,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":257,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"257","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"257","data-real-column":"15","data-injected-source":"enter-next",
                            className:"mt-1 text-muted-foreground",
                            children:"「幹部會先帶一次動線，忙但分工清楚，休息有照時間。」"
                          })
                        ]
                      }),
                      (0,a.jsxs)("div",{
                        "data-source-location":"src/components/app/screens/job-detail-screen.tsx:259:13","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":259,"columnNumber":13,"endLine":264,"endColumn":19,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"259","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"259","data-real-column":"13","data-injected-source":"enter-next",
                        children:[
                          (0,a.jsxs)("p",{
                            "data-source-location":"src/components/app/screens/job-detail-screen.tsx:260:15","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":260,"columnNumber":15,"endLine":262,"endColumn":19,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":260,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"260","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"260","data-real-column":"15","data-injected-source":"enter-next",
                            className:"flex items-center gap-1.5 font-medium",
                            children:[
                              (0,a.jsx)(o.l,{
                                "data-source-location":"src/components/app/screens/job-detail-screen.tsx:261:17","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":261,"columnNumber":17,"endLine":261,"endColumn":46,"elementType":"Stars","tagName":"stars","attributes":[{"name":"value","hasValue":true,"line":261,"column":23},{"name":"size","hasValue":true,"line":261,"column":33}],"hasChildren":false,"parentElement":"p"}',"data-element-type":"Stars","data-line-number":"261","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"261","data-real-column":"17","data-injected-source":"enter-next",
                                value:4,
                                size:10
                              }),
                              " 上個月 · 假日班"
                            ]
                          }),
                          (0,a.jsx)("p",{
                            "data-source-location":"src/components/app/screens/job-detail-screen.tsx:263:15","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":263,"columnNumber":15,"endLine":263,"endColumn":84,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":263,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"263","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"263","data-real-column":"15","data-injected-source":"enter-next",
                            className:"mt-1 text-muted-foreground",
                            children:"「下班結帳會一起確認工時，薪資兩天內就進來。」"
                          })
                        ]
                      })
                    ]
                  })
                ]
              })
            ]
          }),
          (0,a.jsxs)("div",{
            "data-source-location":"src/components/app/screens/job-detail-screen.tsx:269:7","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":269,"columnNumber":7,"endLine":271,"endColumn":13,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":269,"column":11}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"269","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"269","data-real-column":"7","data-injected-source":"enter-next",
            className:"mt-5 rounded-[22px] border border-dashed border-ink/20 px-4 py-3 text-[11px] leading-relaxed text-ink/65",
            children:["應徵前請確認你能在 ",b.start," 前抵達，並同意行前提醒與到場紀錄。若無法前往，請在班前 24 小時取消。"]
          }),
          (0,a.jsxs)("div",{
            "data-source-location":"src/components/app/screens/job-detail-screen.tsx:273:7","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":273,"columnNumber":7,"endLine":288,"endColumn":13,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":273,"column":11}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"273","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"273","data-real-column":"7","data-injected-source":"enter-next",
            className:"sticky bottom-0 z-20 -mx-5 mt-4 flex gap-2 border-t border-ink/10 bg-background/[0.92] px-5 py-3 backdrop-blur",
            children:[
              (0,a.jsxs)(o.K,{
                "data-source-location":"src/components/app/screens/job-detail-screen.tsx:274:9","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":274,"columnNumber":9,"endLine":277,"endColumn":18,"elementType":"Button","tagName":"button","attributes":[{"name":"variant","hasValue":true,"line":274,"column":16},{"name":"onClick","hasValue":true,"line":274,"column":34},{"name":"className","hasValue":true,"line":274,"column":67}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"274","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"274","data-real-column":"9","data-injected-source":"enter-next",
                variant:"outline",
                onClick:()=>h(!0),
                className:"shrink-0",
                children:[
                  (0,a.jsx)(s.G,{
                    "data-source-location":"src/components/app/screens/job-detail-screen.tsx:275:11","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":275,"columnNumber":11,"endLine":275,"endColumn":47,"elementType":"RiCustomerService2Line","tagName":"ricustomerservice2line","attributes":[{"name":"size","hasValue":true,"line":275,"column":34}],"hasChildren":false,"parentElement":"Button"}',"data-element-type":"RiCustomerService2Line","data-line-number":"275","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"275","data-real-column":"11","data-injected-source":"enter-next",
                    size:16
                  }),
                  "詢問"
                ]
              }),
              B?(0,a.jsx)(o.K,{
                "data-source-location":"src/components/app/screens/job-detail-screen.tsx:279:11","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":279,"columnNumber":11,"endLine":281,"endColumn":20,"elementType":"Button","tagName":"button","attributes":[{"name":"variant","hasValue":true,"line":279,"column":18},{"name":"href","hasValue":true,"line":279,"column":32},{"name":"className","hasValue":true,"line":279,"column":95}],"hasChildren":true,"parentElement":null}',"data-element-type":"Button","data-line-number":"279","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"279","data-real-column":"11","data-injected-source":"enter-next",
                variant:"ink",
                href:"offered"===B.status?"/shifts":"/messages",
                className:"flex-1",
                children:"offered"===B.status?"查看我的班次":m[B.status].title
              }):(0,a.jsxs)(o.K,{
                "data-source-location":"src/components/app/screens/job-detail-screen.tsx:283:11","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":283,"columnNumber":11,"endLine":286,"endColumn":20,"elementType":"Button","tagName":"button","attributes":[{"name":"onClick","hasValue":true,"line":283,"column":18},{"name":"className","hasValue":true,"line":283,"column":38}],"hasChildren":true,"parentElement":null}',"data-element-type":"Button","data-line-number":"283","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"283","data-real-column":"11","data-injected-source":"enter-next",
                onClick:()=>{
                  C(1),k(b.slots[0]),v(!1),V(B?.status??null),N(!0)
                },
                className:"flex-1",
                children:[
                  "我要應徵",
                  (0,a.jsx)(s.s,{
                    "data-source-location":"src/components/app/screens/job-detail-screen.tsx:285:13","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":285,"columnNumber":13,"endLine":285,"endColumn":44,"elementType":"RiArrowRightSLine","tagName":"riarrowrightsline","attributes":[{"name":"size","hasValue":true,"line":285,"column":31}],"hasChildren":false,"parentElement":"Button"}',"data-element-type":"RiArrowRightSLine","data-line-number":"285","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"285","data-real-column":"13","data-injected-source":"enter-next",
                    size:17
                  })
                ]
              })
            ]
          }),
          (0,a.jsx)(o.j,{
            "data-source-location":"src/components/app/screens/job-detail-screen.tsx:290:7","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":290,"columnNumber":7,"endLine":421,"endColumn":15,"elementType":"Sheet","tagName":"sheet","attributes":[{"name":"open","hasValue":true,"line":291,"column":8},{"name":"onClose","hasValue":true,"line":292,"column":8},{"name":"title","hasValue":true,"line":293,"column":8},{"name":"footer","hasValue":true,"line":294,"column":8}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Sheet","data-line-number":"290","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"290","data-real-column":"7","data-injected-source":"enter-next",
            open:x,
            onClose:()=>N(!1),
            title:3===f?"應徵結果":`應徵 \xb7 步驟 ${f} / 2`,
            footer:3===f?(0,a.jsxs)("div",{
              "data-source-location":"src/components/app/screens/job-detail-screen.tsx:296:13","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":296,"columnNumber":13,"endLine":310,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":296,"column":17}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"296","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"296","data-real-column":"13","data-injected-source":"enter-next",
              className:"flex gap-2",
              children:[
                (0,a.jsx)(o.K,{
                  "data-source-location":"src/components/app/screens/job-detail-screen.tsx:297:15","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":297,"columnNumber":15,"endLine":306,"endColumn":24,"elementType":"Button","tagName":"button","attributes":[{"name":"variant","hasValue":true,"line":298,"column":16},{"name":"className","hasValue":true,"line":299,"column":16},{"name":"onClick","hasValue":true,"line":300,"column":16}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"297","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"297","data-real-column":"15","data-injected-source":"enter-next",
                  variant:"outline",
                  className:"flex-1",
                  onClick:()=>{
                    N(!1),C(1)
                  },
                  children:"繼續看班"
                }),
                (0,a.jsx)(o.K,{
                  "data-source-location":"src/components/app/screens/job-detail-screen.tsx:307:15","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":307,"columnNumber":15,"endLine":309,"endColumn":24,"elementType":"Button","tagName":"button","attributes":[{"name":"href","hasValue":true,"line":307,"column":22},{"name":"className","hasValue":true,"line":307,"column":76}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"307","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"307","data-real-column":"15","data-injected-source":"enter-next",
                  href:"offered"===L?"/shifts":"/messages",
                  className:"flex-1",
                  children:"offered"===L?"前往上工":"查看訊息"
                })
              ]
            }):(0,a.jsxs)("div",{
              "data-source-location":"src/components/app/screens/job-detail-screen.tsx:312:13","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":312,"columnNumber":13,"endLine":323,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":312,"column":17}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"312","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"312","data-real-column":"13","data-injected-source":"enter-next",
              className:"flex gap-2",
              children:[
                (0,a.jsx)(o.K,{
                  "data-source-location":"src/components/app/screens/job-detail-screen.tsx:313:15","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":313,"columnNumber":15,"endLine":315,"endColumn":24,"elementType":"Button","tagName":"button","attributes":[{"name":"variant","hasValue":true,"line":313,"column":22},{"name":"className","hasValue":true,"line":313,"column":40},{"name":"onClick","hasValue":true,"line":313,"column":59}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"313","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"313","data-real-column":"15","data-injected-source":"enter-next",
                  variant:"outline",
                  className:"flex-1",
                  onClick:()=>1===f?N(!1):C(1),
                  children:1===f?"取消":"上一步"
                }),
                (0,a.jsx)(o.K,{
                  "data-source-location":"src/components/app/screens/job-detail-screen.tsx:316:15","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":316,"columnNumber":15,"endLine":322,"endColumn":24,"elementType":"Button","tagName":"button","attributes":[{"name":"className","hasValue":true,"line":317,"column":16},{"name":"disabled","hasValue":true,"line":318,"column":16},{"name":"onClick","hasValue":true,"line":319,"column":16}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"316","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"316","data-real-column":"15","data-injected-source":"enter-next",
                  className:"flex-[1.4]",
                  disabled:1===f&&(!y||!g),
                  onClick:()=>1===f?C(2):void(V(p(b.id,y)),C(3)),
                  children:1===f?"下一步":"送出應徵"
                })
              ]
            }),
            children:1===f?(0,a.jsxs)("div",{
              "data-source-location":"src/components/app/screens/job-detail-screen.tsx:328:11","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":328,"columnNumber":11,"endLine":373,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":328,"column":15}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"328","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"328","data-real-column":"11","data-injected-source":"enter-next",
              className:"space-y-4",
              children:[
                (0,a.jsxs)("div",{
                  "data-source-location":"src/components/app/screens/job-detail-screen.tsx:329:13","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":329,"columnNumber":13,"endLine":335,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":329,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"329","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"329","data-real-column":"13","data-injected-source":"enter-next",
                  className:"flex items-center gap-2 rounded-2xl bg-secondary/70 px-3 py-2",
                  children:[
                    (0,a.jsx)(s.q,{
                      "data-source-location":"src/components/app/screens/job-detail-screen.tsx:330:15","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":330,"columnNumber":15,"endLine":330,"endColumn":40,"elementType":"RiUser3Line","tagName":"riuser3line","attributes":[{"name":"size","hasValue":true,"line":330,"column":27}],"hasChildren":false,"parentElement":"div"}',"data-element-type":"RiUser3Line","data-line-number":"330","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"330","data-real-column":"15","data-injected-source":"enter-next",
                      size:14
                    }),
                    (0,a.jsx)("p",{
                      "data-source-location":"src/components/app/screens/job-detail-screen.tsx:331:15","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":331,"columnNumber":15,"endLine":333,"endColumn":19,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":331,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"331","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"331","data-real-column":"15","data-injected-source":"enter-next",
                      className:"text-[11.5px]",
                      children:d.profileComplete?"個人必要資料已完整":"個人資料尚未完成，送出後仍需補齊"
                    }),
                    d.profileComplete?null:(0,a.jsx)(n.default,{
                      "data-source-location":"src/components/app/screens/job-detail-screen.tsx:334:41","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":334,"columnNumber":41,"endLine":334,"endColumn":118,"elementType":"Link","tagName":"link","attributes":[{"name":"href","hasValue":true,"line":334,"column":46},{"name":"className","hasValue":true,"line":334,"column":65}],"hasChildren":true,"parentElement":null}',"data-element-type":"Link","data-line-number":"334","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"334","data-real-column":"41","data-injected-source":"enter-next",
                      href:"/me/profile",
                      className:"ml-auto text-[11px] underline",
                      children:"補資料"
                    })
                  ]
                }),
                (0,a.jsxs)("div",{
                  "data-source-location":"src/components/app/screens/job-detail-screen.tsx:336:13","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":336,"columnNumber":13,"endLine":354,"endColumn":19,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"336","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"336","data-real-column":"13","data-injected-source":"enter-next",
                  children:[
                    (0,a.jsx)(o.Q,{
                      "data-source-location":"src/components/app/screens/job-detail-screen.tsx:337:15","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":337,"columnNumber":15,"endLine":337,"endColumn":43,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Label","data-line-number":"337","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"337","data-real-column":"15","data-injected-source":"enter-next",
                      children:"確認可上工時間（必選一項）"
                    }),
                    (0,a.jsx)("div",{
                      "data-source-location":"src/components/app/screens/job-detail-screen.tsx:338:15","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":338,"columnNumber":15,"endLine":353,"endColumn":21,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":338,"column":19}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"338","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"338","data-real-column":"15","data-injected-source":"enter-next",
                      className:"mt-2 space-y-2",
                      children:b.slots.map(e=>(0,a.jsxs)("button",{
                        "data-source-location":"src/components/app/screens/job-detail-screen.tsx:340:19","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":340,"columnNumber":19,"endLine":351,"endColumn":28,"elementType":"button","tagName":"button","attributes":[{"name":"key","hasValue":true,"line":341,"column":20},{"name":"type","hasValue":true,"line":342,"column":20},{"name":"onClick","hasValue":true,"line":343,"column":20},{"name":"className","hasValue":true,"line":344,"column":20}],"hasChildren":true,"parentElement":null}',"data-element-type":"button","data-line-number":"340","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"340","data-real-column":"19","data-injected-source":"enter-next",
                        type:"button",
                        onClick:()=>k(e),
                        className:(0,i.f)("flex w-full items-center justify-between rounded-2xl border px-3.5 py-3 text-left text-[13px]",y===e?"border-ink bg-lime/50 font-medium":"border-ink/[0.15]"),
                        children:[
                          e,
                          y===e?(0,a.jsx)(s.D,{
                            "data-source-location":"src/components/app/screens/job-detail-screen.tsx:350:40","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":350,"columnNumber":40,"endLine":350,"endColumn":65,"elementType":"RiCheckLine","tagName":"richeckline","attributes":[{"name":"size","hasValue":true,"line":350,"column":52}],"hasChildren":false,"parentElement":null}',"data-element-type":"RiCheckLine","data-line-number":"350","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"350","data-real-column":"40","data-injected-source":"enter-next",
                            size:16
                          }):null
                        ]
                      },e))
                    })
                  ]
                }),
                (0,a.jsxs)("button",{
                  "data-source-location":"src/components/app/screens/job-detail-screen.tsx:355:13","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":355,"columnNumber":13,"endLine":372,"endColumn":22,"elementType":"button","tagName":"button","attributes":[{"name":"type","hasValue":true,"line":356,"column":14},{"name":"onClick","hasValue":true,"line":357,"column":14},{"name":"className","hasValue":true,"line":358,"column":14},{"name":"aria-pressed","hasValue":true,"line":359,"column":14}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"button","data-line-number":"355","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"355","data-real-column":"13","data-injected-source":"enter-next",
                  type:"button",
                  onClick:()=>v(!g),
                  className:"flex w-full items-start gap-2.5 rounded-2xl border border-ink/[0.12] px-3.5 py-3 text-left",
                  "aria-pressed":g,
                  children:[
                    (0,a.jsx)("span",{
                      "data-source-location":"src/components/app/screens/job-detail-screen.tsx:361:15","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":361,"columnNumber":15,"endLine":368,"endColumn":22,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":362,"column":16}],"hasChildren":true,"parentElement":"button"}',"data-element-type":"span","data-line-number":"361","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"361","data-real-column":"15","data-injected-source":"enter-next",
                      className:(0,i.f)("mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border",g?"border-ink bg-ink text-paper":"border-ink/25"),
                      children:g?(0,a.jsx)(s.D,{
                        "data-source-location":"src/components/app/screens/job-detail-screen.tsx:367:30","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":367,"columnNumber":30,"endLine":367,"endColumn":55,"elementType":"RiCheckLine","tagName":"richeckline","attributes":[{"name":"size","hasValue":true,"line":367,"column":42}],"hasChildren":false,"parentElement":null}',"data-element-type":"RiCheckLine","data-line-number":"367","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"367","data-real-column":"30","data-injected-source":"enter-next",
                        size:13
                      }):null
                    }),
                    (0,a.jsxs)("span",{
                      "data-source-location":"src/components/app/screens/job-detail-screen.tsx:369:15","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":369,"columnNumber":15,"endLine":371,"endColumn":22,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":369,"column":20}],"hasChildren":true,"parentElement":"button"}',"data-element-type":"span","data-line-number":"369","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"369","data-real-column":"15","data-injected-source":"enter-next",
                      className:"text-[12.5px] leading-relaxed",
                      children:["我確認符合職缺條件（年齡、服裝、攜帶物），並能在 ",b.start," 前抵達。"]
                    })
                  ]
                })
              ]
            }):2===f?(0,a.jsxs)("div",{
              "data-source-location":"src/components/app/screens/job-detail-screen.tsx:375:11","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":375,"columnNumber":11,"endLine":400,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":375,"column":15}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"375","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"375","data-real-column":"11","data-injected-source":"enter-next",
              className:"space-y-3",
              children:[
                (0,a.jsxs)("div",{
                  "data-source-location":"src/components/app/screens/job-detail-screen.tsx:376:13","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":376,"columnNumber":13,"endLine":390,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":376,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"376","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"376","data-real-column":"13","data-injected-source":"enter-next",
                  className:"rounded-2xl border border-ink/[0.12] px-3.5 py-3",
                  children:[
                    (0,a.jsxs)("div",{
                      "data-source-location":"src/components/app/screens/job-detail-screen.tsx:377:15","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":377,"columnNumber":15,"endLine":382,"endColumn":21,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":377,"column":19}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"377","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"377","data-real-column":"15","data-injected-source":"enter-next",
                      className:"flex items-center justify-between",
                      children:[
                        (0,a.jsx)("p",{
                          "data-source-location":"src/components/app/screens/job-detail-screen.tsx:378:17","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":378,"columnNumber":17,"endLine":378,"endColumn":69,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":378,"column":19}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"378","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"378","data-real-column":"17","data-injected-source":"enter-next",
                          className:"text-[13px] font-semibold",
                          children:"加保／保障資料"
                        }),
                        (0,a.jsx)(o.Z,{
                          "data-source-location":"src/components/app/screens/job-detail-screen.tsx:379:17","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":379,"columnNumber":17,"endLine":381,"endColumn":24,"elementType":"Pill","tagName":"pill","attributes":[{"name":"tone","hasValue":true,"line":379,"column":22}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Pill","data-line-number":"379","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"379","data-real-column":"17","data-injected-source":"enter-next",
                          tone:b.insuranceRequired?"flame":"muted",
                          children:b.insuranceRequired?"需要":"不需要"
                        })
                      ]
                    }),
                    (0,a.jsx)("p",{
                      "data-source-location":"src/components/app/screens/job-detail-screen.tsx:383:15","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":383,"columnNumber":15,"endLine":383,"endColumn":112,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":383,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"383","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"383","data-real-column":"15","data-injected-source":"enter-next",
                      className:"mt-1.5 text-[11.5px] leading-relaxed text-muted-foreground",
                      children:b.insuranceNote
                    }),
                    b.insuranceRequired?(0,a.jsxs)(n.default,{
                      "data-source-location":"src/components/app/screens/job-detail-screen.tsx:385:17","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":385,"columnNumber":17,"endLine":388,"endColumn":24,"elementType":"Link","tagName":"link","attributes":[{"name":"href","hasValue":true,"line":385,"column":22},{"name":"className","hasValue":true,"line":385,"column":43}],"hasChildren":true,"parentElement":null}',"data-element-type":"Link","data-line-number":"385","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"385","data-real-column":"17","data-injected-source":"enter-next",
                      href:"/me/insurance",
                      className:"mt-2 inline-flex items-center text-[11.5px] font-medium underline",
                      children:[
                        "前往保障中心確認",
                        (0,a.jsx)(s.s,{
                          "data-source-location":"src/components/app/screens/job-detail-screen.tsx:387:19","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":387,"columnNumber":19,"endLine":387,"endColumn":50,"elementType":"RiArrowRightSLine","tagName":"riarrowrightsline","attributes":[{"name":"size","hasValue":true,"line":387,"column":37}],"hasChildren":false,"parentElement":"Link"}',"data-element-type":"RiArrowRightSLine","data-line-number":"387","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"387","data-real-column":"19","data-injected-source":"enter-next",
                          size:13
                        })
                      ]
                    }):null
                  ]
                }),
                (0,a.jsxs)("div",{
                  "data-source-location":"src/components/app/screens/job-detail-screen.tsx:391:13","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":391,"columnNumber":13,"endLine":396,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":391,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"391","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"391","data-real-column":"13","data-injected-source":"enter-next",
                  className:"rounded-2xl bg-secondary/70 px-3.5 py-3 text-[11.5px] leading-relaxed text-ink/[0.65]",
                  children:[
                    (0,a.jsx)("p",{
                      "data-source-location":"src/components/app/screens/job-detail-screen.tsx:392:15","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":392,"columnNumber":15,"endLine":392,"endColumn":60,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":392,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"392","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"392","data-real-column":"15","data-injected-source":"enter-next",
                      className:"font-medium text-ink",
                      children:"送出前確認"
                    }),
                    (0,a.jsxs)("p",{
                      "data-source-location":"src/components/app/screens/job-detail-screen.tsx:393:15","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":393,"columnNumber":15,"endLine":393,"endColumn":93,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":393,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"393","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"393","data-real-column":"15","data-injected-source":"enter-next",
                      className:"mt-1",
                      children:["班次：",b.title," · ",b.dateLabel," ",b.start,"–",b.end]
                    }),
                    (0,a.jsxs)("p",{
                      "data-source-location":"src/components/app/screens/job-detail-screen.tsx:394:15","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":394,"columnNumber":15,"endLine":394,"endColumn":34,"elementType":"p","tagName":"p","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"394","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"394","data-real-column":"15","data-injected-source":"enter-next",
                      children:["可上工時間：",y]
                    }),
                    (0,a.jsxs)("p",{
                      "data-source-location":"src/components/app/screens/job-detail-screen.tsx:395:15","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":395,"columnNumber":15,"endLine":395,"endColumn":53,"elementType":"p","tagName":"p","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"395","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"395","data-real-column":"15","data-injected-source":"enter-next",
                      children:["預估薪資：",(0,o.z)(w),"（依實際工時計算）"]
                    })
                  ]
                }),
                (0,a.jsx)("p",{
                  "data-source-location":"src/components/app/screens/job-detail-screen.tsx:397:13","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":397,"columnNumber":13,"endLine":399,"endColumn":17,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":397,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"397","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"397","data-real-column":"13","data-injected-source":"enter-next",
                  className:"text-[10.5px] leading-relaxed text-muted-foreground",
                  children:"這是示範應徵：不會通知真實店家。標示「可即時上工」的職缺會立即顯示錄取結果，其餘進入候補。"
                })
              ]
            }):L?(0,a.jsxs)("div",{
              "data-source-location":"src/components/app/screens/job-detail-screen.tsx:402:11","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":402,"columnNumber":11,"endLine":419,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":402,"column":15}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"402","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"402","data-real-column":"11","data-injected-source":"enter-next",
              className:"space-y-3",
              children:[
                (0,a.jsxs)("div",{
                  "data-source-location":"src/components/app/screens/job-detail-screen.tsx:403:13","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":403,"columnNumber":13,"endLine":407,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":403,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"403","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"403","data-real-column":"13","data-injected-source":"enter-next",
                  className:"rounded-[22px] bg-lime px-4 py-4",
                  children:[
                    (0,a.jsx)("p",{
                      "data-source-location":"src/components/app/screens/job-detail-screen.tsx:404:15","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":404,"columnNumber":15,"endLine":404,"endColumn":99,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":404,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"404","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"404","data-real-column":"15","data-injected-source":"enter-next",
                      className:"font-mono text-[9px] uppercase tracking-[0.16em] text-ink/65",
                      children:"示範結果"
                    }),
                    (0,a.jsx)("p",{
                      "data-source-location":"src/components/app/screens/job-detail-screen.tsx:405:15","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":405,"columnNumber":15,"endLine":405,"endColumn":87,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":405,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"405","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"405","data-real-column":"15","data-injected-source":"enter-next",
                      className:"mt-1 text-[18px] font-bold",
                      children:m[L].title
                    }),
                    (0,a.jsx)("p",{
                      "data-source-location":"src/components/app/screens/job-detail-screen.tsx:406:15","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":406,"columnNumber":15,"endLine":406,"endColumn":106,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":406,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"406","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"406","data-real-column":"15","data-injected-source":"enter-next",
                      className:"mt-1.5 text-[12px] leading-relaxed text-ink/70",
                      children:m[L].text
                    })
                  ]
                }),
                "offered"===L?(0,a.jsxs)("div",{
                  "data-source-location":"src/components/app/screens/job-detail-screen.tsx:409:15","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":409,"columnNumber":15,"endLine":416,"endColumn":21,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":409,"column":19}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"409","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"409","data-real-column":"15","data-injected-source":"enter-next",
                  className:"rounded-2xl border border-ink/[0.12] px-3.5 py-3",
                  children:[
                    (0,a.jsxs)("p",{
                      "data-source-location":"src/components/app/screens/job-detail-screen.tsx:410:17","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":410,"columnNumber":17,"endLine":412,"endColumn":21,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":410,"column":19}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"410","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"410","data-real-column":"17","data-injected-source":"enter-next",
                      className:"flex items-center gap-1.5 text-[12.5px] font-medium",
                      children:[
                        (0,a.jsx)(s.O,{
                          "data-source-location":"src/components/app/screens/job-detail-screen.tsx:411:19","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":411,"columnNumber":19,"endLine":411,"endColumn":46,"elementType":"RiQrScan2Line","tagName":"riqrscan2line","attributes":[{"name":"size","hasValue":true,"line":411,"column":33}],"hasChildren":false,"parentElement":"p"}',"data-element-type":"RiQrScan2Line","data-line-number":"411","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"411","data-real-column":"19","data-injected-source":"enter-next",
                          size:14
                        }),
                        " 到店報到方式"
                      ]
                    }),
                    (0,a.jsx)("p",{
                      "data-source-location":"src/components/app/screens/job-detail-screen.tsx:413:17","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":413,"columnNumber":17,"endLine":415,"endColumn":21,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":413,"column":19}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"413","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"413","data-real-column":"17","data-injected-source":"enter-next",
                      className:"mt-1 text-[11.5px] leading-relaxed text-muted-foreground",
                      children:"班前 30 分鐘會收到提醒，到店後掃描店家的當日 QR Code 完成報到。"
                    })
                  ]
                }):null,
                (0,a.jsx)("p",{
                  "data-source-location":"src/components/app/screens/job-detail-screen.tsx:418:13","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":418,"columnNumber":13,"endLine":418,"endColumn":83,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":418,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"418","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"418","data-real-column":"13","data-injected-source":"enter-next",
                  className:"text-[10.5px] text-muted-foreground",
                  children:"狀態已寫入這台裝置的示範資料。"
                })
              ]
            }):null
          }),
          (0,a.jsx)(o.j,{
            "data-source-location":"src/components/app/screens/job-detail-screen.tsx:423:7","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":423,"columnNumber":7,"endLine":441,"endColumn":15,"elementType":"Sheet","tagName":"sheet","attributes":[{"name":"open","hasValue":true,"line":423,"column":13},{"name":"onClose","hasValue":true,"line":423,"column":28},{"name":"title","hasValue":true,"line":423,"column":62}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Sheet","data-line-number":"423","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"423","data-real-column":"7","data-injected-source":"enter-next",
            open:j,
            onClose:()=>h(!1),
            title:`詢問 ${R?.name}`,
            children:(0,a.jsxs)("div",{
              "data-source-location":"src/components/app/screens/job-detail-screen.tsx:424:9","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":424,"columnNumber":9,"endLine":440,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":424,"column":13}],"hasChildren":true,"parentElement":"Sheet"}',"data-element-type":"div","data-line-number":"424","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"424","data-real-column":"9","data-injected-source":"enter-next",
              className:"space-y-3",
              children:[
                (0,a.jsx)("p",{
                  "data-source-location":"src/components/app/screens/job-detail-screen.tsx:425:11","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":425,"columnNumber":11,"endLine":427,"endColumn":15,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":425,"column":13}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"425","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"425","data-real-column":"11","data-injected-source":"enter-next",
                  className:"text-[12px] leading-relaxed text-muted-foreground",
                  children:"應徵前可以先問清楚現場狀況。為了保護雙方，聯絡方式會在錄取後才顯示。"
                }),
                ["請問現場有提供圍裙嗎？","18:00 前到可以先進店裡等嗎？","請問休息時間會供餐嗎？"].map(e=>(0,a.jsx)("div",{
                  "data-source-location":"src/components/app/screens/job-detail-screen.tsx:429:13","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":429,"columnNumber":13,"endLine":431,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"key","hasValue":true,"line":429,"column":17},{"name":"className","hasValue":true,"line":429,"column":32}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"429","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"429","data-real-column":"13","data-injected-source":"enter-next",
                  className:"rounded-2xl border border-ink/[0.12] px-3.5 py-2.5 text-[12.5px]",
                  children:e
                },e)),
                (0,a.jsx)("button",{
                  type:"button",
                  onClick:()=>setAskOther(!askOther),
                  "aria-pressed":askOther,
                  className:(0,i.f)("w-full rounded-2xl border px-3.5 py-2.5 text-left text-[12.5px]",askOther?"border-ink bg-lime/50":"border-ink/[0.12]"),
                  children:"其他"
                }),
                askOther?(0,a.jsx)("textarea",{
                  value:customAsk,
                  onChange:e=>setCustomAsk(e.target.value),
                  placeholder:"輸入文字…",
                  "aria-label":"輸入你想詢問店家的問題",
                  rows:3,
                  className:"mt-1.5 w-full resize-none rounded-2xl border border-ink/[0.15] bg-card px-3 py-2.5 text-[12.5px] outline-none placeholder:text-ink/[0.35]"
                }):null,
                T?(0,a.jsxs)("div",{
                  "data-source-location":"src/components/app/screens/job-detail-screen.tsx:434:13","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":434,"columnNumber":13,"endLine":436,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":434,"column":17}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"434","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"434","data-real-column":"13","data-injected-source":"enter-next",
                  className:"flex items-center gap-2 rounded-2xl bg-lime/40 px-3.5 py-3 text-[12px]",
                  children:[
                    (0,a.jsx)(s.D,{
                      "data-source-location":"src/components/app/screens/job-detail-screen.tsx:435:15","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":435,"columnNumber":15,"endLine":435,"endColumn":40,"elementType":"RiCheckLine","tagName":"richeckline","attributes":[{"name":"size","hasValue":true,"line":435,"column":27}],"hasChildren":false,"parentElement":"div"}',"data-element-type":"RiCheckLine","data-line-number":"435","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"435","data-real-column":"15","data-injected-source":"enter-next",
                      size:15
                    }),
                    " 已送出詢問（示範），店家回覆會出現在訊息頁。"
                  ]
                }):(0,a.jsx)(o.K,{
                  "data-source-location":"src/components/app/screens/job-detail-screen.tsx:438:13","data-source-stack":'{"fileName":"src/components/app/screens/job-detail-screen.tsx","lineNumber":438,"columnNumber":13,"endLine":438,"endColumn":84,"elementType":"Button","tagName":"button","attributes":[{"name":"className","hasValue":true,"line":438,"column":20},{"name":"onClick","hasValue":true,"line":438,"column":39}],"hasChildren":true,"parentElement":null}',"data-element-type":"Button","data-line-number":"438","data-real-file":"src/components/app/screens/job-detail-screen.tsx","data-real-line":"438","data-real-column":"13","data-injected-source":"enter-next",
                  className:"w-full",
                  disabled:askOther&&!customAsk.trim(),
                  onClick:()=>E(!0),
                  children:"送出詢問"
                })
              ]
            })
          })
        ]
      })
    }
  ])
};
