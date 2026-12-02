// Compiled module from src/components/app/app-shell.tsx.
export default e=>{
  "use strict";
  var a=e.i(50629),n=e.i(83331),t=e.i(96364),s=e.i(25778),l=e.i(47221),r=e.i(12694),c=e.i(20013),h=e.i(40635);
  let i=[
    {href:"/jobs",label:"找班",icon:s.Z},
    {href:"/invites",label:"邀請",icon:s.d},
    {href:"/shifts",label:"上工",icon:s.L,center:!0},
    {href:"/messages",label:"訊息",icon:s.M},
    {href:"/me",label:"我的",icon:s.q}
  ];
  function m(){
    return(0,a.jsxs)("div",{
      "data-source-location":"src/components/app/app-shell.tsx:33:5","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":33,"columnNumber":5,"endLine":40,"endColumn":11,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":33,"column":9}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"33","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"33","data-real-column":"5","data-injected-source":"enter-next",
      className:"flex h-9 shrink-0 items-center justify-between px-6 pt-1 text-ink",
      children:[
        (0,a.jsx)("span",{
          "data-source-location":"src/components/app/app-shell.tsx:34:7","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":34,"columnNumber":7,"endLine":34,"endColumn":86,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":34,"column":12}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"34","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"34","data-real-column":"7","data-injected-source":"enter-next",
          className:"font-mono text-[11px] font-medium tracking-tight",
          children:"13:24"
        }),
        (0,a.jsxs)("div",{
          "data-source-location":"src/components/app/app-shell.tsx:35:7","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":35,"columnNumber":7,"endLine":39,"endColumn":13,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":35,"column":11}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"35","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"35","data-real-column":"7","data-injected-source":"enter-next",
          className:"flex items-center gap-1.5 text-ink/80",
          children:[
            (0,a.jsx)(s.p,{
              "data-source-location":"src/components/app/app-shell.tsx:36:9","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":36,"columnNumber":9,"endLine":36,"endColumn":40,"elementType":"RiSignalTowerLine","tagName":"risignaltowerline","attributes":[{"name":"size","hasValue":true,"line":36,"column":27}],"hasChildren":false,"parentElement":"div"}',"data-element-type":"RiSignalTowerLine","data-line-number":"36","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"36","data-real-column":"9","data-injected-source":"enter-next",
              size:13
            }),
            (0,a.jsx)(s.h,{
              "data-source-location":"src/components/app/app-shell.tsx:37:9","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":37,"columnNumber":9,"endLine":37,"endColumn":33,"elementType":"RiWifiLine","tagName":"riwifiline","attributes":[{"name":"size","hasValue":true,"line":37,"column":20}],"hasChildren":false,"parentElement":"div"}',"data-element-type":"RiWifiLine","data-line-number":"37","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"37","data-real-column":"9","data-injected-source":"enter-next",
              size:13
            }),
            (0,a.jsx)(s.C,{
              "data-source-location":"src/components/app/app-shell.tsx:38:9","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":38,"columnNumber":9,"endLine":38,"endColumn":42,"elementType":"RiBatteryChargeLine","tagName":"ribatterychargeline","attributes":[{"name":"size","hasValue":true,"line":38,"column":29}],"hasChildren":false,"parentElement":"div"}',"data-element-type":"RiBatteryChargeLine","data-line-number":"38","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"38","data-real-column":"9","data-injected-source":"enter-next",
              size:16
            })
          ]
        })
      ]
    })
  }
  function p(){
    let e=(0,t.usePathname)(),{state:s}=(0,r.useDemo)(),c=s.threads.reduce((e,a)=>e+a.unread,0),m=s.invites.filter(e=>"pending"===e.status).length,[compact,setCompact]=(0,h.useState)(!1),activeIndex=i.findIndex(t=>!t.center&&(e===t.href||e.startsWith(`${t.href}/`)));
    (0,h.useEffect)(()=>{
      setCompact(!1);
      let nav=document.getElementById("main");
      if(!nav)return;
      let previous=nav.scrollTop;
      function update(){
        let current=nav.scrollTop,delta=current-previous;
        if(current<=4){
          setCompact(!1);
          previous=current;
        }else if(Math.abs(delta)>=4){
          setCompact(delta>0);
          previous=current;
        }
      }
      nav.addEventListener("scroll",update,{passive:!0});
      return()=>nav.removeEventListener("scroll",update);
    },[e]);
    return(0,a.jsx)("nav",{
      "data-source-location":"src/components/app/app-shell.tsx:52:5","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":52,"columnNumber":5,"endLine":106,"endColumn":11,"elementType":"nav","tagName":"nav","attributes":[{"name":"aria-label","hasValue":true,"line":53,"column":6},{"name":"className","hasValue":true,"line":54,"column":6}],"hasChildren":true,"parentElement":null}',"data-element-type":"nav","data-line-number":"52","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"52","data-real-column":"5","data-injected-source":"enter-next",
      "aria-label":"主要導覽",
      className:"nav-dock",
      "data-compact":compact?"true":"false",
      "data-has-active":activeIndex>=0?"true":"false",
      children:(0,a.jsx)("ul",{
        "data-source-location":"src/components/app/app-shell.tsx:56:7","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":56,"columnNumber":7,"endLine":105,"endColumn":12,"elementType":"ul","tagName":"ul","attributes":[{"name":"className","hasValue":true,"line":56,"column":10}],"hasChildren":true,"parentElement":"nav"}',"data-element-type":"ul","data-line-number":"56","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"56","data-real-column":"7","data-injected-source":"enter-next",
        className:"nav-dock-list",
        style:activeIndex>=0?{"--nav-active-index":activeIndex}:void 0,
        children:i.map(t=>{
          let s,r=e===t.href||e.startsWith(`${t.href}/`),i=t.icon;
          return t.center?(0,a.jsx)("li",{
            "data-source-location":"src/components/app/app-shell.tsx:62:15","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":62,"columnNumber":15,"endLine":80,"endColumn":20,"elementType":"li","tagName":"li","attributes":[{"name":"key","hasValue":true,"line":62,"column":18},{"name":"className","hasValue":true,"line":62,"column":33}],"hasChildren":true,"parentElement":null}',"data-element-type":"li","data-line-number":"62","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"62","data-real-column":"15","data-injected-source":"enter-next",
            className:"-mt-7",
            children:(0,a.jsxs)(n.default,{
              "data-source-location":"src/components/app/app-shell.tsx:63:17","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":63,"columnNumber":17,"endLine":79,"endColumn":24,"elementType":"Link","tagName":"link","attributes":[{"name":"href","hasValue":true,"line":64,"column":18},{"name":"aria-current","hasValue":true,"line":65,"column":18},{"name":"className","hasValue":true,"line":66,"column":18}],"hasChildren":true,"parentElement":"li"}',"data-element-type":"Link","data-line-number":"63","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"63","data-real-column":"17","data-injected-source":"enter-next",
              href:t.href,
              "aria-current":r?"page":void 0,
              className:"flex w-[62px] flex-col items-center gap-1",
              children:[
                (0,a.jsx)("span",{
                  "data-source-location":"src/components/app/app-shell.tsx:68:19","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":68,"columnNumber":19,"endLine":75,"endColumn":26,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":69,"column":20}],"hasChildren":true,"parentElement":"Link"}',"data-element-type":"span","data-line-number":"68","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"68","data-real-column":"19","data-injected-source":"enter-next",
                  className:(0,l.f)("flex size-[56px] items-center justify-center rounded-full border-[3px] border-card shadow-[0_8px_18px_rgba(20,20,15,0.22)] transition",r?"bg-ink text-lime":"bg-lime text-ink"),
                  children:(0,a.jsx)(i,{
                    "data-source-location":"src/components/app/app-shell.tsx:74:21","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":74,"columnNumber":21,"endLine":74,"endColumn":39,"elementType":"Icon","tagName":"icon","attributes":[{"name":"size","hasValue":true,"line":74,"column":26}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"Icon","data-line-number":"74","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"74","data-real-column":"21","data-injected-source":"enter-next",
                    size:24
                  })
                }),
                (0,a.jsx)("span",{
                  "data-source-location":"src/components/app/app-shell.tsx:76:19","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":76,"columnNumber":19,"endLine":78,"endColumn":26,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":76,"column":24}],"hasChildren":true,"parentElement":"Link"}',"data-element-type":"span","data-line-number":"76","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"76","data-real-column":"19","data-injected-source":"enter-next",
                  className:(0,l.f)("text-[10px] font-medium",r?"text-ink":"text-muted-foreground"),
                  children:t.label
                })
              ]
            })
          },t.href):(0,a.jsx)("li",{
            "data-source-location":"src/components/app/app-shell.tsx:84:13","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":84,"columnNumber":13,"endLine":102,"endColumn":18,"elementType":"li","tagName":"li","attributes":[{"name":"key","hasValue":true,"line":84,"column":16}],"hasChildren":true,"parentElement":null}',"data-element-type":"li","data-line-number":"84","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"84","data-real-column":"13","data-injected-source":"enter-next",
            children:(0,a.jsxs)(n.default,{
              "data-source-location":"src/components/app/app-shell.tsx:85:15","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":85,"columnNumber":15,"endLine":101,"endColumn":22,"elementType":"Link","tagName":"link","attributes":[{"name":"href","hasValue":true,"line":86,"column":16},{"name":"aria-current","hasValue":true,"line":87,"column":16},{"name":"className","hasValue":true,"line":88,"column":16}],"hasChildren":true,"parentElement":"li"}',"data-element-type":"Link","data-line-number":"85","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"85","data-real-column":"15","data-injected-source":"enter-next",
              href:t.href,
              "aria-current":r?"page":void 0,
              className:(0,l.f)("nav-dock-item",r?"text-ink":"text-muted-foreground"),
              "data-active":r?"true":"false",
              children:[
                (0,a.jsxs)("span",{
                  "data-source-location":"src/components/app/app-shell.tsx:93:17","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":93,"columnNumber":17,"endLine":98,"endColumn":24,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":93,"column":22}],"hasChildren":true,"parentElement":"Link"}',"data-element-type":"span","data-line-number":"93","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"93","data-real-column":"17","data-injected-source":"enter-next",
                  className:"relative",
                  children:[
                    (0,a.jsx)(i,{
                      "data-source-location":"src/components/app/app-shell.tsx:94:19","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":94,"columnNumber":19,"endLine":94,"endColumn":37,"elementType":"Icon","tagName":"icon","attributes":[{"name":"size","hasValue":true,"line":94,"column":24}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"Icon","data-line-number":"94","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"94","data-real-column":"19","data-injected-source":"enter-next",
                      size:22
                    }),
                    ("/messages"===(s=t.href)?c:"/invites"===s?m:0)>0?(0,a.jsx)("span",{
                      "data-source-location":"src/components/app/app-shell.tsx:96:21","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":96,"columnNumber":21,"endLine":96,"endColumn":97,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":96,"column":26}],"hasChildren":false,"parentElement":null}',"data-element-type":"span","data-line-number":"96","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"96","data-real-column":"21","data-injected-source":"enter-next",
                      className:"nav-dock-notification"
                    }):null
                  ]
                }),
                (0,a.jsx)("span",{
                  "data-source-location":"src/components/app/app-shell.tsx:99:17","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":99,"columnNumber":17,"endLine":99,"endColumn":77,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":99,"column":22}],"hasChildren":true,"parentElement":"Link"}',"data-element-type":"span","data-line-number":"99","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"99","data-real-column":"17","data-injected-source":"enter-next",
                  className:(0,l.f)("nav-dock-label text-[10px] font-medium",r?"text-ink":"text-muted-foreground"),
                  children:t.label
                }),
              ]
            })
          },t.href)
        })
      })
    })
  }
  function o(){
    let{state:e}=(0,r.useDemo)();
    return(0,a.jsxs)("aside",{
      "data-source-location":"src/components/app/app-shell.tsx:113:5","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":113,"columnNumber":5,"endLine":157,"endColumn":13,"elementType":"aside","tagName":"aside","attributes":[{"name":"className","hasValue":true,"line":113,"column":11}],"hasChildren":true,"parentElement":null}',"data-element-type":"aside","data-line-number":"113","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"113","data-real-column":"5","data-injected-source":"enter-next",
      className:"hidden w-[262px] shrink-0 flex-col justify-between py-8 lg:flex",
      children:[
        (0,a.jsxs)("div",{
          "data-source-location":"src/components/app/app-shell.tsx:114:7","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":114,"columnNumber":7,"endLine":153,"endColumn":13,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"aside"}',"data-element-type":"div","data-line-number":"114","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"114","data-real-column":"7","data-injected-source":"enter-next",
          children:[
            (0,a.jsxs)("div",{
              "data-source-location":"src/components/app/app-shell.tsx:115:9","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":115,"columnNumber":9,"endLine":121,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":115,"column":13}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"115","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"115","data-real-column":"9","data-injected-source":"enter-next",
              className:"flex items-center gap-2.5",
              children:[
                (0,a.jsx)("span",{
                  "data-source-location":"src/components/app/app-shell.tsx:116:11","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":116,"columnNumber":11,"endLine":116,"endColumn":117,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":116,"column":16}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"116","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"116","data-real-column":"11","data-injected-source":"enter-next",
                  className:"flex size-10 items-center justify-center rounded-2xl bg-ink font-bold text-lime",
                  children:"班"
                }),
                (0,a.jsxs)("div",{
                  "data-source-location":"src/components/app/app-shell.tsx:117:11","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":117,"columnNumber":11,"endLine":120,"endColumn":17,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"117","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"117","data-real-column":"11","data-injected-source":"enter-next",
                  children:[
                    (0,a.jsx)("p",{
                      "data-source-location":"src/components/app/app-shell.tsx:118:13","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":118,"columnNumber":13,"endLine":118,"endColumn":69,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":118,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"118","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"118","data-real-column":"13","data-injected-source":"enter-next",
                      className:"text-[17px] font-bold leading-none",
                      children:"有班"
                    }),
                    (0,a.jsx)("p",{
                      "data-source-location":"src/components/app/app-shell.tsx:119:13","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":119,"columnNumber":13,"endLine":119,"endColumn":111,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":119,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"119","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"119","data-real-column":"13","data-injected-source":"enter-next",
                      className:"mt-1 font-mono text-[9px] uppercase tracking-[0.22em] text-ink/65",
                      children:"YOUBAN · 打工找班"
                    })
                  ]
                })
              ]
            }),
            (0,a.jsxs)("p",{
              "data-source-location":"src/components/app/app-shell.tsx:122:9","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":122,"columnNumber":9,"endLine":126,"endColumn":13,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":122,"column":11}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"122","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"122","data-real-column":"9","data-injected-source":"enter-next",
              className:"mt-5 text-[13px] leading-relaxed text-ink/60",
              children:[
                "今天有空，就有班。",
                (0,a.jsx)("br",{
                  "data-source-location":"src/components/app/app-shell.tsx:124:11","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":124,"columnNumber":11,"endLine":124,"endColumn":17,"elementType":"br","tagName":"br","attributes":[],"hasChildren":false,"parentElement":"p"}',"data-element-type":"br","data-line-number":"124","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"124","data-real-column":"11","data-injected-source":"enter-next"
                }),
                "從找班到領薪，一個流程走完。"
              ]
            }),
            (0,a.jsxs)("div",{
              "data-source-location":"src/components/app/app-shell.tsx:127:9","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":127,"columnNumber":9,"endLine":132,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":127,"column":13}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"127","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"127","data-real-column":"9","data-injected-source":"enter-next",
              className:"mt-4 flex items-center gap-2",
              children:[
                (0,a.jsx)(c.R,{
                  "data-source-location":"src/components/app/app-shell.tsx:128:11","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":128,"columnNumber":11,"endLine":128,"endColumn":39,"elementType":"DemoBadge","tagName":"demobadge","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"DemoBadge","data-line-number":"128","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"128","data-real-column":"11","data-injected-source":"enter-next",
                  children:"可操作原型"
                }),
                (0,a.jsxs)("span",{
                  "data-source-location":"src/components/app/app-shell.tsx:129:11","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":129,"columnNumber":11,"endLine":131,"endColumn":18,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":129,"column":16}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"129","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"129","data-real-column":"11","data-injected-source":"enter-next",
                  className:"text-[10px] text-ink/60",
                  children:[e.shifts.filter(e=>"cancelled"!==e.status).length," 個示範班次"]
                })
              ]
            }),
            (0,a.jsxs)("div",{
              "data-source-location":"src/components/app/app-shell.tsx:133:9","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":133,"columnNumber":9,"endLine":152,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":133,"column":13}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"133","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"133","data-real-column":"9","data-injected-source":"enter-next",
              className:"mt-8 space-y-1",
              children:[
                (0,a.jsx)("p",{
                  "data-source-location":"src/components/app/app-shell.tsx:134:11","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":134,"columnNumber":11,"endLine":134,"endColumn":100,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":134,"column":13}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"134","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"134","data-real-column":"11","data-injected-source":"enter-next",
                  className:"mb-2 font-mono text-[9px] uppercase tracking-[0.18em] text-ink/60",
                  children:"直接前往"
                }),
                [
                  {href:"/jobs",label:"找班與職缺詳情"},
                  {href:"/shifts",label:"上工與報到流程"},
                  {href:"/me/wallet",label:"錢包與提領"},
                  {href:"/me/insurance",label:"加保保障中心"},
                  {href:"/employer",label:"商家端後台"},
                  {href:"/disputes",label:"爭議與申訴"}
                ].map(e=>(0,a.jsxs)(n.default,{
                  "data-source-location":"src/components/app/app-shell.tsx:143:13","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":143,"columnNumber":13,"endLine":150,"endColumn":20,"elementType":"Link","tagName":"link","attributes":[{"name":"key","hasValue":true,"line":144,"column":14},{"name":"href","hasValue":true,"line":145,"column":14},{"name":"className","hasValue":true,"line":146,"column":14}],"hasChildren":true,"parentElement":null}',"data-element-type":"Link","data-line-number":"143","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"143","data-real-column":"13","data-injected-source":"enter-next",
                  href:e.href,
                  className:"group flex items-center justify-between rounded-xl px-2 py-1.5 text-[12.5px] text-ink/70 transition hover:bg-ink/5 hover:text-ink",
                  children:[
                    e.label,
                    (0,a.jsx)(s.t,{
                      "data-source-location":"src/components/app/app-shell.tsx:149:15","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":149,"columnNumber":15,"endLine":149,"endColumn":105,"elementType":"RiArrowRightUpLine","tagName":"riarrowrightupline","attributes":[{"name":"size","hasValue":true,"line":149,"column":34},{"name":"className","hasValue":true,"line":149,"column":44}],"hasChildren":false,"parentElement":"Link"}',"data-element-type":"RiArrowRightUpLine","data-line-number":"149","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"149","data-real-column":"15","data-injected-source":"enter-next",
                      size:14,
                      className:"opacity-30 transition group-hover:opacity-100"
                    })
                  ]
                },e.href))
              ]
            })
          ]
        }),
        (0,a.jsx)("div",{
          "data-source-location":"src/components/app/app-shell.tsx:154:7","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":154,"columnNumber":7,"endLine":156,"endColumn":13,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":154,"column":11}],"hasChildren":true,"parentElement":"aside"}',"data-element-type":"div","data-line-number":"154","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"154","data-real-column":"7","data-injected-source":"enter-next",
          className:"rounded-2xl border border-dashed border-ink/[0.15] p-3 text-[10.5px] leading-relaxed text-ink/[0.45]",
          children:"職缺、店家與評價皆為虛構示範資料。簡訊驗證、提領、加保送件與 QR 驗證以模擬呈現，不會送出真實資料。"
        })
      ]
    })
  }
  function u(){
    return(0,a.jsxs)("aside",{
      "data-source-location":"src/components/app/app-shell.tsx:163:5","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":163,"columnNumber":5,"endLine":188,"endColumn":13,"elementType":"aside","tagName":"aside","attributes":[{"name":"className","hasValue":true,"line":163,"column":11}],"hasChildren":true,"parentElement":null}',"data-element-type":"aside","data-line-number":"163","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"163","data-real-column":"5","data-injected-source":"enter-next",
      className:"hidden w-[232px] shrink-0 flex-col justify-center gap-4 py-8 xl:flex",
      children:[
        (0,a.jsxs)("div",{
          "data-source-location":"src/components/app/app-shell.tsx:164:7","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":164,"columnNumber":7,"endLine":184,"endColumn":13,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":164,"column":11}],"hasChildren":true,"parentElement":"aside"}',"data-element-type":"div","data-line-number":"164","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"164","data-real-column":"7","data-injected-source":"enter-next",
          className:"rounded-[24px] bg-card/70 p-4 ink-line",
          children:[
            (0,a.jsx)("p",{
              "data-source-location":"src/components/app/app-shell.tsx:165:9","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":165,"columnNumber":9,"endLine":165,"endColumn":93,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":165,"column":11}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"165","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"165","data-real-column":"9","data-injected-source":"enter-next",
              className:"font-mono text-[9px] uppercase tracking-[0.18em] text-ink/60",
              children:"操作提示"
            }),
            (0,a.jsxs)("ul",{
              "data-source-location":"src/components/app/app-shell.tsx:166:9","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":166,"columnNumber":9,"endLine":183,"endColumn":14,"elementType":"ul","tagName":"ul","attributes":[{"name":"className","hasValue":true,"line":166,"column":12}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"ul","data-line-number":"166","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"166","data-real-column":"9","data-injected-source":"enter-next",
              className:"mt-3 space-y-3 text-[11.5px] leading-relaxed text-ink/[0.65]",
              children:[
                (0,a.jsxs)("li",{
                  "data-source-location":"src/components/app/app-shell.tsx:167:11","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":167,"columnNumber":11,"endLine":170,"endColumn":16,"elementType":"li","tagName":"li","attributes":[{"name":"className","hasValue":true,"line":167,"column":14}],"hasChildren":true,"parentElement":"ul"}',"data-element-type":"li","data-line-number":"167","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"167","data-real-column":"11","data-injected-source":"enter-next",
                  className:"flex gap-2",
                  children:[
                    (0,a.jsx)(s.Z,{
                      "data-source-location":"src/components/app/app-shell.tsx:168:13","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":168,"columnNumber":13,"endLine":168,"endColumn":67,"elementType":"RiSearchLine","tagName":"risearchline","attributes":[{"name":"size","hasValue":true,"line":168,"column":26},{"name":"className","hasValue":true,"line":168,"column":36}],"hasChildren":false,"parentElement":"li"}',"data-element-type":"RiSearchLine","data-line-number":"168","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"168","data-real-column":"13","data-injected-source":"enter-next",
                      size:14,
                      className:"mt-0.5 shrink-0"
                    }),
                    "在找班頁試篩選、收藏與排序，點卡片看完整職缺。"
                  ]
                }),
                (0,a.jsxs)("li",{
                  "data-source-location":"src/components/app/app-shell.tsx:171:11","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":171,"columnNumber":11,"endLine":174,"endColumn":16,"elementType":"li","tagName":"li","attributes":[{"name":"className","hasValue":true,"line":171,"column":14}],"hasChildren":true,"parentElement":"ul"}',"data-element-type":"li","data-line-number":"171","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"171","data-real-column":"11","data-injected-source":"enter-next",
                  className:"flex gap-2",
                  children:[
                    (0,a.jsx)(s.L,{
                      "data-source-location":"src/components/app/app-shell.tsx:172:13","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":172,"columnNumber":13,"endLine":172,"endColumn":74,"elementType":"RiCalendarCheckLine","tagName":"ricalendarcheckline","attributes":[{"name":"size","hasValue":true,"line":172,"column":33},{"name":"className","hasValue":true,"line":172,"column":43}],"hasChildren":false,"parentElement":"li"}',"data-element-type":"RiCalendarCheckLine","data-line-number":"172","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"172","data-real-column":"13","data-injected-source":"enter-next",
                      size:14,
                      className:"mt-0.5 shrink-0"
                    }),
                    "上工頁可模擬 QR 報到、下工與雙方確認工時。"
                  ]
                }),
                (0,a.jsxs)("li",{
                  "data-source-location":"src/components/app/app-shell.tsx:175:11","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":175,"columnNumber":11,"endLine":178,"endColumn":16,"elementType":"li","tagName":"li","attributes":[{"name":"className","hasValue":true,"line":175,"column":14}],"hasChildren":true,"parentElement":"ul"}',"data-element-type":"li","data-line-number":"175","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"175","data-real-column":"11","data-injected-source":"enter-next",
                  className:"flex gap-2",
                  children:[
                    (0,a.jsx)(s.I,{
                      "data-source-location":"src/components/app/app-shell.tsx:176:13","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":176,"columnNumber":13,"endLine":176,"endColumn":67,"elementType":"RiStore3Line","tagName":"ristore3line","attributes":[{"name":"size","hasValue":true,"line":176,"column":26},{"name":"className","hasValue":true,"line":176,"column":36}],"hasChildren":false,"parentElement":"li"}',"data-element-type":"RiStore3Line","data-line-number":"176","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"176","data-real-column":"13","data-injected-source":"enter-next",
                      size:14,
                      className:"mt-0.5 shrink-0"
                    }),
                    "商家端確認工時後，回到上工頁會看到薪資轉為可提領。"
                  ]
                }),
                (0,a.jsxs)("li",{
                  "data-source-location":"src/components/app/app-shell.tsx:179:11","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":179,"columnNumber":11,"endLine":182,"endColumn":16,"elementType":"li","tagName":"li","attributes":[{"name":"className","hasValue":true,"line":179,"column":14}],"hasChildren":true,"parentElement":"ul"}',"data-element-type":"li","data-line-number":"179","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"179","data-real-column":"11","data-injected-source":"enter-next",
                  className:"flex gap-2",
                  children:[
                    (0,a.jsx)(s.z,{
                      "data-source-location":"src/components/app/app-shell.tsx:180:13","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":180,"columnNumber":13,"endLine":180,"endColumn":72,"elementType":"RiShieldCheckLine","tagName":"rishieldcheckline","attributes":[{"name":"size","hasValue":true,"line":180,"column":31},{"name":"className","hasValue":true,"line":180,"column":41}],"hasChildren":false,"parentElement":"li"}',"data-element-type":"RiShieldCheckLine","data-line-number":"180","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"180","data-real-column":"13","data-injected-source":"enter-next",
                      size:14,
                      className:"mt-0.5 shrink-0"
                    }),
                    "爭議申訴頁可看到平台如何比對 QR、時間與訊息紀錄。"
                  ]
                })
              ]
            })
          ]
        }),
        (0,a.jsx)("p",{
          "data-source-location":"src/components/app/app-shell.tsx:185:7","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":185,"columnNumber":7,"endLine":187,"endColumn":11,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":185,"column":9}],"hasChildren":true,"parentElement":"aside"}',"data-element-type":"p","data-line-number":"185","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"185","data-real-column":"7","data-injected-source":"enter-next",
          className:"px-1 text-[10px] leading-relaxed text-ink/[0.35]",
          children:"資料存在這台裝置的瀏覽器。可到「我的 → 隱私與安全」重設示範資料。"
        })
      ]
    })
  }
  e.s([
    "AppShell",
    0,
    function({children:e}){
      let n=(0,t.usePathname)(),s=i.some(e=>n===e.href||n.startsWith(`${e.href}/`));
      return(0,a.jsxs)("div",{
        "data-source-location":"src/components/app/app-shell.tsx:197:5","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":197,"columnNumber":5,"endLine":207,"endColumn":11,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":197,"column":9}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"197","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"197","data-real-column":"5","data-injected-source":"enter-next",
        className:"paper-grid flex min-h-[100dvh] w-full justify-center gap-8 bg-[#E8E2D4] md:px-8 md:py-6",
        children:[
          (0,a.jsx)(o,{
            "data-source-location":"src/components/app/app-shell.tsx:198:7","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":198,"columnNumber":7,"endLine":198,"endColumn":22,"elementType":"DesktopRail","tagName":"desktoprail","attributes":[],"hasChildren":false,"parentElement":"div"}',"data-element-type":"DesktopRail","data-line-number":"198","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"198","data-real-column":"7","data-injected-source":"enter-next"
          }),
          (0,a.jsxs)("div",{
            "data-source-location":"src/components/app/app-shell.tsx:199:7","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":199,"columnNumber":7,"endLine":205,"endColumn":13,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":199,"column":11}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"199","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"199","data-real-column":"7","data-injected-source":"enter-next",
            className:"relative mx-auto flex h-[100dvh] w-full flex-col overflow-hidden bg-background md:h-[848px] md:w-[402px] md:shrink-0 md:rounded-[46px] md:border-[9px] md:border-ink md:shadow-[0_40px_90px_-24px_rgba(20,20,15,0.5)]",
            children:[
              (0,a.jsx)(m,{
                "data-source-location":"src/components/app/app-shell.tsx:200:9","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":200,"columnNumber":9,"endLine":200,"endColumn":22,"elementType":"StatusBar","tagName":"statusbar","attributes":[],"hasChildren":false,"parentElement":"div"}',"data-element-type":"StatusBar","data-line-number":"200","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"200","data-real-column":"9","data-injected-source":"enter-next"
              }),
              (0,a.jsx)("main",{
                "data-source-location":"src/components/app/app-shell.tsx:201:9","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":201,"columnNumber":9,"endLine":203,"endColumn":16,"elementType":"main","tagName":"main","attributes":[{"name":"id","hasValue":true,"line":201,"column":14},{"name":"className","hasValue":true,"line":201,"column":24}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"main","data-line-number":"201","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"201","data-real-column":"9","data-injected-source":"enter-next",
                id:"main",
                className:"flex min-h-0 flex-1 flex-col overflow-y-auto px-5 pb-6 no-scrollbar",
                children:e
              }),
              s?(0,a.jsx)(p,{
                "data-source-location":"src/components/app/app-shell.tsx:204:21","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":204,"columnNumber":21,"endLine":204,"endColumn":31,"elementType":"TabBar","tagName":"tabbar","attributes":[],"hasChildren":false,"parentElement":null}',"data-element-type":"TabBar","data-line-number":"204","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"204","data-real-column":"21","data-injected-source":"enter-next"
              }):null
            ]
          }),
          (0,a.jsx)(u,{
            "data-source-location":"src/components/app/app-shell.tsx:206:7","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":206,"columnNumber":7,"endLine":206,"endColumn":23,"elementType":"DesktopHints","tagName":"desktophints","attributes":[],"hasChildren":false,"parentElement":"div"}',"data-element-type":"DesktopHints","data-line-number":"206","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"206","data-real-column":"7","data-injected-source":"enter-next"
          })
        ]
      })
    },
    "BareShell",
    0,
    function({children:e}){
      return(0,a.jsx)("div",{
        "data-source-location":"src/components/app/app-shell.tsx:214:5","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":214,"columnNumber":5,"endLine":221,"endColumn":11,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":214,"column":9}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"214","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"214","data-real-column":"5","data-injected-source":"enter-next",
        className:"paper-grid flex min-h-[100dvh] w-full items-center justify-center bg-[#E8E2D4] md:px-8 md:py-6",
        children:(0,a.jsxs)("div",{
          "data-source-location":"src/components/app/app-shell.tsx:215:7","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":215,"columnNumber":7,"endLine":220,"endColumn":13,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":215,"column":11}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"215","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"215","data-real-column":"7","data-injected-source":"enter-next",
          className:"relative flex h-[100dvh] w-full flex-col overflow-hidden bg-background md:h-[848px] md:w-[402px] md:rounded-[46px] md:border-[9px] md:border-ink md:shadow-[0_40px_90px_-24px_rgba(20,20,15,0.5)]",
          children:[
            (0,a.jsx)(m,{
              "data-source-location":"src/components/app/app-shell.tsx:216:9","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":216,"columnNumber":9,"endLine":216,"endColumn":22,"elementType":"StatusBar","tagName":"statusbar","attributes":[],"hasChildren":false,"parentElement":"div"}',"data-element-type":"StatusBar","data-line-number":"216","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"216","data-real-column":"9","data-injected-source":"enter-next"
            }),
            (0,a.jsx)("main",{
              "data-source-location":"src/components/app/app-shell.tsx:217:9","data-source-stack":'{"fileName":"src/components/app/app-shell.tsx","lineNumber":217,"columnNumber":9,"endLine":219,"endColumn":16,"elementType":"main","tagName":"main","attributes":[{"name":"id","hasValue":true,"line":217,"column":14},{"name":"className","hasValue":true,"line":217,"column":24}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"main","data-line-number":"217","data-real-file":"src/components/app/app-shell.tsx","data-real-line":"217","data-real-column":"9","data-injected-source":"enter-next",
              id:"main",
              className:"flex min-h-0 flex-1 flex-col overflow-y-auto px-5 pb-6 no-scrollbar",
              children:e
            })
          ]
        })
      })
    }
  ])
};
