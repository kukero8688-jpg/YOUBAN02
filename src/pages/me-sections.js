// Compiled module from src/components/app/screens/me-section-screen.tsx.
export default e=>{
  "use strict";
  var n=e.i(50629),a=e.i(83331),t=e.i(96364),s=e.i(40635),c=e.i(25778),r=e.i(12694),l=e.i(53864),m=e.i(20013),o=e.i(47221);
  let i={
    wallet:"錢包",
    trust:"信任檔案",
    profile:"個人資料",
    availability:"可上工時段與偏好",
    insurance:"加保／保障中心",
    notifications:"通知設定",
    privacy:"隱私與安全"
  };
  function u(){
    let{state:e,addBank:t,requestPayout:l}=(0,r.useDemo)(),[i,u]=(0,s.useState)(!1),[d,p]=(0,s.useState)(!1),[x,N]=(0,s.useState)("台新銀行"),[b,h]=(0,s.useState)(""),f=e.profile.bank;
    return(0,n.jsxs)(n.Fragment,{
      children:[
        (0,n.jsxs)(m.N,{
          "data-source-location":"src/components/app/screens/me-section-screen.tsx:80:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":80,"columnNumber":7,"endLine":99,"endColumn":14,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":80,"column":12}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"80","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"80","data-real-column":"7","data-injected-source":"enter-next",
          className:"bg-ink px-4 py-4 text-paper",
          children:[
            (0,n.jsxs)("div",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:81:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":81,"columnNumber":9,"endLine":90,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":81,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"81","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"81","data-real-column":"9","data-injected-source":"enter-next",
              className:"flex items-start justify-between",
              children:[
                (0,n.jsxs)("div",{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:82:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":82,"columnNumber":11,"endLine":85,"endColumn":17,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"82","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"82","data-real-column":"11","data-injected-source":"enter-next",
                  children:[
                    (0,n.jsx)("p",{
                      "data-source-location":"src/components/app/screens/me-section-screen.tsx:83:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":83,"columnNumber":13,"endLine":83,"endColumn":102,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":83,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"83","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"83","data-real-column":"13","data-injected-source":"enter-next",
                      className:"font-mono text-[9px] uppercase tracking-[0.16em] text-paper/[0.45]",
                      children:"可提領"
                    }),
                    (0,n.jsx)("p",{
                      "data-source-location":"src/components/app/screens/me-section-screen.tsx:84:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":84,"columnNumber":13,"endLine":84,"endColumn":103,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":84,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"84","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"84","data-real-column":"13","data-injected-source":"enter-next",
                      className:"mt-1 text-[30px] font-bold leading-none",
                      children:(0,m.z)(e.wallet.available)
                    })
                  ]
                }),
                (0,n.jsxs)("div",{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:86:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":86,"columnNumber":11,"endLine":89,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":86,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"86","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"86","data-real-column":"11","data-injected-source":"enter-next",
                  className:"text-right",
                  children:[
                    (0,n.jsx)("p",{
                      "data-source-location":"src/components/app/screens/me-section-screen.tsx:87:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":87,"columnNumber":13,"endLine":87,"endColumn":102,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":87,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"87","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"87","data-real-column":"13","data-injected-source":"enter-next",
                      className:"font-mono text-[9px] uppercase tracking-[0.16em] text-paper/[0.45]",
                      children:"待確認"
                    }),
                    (0,n.jsx)("p",{
                      "data-source-location":"src/components/app/screens/me-section-screen.tsx:88:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":88,"columnNumber":13,"endLine":88,"endColumn":106,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":88,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"88","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"88","data-real-column":"13","data-injected-source":"enter-next",
                      className:"mt-1 text-[16px] font-semibold text-paper/80",
                      children:(0,m.z)(e.wallet.pending)
                    })
                  ]
                })
              ]
            }),
            (0,n.jsxs)("div",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:91:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":91,"columnNumber":9,"endLine":98,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":91,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"91","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"91","data-real-column":"9","data-injected-source":"enter-next",
              className:"mt-4 flex gap-2",
              children:[
                (0,n.jsxs)(m.K,{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:92:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":92,"columnNumber":11,"endLine":94,"endColumn":20,"elementType":"Button","tagName":"button","attributes":[{"name":"className","hasValue":true,"line":92,"column":18},{"name":"onClick","hasValue":true,"line":92,"column":37}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"92","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"92","data-real-column":"11","data-injected-source":"enter-next",
                  className:"flex-1",
                  onClick:()=>f?p(!0):u(!0),
                  children:[
                    (0,n.jsx)(c.j,{
                      "data-source-location":"src/components/app/screens/me-section-screen.tsx:93:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":93,"columnNumber":13,"endLine":93,"endColumn":50,"elementType":"RiMoneyDollarCircleLine","tagName":"rimoneydollarcircleline","attributes":[{"name":"size","hasValue":true,"line":93,"column":37}],"hasChildren":false,"parentElement":"Button"}',"data-element-type":"RiMoneyDollarCircleLine","data-line-number":"93","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"93","data-real-column":"13","data-injected-source":"enter-next",
                      size:16
                    }),
                    " 提領"
                  ]
                }),
                (0,n.jsxs)(m.K,{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:95:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":95,"columnNumber":11,"endLine":97,"endColumn":20,"elementType":"Button","tagName":"button","attributes":[{"name":"variant","hasValue":true,"line":95,"column":18},{"name":"className","hasValue":true,"line":95,"column":36},{"name":"onClick","hasValue":true,"line":95,"column":100}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"95","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"95","data-real-column":"11","data-injected-source":"enter-next",
                  variant:"outline",
                  className:"flex-1 border-paper/25 text-paper hover:bg-paper/10",
                  onClick:()=>u(!0),
                  children:[
                    (0,n.jsx)(c.e,{
                      "data-source-location":"src/components/app/screens/me-section-screen.tsx:96:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":96,"columnNumber":13,"endLine":96,"endColumn":41,"elementType":"RiBankCardLine","tagName":"ribankcardline","attributes":[{"name":"size","hasValue":true,"line":96,"column":28}],"hasChildren":false,"parentElement":"Button"}',"data-element-type":"RiBankCardLine","data-line-number":"96","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"96","data-real-column":"13","data-injected-source":"enter-next",
                      size:16
                    }),
                    " 銀行帳戶"
                  ]
                })
              ]
            })
          ]
        }),
        (0,n.jsxs)("div",{
          "data-source-location":"src/components/app/screens/me-section-screen.tsx:101:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":101,"columnNumber":7,"endLine":104,"endColumn":13,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":101,"column":11}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"101","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"101","data-real-column":"7","data-injected-source":"enter-next",
          className:"mt-3 flex items-center gap-2 text-[11px] text-ink/65",
          children:[
            (0,n.jsx)(c.e,{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:102:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":102,"columnNumber":9,"endLine":102,"endColumn":37,"elementType":"RiBankCardLine","tagName":"ribankcardline","attributes":[{"name":"size","hasValue":true,"line":102,"column":24}],"hasChildren":false,"parentElement":"div"}',"data-element-type":"RiBankCardLine","data-line-number":"102","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"102","data-real-column":"9","data-injected-source":"enter-next",
              size:13
            }),
            f?`${f.bank} \xb7\xb7\xb7${f.account.slice(-4)} \xb7 已綁定`:"尚未設定銀行帳戶，首次提領前需填寫"
          ]
        }),
        (0,n.jsx)("h2",{
          "data-source-location":"src/components/app/screens/me-section-screen.tsx:106:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":106,"columnNumber":7,"endLine":106,"endColumn":64,"elementType":"h2","tagName":"h2","attributes":[{"name":"className","hasValue":true,"line":106,"column":10}],"hasChildren":true,"parentElement":null}',"data-element-type":"h2","data-line-number":"106","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"106","data-real-column":"7","data-injected-source":"enter-next",
          className:"mb-2 mt-5 text-[15px] font-bold",
          children:"交易紀錄"
        }),
        (0,n.jsx)(m.N,{
          "data-source-location":"src/components/app/screens/me-section-screen.tsx:107:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":107,"columnNumber":7,"endLine":125,"endColumn":14,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":107,"column":12}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"107","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"107","data-real-column":"7","data-injected-source":"enter-next",
          className:"divide-y divide-ink/[0.08] px-4 py-1",
          children:e.wallet.entries.map(e=>(0,n.jsxs)("div",{
            "data-source-location":"src/components/app/screens/me-section-screen.tsx:109:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":109,"columnNumber":11,"endLine":123,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"key","hasValue":true,"line":109,"column":15},{"name":"className","hasValue":true,"line":109,"column":30}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"109","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"109","data-real-column":"11","data-injected-source":"enter-next",
            className:"flex items-start justify-between gap-3 py-3",
            children:[
              (0,n.jsxs)("div",{
                "data-source-location":"src/components/app/screens/me-section-screen.tsx:110:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":110,"columnNumber":13,"endLine":113,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":110,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"110","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"110","data-real-column":"13","data-injected-source":"enter-next",
                className:"min-w-0",
                children:[
                  (0,n.jsx)("p",{
                    "data-source-location":"src/components/app/screens/me-section-screen.tsx:111:15","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":111,"columnNumber":15,"endLine":111,"endColumn":82,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":111,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"111","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"111","data-real-column":"15","data-injected-source":"enter-next",
                    className:"truncate text-[12.5px] font-medium",
                    children:e.label
                  }),
                  (0,n.jsxs)("p",{
                    "data-source-location":"src/components/app/screens/me-section-screen.tsx:112:15","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":112,"columnNumber":15,"endLine":112,"endColumn":121,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":112,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"112","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"112","data-real-column":"15","data-injected-source":"enter-next",
                    className:"mt-0.5 text-[10.5px] text-ink/[0.45]",
                    children:[e.date,e.note?` \xb7 ${e.note}`:""]
                  })
                ]
              }),
              (0,n.jsxs)("div",{
                "data-source-location":"src/components/app/screens/me-section-screen.tsx:114:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":114,"columnNumber":13,"endLine":122,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":114,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"114","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"114","data-real-column":"13","data-injected-source":"enter-next",
                className:"text-right",
                children:[
                  (0,n.jsx)("p",{
                    "data-source-location":"src/components/app/screens/me-section-screen.tsx:115:15","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":115,"columnNumber":15,"endLine":115,"endColumn":81,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":115,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"115","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"115","data-real-column":"15","data-injected-source":"enter-next",
                    className:"text-[13px] font-semibold",
                    children:(0,m.z)(e.amount)
                  }),
                  (0,n.jsx)(m.Z,{
                    "data-source-location":"src/components/app/screens/me-section-screen.tsx:116:15","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":116,"columnNumber":15,"endLine":121,"endColumn":22,"elementType":"Pill","tagName":"pill","attributes":[{"name":"tone","hasValue":true,"line":117,"column":16},{"name":"className","hasValue":true,"line":118,"column":16}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Pill","data-line-number":"116","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"116","data-real-column":"15","data-injected-source":"enter-next",
                    tone:"available"===e.status?"lime":"disputed"===e.status?"flame":"paid"===e.status?"muted":"outline",
                    className:"mt-1",
                    children:"available"===e.status?"可提領":"disputed"===e.status?"爭議中":"paid"===e.status?"已入帳":"待確認"
                  })
                ]
              })
            ]
          },e.id))
        }),
        (0,n.jsx)("h2",{
          "data-source-location":"src/components/app/screens/me-section-screen.tsx:127:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":127,"columnNumber":7,"endLine":127,"endColumn":64,"elementType":"h2","tagName":"h2","attributes":[{"name":"className","hasValue":true,"line":127,"column":10}],"hasChildren":true,"parentElement":null}',"data-element-type":"h2","data-line-number":"127","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"127","data-real-column":"7","data-injected-source":"enter-next",
          className:"mb-2 mt-5 text-[15px] font-bold",
          children:"薪資明細"
        }),
        (0,n.jsx)(m.N,{
          "data-source-location":"src/components/app/screens/me-section-screen.tsx:128:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":128,"columnNumber":7,"endLine":143,"endColumn":14,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":128,"column":12}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"128","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"128","data-real-column":"7","data-injected-source":"enter-next",
          className:"divide-y divide-ink/[0.08] px-4 py-1",
          children:e.shifts.filter(e=>"cancelled"!==e.status).map(e=>(0,n.jsxs)(a.default,{
            "data-source-location":"src/components/app/screens/me-section-screen.tsx:132:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":132,"columnNumber":13,"endLine":141,"endColumn":20,"elementType":"Link","tagName":"link","attributes":[{"name":"key","hasValue":true,"line":132,"column":18},{"name":"href","hasValue":true,"line":132,"column":33},{"name":"className","hasValue":true,"line":132,"column":62}],"hasChildren":true,"parentElement":null}',"data-element-type":"Link","data-line-number":"132","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"132","data-real-column":"13","data-injected-source":"enter-next",
            href:`/shifts/${e.id}`,
            className:"flex items-center gap-3 py-3",
            children:[
              (0,n.jsx)("span",{
                "data-source-location":"src/components/app/screens/me-section-screen.tsx:133:15","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":133,"columnNumber":15,"endLine":135,"endColumn":22,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":133,"column":20}],"hasChildren":true,"parentElement":"Link"}',"data-element-type":"span","data-line-number":"133","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"133","data-real-column":"15","data-injected-source":"enter-next",
                className:"flex size-8 items-center justify-center rounded-full bg-secondary",
                children:(0,n.jsx)(c.Q,{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:134:17","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":134,"columnNumber":17,"endLine":134,"endColumn":46,"elementType":"RiFileList3Line","tagName":"rifilelist3line","attributes":[{"name":"size","hasValue":true,"line":134,"column":33}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"RiFileList3Line","data-line-number":"134","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"134","data-real-column":"17","data-injected-source":"enter-next",
                  size:14
                })
              }),
              (0,n.jsxs)("div",{
                "data-source-location":"src/components/app/screens/me-section-screen.tsx:136:15","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":136,"columnNumber":15,"endLine":139,"endColumn":21,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":136,"column":19}],"hasChildren":true,"parentElement":"Link"}',"data-element-type":"div","data-line-number":"136","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"136","data-real-column":"15","data-injected-source":"enter-next",
                className:"min-w-0 flex-1",
                children:[
                  (0,n.jsx)("p",{
                    "data-source-location":"src/components/app/screens/me-section-screen.tsx:137:17","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":137,"columnNumber":17,"endLine":137,"endColumn":84,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":137,"column":19}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"137","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"137","data-real-column":"17","data-injected-source":"enter-next",
                    className:"truncate text-[12.5px] font-medium",
                    children:e.title
                  }),
                  (0,n.jsxs)("p",{
                    "data-source-location":"src/components/app/screens/me-section-screen.tsx:138:17","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":138,"columnNumber":17,"endLine":138,"endColumn":126,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":138,"column":19}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"138","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"138","data-real-column":"17","data-injected-source":"enter-next",
                    className:"text-[10.5px] text-ink/[0.45]",
                    children:[e.dateLabel," · ",e.hours," 小時 · ",(0,m.z)(e.rate),"/時"]
                  })
                ]
              }),
              (0,n.jsx)("p",{
                "data-source-location":"src/components/app/screens/me-section-screen.tsx:140:15","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":140,"columnNumber":15,"endLine":140,"endColumn":107,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":140,"column":17}],"hasChildren":true,"parentElement":"Link"}',"data-element-type":"p","data-line-number":"140","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"140","data-real-column":"15","data-injected-source":"enter-next",
                className:"text-[12.5px] font-semibold",
                children:(0,m.z)(Math.round(e.rate*e.hours))
              })
            ]
          },e.id))
        }),
        (0,n.jsx)("p",{
          "data-source-location":"src/components/app/screens/me-section-screen.tsx:145:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":145,"columnNumber":7,"endLine":147,"endColumn":11,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":145,"column":9}],"hasChildren":true,"parentElement":null}',"data-element-type":"p","data-line-number":"145","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"145","data-real-column":"7","data-injected-source":"enter-next",
          className:"mt-3 text-center text-[10px] leading-relaxed text-ink/60",
          children:"提領為示範流程，不會真的匯款，也不會向銀行送出資料。"
        }),
        (0,n.jsxs)(m.j,{
          "data-source-location":"src/components/app/screens/me-section-screen.tsx:149:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":149,"columnNumber":7,"endLine":192,"endColumn":15,"elementType":"Sheet","tagName":"sheet","attributes":[{"name":"open","hasValue":true,"line":150,"column":8},{"name":"onClose","hasValue":true,"line":151,"column":8},{"name":"title","hasValue":true,"line":152,"column":8},{"name":"footer","hasValue":true,"line":153,"column":8}],"hasChildren":true,"parentElement":null}',"data-element-type":"Sheet","data-line-number":"149","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"149","data-real-column":"7","data-injected-source":"enter-next",
          open:i,
          onClose:()=>u(!1),
          title:"銀行帳戶設定",
          footer:(0,n.jsx)(m.K,{
            "data-source-location":"src/components/app/screens/me-section-screen.tsx:154:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":154,"columnNumber":11,"endLine":163,"endColumn":20,"elementType":"Button","tagName":"button","attributes":[{"name":"className","hasValue":true,"line":155,"column":12},{"name":"disabled","hasValue":true,"line":156,"column":12},{"name":"onClick","hasValue":true,"line":157,"column":12}],"hasChildren":true,"parentElement":null}',"data-element-type":"Button","data-line-number":"154","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"154","data-real-column":"11","data-injected-source":"enter-next",
            className:"w-full",
            disabled:b.length<8,
            onClick:()=>{
              t(x,b),u(!1)
            },
            children:"儲存帳戶"
          }),
          children:[
            (0,n.jsx)("p",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:166:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":166,"columnNumber":9,"endLine":166,"endColumn":103,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":166,"column":11}],"hasChildren":true,"parentElement":"Sheet"}',"data-element-type":"p","data-line-number":"166","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"166","data-real-column":"9","data-injected-source":"enter-next",
              className:"text-[11.5px] leading-relaxed text-ink/[0.55]",
              children:"首次提領前需要填寫。示範不會驗證帳戶，也不會儲存真實帳號。"
            }),
            (0,n.jsx)("div",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:167:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":167,"columnNumber":9,"endLine":181,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":167,"column":13}],"hasChildren":true,"parentElement":"Sheet"}',"data-element-type":"div","data-line-number":"167","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"167","data-real-column":"9","data-injected-source":"enter-next",
              className:"mt-3 flex flex-wrap gap-1.5",
              children:["台新銀行","國泰世華","玉山銀行","中國信託","中華郵政"].map(e=>(0,n.jsx)("button",{
                "data-source-location":"src/components/app/screens/me-section-screen.tsx:169:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":169,"columnNumber":13,"endLine":179,"endColumn":22,"elementType":"button","tagName":"button","attributes":[{"name":"key","hasValue":true,"line":170,"column":14},{"name":"type","hasValue":true,"line":171,"column":14},{"name":"onClick","hasValue":true,"line":172,"column":14},{"name":"className","hasValue":true,"line":173,"column":14}],"hasChildren":true,"parentElement":null}',"data-element-type":"button","data-line-number":"169","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"169","data-real-column":"13","data-injected-source":"enter-next",
                type:"button",
                onClick:()=>N(e),
                className:(0,o.f)("rounded-full border px-3 py-1.5 text-[12px]",x===e?"border-ink bg-lime font-medium":"border-ink/[0.15]"),
                children:e
              },e))
            }),
            (0,n.jsxs)("label",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:182:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":182,"columnNumber":9,"endLine":191,"endColumn":17,"elementType":"label","tagName":"label","attributes":[{"name":"className","hasValue":true,"line":182,"column":15}],"hasChildren":true,"parentElement":"Sheet"}',"data-element-type":"label","data-line-number":"182","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"182","data-real-column":"9","data-injected-source":"enter-next",
              className:"mt-3 block",
              children:[
                (0,n.jsx)("span",{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:183:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":183,"columnNumber":11,"endLine":183,"endColumn":85,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":183,"column":16}],"hasChildren":true,"parentElement":"label"}',"data-element-type":"span","data-line-number":"183","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"183","data-real-column":"11","data-injected-source":"enter-next",
                  className:"text-[11.5px] text-ink/[0.55]",
                  children:"帳號（示範可填 1234567890）"
                }),
                (0,n.jsx)("input",{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:184:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":184,"columnNumber":11,"endLine":190,"endColumn":13,"elementType":"input","tagName":"input","attributes":[{"name":"value","hasValue":true,"line":185,"column":12},{"name":"onChange","hasValue":true,"line":186,"column":12},{"name":"inputMode","hasValue":true,"line":187,"column":12},{"name":"placeholder","hasValue":true,"line":188,"column":12},{"name":"className","hasValue":true,"line":189,"column":12}],"hasChildren":false,"parentElement":"label"}',"data-element-type":"input","data-line-number":"184","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"184","data-real-column":"11","data-injected-source":"enter-next",
                  value:b,
                  onChange:e=>h(e.target.value.replace(/\D/g,"")),
                  inputMode:"numeric",
                  placeholder:"請輸入帳號",
                  className:"mt-1.5 h-11 w-full rounded-2xl border border-ink/[0.15] bg-card px-3.5 font-mono text-[13px] outline-none"
                })
              ]
            })
          ]
        }),
        (0,n.jsx)(m.j,{
          "data-source-location":"src/components/app/screens/me-section-screen.tsx:194:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":194,"columnNumber":7,"endLine":214,"endColumn":15,"elementType":"Sheet","tagName":"sheet","attributes":[{"name":"open","hasValue":true,"line":195,"column":8},{"name":"onClose","hasValue":true,"line":196,"column":8},{"name":"title","hasValue":true,"line":197,"column":8},{"name":"footer","hasValue":true,"line":198,"column":8}],"hasChildren":true,"parentElement":null}',"data-element-type":"Sheet","data-line-number":"194","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"194","data-real-column":"7","data-injected-source":"enter-next",
          open:d,
          onClose:()=>p(!1),
          title:"提領薪資",
          footer:(0,n.jsxs)(m.K,{
            "data-source-location":"src/components/app/screens/me-section-screen.tsx:199:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":199,"columnNumber":11,"endLine":207,"endColumn":20,"elementType":"Button","tagName":"button","attributes":[{"name":"className","hasValue":true,"line":200,"column":12},{"name":"onClick","hasValue":true,"line":201,"column":12}],"hasChildren":true,"parentElement":null}',"data-element-type":"Button","data-line-number":"199","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"199","data-real-column":"11","data-injected-source":"enter-next",
            className:"w-full",
            onClick:()=>{
              l(),p(!1)
            },
            children:["確認提領 ",(0,m.z)(e.wallet.available)]
          }),
          children:(0,n.jsxs)("div",{
            "data-source-location":"src/components/app/screens/me-section-screen.tsx:210:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":210,"columnNumber":9,"endLine":213,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":210,"column":13}],"hasChildren":true,"parentElement":"Sheet"}',"data-element-type":"div","data-line-number":"210","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"210","data-real-column":"9","data-injected-source":"enter-next",
            className:"rounded-2xl bg-secondary/70 px-3.5 py-3 text-[12px]",
            children:[
              (0,n.jsxs)("p",{
                "data-source-location":"src/components/app/screens/me-section-screen.tsx:211:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":211,"columnNumber":11,"endLine":211,"endColumn":120,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":211,"column":13}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"211","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"211","data-real-column":"11","data-injected-source":"enter-next",
                className:"font-medium",
                children:[(0,m.z)(e.wallet.available)," 將提領至 ",f?.bank," ···",f?.account.slice(-4)]
              }),
              (0,n.jsx)("p",{
                "data-source-location":"src/components/app/screens/me-section-screen.tsx:212:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":212,"columnNumber":11,"endLine":212,"endColumn":85,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":212,"column":13}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"212","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"212","data-real-column":"11","data-injected-source":"enter-next",
                className:"mt-1 text-[11px] text-ink/[0.55]",
                children:"示範流程：不會真的匯款，紀錄會留在交易明細。"
              })
            ]
          })
        })
      ]
    })
  }
  function d(){
    let{state:e}=(0,r.useDemo)();
    return(0,n.jsxs)(n.Fragment,{
      children:[
        (0,n.jsxs)(m.N,{
          "data-source-location":"src/components/app/screens/me-section-screen.tsx:223:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":223,"columnNumber":7,"endLine":238,"endColumn":14,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":223,"column":12}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"223","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"223","data-real-column":"7","data-injected-source":"enter-next",
          className:"p-4",
          children:[
            (0,n.jsxs)("div",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:224:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":224,"columnNumber":9,"endLine":232,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":224,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"224","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"224","data-real-column":"9","data-injected-source":"enter-next",
              className:"flex items-center justify-between",
              children:[
                (0,n.jsxs)("div",{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:225:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":225,"columnNumber":11,"endLine":228,"endColumn":17,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"225","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"225","data-real-column":"11","data-injected-source":"enter-next",
                  children:[
                    (0,n.jsx)("p",{
                      "data-source-location":"src/components/app/screens/me-section-screen.tsx:226:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":226,"columnNumber":13,"endLine":226,"endColumn":62,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":226,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"226","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"226","data-real-column":"13","data-injected-source":"enter-next",
                      className:"text-[13px] font-bold",
                      children:"可驗證的上工紀錄"
                    }),
                    (0,n.jsx)("p",{
                      "data-source-location":"src/components/app/screens/me-section-screen.tsx:227:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":227,"columnNumber":13,"endLine":227,"endColumn":71,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":227,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"227","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"227","data-real-column":"13","data-injected-source":"enter-next",
                      className:"mt-1 text-[11px] text-ink/65",
                      children:"不設單一黑箱能力分數"
                    })
                  ]
                }),
                (0,n.jsx)("span",{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:229:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":229,"columnNumber":11,"endLine":231,"endColumn":18,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":229,"column":16}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"229","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"229","data-real-column":"11","data-injected-source":"enter-next",
                  className:"flex size-11 items-center justify-center rounded-full bg-lime",
                  children:(0,n.jsx)(c.z,{
                    "data-source-location":"src/components/app/screens/me-section-screen.tsx:230:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":230,"columnNumber":13,"endLine":230,"endColumn":44,"elementType":"RiShieldCheckLine","tagName":"rishieldcheckline","attributes":[{"name":"size","hasValue":true,"line":230,"column":31}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"RiShieldCheckLine","data-line-number":"230","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"230","data-real-column":"13","data-injected-source":"enter-next",
                    size:20
                  })
                })
              ]
            }),
            (0,n.jsxs)("div",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:233:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":233,"columnNumber":9,"endLine":237,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":233,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"233","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"233","data-real-column":"9","data-injected-source":"enter-next",
              className:"mt-3 grid grid-cols-3 gap-2",
              children:[
                (0,n.jsx)(m.M,{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:234:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":234,"columnNumber":11,"endLine":234,"endColumn":69,"elementType":"Stat","tagName":"stat","attributes":[{"name":"label","hasValue":true,"line":234,"column":16},{"name":"value","hasValue":true,"line":234,"column":29}],"hasChildren":false,"parentElement":"div"}',"data-element-type":"Stat","data-line-number":"234","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"234","data-real-column":"11","data-injected-source":"enter-next",
                  label:"完成班次",
                  value:l.w.completedShifts
                }),
                (0,n.jsx)(m.M,{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:235:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":235,"columnNumber":11,"endLine":235,"endColumn":69,"elementType":"Stat","tagName":"stat","attributes":[{"name":"label","hasValue":true,"line":235,"column":16},{"name":"value","hasValue":true,"line":235,"column":28}],"hasChildren":false,"parentElement":"div"}',"data-element-type":"Stat","data-line-number":"235","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"235","data-real-column":"11","data-injected-source":"enter-next",
                  label:"準時率",
                  value:`${l.w.onTimeRate}%`
                }),
                (0,n.jsx)(m.M,{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:236:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":236,"columnNumber":11,"endLine":236,"endColumn":81,"elementType":"Stat","tagName":"stat","attributes":[{"name":"label","hasValue":true,"line":236,"column":16},{"name":"value","hasValue":true,"line":236,"column":29},{"name":"hint","hasValue":true,"line":236,"column":64}],"hasChildren":false,"parentElement":"div"}',"data-element-type":"Stat","data-line-number":"236","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"236","data-real-column":"11","data-injected-source":"enter-next",
                  label:"取消紀錄",
                  value:l.w.cancellations,
                  hint:"皆為早期取消"
                })
              ]
            })
          ]
        }),
        (0,n.jsx)("h2",{
          "data-source-location":"src/components/app/screens/me-section-screen.tsx:240:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":240,"columnNumber":7,"endLine":240,"endColumn":64,"elementType":"h2","tagName":"h2","attributes":[{"name":"className","hasValue":true,"line":240,"column":10}],"hasChildren":true,"parentElement":null}',"data-element-type":"h2","data-line-number":"240","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"240","data-real-column":"7","data-injected-source":"enter-next",
          className:"mb-2 mt-5 text-[15px] font-bold",
          children:"技能徽章"
        }),
        (0,n.jsxs)(m.N,{
          "data-source-location":"src/components/app/screens/me-section-screen.tsx:241:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":241,"columnNumber":7,"endLine":250,"endColumn":14,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":241,"column":12}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"241","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"241","data-real-column":"7","data-injected-source":"enter-next",
          className:"p-4",
          children:[
            (0,n.jsx)("div",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:242:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":242,"columnNumber":9,"endLine":246,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":242,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"242","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"242","data-real-column":"9","data-injected-source":"enter-next",
              className:"flex flex-wrap gap-1.5",
              children:l.w.badges.map(e=>(0,n.jsx)(m.Z,{
                "data-source-location":"src/components/app/screens/me-section-screen.tsx:244:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":244,"columnNumber":13,"endLine":244,"endColumn":56,"elementType":"Pill","tagName":"pill","attributes":[{"name":"key","hasValue":true,"line":244,"column":18},{"name":"tone","hasValue":true,"line":244,"column":30}],"hasChildren":true,"parentElement":null}',"data-element-type":"Pill","data-line-number":"244","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"244","data-real-column":"13","data-injected-source":"enter-next",
                tone:"ink",
                children:e
              },e))
            }),
            (0,n.jsx)("p",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:247:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":247,"columnNumber":9,"endLine":249,"endColumn":13,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":247,"column":11}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"247","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"247","data-real-column":"9","data-injected-source":"enter-next",
              className:"mt-2 text-[11px] leading-relaxed text-ink/65",
              children:"徽章由完成的班次與店家回饋累積，會在應徵時提供給店家參考。"
            })
          ]
        }),
        (0,n.jsx)("h2",{
          "data-source-location":"src/components/app/screens/me-section-screen.tsx:252:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":252,"columnNumber":7,"endLine":252,"endColumn":65,"elementType":"h2","tagName":"h2","attributes":[{"name":"className","hasValue":true,"line":252,"column":10}],"hasChildren":true,"parentElement":null}',"data-element-type":"h2","data-line-number":"252","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"252","data-real-column":"7","data-injected-source":"enter-next",
          className:"mb-2 mt-5 text-[15px] font-bold",
          children:"回任與評價"
        }),
        (0,n.jsxs)(m.N,{
          "data-source-location":"src/components/app/screens/me-section-screen.tsx:253:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":253,"columnNumber":7,"endLine":275,"endColumn":14,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":253,"column":12}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"253","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"253","data-real-column":"7","data-injected-source":"enter-next",
          className:"divide-y divide-ink/[0.08] px-4 py-1",
          children:[
            (0,n.jsxs)("div",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:254:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":254,"columnNumber":9,"endLine":260,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":254,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"254","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"254","data-real-column":"9","data-injected-source":"enter-next",
              className:"flex items-center justify-between py-3",
              children:[
                (0,n.jsxs)("div",{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:255:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":255,"columnNumber":11,"endLine":258,"endColumn":17,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"255","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"255","data-real-column":"11","data-injected-source":"enter-next",
                  children:[
                    (0,n.jsx)("p",{
                      "data-source-location":"src/components/app/screens/me-section-screen.tsx:256:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":256,"columnNumber":13,"endLine":256,"endColumn":64,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":256,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"256","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"256","data-real-column":"13","data-injected-source":"enter-next",
                      className:"text-[12.5px] font-medium",
                      children:"再次邀請紀錄"
                    }),
                    (0,n.jsx)("p",{
                      "data-source-location":"src/components/app/screens/me-section-screen.tsx:257:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":257,"columnNumber":13,"endLine":257,"endColumn":86,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":257,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"257","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"257","data-real-column":"13","data-injected-source":"enter-next",
                      className:"mt-0.5 text-[10.5px] text-ink/[0.45]",
                      children:"好初食堂 3 次、快遞盒子 2 次"
                    })
                  ]
                }),
                (0,n.jsx)("p",{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:259:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":259,"columnNumber":11,"endLine":259,"endColumn":78,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":259,"column":13}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"259","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"259","data-real-column":"11","data-injected-source":"enter-next",
                  className:"text-[15px] font-bold",
                  children:l.w.repeatHires
                })
              ]
            }),
            (0,n.jsxs)("div",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:261:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":261,"columnNumber":9,"endLine":267,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":261,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"261","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"261","data-real-column":"9","data-injected-source":"enter-next",
              className:"flex items-center justify-between py-3",
              children:[
                (0,n.jsxs)("div",{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:262:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":262,"columnNumber":11,"endLine":265,"endColumn":17,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"262","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"262","data-real-column":"11","data-injected-source":"enter-next",
                  children:[
                    (0,n.jsx)("p",{
                      "data-source-location":"src/components/app/screens/me-section-screen.tsx:263:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":263,"columnNumber":13,"endLine":263,"endColumn":62,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":263,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"263","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"263","data-real-column":"13","data-injected-source":"enter-next",
                      className:"text-[12.5px] font-medium",
                      children:"評價摘要"
                    }),
                    (0,n.jsx)("p",{
                      "data-source-location":"src/components/app/screens/me-section-screen.tsx:264:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":264,"columnNumber":13,"endLine":264,"endColumn":93,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":264,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"264","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"264","data-real-column":"13","data-injected-source":"enter-next",
                      className:"mt-0.5 text-[10.5px] text-ink/[0.45]",
                      children:"準時 5.0 · 熟練 4.6 · 合作 4.8"
                    })
                  ]
                }),
                (0,n.jsx)("p",{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:266:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":266,"columnNumber":11,"endLine":266,"endColumn":73,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":266,"column":13}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"266","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"266","data-real-column":"11","data-injected-source":"enter-next",
                  className:"text-[15px] font-bold",
                  children:l.w.rating
                })
              ]
            }),
            (0,n.jsxs)("div",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:268:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":268,"columnNumber":9,"endLine":274,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":268,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"268","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"268","data-real-column":"9","data-injected-source":"enter-next",
              className:"flex items-center justify-between py-3",
              children:[
                (0,n.jsxs)("div",{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:269:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":269,"columnNumber":11,"endLine":272,"endColumn":17,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"269","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"269","data-real-column":"11","data-injected-source":"enter-next",
                  children:[
                    (0,n.jsx)("p",{
                      "data-source-location":"src/components/app/screens/me-section-screen.tsx:270:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":270,"columnNumber":13,"endLine":270,"endColumn":62,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":270,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"270","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"270","data-real-column":"13","data-injected-source":"enter-next",
                      className:"text-[12.5px] font-medium",
                      children:"早期取消"
                    }),
                    (0,n.jsx)("p",{
                      "data-source-location":"src/components/app/screens/me-section-screen.tsx:271:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":271,"columnNumber":13,"endLine":271,"endColumn":91,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":271,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"271","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"271","data-real-column":"13","data-injected-source":"enter-next",
                      className:"mt-0.5 text-[10.5px] text-ink/[0.45]",
                      children:"11/12 早餐店煎台 · 班前 26 小時"
                    })
                  ]
                }),
                (0,n.jsx)(m.Z,{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:273:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":273,"columnNumber":11,"endLine":273,"endColumn":40,"elementType":"Pill","tagName":"pill","attributes":[{"name":"tone","hasValue":true,"line":273,"column":16}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Pill","data-line-number":"273","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"273","data-real-column":"11","data-injected-source":"enter-next",
                  tone:"muted",
                  children:"不扣分"
                })
              ]
            })
          ]
        }),
        (0,n.jsxs)(m.N,{
          "data-source-location":"src/components/app/screens/me-section-screen.tsx:277:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":277,"columnNumber":7,"endLine":288,"endColumn":14,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":277,"column":12}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"277","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"277","data-real-column":"7","data-injected-source":"enter-next",
          className:"mt-3 p-4",
          children:[
            (0,n.jsx)("p",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:278:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":278,"columnNumber":9,"endLine":278,"endColumn":59,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":278,"column":11}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"278","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"278","data-real-column":"9","data-injected-source":"enter-next",
              className:"text-[12px] font-semibold",
              children:"最近的回饋"
            }),
            (0,n.jsxs)("div",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:279:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":279,"columnNumber":9,"endLine":282,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":279,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"279","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"279","data-real-column":"9","data-injected-source":"enter-next",
              className:"mt-2 space-y-2 text-[11.5px] leading-relaxed text-ink/[0.65]",
              children:[
                (0,n.jsxs)("p",{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:280:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":280,"columnNumber":11,"endLine":280,"endColumn":93,"elementType":"p","tagName":"p","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"280","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"280","data-real-column":"11","data-injected-source":"enter-next",
                  children:[
                    "「上手快，外帶出杯順暢。下次週末班會再邀請你。」",
                    (0,n.jsx)("span",{
                      "data-source-location":"src/components/app/screens/me-section-screen.tsx:280:38","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":280,"columnNumber":38,"endLine":280,"endColumn":89,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":280,"column":43}],"hasChildren":true,"parentElement":"p"}',"data-element-type":"span","data-line-number":"280","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"280","data-real-column":"38","data-injected-source":"enter-next",
                      className:"text-ink/60",
                      children:"— 小島咖啡 · 11/25"
                    })
                  ]
                }),
                (0,n.jsxs)("p",{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:281:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":281,"columnNumber":11,"endLine":281,"endColumn":81,"elementType":"p","tagName":"p","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"281","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"281","data-real-column":"11","data-injected-source":"enter-next",
                  children:[
                    "「動線熟悉，收桌乾淨。」",
                    (0,n.jsx)("span",{
                      "data-source-location":"src/components/app/screens/me-section-screen.tsx:281:26","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":281,"columnNumber":26,"endLine":281,"endColumn":77,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":281,"column":31}],"hasChildren":true,"parentElement":"p"}',"data-element-type":"span","data-line-number":"281","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"281","data-real-column":"26","data-injected-source":"enter-next",
                      className:"text-ink/60",
                      children:"— 好初食堂 · 11/18"
                    })
                  ]
                })
              ]
            }),
            e.shifts.some(e=>"shift-4"===e.id)?(0,n.jsxs)("p",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:284:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":284,"columnNumber":11,"endLine":286,"endColumn":15,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":284,"column":13}],"hasChildren":true,"parentElement":null}',"data-element-type":"p","data-line-number":"284","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"284","data-real-column":"11","data-injected-source":"enter-next",
              className:"mt-2 flex items-center gap-1.5 text-[10.5px] text-flame",
              children:[
                (0,n.jsx)(c.u,{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:285:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":285,"columnNumber":13,"endLine":285,"endColumn":45,"elementType":"RiErrorWarningLine","tagName":"rierrorwarningline","attributes":[{"name":"size","hasValue":true,"line":285,"column":32}],"hasChildren":false,"parentElement":"p"}',"data-element-type":"RiErrorWarningLine","data-line-number":"285","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"285","data-real-column":"13","data-injected-source":"enter-next",
                  size:12
                }),
                " 1 筆工時爭議審核中，不列入評價"
              ]
            }):null
          ]
        })
      ]
    })
  }
  function p(){
    let{state:e,updateProfile:a}=(0,r.useDemo)(),
    [t,c]=(0,s.useState)({
      name:e.profile.name,
      email:e.profile.email,
      emergencyName:e.profile.emergencyName,
      emergencyPhone:e.profile.emergencyPhone,
      birthdate:e.profile.birthdate
    }),[l,i]=(0,s.useState)(!1);
    return(0,n.jsxs)(n.Fragment,{
      children:[
        (0,n.jsxs)(m.N,{
          "data-source-location":"src/components/app/screens/me-section-screen.tsx:306:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":306,"columnNumber":7,"endLine":331,"endColumn":14,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":306,"column":12}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"306","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"306","data-real-column":"7","data-injected-source":"enter-next",
          className:"p-4",
          children:[
            (0,n.jsx)(m.Q,{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:307:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":307,"columnNumber":9,"endLine":307,"endColumn":28,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"Label","data-line-number":"307","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"307","data-real-column":"9","data-injected-source":"enter-next",
              children:"基本資料"
            }),
            (0,n.jsxs)("div",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:308:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":308,"columnNumber":9,"endLine":330,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":308,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"308","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"308","data-real-column":"9","data-injected-source":"enter-next",
              className:"mt-2 space-y-3",
              children:[
                [["姓名","name"],["出生日期","birthdate"],["電子郵件","email"]].map(([e,a])=>(0,n.jsxs)("label",{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:314:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":314,"columnNumber":13,"endLine":324,"endColumn":21,"elementType":"label","tagName":"label","attributes":[{"name":"key","hasValue":true,"line":314,"column":19},{"name":"className","hasValue":true,"line":314,"column":29}],"hasChildren":true,"parentElement":null}',"data-element-type":"label","data-line-number":"314","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"314","data-real-column":"13","data-injected-source":"enter-next",
                  className:"block",
                  children:[
                    (0,n.jsx)("span",{
                      "data-source-location":"src/components/app/screens/me-section-screen.tsx:315:15","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":315,"columnNumber":15,"endLine":315,"endColumn":77,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":315,"column":20}],"hasChildren":true,"parentElement":"label"}',"data-element-type":"span","data-line-number":"315","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"315","data-real-column":"15","data-injected-source":"enter-next",
                      className:"text-[11.5px] text-ink/[0.55]",
                      children:e
                    }),
                    (0,n.jsx)("input",{
                      "data-source-location":"src/components/app/screens/me-section-screen.tsx:316:15","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":316,"columnNumber":15,"endLine":323,"endColumn":17,"elementType":"input","tagName":"input","attributes":[{"name":"value","hasValue":true,"line":317,"column":16},{"name":"onChange","hasValue":true,"line":318,"column":16},{"name":"className","hasValue":true,"line":322,"column":16}],"hasChildren":false,"parentElement":"label"}',"data-element-type":"input","data-line-number":"316","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"316","data-real-column":"15","data-injected-source":"enter-next",
                      value:t[a],
                      onChange:e=>{
                        c({...t,[a]:e.target.value}),i(!1)
                      },
                      className:"mt-1 h-11 w-full rounded-2xl border border-ink/[0.15] bg-card px-3.5 text-[13px] outline-none"
                    })
                  ]
                },a)),
                (0,n.jsxs)("div",{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:326:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":326,"columnNumber":11,"endLine":329,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":326,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"326","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"326","data-real-column":"11","data-injected-source":"enter-next",
                  className:"flex items-center justify-between rounded-2xl bg-secondary/60 px-3.5 py-2.5",
                  children:[
                    (0,n.jsx)("span",{
                      "data-source-location":"src/components/app/screens/me-section-screen.tsx:327:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":327,"columnNumber":13,"endLine":327,"endColumn":56,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":327,"column":18}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"327","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"327","data-real-column":"13","data-injected-source":"enter-next",
                      className:"text-[11.5px]",
                      children:"手機號碼"
                    }),
                    (0,n.jsx)("span",{
                      "data-source-location":"src/components/app/screens/me-section-screen.tsx:328:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":328,"columnNumber":13,"endLine":328,"endColumn":81,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":328,"column":18}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"328","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"328","data-real-column":"13","data-injected-source":"enter-next",
                      className:"font-mono text-[12px]",
                      children:e.profile.phone
                    })
                  ]
                })
              ]
            })
          ]
        }),
        (0,n.jsxs)(m.N,{
          "data-source-location":"src/components/app/screens/me-section-screen.tsx:333:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":333,"columnNumber":7,"endLine":353,"endColumn":14,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":333,"column":12}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"333","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"333","data-real-column":"7","data-injected-source":"enter-next",
          className:"mt-3 p-4",
          children:[
            (0,n.jsx)(m.Q,{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:334:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":334,"columnNumber":9,"endLine":334,"endColumn":29,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"Label","data-line-number":"334","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"334","data-real-column":"9","data-injected-source":"enter-next",
              children:"緊急聯絡人"
            }),
            (0,n.jsxs)("div",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:335:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":335,"columnNumber":9,"endLine":352,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":335,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"335","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"335","data-real-column":"9","data-injected-source":"enter-next",
              className:"mt-2 grid grid-cols-2 gap-2",
              children:[
                (0,n.jsxs)("label",{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:336:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":336,"columnNumber":11,"endLine":343,"endColumn":19,"elementType":"label","tagName":"label","attributes":[{"name":"className","hasValue":true,"line":336,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"label","data-line-number":"336","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"336","data-real-column":"11","data-injected-source":"enter-next",
                  className:"block",
                  children:[
                    (0,n.jsx)("span",{
                      "data-source-location":"src/components/app/screens/me-section-screen.tsx:337:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":337,"columnNumber":13,"endLine":337,"endColumn":70,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":337,"column":18}],"hasChildren":true,"parentElement":"label"}',"data-element-type":"span","data-line-number":"337","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"337","data-real-column":"13","data-injected-source":"enter-next",
                      className:"text-[11.5px] text-ink/[0.55]",
                      children:"姓名"
                    }),
                    (0,n.jsx)("input",{
                      "data-source-location":"src/components/app/screens/me-section-screen.tsx:338:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":338,"columnNumber":13,"endLine":342,"endColumn":15,"elementType":"input","tagName":"input","attributes":[{"name":"value","hasValue":true,"line":339,"column":14},{"name":"onChange","hasValue":true,"line":340,"column":14},{"name":"className","hasValue":true,"line":341,"column":14}],"hasChildren":false,"parentElement":"label"}',"data-element-type":"input","data-line-number":"338","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"338","data-real-column":"13","data-injected-source":"enter-next",
                      value:t.emergencyName,
                      onChange:e=>c({...t,emergencyName:e.target.value}),
                      className:"mt-1 h-11 w-full rounded-2xl border border-ink/[0.15] bg-card px-3 text-[12.5px] outline-none"
                    })
                  ]
                }),
                (0,n.jsxs)("label",{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:344:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":344,"columnNumber":11,"endLine":351,"endColumn":19,"elementType":"label","tagName":"label","attributes":[{"name":"className","hasValue":true,"line":344,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"label","data-line-number":"344","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"344","data-real-column":"11","data-injected-source":"enter-next",
                  className:"block",
                  children:[
                    (0,n.jsx)("span",{
                      "data-source-location":"src/components/app/screens/me-section-screen.tsx:345:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":345,"columnNumber":13,"endLine":345,"endColumn":70,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":345,"column":18}],"hasChildren":true,"parentElement":"label"}',"data-element-type":"span","data-line-number":"345","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"345","data-real-column":"13","data-injected-source":"enter-next",
                      className:"text-[11.5px] text-ink/[0.55]",
                      children:"電話"
                    }),
                    (0,n.jsx)("input",{
                      "data-source-location":"src/components/app/screens/me-section-screen.tsx:346:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":346,"columnNumber":13,"endLine":350,"endColumn":15,"elementType":"input","tagName":"input","attributes":[{"name":"value","hasValue":true,"line":347,"column":14},{"name":"onChange","hasValue":true,"line":348,"column":14},{"name":"className","hasValue":true,"line":349,"column":14}],"hasChildren":false,"parentElement":"label"}',"data-element-type":"input","data-line-number":"346","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"346","data-real-column":"13","data-injected-source":"enter-next",
                      value:t.emergencyPhone,
                      onChange:e=>c({...t,emergencyPhone:e.target.value}),
                      className:"mt-1 h-11 w-full rounded-2xl border border-ink/[0.15] bg-card px-3 font-mono text-[12px] outline-none"
                    })
                  ]
                })
              ]
            })
          ]
        }),
        (0,n.jsxs)(m.N,{
          "data-source-location":"src/components/app/screens/me-section-screen.tsx:355:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":355,"columnNumber":7,"endLine":389,"endColumn":14,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":355,"column":12}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"355","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"355","data-real-column":"7","data-injected-source":"enter-next",
          className:"mt-3 p-4",
          children:[
            (0,n.jsxs)("div",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:356:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":356,"columnNumber":9,"endLine":362,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":356,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"356","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"356","data-real-column":"9","data-injected-source":"enter-next",
              className:"flex items-center justify-between",
              children:[
                (0,n.jsxs)("div",{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:357:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":357,"columnNumber":11,"endLine":360,"endColumn":17,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"357","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"357","data-real-column":"11","data-injected-source":"enter-next",
                  children:[
                    (0,n.jsx)("p",{
                      "data-source-location":"src/components/app/screens/me-section-screen.tsx:358:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":358,"columnNumber":13,"endLine":358,"endColumn":64,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":358,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"358","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"358","data-real-column":"13","data-injected-source":"enter-next",
                      className:"text-[12.5px] font-semibold",
                      children:"身分驗證"
                    }),
                    (0,n.jsx)("p",{
                      "data-source-location":"src/components/app/screens/me-section-screen.tsx:359:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":359,"columnNumber":13,"endLine":359,"endColumn":88,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":359,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"359","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"359","data-real-column":"13","data-injected-source":"enter-next",
                      className:"mt-0.5 text-[10.5px] text-ink/[0.45]",
                      children:"只在錄取、首次上工或首次提領前要求補齊"
                    })
                  ]
                }),
                (0,n.jsx)(m.Z,{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:361:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":361,"columnNumber":11,"endLine":361,"endColumn":60,"elementType":"Pill","tagName":"pill","attributes":[{"name":"tone","hasValue":true,"line":361,"column":16}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Pill","data-line-number":"361","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"361","data-real-column":"11","data-injected-source":"enter-next",
                  tone:"lime",
                  children:e.profile.idStatus
                })
              ]
            }),
            (0,n.jsx)(m.V,{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:363:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":363,"columnNumber":9,"endLine":363,"endColumn":37,"elementType":"Divider","tagName":"divider","attributes":[{"name":"className","hasValue":true,"line":363,"column":17}],"hasChildren":false,"parentElement":"Card"}',"data-element-type":"Divider","data-line-number":"363","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"363","data-real-column":"9","data-injected-source":"enter-next",
              className:"my-3"
            }),
            (0,n.jsx)(m.Q,{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:364:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":364,"columnNumber":9,"endLine":364,"endColumn":28,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"Label","data-line-number":"364","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"364","data-real-column":"9","data-injected-source":"enter-next",
              children:"工作技能"
            }),
            (0,n.jsx)("div",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:365:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":365,"columnNumber":9,"endLine":388,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":365,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"365","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"365","data-real-column":"9","data-injected-source":"enter-next",
              className:"mt-2 flex flex-wrap gap-1.5",
              children:["外場服務","收銀","活動引導","手機攝影","基礎備料","搬運"].map(t=>{
                let s=e.profile.skills.includes(t);
                return(0,n.jsx)("button",{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:369:15","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":369,"columnNumber":15,"endLine":385,"endColumn":24,"elementType":"button","tagName":"button","attributes":[{"name":"key","hasValue":true,"line":370,"column":16},{"name":"type","hasValue":true,"line":371,"column":16},{"name":"onClick","hasValue":true,"line":372,"column":16},{"name":"className","hasValue":true,"line":379,"column":16}],"hasChildren":true,"parentElement":null}',"data-element-type":"button","data-line-number":"369","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"369","data-real-column":"15","data-injected-source":"enter-next",
                  type:"button",
                  onClick:()=>a({skills:s?e.profile.skills.filter(e=>e!==t):[...e.profile.skills,t]}),
                  className:(0,o.f)("rounded-full border px-3 py-1.5 text-[11.5px]",s?"border-ink bg-lime font-medium":"border-ink/[0.15]"),
                  children:t
                },t)
              })
            })
          ]
        }),
        (0,n.jsx)(m.K,{
          "data-source-location":"src/components/app/screens/me-section-screen.tsx:391:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":391,"columnNumber":7,"endLine":399,"endColumn":16,"elementType":"Button","tagName":"button","attributes":[{"name":"className","hasValue":true,"line":392,"column":8},{"name":"onClick","hasValue":true,"line":393,"column":8}],"hasChildren":true,"parentElement":null}',"data-element-type":"Button","data-line-number":"391","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"391","data-real-column":"7","data-injected-source":"enter-next",
          className:"mt-4 w-full",
          onClick:()=>{
            a(t),i(!0)
          },
          children:l?"已儲存":"儲存個人資料"
        }),
        (0,n.jsx)("p",{
          "data-source-location":"src/components/app/screens/me-section-screen.tsx:400:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":400,"columnNumber":7,"endLine":400,"endColumn":87,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":400,"column":9}],"hasChildren":true,"parentElement":null}',"data-element-type":"p","data-line-number":"400","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"400","data-real-column":"7","data-injected-source":"enter-next",
          className:"mt-2 text-center text-[10px] text-ink/60",
          children:"資料存在這台裝置的瀏覽器，示範不會上傳。"
        })
      ]
    })
  }
  function x(){
    let{state:e,updateAvailability:a,updateProfile:t}=(0,r.useDemo)(),c=e.profile.availability,[l,i]=(0,s.useState)(""),u=(e,n)=>e.includes(n)?e.filter(e=>e!==n):[...e,n];
    return(0,n.jsxs)(n.Fragment,{
      children:[
        (0,n.jsxs)(m.N,{
          "data-source-location":"src/components/app/screens/me-section-screen.tsx:419:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":419,"columnNumber":7,"endLine":436,"endColumn":14,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":419,"column":12}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"419","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"419","data-real-column":"7","data-injected-source":"enter-next",
          className:"p-4",
          children:[
            (0,n.jsx)(m.Q,{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:420:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":420,"columnNumber":9,"endLine":420,"endColumn":31,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"Label","data-line-number":"420","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"420","data-real-column":"9","data-injected-source":"enter-next",
              children:"每週可上工日期"
            }),
            (0,n.jsx)("div",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:421:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":421,"columnNumber":9,"endLine":435,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":421,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"421","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"421","data-real-column":"9","data-injected-source":"enter-next",
              className:"mt-2 flex flex-wrap gap-1.5",
              children:["週一","週二","週三","週四","週五","週六","週日"].map(e=>(0,n.jsx)("button",{
                "data-source-location":"src/components/app/screens/me-section-screen.tsx:423:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":423,"columnNumber":13,"endLine":433,"endColumn":22,"elementType":"button","tagName":"button","attributes":[{"name":"key","hasValue":true,"line":424,"column":14},{"name":"type","hasValue":true,"line":425,"column":14},{"name":"onClick","hasValue":true,"line":426,"column":14},{"name":"className","hasValue":true,"line":427,"column":14}],"hasChildren":true,"parentElement":null}',"data-element-type":"button","data-line-number":"423","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"423","data-real-column":"13","data-injected-source":"enter-next",
                type:"button",
                onClick:()=>a({days:u(c.days,e)}),
                className:(0,o.f)("size-9 rounded-full border text-[11.5px]",c.days.includes(e)?"border-ink bg-lime font-medium":"border-ink/[0.15]"),
                children:e.replace("週","")
              },e))
            })
          ]
        }),
        (0,n.jsxs)(m.N,{
          "data-source-location":"src/components/app/screens/me-section-screen.tsx:438:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":438,"columnNumber":7,"endLine":455,"endColumn":14,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":438,"column":12}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"438","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"438","data-real-column":"7","data-injected-source":"enter-next",
          className:"mt-3 p-4",
          children:[
            (0,n.jsx)(m.Q,{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:439:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":439,"columnNumber":9,"endLine":439,"endColumn":31,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"Label","data-line-number":"439","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"439","data-real-column":"9","data-injected-source":"enter-next",
              children:"時段（可複選）"
            }),
            (0,n.jsx)("div",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:440:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":440,"columnNumber":9,"endLine":454,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":440,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"440","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"440","data-real-column":"9","data-injected-source":"enter-next",
              className:"mt-2 flex flex-wrap gap-1.5",
              children:["早班 06:00–12:00","午班 12:00–18:00","晚班 18:00–23:00","夜班 23:00–06:00"].map(e=>(0,n.jsx)("button",{
                "data-source-location":"src/components/app/screens/me-section-screen.tsx:442:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":442,"columnNumber":13,"endLine":452,"endColumn":22,"elementType":"button","tagName":"button","attributes":[{"name":"key","hasValue":true,"line":443,"column":14},{"name":"type","hasValue":true,"line":444,"column":14},{"name":"onClick","hasValue":true,"line":445,"column":14},{"name":"className","hasValue":true,"line":446,"column":14}],"hasChildren":true,"parentElement":null}',"data-element-type":"button","data-line-number":"442","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"442","data-real-column":"13","data-injected-source":"enter-next",
                type:"button",
                onClick:()=>a({slots:u(c.slots,e)}),
                className:(0,o.f)("rounded-full border px-3 py-1.5 text-[11.5px]",c.slots.includes(e)?"border-ink bg-lime font-medium":"border-ink/[0.15]"),
                children:e
              },e))
            })
          ]
        }),
        (0,n.jsxs)(m.N,{
          "data-source-location":"src/components/app/screens/me-section-screen.tsx:457:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":457,"columnNumber":7,"endLine":474,"endColumn":14,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":457,"column":12}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"457","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"457","data-real-column":"7","data-injected-source":"enter-next",
          className:"mt-3 p-4",
          children:[
            (0,n.jsx)(m.Q,{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:458:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":458,"columnNumber":9,"endLine":458,"endColumn":28,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"Label","data-line-number":"458","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"458","data-real-column":"9","data-injected-source":"enter-next",
              children:"工作類別"
            }),
            (0,n.jsx)("div",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:459:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":459,"columnNumber":9,"endLine":473,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":459,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"459","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"459","data-real-column":"9","data-injected-source":"enter-next",
              className:"mt-2 flex flex-wrap gap-1.5",
              children:["餐飲","活動","零售","物流","展場"].map(e=>(0,n.jsx)("button",{
                "data-source-location":"src/components/app/screens/me-section-screen.tsx:461:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":461,"columnNumber":13,"endLine":471,"endColumn":22,"elementType":"button","tagName":"button","attributes":[{"name":"key","hasValue":true,"line":462,"column":14},{"name":"type","hasValue":true,"line":463,"column":14},{"name":"onClick","hasValue":true,"line":464,"column":14},{"name":"className","hasValue":true,"line":465,"column":14}],"hasChildren":true,"parentElement":null}',"data-element-type":"button","data-line-number":"461","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"461","data-real-column":"13","data-injected-source":"enter-next",
                type:"button",
                onClick:()=>a({categories:u(c.categories,e)}),
                className:(0,o.f)("rounded-full border px-3 py-1.5 text-[11.5px]",c.categories.includes(e)?"border-ink bg-lime font-medium":"border-ink/[0.15]"),
                children:e
              },e))
            })
          ]
        }),
        (0,n.jsxs)(m.N,{
          "data-source-location":"src/components/app/screens/me-section-screen.tsx:476:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":476,"columnNumber":7,"endLine":503,"endColumn":14,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":476,"column":12}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"476","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"476","data-real-column":"7","data-injected-source":"enter-next",
          className:"mt-3 p-4",
          children:[
            (0,n.jsx)(m.Q,{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:477:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":477,"columnNumber":9,"endLine":477,"endColumn":37,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"Label","data-line-number":"477","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"477","data-real-column":"9","data-injected-source":"enter-next",
              children:"常用找班區域（1–3 個）"
            }),
            (0,n.jsx)("div",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:478:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":478,"columnNumber":9,"endLine":501,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":478,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"478","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"478","data-real-column":"9","data-injected-source":"enter-next",
              className:"mt-2 flex flex-wrap gap-1.5",
              children:["大安區","中山區","信義區","中正區","松山區","板橋區","中和區","南港區"].map(a=>{
                let s=e.profile.areas.includes(a);
                return(0,n.jsx)("button",{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:482:15","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":482,"columnNumber":15,"endLine":498,"endColumn":24,"elementType":"button","tagName":"button","attributes":[{"name":"key","hasValue":true,"line":483,"column":16},{"name":"type","hasValue":true,"line":484,"column":16},{"name":"onClick","hasValue":true,"line":485,"column":16},{"name":"className","hasValue":true,"line":492,"column":16}],"hasChildren":true,"parentElement":null}',"data-element-type":"button","data-line-number":"482","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"482","data-real-column":"15","data-injected-source":"enter-next",
                  type:"button",
                  onClick:()=>{
                    s?t({areas:e.profile.areas.filter(e=>e!==a)}):e.profile.areas.length<3&&t({areas:[...e.profile.areas,a]})
                  },
                  className:(0,o.f)("rounded-full border px-3 py-1.5 text-[11.5px]",s?"border-ink bg-lime font-medium":"border-ink/[0.15]"),
                  children:a
                },a)
              })
            }),
            (0,n.jsxs)("p",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:502:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":502,"columnNumber":9,"endLine":502,"endColumn":115,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":502,"column":11}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"502","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"502","data-real-column":"9","data-injected-source":"enter-next",
              className:"mt-2 text-[10.5px] text-ink/[0.45]",
              children:["目前：",e.profile.areas.join("、")||"尚未選擇","（最多 3 個）"]
            })
          ]
        }),
        (0,n.jsxs)(m.N,{
          "data-source-location":"src/components/app/screens/me-section-screen.tsx:505:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":505,"columnNumber":7,"endLine":540,"endColumn":14,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":505,"column":12}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"505","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"505","data-real-column":"7","data-injected-source":"enter-next",
          className:"mt-3 p-4",
          children:[
            (0,n.jsx)(m.Q,{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:506:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":506,"columnNumber":9,"endLine":506,"endColumn":29,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"Label","data-line-number":"506","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"506","data-real-column":"9","data-injected-source":"enter-next",
              children:"不接受條件"
            }),
            (0,n.jsx)("ul",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:507:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":507,"columnNumber":9,"endLine":520,"endColumn":14,"elementType":"ul","tagName":"ul","attributes":[{"name":"className","hasValue":true,"line":507,"column":12}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"ul","data-line-number":"507","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"507","data-real-column":"9","data-injected-source":"enter-next",
              className:"mt-2 space-y-1.5",
              children:c.avoid.map(e=>(0,n.jsxs)("li",{
                "data-source-location":"src/components/app/screens/me-section-screen.tsx:509:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":509,"columnNumber":13,"endLine":518,"endColumn":18,"elementType":"li","tagName":"li","attributes":[{"name":"key","hasValue":true,"line":509,"column":16},{"name":"className","hasValue":true,"line":509,"column":32}],"hasChildren":true,"parentElement":null}',"data-element-type":"li","data-line-number":"509","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"509","data-real-column":"13","data-injected-source":"enter-next",
                className:"flex items-center justify-between rounded-xl bg-secondary/60 px-3 py-2 text-[11.5px]",
                children:[
                  e,
                  (0,n.jsx)("button",{
                    "data-source-location":"src/components/app/screens/me-section-screen.tsx:511:15","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":511,"columnNumber":15,"endLine":517,"endColumn":24,"elementType":"button","tagName":"button","attributes":[{"name":"type","hasValue":true,"line":512,"column":16},{"name":"onClick","hasValue":true,"line":513,"column":16},{"name":"className","hasValue":true,"line":514,"column":16}],"hasChildren":true,"parentElement":"li"}',"data-element-type":"button","data-line-number":"511","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"511","data-real-column":"15","data-injected-source":"enter-next",
                    type:"button",
                    onClick:()=>a({avoid:c.avoid.filter(n=>n!==e)}),
                    className:"text-[10px] text-ink/60 underline",
                    children:"移除"
                  })
                ]
              },e))
            }),
            (0,n.jsxs)("div",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:521:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":521,"columnNumber":9,"endLine":539,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":521,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"521","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"521","data-real-column":"9","data-injected-source":"enter-next",
              className:"mt-2 flex gap-2",
              children:[
                (0,n.jsx)("input",{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:522:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":522,"columnNumber":11,"endLine":527,"endColumn":13,"elementType":"input","tagName":"input","attributes":[{"name":"value","hasValue":true,"line":523,"column":12},{"name":"onChange","hasValue":true,"line":524,"column":12},{"name":"placeholder","hasValue":true,"line":525,"column":12},{"name":"className","hasValue":true,"line":526,"column":12}],"hasChildren":false,"parentElement":"div"}',"data-element-type":"input","data-line-number":"522","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"522","data-real-column":"11","data-injected-source":"enter-next",
                  value:l,
                  onChange:e=>i(e.target.value),
                  placeholder:"例如：凌晨 2 點後",
                  className:"h-10 flex-1 rounded-full border border-ink/[0.15] bg-card px-3.5 text-[12px] outline-none"
                }),
                (0,n.jsx)(m.K,{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:528:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":528,"columnNumber":11,"endLine":538,"endColumn":20,"elementType":"Button","tagName":"button","attributes":[{"name":"size","hasValue":true,"line":529,"column":12},{"name":"variant","hasValue":true,"line":530,"column":12},{"name":"disabled","hasValue":true,"line":531,"column":12},{"name":"onClick","hasValue":true,"line":532,"column":12}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"528","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"528","data-real-column":"11","data-injected-source":"enter-next",
                  size:"sm",
                  variant:"outline",
                  disabled:!l.trim(),
                  onClick:()=>{
                    a({avoid:[...c.avoid,l.trim()]}),i("")
                  },
                  children:"新增"
                })
              ]
            })
          ]
        }),
        (0,n.jsx)("p",{
          "data-source-location":"src/components/app/screens/me-section-screen.tsx:542:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":542,"columnNumber":7,"endLine":544,"endColumn":11,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":542,"column":9}],"hasChildren":true,"parentElement":null}',"data-element-type":"p","data-line-number":"542","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"542","data-real-column":"7","data-injected-source":"enter-next",
          className:"mt-3 text-[10.5px] leading-relaxed text-ink/[0.45]",
          children:"偏好會影響推薦排序與邀請，但不會阻擋你應徵任何符合資格的職缺。"
        })
      ]
    })
  }
  function N(){
    let{state:e,markShift:t}=(0,r.useDemo)(),l=e.shifts.find(e=>"upcoming"===e.status||"future"===e.status),[i,u]=(0,s.useState)(!1);
    return(0,n.jsxs)(n.Fragment,{
      children:[
        (0,n.jsxs)(m.N,{
          "data-source-location":"src/components/app/screens/me-section-screen.tsx:557:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":557,"columnNumber":7,"endLine":588,"endColumn":14,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":557,"column":12}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"557","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"557","data-real-column":"7","data-injected-source":"enter-next",
          className:"p-4",
          children:[
            (0,n.jsxs)("div",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:558:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":558,"columnNumber":9,"endLine":566,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":558,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"558","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"558","data-real-column":"9","data-injected-source":"enter-next",
              className:"flex items-center justify-between",
              children:[
                (0,n.jsxs)("div",{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:559:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":559,"columnNumber":11,"endLine":562,"endColumn":17,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"559","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"559","data-real-column":"11","data-injected-source":"enter-next",
                  children:[
                    (0,n.jsx)("p",{
                      "data-source-location":"src/components/app/screens/me-section-screen.tsx:560:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":560,"columnNumber":13,"endLine":560,"endColumn":60,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":560,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"560","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"560","data-real-column":"13","data-injected-source":"enter-next",
                      className:"text-[13px] font-bold",
                      children:"目前保障狀態"
                    }),
                    (0,n.jsx)("p",{
                      "data-source-location":"src/components/app/screens/me-section-screen.tsx:561:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":561,"columnNumber":13,"endLine":561,"endColumn":141,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":561,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"561","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"561","data-real-column":"13","data-injected-source":"enter-next",
                      className:"mt-1 text-[11px] text-ink/65",
                      children:l?`${l.employerName} \xb7 ${l.dateLabel}`:"目前沒有待上工班次"
                    })
                  ]
                }),
                (0,n.jsx)(m.Z,{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:563:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":563,"columnNumber":11,"endLine":565,"endColumn":18,"elementType":"Pill","tagName":"pill","attributes":[{"name":"tone","hasValue":true,"line":563,"column":16}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Pill","data-line-number":"563","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"563","data-real-column":"11","data-injected-source":"enter-next",
                  tone:l?.insuranceStatus==="已完成"?"lime":"outline",
                  children:l?.insuranceStatus??"尚未需要"
                })
              ]
            }),
            (0,n.jsx)(m.V,{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:567:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":567,"columnNumber":9,"endLine":567,"endColumn":37,"elementType":"Divider","tagName":"divider","attributes":[{"name":"className","hasValue":true,"line":567,"column":17}],"hasChildren":false,"parentElement":"Card"}',"data-element-type":"Divider","data-line-number":"567","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"567","data-real-column":"9","data-injected-source":"enter-next",
              className:"my-3"
            }),
            (0,n.jsxs)("div",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:568:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":568,"columnNumber":9,"endLine":572,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":568,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"568","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"568","data-real-column":"9","data-injected-source":"enter-next",
              className:"space-y-1.5 text-[11.5px] text-ink/[0.65]",
              children:[
                (0,n.jsxs)("p",{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:569:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":569,"columnNumber":11,"endLine":569,"endColumn":142,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":569,"column":13}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"569","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"569","data-real-column":"11","data-injected-source":"enter-next",
                  className:"flex justify-between",
                  children:[
                    (0,n.jsx)("span",{
                      "data-source-location":"src/components/app/screens/me-section-screen.tsx:569:47","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":569,"columnNumber":47,"endLine":569,"endColumn":67,"elementType":"span","tagName":"span","attributes":[],"hasChildren":true,"parentElement":"p"}',"data-element-type":"span","data-line-number":"569","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"569","data-real-column":"47","data-injected-source":"enter-next",
                      children:"工作日期與時段"
                    }),
                    (0,n.jsxs)("span",{
                      "data-source-location":"src/components/app/screens/me-section-screen.tsx:569:67","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":569,"columnNumber":67,"endLine":569,"endColumn":138,"elementType":"span","tagName":"span","attributes":[],"hasChildren":true,"parentElement":"p"}',"data-element-type":"span","data-line-number":"569","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"569","data-real-column":"67","data-injected-source":"enter-next",
                      children:[l?.dateLabel," ",l?.start,"–",l?.end]
                    })
                  ]
                }),
                (0,n.jsxs)("p",{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:570:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":570,"columnNumber":11,"endLine":570,"endColumn":120,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":570,"column":13}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"570","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"570","data-real-column":"11","data-injected-source":"enter-next",
                  className:"flex justify-between",
                  children:[
                    (0,n.jsx)("span",{
                      "data-source-location":"src/components/app/screens/me-section-screen.tsx:570:47","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":570,"columnNumber":47,"endLine":570,"endColumn":67,"elementType":"span","tagName":"span","attributes":[],"hasChildren":true,"parentElement":"p"}',"data-element-type":"span","data-line-number":"570","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"570","data-real-column":"47","data-injected-source":"enter-next",
                      children:"薪資與工作內容"
                    }),
                    (0,n.jsxs)("span",{
                      "data-source-location":"src/components/app/screens/me-section-screen.tsx:570:67","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":570,"columnNumber":67,"endLine":570,"endColumn":116,"elementType":"span","tagName":"span","attributes":[],"hasChildren":true,"parentElement":"p"}',"data-element-type":"span","data-line-number":"570","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"570","data-real-column":"67","data-injected-source":"enter-next",
                      children:[(0,m.z)(l?.rate??0),"/時 · 外場"]
                    })
                  ]
                }),
                (0,n.jsxs)("p",{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:571:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":571,"columnNumber":11,"endLine":571,"endColumn":107,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":571,"column":13}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"571","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"571","data-real-column":"11","data-injected-source":"enter-next",
                  className:"flex justify-between",
                  children:[
                    (0,n.jsx)("span",{
                      "data-source-location":"src/components/app/screens/me-section-screen.tsx:571:47","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":571,"columnNumber":47,"endLine":571,"endColumn":66,"elementType":"span","tagName":"span","attributes":[],"hasChildren":true,"parentElement":"p"}',"data-element-type":"span","data-line-number":"571","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"571","data-real-column":"47","data-injected-source":"enter-next",
                      children:"個人必要資料"
                    }),
                    (0,n.jsx)("span",{
                      "data-source-location":"src/components/app/screens/me-section-screen.tsx:571:66","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":571,"columnNumber":66,"endLine":571,"endColumn":103,"elementType":"span","tagName":"span","attributes":[],"hasChildren":true,"parentElement":"p"}',"data-element-type":"span","data-line-number":"571","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"571","data-real-column":"66","data-injected-source":"enter-next",
                      children:e.profile.idStatus
                    })
                  ]
                })
              ]
            }),
            l&&"已完成"!==l.insuranceStatus?(0,n.jsx)(m.K,{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:574:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":574,"columnNumber":11,"endLine":582,"endColumn":20,"elementType":"Button","tagName":"button","attributes":[{"name":"className","hasValue":true,"line":575,"column":12},{"name":"onClick","hasValue":true,"line":576,"column":12}],"hasChildren":true,"parentElement":null}',"data-element-type":"Button","data-line-number":"574","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"574","data-real-column":"11","data-injected-source":"enter-next",
              className:"mt-3 w-full",
              onClick:()=>{
                t(l.id,{insuranceStatus:"已送出"}),u(!0)
              },
              children:i?"已送出（示範）":"送出加保資料"
            }):(0,n.jsxs)("p",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:584:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":584,"columnNumber":11,"endLine":586,"endColumn":15,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":584,"column":13}],"hasChildren":true,"parentElement":null}',"data-element-type":"p","data-line-number":"584","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"584","data-real-column":"11","data-injected-source":"enter-next",
              className:"mt-3 flex items-center gap-1.5 rounded-2xl bg-lime/40 px-3 py-2.5 text-[11.5px]",
              children:[
                (0,n.jsx)(c.D,{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:585:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":585,"columnNumber":13,"endLine":585,"endColumn":38,"elementType":"RiCheckLine","tagName":"richeckline","attributes":[{"name":"size","hasValue":true,"line":585,"column":25}],"hasChildren":false,"parentElement":"p"}',"data-element-type":"RiCheckLine","data-line-number":"585","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"585","data-real-column":"13","data-injected-source":"enter-next",
                  size:14
                }),
                " 已完成，上工前會再確認一次。"
              ]
            })
          ]
        }),
        (0,n.jsx)("h2",{
          "data-source-location":"src/components/app/screens/me-section-screen.tsx:590:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":590,"columnNumber":7,"endLine":590,"endColumn":64,"elementType":"h2","tagName":"h2","attributes":[{"name":"className","hasValue":true,"line":590,"column":10}],"hasChildren":true,"parentElement":null}',"data-element-type":"h2","data-line-number":"590","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"590","data-real-column":"7","data-injected-source":"enter-next",
          className:"mb-2 mt-5 text-[15px] font-bold",
          children:"六種狀態"
        }),
        (0,n.jsx)(m.N,{
          "data-source-location":"src/components/app/screens/me-section-screen.tsx:591:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":591,"columnNumber":7,"endLine":618,"endColumn":14,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":591,"column":12}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"591","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"591","data-real-column":"7","data-injected-source":"enter-next",
          className:"divide-y divide-ink/[0.08] px-4 py-1",
          children:["尚未需要","待補資料","待店家確認","已送出","已完成","需要補件"].map(e=>(0,n.jsxs)("div",{
            "data-source-location":"src/components/app/screens/me-section-screen.tsx:593:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":593,"columnNumber":11,"endLine":616,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"key","hasValue":true,"line":593,"column":15},{"name":"className","hasValue":true,"line":593,"column":28}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"593","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"593","data-real-column":"11","data-injected-source":"enter-next",
            className:"flex items-center justify-between gap-3 py-2.5",
            children:[
              (0,n.jsxs)("div",{
                "data-source-location":"src/components/app/screens/me-section-screen.tsx:594:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":594,"columnNumber":13,"endLine":602,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":594,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"594","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"594","data-real-column":"13","data-injected-source":"enter-next",
                className:"flex items-center gap-2.5",
                children:[
                  (0,n.jsx)("span",{
                    "data-source-location":"src/components/app/screens/me-section-screen.tsx:595:15","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":595,"columnNumber":15,"endLine":600,"endColumn":17,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":596,"column":16}],"hasChildren":false,"parentElement":"div"}',"data-element-type":"span","data-line-number":"595","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"595","data-real-column":"15","data-injected-source":"enter-next",
                    className:(0,o.f)("size-2 rounded-full","已完成"===e?"bg-lime":"需要補件"===e||"待補資料"===e?"bg-flame":"bg-ink/20")
                  }),
                  (0,n.jsx)("span",{
                    "data-source-location":"src/components/app/screens/me-section-screen.tsx:601:15","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":601,"columnNumber":15,"endLine":601,"endColumn":60,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":601,"column":20}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"601","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"601","data-real-column":"15","data-injected-source":"enter-next",
                    className:"text-[12px]",
                    children:e
                  })
                ]
              }),
              (0,n.jsx)("span",{
                "data-source-location":"src/components/app/screens/me-section-screen.tsx:603:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":603,"columnNumber":13,"endLine":615,"endColumn":20,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":603,"column":18}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"603","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"603","data-real-column":"13","data-injected-source":"enter-next",
                className:"text-[10.5px] text-ink/[0.45]",
                children:"尚未需要"===e?"班次不需加保":"待補資料"===e?"缺少身分或帳戶資料":"待店家確認"===e?"店家已收到，尚未確認":"已送出"===e?"資料已送出，等待完成":"已完成"===e?"班次保障完整":"請補件後重新送出"
              })
            ]
          },e))
        }),
        (0,n.jsx)("h2",{
          "data-source-location":"src/components/app/screens/me-section-screen.tsx:620:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":620,"columnNumber":7,"endLine":620,"endColumn":67,"elementType":"h2","tagName":"h2","attributes":[{"name":"className","hasValue":true,"line":620,"column":10}],"hasChildren":true,"parentElement":null}',"data-element-type":"h2","data-line-number":"620","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"620","data-real-column":"7","data-injected-source":"enter-next",
          className:"mb-2 mt-5 text-[15px] font-bold",
          children:"上工前保障確認"
        }),
        (0,n.jsx)(m.N,{
          "data-source-location":"src/components/app/screens/me-section-screen.tsx:621:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":621,"columnNumber":7,"endLine":635,"endColumn":14,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":621,"column":12}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"621","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"621","data-real-column":"7","data-injected-source":"enter-next",
          className:"divide-y divide-ink/[0.08] px-4 py-1",
          children:["個人資料已完整且與證件一致","工作日期、時段與薪資已記錄","店家已完成確認","你已閱讀上工須知與集合方式"].map((e,a)=>(0,n.jsxs)("div",{
            "data-source-location":"src/components/app/screens/me-section-screen.tsx:628:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":628,"columnNumber":11,"endLine":633,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"key","hasValue":true,"line":628,"column":15},{"name":"className","hasValue":true,"line":628,"column":26}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"628","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"628","data-real-column":"11","data-injected-source":"enter-next",
            className:"flex items-center gap-2.5 py-2.5 text-[11.5px]",
            children:[
              (0,n.jsx)("span",{
                "data-source-location":"src/components/app/screens/me-section-screen.tsx:629:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":629,"columnNumber":13,"endLine":631,"endColumn":20,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":629,"column":18}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"629","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"629","data-real-column":"13","data-injected-source":"enter-next",
                className:(0,o.f)("flex size-5 items-center justify-center rounded-full",a<3?"bg-ink text-paper":"border border-ink/20"),
                children:a<3?(0,n.jsx)(c.D,{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:630:28","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":630,"columnNumber":28,"endLine":630,"endColumn":53,"elementType":"RiCheckLine","tagName":"richeckline","attributes":[{"name":"size","hasValue":true,"line":630,"column":40}],"hasChildren":false,"parentElement":null}',"data-element-type":"RiCheckLine","data-line-number":"630","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"630","data-real-column":"28","data-injected-source":"enter-next",
                  size:12
                }):null
              }),
              e
            ]
          },e))
        }),
        (0,n.jsxs)(m.N,{
          "data-source-location":"src/components/app/screens/me-section-screen.tsx:637:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":637,"columnNumber":7,"endLine":644,"endColumn":14,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":637,"column":12}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"637","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"637","data-real-column":"7","data-injected-source":"enter-next",
          className:"mt-3 flex items-start gap-3 p-4",
          children:[
            (0,n.jsx)("span",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:638:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":638,"columnNumber":9,"endLine":640,"endColumn":16,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":638,"column":14}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"span","data-line-number":"638","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"638","data-real-column":"9","data-injected-source":"enter-next",
              className:"flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary",
              children:(0,n.jsx)(c.w,{
                "data-source-location":"src/components/app/screens/me-section-screen.tsx:639:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":639,"columnNumber":11,"endLine":639,"endColumn":36,"elementType":"RiAlertLine","tagName":"rialertline","attributes":[{"name":"size","hasValue":true,"line":639,"column":23}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"RiAlertLine","data-line-number":"639","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"639","data-real-column":"11","data-injected-source":"enter-next",
                size:16
              })
            }),
            (0,n.jsx)("p",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:641:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":641,"columnNumber":9,"endLine":643,"endColumn":13,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":641,"column":11}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"641","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"641","data-real-column":"9","data-injected-source":"enter-next",
              className:"text-[10.5px] leading-relaxed text-ink/[0.55]",
              children:"MVP 先做資料填寫與狀態管理，不宣稱已串接政府加保系統。實際送件與法規義務由店家與平台依規定處理。"
            })
          ]
        }),
        (0,n.jsxs)(a.default,{
          "data-source-location":"src/components/app/screens/me-section-screen.tsx:646:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":646,"columnNumber":7,"endLine":649,"endColumn":14,"elementType":"Link","tagName":"link","attributes":[{"name":"href","hasValue":true,"line":646,"column":12},{"name":"className","hasValue":true,"line":646,"column":29}],"hasChildren":true,"parentElement":null}',"data-element-type":"Link","data-line-number":"646","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"646","data-real-column":"7","data-injected-source":"enter-next",
          href:"/messages",
          className:"mt-3 flex items-center justify-between rounded-2xl bg-card px-4 py-3 text-[12px] ink-line",
          children:[
            "需要協助？找客服",
            (0,n.jsx)(c.s,{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:648:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":648,"columnNumber":9,"endLine":648,"endColumn":68,"elementType":"RiArrowRightSLine","tagName":"riarrowrightsline","attributes":[{"name":"size","hasValue":true,"line":648,"column":27},{"name":"className","hasValue":true,"line":648,"column":37}],"hasChildren":false,"parentElement":"Link"}',"data-element-type":"RiArrowRightSLine","data-line-number":"648","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"648","data-real-column":"9","data-injected-source":"enter-next",
              size:14,
              className:"text-ink/[0.35]"
            })
          ]
        })
      ]
    })
  }
  function b(){
    let{state:e,updateNotifications:a}=(0,r.useDemo)();
    return(0,n.jsxs)(n.Fragment,{
      children:[
        (0,n.jsx)(m.N,{
          "data-source-location":"src/components/app/screens/me-section-screen.tsx:665:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":665,"columnNumber":7,"endLine":687,"endColumn":14,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":665,"column":12}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"665","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"665","data-real-column":"7","data-injected-source":"enter-next",
          className:"divide-y divide-ink/[0.08] px-4 py-1",
          children:[
            {key:"shiftReminder",label:"班前提醒",hint:"班前 24 小時與 30 分鐘提醒"},
            {key:"resultInvite",label:"錄取／邀請通知",hint:"應徵結果、回任邀請與候補轉錄取"},
            {key:"payInsurance",label:"薪資與保障通知",hint:"工時確認、薪資可提領、保障狀態變更"},
            {key:"marketing",label:"行銷通知",hint:"推薦職缺、活動與優惠（預設關閉）"}
          ].map(t=>{
            let s=e.profile.notifications[t.key];
            return(0,n.jsxs)("div",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:669:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":669,"columnNumber":13,"endLine":684,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"key","hasValue":true,"line":669,"column":17},{"name":"className","hasValue":true,"line":669,"column":31}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"669","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"669","data-real-column":"13","data-injected-source":"enter-next",
              className:"flex items-center justify-between gap-3 py-3.5",
              children:[
                (0,n.jsxs)("div",{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:670:15","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":670,"columnNumber":15,"endLine":673,"endColumn":21,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"670","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"670","data-real-column":"15","data-injected-source":"enter-next",
                  children:[
                    (0,n.jsx)("p",{
                      "data-source-location":"src/components/app/screens/me-section-screen.tsx:671:17","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":671,"columnNumber":17,"endLine":671,"endColumn":73,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":671,"column":19}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"671","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"671","data-real-column":"17","data-injected-source":"enter-next",
                      className:"text-[12.5px] font-medium",
                      children:t.label
                    }),
                    (0,n.jsx)("p",{
                      "data-source-location":"src/components/app/screens/me-section-screen.tsx:672:17","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":672,"columnNumber":17,"endLine":672,"endColumn":83,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":672,"column":19}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"672","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"672","data-real-column":"17","data-injected-source":"enter-next",
                      className:"mt-0.5 text-[10.5px] text-ink/[0.45]",
                      children:t.hint
                    })
                  ]
                }),
                (0,n.jsx)("button",{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:674:15","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":674,"columnNumber":15,"endLine":683,"endColumn":24,"elementType":"button","tagName":"button","attributes":[{"name":"type","hasValue":true,"line":675,"column":16},{"name":"role","hasValue":true,"line":676,"column":16},{"name":"aria-checked","hasValue":true,"line":677,"column":16},{"name":"aria-label","hasValue":true,"line":678,"column":16},{"name":"onClick","hasValue":true,"line":679,"column":16},{"name":"className","hasValue":true,"line":680,"column":16}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"button","data-line-number":"674","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"674","data-real-column":"15","data-injected-source":"enter-next",
                  type:"button",
                  role:"switch",
                  "aria-checked":s,
                  "aria-label":t.label,
                  onClick:()=>a({[t.key]:!s}),
                  className:(0,o.f)("flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition",s?"bg-ink":"bg-ink/[0.15]"),
                  children:(0,n.jsx)("span",{
                    "data-source-location":"src/components/app/screens/me-section-screen.tsx:682:17","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":682,"columnNumber":17,"endLine":682,"endColumn":127,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":682,"column":22}],"hasChildren":false,"parentElement":"button"}',"data-element-type":"span","data-line-number":"682","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"682","data-real-column":"17","data-injected-source":"enter-next",
                    className:(0,o.f)("size-5 rounded-full bg-card transition",s?"translate-x-5":"translate-x-0")
                  })
                })
              ]
            },t.key)
          })
        }),
        (0,n.jsx)("p",{
          "data-source-location":"src/components/app/screens/me-section-screen.tsx:688:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":688,"columnNumber":7,"endLine":690,"endColumn":11,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":688,"column":9}],"hasChildren":true,"parentElement":null}',"data-element-type":"p","data-line-number":"688","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"688","data-real-column":"7","data-injected-source":"enter-next",
          className:"mt-3 text-[10.5px] leading-relaxed text-ink/[0.45]",
          children:"通知權限會在第一次需要時才詢問。關閉行銷通知不影響班次與薪資通知。"
        }),
        (0,n.jsxs)(m.N,{
          "data-source-location":"src/components/app/screens/me-section-screen.tsx:691:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":691,"columnNumber":7,"endLine":694,"endColumn":14,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":691,"column":12}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"691","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"691","data-real-column":"7","data-injected-source":"enter-next",
          className:"mt-3 flex items-start gap-3 p-4",
          children:[
            (0,n.jsx)(c.c,{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:692:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":692,"columnNumber":9,"endLine":692,"endColumn":77,"elementType":"RiTimeLine","tagName":"ritimeline","attributes":[{"name":"size","hasValue":true,"line":692,"column":20},{"name":"className","hasValue":true,"line":692,"column":30}],"hasChildren":false,"parentElement":"Card"}',"data-element-type":"RiTimeLine","data-line-number":"692","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"692","data-real-column":"9","data-injected-source":"enter-next",
              size:16,
              className:"mt-0.5 shrink-0 text-ink/[0.45]"
            }),
            (0,n.jsx)("p",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:693:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":693,"columnNumber":9,"endLine":693,"endColumn":98,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":693,"column":11}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"693","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"693","data-real-column":"9","data-injected-source":"enter-next",
              className:"text-[10.5px] leading-relaxed text-ink/[0.55]",
              children:"示範不會真的發送通知；調整後會立即反映在資料中。"
            })
          ]
        })
      ]
    })
  }
  function h(){
    let{state:e,signOut:a,resetDemo:l}=(0,r.useDemo)(),o=(0,t.useRouter)(),[i,u]=(0,s.useState)(!1),[d,p]=(0,s.useState)(!1),[x,N]=(0,s.useState)(!1);
    return(0,n.jsxs)(n.Fragment,{
      children:[
        (0,n.jsxs)(m.N,{
          "data-source-location":"src/components/app/screens/me-section-screen.tsx:708:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":708,"columnNumber":7,"endLine":723,"endColumn":14,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":708,"column":12}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"708","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"708","data-real-column":"7","data-injected-source":"enter-next",
          className:"p-4",
          children:[
            (0,n.jsx)(m.Q,{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:709:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":709,"columnNumber":9,"endLine":709,"endColumn":28,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"Label","data-line-number":"709","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"709","data-real-column":"9","data-injected-source":"enter-next",
              children:"登入裝置"
            }),
            (0,n.jsx)("div",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:710:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":710,"columnNumber":9,"endLine":721,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":710,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"710","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"710","data-real-column":"9","data-injected-source":"enter-next",
              className:"mt-2 space-y-2",
              children:e.profile.devices.map(e=>(0,n.jsxs)("div",{
                "data-source-location":"src/components/app/screens/me-section-screen.tsx:712:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":712,"columnNumber":13,"endLine":719,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"key","hasValue":true,"line":712,"column":17},{"name":"className","hasValue":true,"line":712,"column":33}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"712","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"712","data-real-column":"13","data-injected-source":"enter-next",
                className:"flex items-center gap-3 rounded-2xl bg-secondary/60 px-3 py-2.5",
                children:[
                  (0,n.jsx)(c.v,{
                    "data-source-location":"src/components/app/screens/me-section-screen.tsx:713:15","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":713,"columnNumber":15,"endLine":713,"endColumn":69,"elementType":"RiSmartphoneLine","tagName":"rismartphoneline","attributes":[{"name":"size","hasValue":true,"line":713,"column":32},{"name":"className","hasValue":true,"line":713,"column":42}],"hasChildren":false,"parentElement":"div"}',"data-element-type":"RiSmartphoneLine","data-line-number":"713","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"713","data-real-column":"15","data-injected-source":"enter-next",
                    size:16,
                    className:"text-ink/65"
                  }),
                  (0,n.jsxs)("div",{
                    "data-source-location":"src/components/app/screens/me-section-screen.tsx:714:15","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":714,"columnNumber":15,"endLine":717,"endColumn":21,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":714,"column":19}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"714","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"714","data-real-column":"15","data-injected-source":"enter-next",
                    className:"flex-1",
                    children:[
                      (0,n.jsx)("p",{
                        "data-source-location":"src/components/app/screens/me-section-screen.tsx:715:17","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":715,"columnNumber":17,"endLine":715,"endColumn":73,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":715,"column":19}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"715","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"715","data-real-column":"17","data-injected-source":"enter-next",
                        className:"text-[12px] font-medium",
                        children:e.name
                      }),
                      (0,n.jsx)("p",{
                        "data-source-location":"src/components/app/screens/me-section-screen.tsx:716:17","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":716,"columnNumber":17,"endLine":716,"endColumn":77,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":716,"column":19}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"716","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"716","data-real-column":"17","data-injected-source":"enter-next",
                        className:"text-[10px] text-ink/[0.45]",
                        children:e.last
                      })
                    ]
                  }),
                  (0,n.jsx)(m.Z,{
                    "data-source-location":"src/components/app/screens/me-section-screen.tsx:718:15","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":718,"columnNumber":15,"endLine":718,"endColumn":45,"elementType":"Pill","tagName":"pill","attributes":[{"name":"tone","hasValue":true,"line":718,"column":20}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Pill","data-line-number":"718","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"718","data-real-column":"15","data-injected-source":"enter-next",
                    tone:"outline",
                    children:"目前"
                  })
                ]
              },e.id))
            }),
            (0,n.jsx)("p",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:722:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":722,"columnNumber":9,"endLine":722,"endColumn":86,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":722,"column":11}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"722","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"722","data-real-column":"9","data-injected-source":"enter-next",
              className:"mt-2 text-[10.5px] text-ink/[0.45]",
              children:"發現不認識的裝置時，請修改手機號碼並聯繫客服。"
            })
          ]
        }),
        (0,n.jsxs)(m.N,{
          "data-source-location":"src/components/app/screens/me-section-screen.tsx:725:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":725,"columnNumber":7,"endLine":742,"endColumn":14,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":725,"column":12}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"725","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"725","data-real-column":"7","data-injected-source":"enter-next",
          className:"mt-3 divide-y divide-ink/[0.08] px-1 py-1",
          children:[
            (0,n.jsxs)("button",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:726:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":726,"columnNumber":9,"endLine":729,"endColumn":18,"elementType":"button","tagName":"button","attributes":[{"name":"type","hasValue":true,"line":726,"column":16},{"name":"onClick","hasValue":true,"line":726,"column":30},{"name":"className","hasValue":true,"line":726,"column":65}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"button","data-line-number":"726","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"726","data-real-column":"9","data-injected-source":"enter-next",
              type:"button",
              onClick:()=>p(!0),
              className:"flex w-full items-center justify-between px-3 py-3.5 text-[12.5px]",
              children:[
                "修改手機號碼",
                (0,n.jsx)(c.s,{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:728:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":728,"columnNumber":11,"endLine":728,"endColumn":66,"elementType":"RiArrowRightSLine","tagName":"riarrowrightsline","attributes":[{"name":"size","hasValue":true,"line":728,"column":29},{"name":"className","hasValue":true,"line":728,"column":39}],"hasChildren":false,"parentElement":"button"}',"data-element-type":"RiArrowRightSLine","data-line-number":"728","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"728","data-real-column":"11","data-injected-source":"enter-next",
                  size:14,
                  className:"text-ink/65"
                })
              ]
            }),
            (0,n.jsxs)("button",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:730:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":730,"columnNumber":9,"endLine":733,"endColumn":18,"elementType":"button","tagName":"button","attributes":[{"name":"type","hasValue":true,"line":730,"column":16},{"name":"onClick","hasValue":true,"line":730,"column":30},{"name":"className","hasValue":true,"line":730,"column":70}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"button","data-line-number":"730","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"730","data-real-column":"9","data-injected-source":"enter-next",
              type:"button",
              onClick:()=>N(!0),
              className:"flex w-full items-center justify-between px-3 py-3.5 text-[12.5px]",
              children:[
                "帳號停用申請",
                (0,n.jsx)(c.s,{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:732:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":732,"columnNumber":11,"endLine":732,"endColumn":66,"elementType":"RiArrowRightSLine","tagName":"riarrowrightsline","attributes":[{"name":"size","hasValue":true,"line":732,"column":29},{"name":"className","hasValue":true,"line":732,"column":39}],"hasChildren":false,"parentElement":"button"}',"data-element-type":"RiArrowRightSLine","data-line-number":"732","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"732","data-real-column":"11","data-injected-source":"enter-next",
                  size:14,
                  className:"text-ink/65"
                })
              ]
            }),
            (0,n.jsxs)("div",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:734:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":734,"columnNumber":9,"endLine":741,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":734,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"734","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"734","data-real-column":"9","data-injected-source":"enter-next",
              className:"px-3 py-3.5",
              children:[
                (0,n.jsx)("p",{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:735:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":735,"columnNumber":11,"endLine":735,"endColumn":51,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":735,"column":13}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"735","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"735","data-real-column":"11","data-injected-source":"enter-next",
                  className:"text-[12.5px]",
                  children:"個資與權限管理"
                }),
                (0,n.jsxs)("div",{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:736:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":736,"columnNumber":11,"endLine":740,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":736,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"736","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"736","data-real-column":"11","data-injected-source":"enter-next",
                  className:"mt-1.5 space-y-1 text-[10.5px] text-ink/65",
                  children:[
                    (0,n.jsx)("p",{
                      "data-source-location":"src/components/app/screens/me-section-screen.tsx:737:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":737,"columnNumber":13,"endLine":737,"endColumn":42,"elementType":"p","tagName":"p","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"737","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"737","data-real-column":"13","data-injected-source":"enter-next",
                      children:"· 定位與相機只在實際使用時詢問，可隨時關閉"
                    }),
                    (0,n.jsx)("p",{
                      "data-source-location":"src/components/app/screens/me-section-screen.tsx:738:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":738,"columnNumber":13,"endLine":738,"endColumn":36,"elementType":"p","tagName":"p","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"738","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"738","data-real-column":"13","data-injected-source":"enter-next",
                      children:"· 店家只在你應徵後取得必要資訊"
                    }),
                    (0,n.jsx)("p",{
                      "data-source-location":"src/components/app/screens/me-section-screen.tsx:739:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":739,"columnNumber":13,"endLine":739,"endColumn":35,"elementType":"p","tagName":"p","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"739","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"739","data-real-column":"13","data-injected-source":"enter-next",
                      children:"· 可以要求匯出或刪除你的資料"
                    })
                  ]
                })
              ]
            })
          ]
        }),
        (0,n.jsxs)(m.N,{
          "data-source-location":"src/components/app/screens/me-section-screen.tsx:744:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":744,"columnNumber":7,"endLine":768,"endColumn":14,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":744,"column":12}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"744","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"744","data-real-column":"7","data-injected-source":"enter-next",
          className:"mt-3 p-4",
          children:[
            (0,n.jsxs)("div",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:745:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":745,"columnNumber":9,"endLine":751,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":745,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"745","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"745","data-real-column":"9","data-injected-source":"enter-next",
              className:"flex items-center justify-between",
              children:[
                (0,n.jsxs)("div",{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:746:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":746,"columnNumber":11,"endLine":749,"endColumn":17,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"746","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"746","data-real-column":"11","data-injected-source":"enter-next",
                  children:[
                    (0,n.jsx)("p",{
                      "data-source-location":"src/components/app/screens/me-section-screen.tsx:747:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":747,"columnNumber":13,"endLine":747,"endColumn":64,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":747,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"747","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"747","data-real-column":"13","data-injected-source":"enter-next",
                      className:"text-[12.5px] font-semibold",
                      children:"示範資料"
                    }),
                    (0,n.jsx)("p",{
                      "data-source-location":"src/components/app/screens/me-section-screen.tsx:748:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":748,"columnNumber":13,"endLine":748,"endColumn":81,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":748,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"748","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"748","data-real-column":"13","data-injected-source":"enter-next",
                      className:"mt-0.5 text-[10.5px] text-ink/65",
                      children:"重設會清空這台裝置的所有操作紀錄"
                    })
                  ]
                }),
                (0,n.jsx)(m.R,{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:750:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":750,"columnNumber":11,"endLine":750,"endColumn":36,"elementType":"DemoBadge","tagName":"demobadge","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"DemoBadge","data-line-number":"750","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"750","data-real-column":"11","data-injected-source":"enter-next",
                  children:"本機"
                })
              ]
            }),
            (0,n.jsxs)("div",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:752:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":752,"columnNumber":9,"endLine":767,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":752,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"752","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"752","data-real-column":"9","data-injected-source":"enter-next",
              className:"mt-2.5 flex gap-2",
              children:[
                (0,n.jsxs)(m.K,{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:753:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":753,"columnNumber":11,"endLine":755,"endColumn":20,"elementType":"Button","tagName":"button","attributes":[{"name":"variant","hasValue":true,"line":753,"column":18},{"name":"size","hasValue":true,"line":753,"column":36},{"name":"className","hasValue":true,"line":753,"column":46},{"name":"onClick","hasValue":true,"line":753,"column":65}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"753","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"753","data-real-column":"11","data-injected-source":"enter-next",
                  variant:"outline",
                  size:"sm",
                  className:"flex-1",
                  onClick:()=>u(!0),
                  children:[
                    (0,n.jsx)(c.$,{
                      "data-source-location":"src/components/app/screens/me-section-screen.tsx:754:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":754,"columnNumber":13,"endLine":754,"endColumn":40,"elementType":"RiRefreshLine","tagName":"rirefreshline","attributes":[{"name":"size","hasValue":true,"line":754,"column":27}],"hasChildren":false,"parentElement":"Button"}',"data-element-type":"RiRefreshLine","data-line-number":"754","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"754","data-real-column":"13","data-injected-source":"enter-next",
                      size:14
                    }),
                    " 重設示範資料"
                  ]
                }),
                (0,n.jsx)(m.K,{
                  "data-source-location":"src/components/app/screens/me-section-screen.tsx:756:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":756,"columnNumber":11,"endLine":766,"endColumn":20,"elementType":"Button","tagName":"button","attributes":[{"name":"variant","hasValue":true,"line":757,"column":12},{"name":"size","hasValue":true,"line":758,"column":12},{"name":"className","hasValue":true,"line":759,"column":12},{"name":"onClick","hasValue":true,"line":760,"column":12}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"756","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"756","data-real-column":"11","data-injected-source":"enter-next",
                  variant:"ghost",
                  size:"sm",
                  className:"flex-1",
                  onClick:()=>{
                    a(),o.push("/")
                  },
                  children:"登出"
                })
              ]
            })
          ]
        }),
        (0,n.jsxs)(m.j,{
          "data-source-location":"src/components/app/screens/me-section-screen.tsx:770:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":770,"columnNumber":7,"endLine":780,"endColumn":15,"elementType":"Sheet","tagName":"sheet","attributes":[{"name":"open","hasValue":true,"line":771,"column":8},{"name":"onClose","hasValue":true,"line":772,"column":8},{"name":"title","hasValue":true,"line":773,"column":8},{"name":"footer","hasValue":true,"line":774,"column":8}],"hasChildren":true,"parentElement":null}',"data-element-type":"Sheet","data-line-number":"770","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"770","data-real-column":"7","data-injected-source":"enter-next",
          open:d,
          onClose:()=>p(!1),
          title:"修改手機號碼",
          footer:(0,n.jsx)(m.K,{
            "data-source-location":"src/components/app/screens/me-section-screen.tsx:774:17","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":774,"columnNumber":17,"endLine":774,"endColumn":109,"elementType":"Button","tagName":"button","attributes":[{"name":"variant","hasValue":true,"line":774,"column":24},{"name":"className","hasValue":true,"line":774,"column":42},{"name":"onClick","hasValue":true,"line":774,"column":61}],"hasChildren":true,"parentElement":null}',"data-element-type":"Button","data-line-number":"774","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"774","data-real-column":"17","data-injected-source":"enter-next",
            variant:"outline",
            className:"w-full",
            onClick:()=>p(!1),
            children:"關閉"
          }),
          children:[
            (0,n.jsx)("p",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:776:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":776,"columnNumber":9,"endLine":778,"endColumn":13,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":776,"column":11}],"hasChildren":true,"parentElement":"Sheet"}',"data-element-type":"p","data-line-number":"776","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"776","data-real-column":"9","data-injected-source":"enter-next",
              className:"text-[12px] leading-relaxed text-ink/60",
              children:"正式版本會要求先用舊號碼驗證，再用新號碼收一次驗證碼。示範不寄送簡訊。"
            }),
            (0,n.jsx)("div",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:779:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":779,"columnNumber":9,"endLine":779,"endColumn":120,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":779,"column":13}],"hasChildren":true,"parentElement":"Sheet"}',"data-element-type":"div","data-line-number":"779","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"779","data-real-column":"9","data-injected-source":"enter-next",
              className:"mt-3 rounded-2xl bg-secondary/60 px-3.5 py-3 font-mono text-[13px]",
              children:e.profile.phone
            })
          ]
        }),
        (0,n.jsxs)(m.j,{
          "data-source-location":"src/components/app/screens/me-section-screen.tsx:782:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":782,"columnNumber":7,"endLine":792,"endColumn":15,"elementType":"Sheet","tagName":"sheet","attributes":[{"name":"open","hasValue":true,"line":783,"column":8},{"name":"onClose","hasValue":true,"line":784,"column":8},{"name":"title","hasValue":true,"line":785,"column":8},{"name":"footer","hasValue":true,"line":786,"column":8}],"hasChildren":true,"parentElement":null}',"data-element-type":"Sheet","data-line-number":"782","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"782","data-real-column":"7","data-injected-source":"enter-next",
          open:x,
          onClose:()=>N(!1),
          title:"帳號停用申請",
          footer:(0,n.jsx)(m.K,{
            "data-source-location":"src/components/app/screens/me-section-screen.tsx:786:17","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":786,"columnNumber":17,"endLine":786,"endColumn":116,"elementType":"Button","tagName":"button","attributes":[{"name":"variant","hasValue":true,"line":786,"column":24},{"name":"className","hasValue":true,"line":786,"column":42},{"name":"onClick","hasValue":true,"line":786,"column":61}],"hasChildren":true,"parentElement":null}',"data-element-type":"Button","data-line-number":"786","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"786","data-real-column":"17","data-injected-source":"enter-next",
            variant:"outline",
            className:"w-full",
            onClick:()=>N(!1),
            children:"保留帳號"
          }),
          children:[
            (0,n.jsx)("p",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:788:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":788,"columnNumber":9,"endLine":790,"endColumn":13,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":788,"column":11}],"hasChildren":true,"parentElement":"Sheet"}',"data-element-type":"p","data-line-number":"788","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"788","data-real-column":"9","data-injected-source":"enter-next",
              className:"text-[12px] leading-relaxed text-ink/60",
              children:"停用後將無法接受新班次；進行中的班次與未領薪資仍會保留。正式版本會提供 30 天內復原。"
            }),
            (0,n.jsx)("p",{
              "data-source-location":"src/components/app/screens/me-section-screen.tsx:791:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":791,"columnNumber":9,"endLine":791,"endColumn":70,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":791,"column":11}],"hasChildren":true,"parentElement":"Sheet"}',"data-element-type":"p","data-line-number":"791","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"791","data-real-column":"9","data-injected-source":"enter-next",
              className:"mt-2 text-[10.5px] text-ink/60",
              children:"示範不會停用任何帳號。"
            })
          ]
        }),
        (0,n.jsx)(m.j,{
          "data-source-location":"src/components/app/screens/me-section-screen.tsx:794:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":794,"columnNumber":7,"endLine":818,"endColumn":15,"elementType":"Sheet","tagName":"sheet","attributes":[{"name":"open","hasValue":true,"line":795,"column":8},{"name":"onClose","hasValue":true,"line":796,"column":8},{"name":"title","hasValue":true,"line":797,"column":8},{"name":"footer","hasValue":true,"line":798,"column":8}],"hasChildren":true,"parentElement":null}',"data-element-type":"Sheet","data-line-number":"794","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"794","data-real-column":"7","data-injected-source":"enter-next",
          open:i,
          onClose:()=>u(!1),
          title:"重設示範資料？",
          footer:(0,n.jsxs)("div",{
            "data-source-location":"src/components/app/screens/me-section-screen.tsx:799:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":799,"columnNumber":11,"endLine":812,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":799,"column":15}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"799","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"799","data-real-column":"11","data-injected-source":"enter-next",
            className:"flex gap-2",
            children:[
              (0,n.jsx)(m.K,{
                "data-source-location":"src/components/app/screens/me-section-screen.tsx:800:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":800,"columnNumber":13,"endLine":800,"endColumn":105,"elementType":"Button","tagName":"button","attributes":[{"name":"variant","hasValue":true,"line":800,"column":20},{"name":"className","hasValue":true,"line":800,"column":38},{"name":"onClick","hasValue":true,"line":800,"column":57}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"800","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"800","data-real-column":"13","data-injected-source":"enter-next",
                variant:"outline",
                className:"flex-1",
                onClick:()=>u(!1),
                children:"取消"
              }),
              (0,n.jsx)(m.K,{
                "data-source-location":"src/components/app/screens/me-section-screen.tsx:801:13","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":801,"columnNumber":13,"endLine":811,"endColumn":22,"elementType":"Button","tagName":"button","attributes":[{"name":"variant","hasValue":true,"line":802,"column":14},{"name":"className","hasValue":true,"line":803,"column":14},{"name":"onClick","hasValue":true,"line":804,"column":14}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"801","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"801","data-real-column":"13","data-injected-source":"enter-next",
                variant:"danger",
                className:"flex-1",
                onClick:()=>{
                  l(),u(!1),o.push("/")
                },
                children:"重設並回到首頁"
              })
            ]
          }),
          children:(0,n.jsx)("p",{
            "data-source-location":"src/components/app/screens/me-section-screen.tsx:815:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":815,"columnNumber":9,"endLine":817,"endColumn":13,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":815,"column":11}],"hasChildren":true,"parentElement":"Sheet"}',"data-element-type":"p","data-line-number":"815","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"815","data-real-column":"9","data-injected-source":"enter-next",
            className:"text-[12px] leading-relaxed text-ink/60",
            children:"所有應徵、班次、訊息與提領紀錄都會回到初始示範狀態。這只影響這台裝置的瀏覽器資料。"
          })
        })
      ]
    })
  }
  e.s([
    "MeSectionScreen",
    0,
    function({section:e}){
      let a=i[e]??"我的設定";
      return(0,n.jsxs)("div",{
        "data-source-location":"src/components/app/screens/me-section-screen.tsx:51:5","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":51,"columnNumber":5,"endLine":66,"endColumn":11,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":51,"column":9}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"51","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"51","data-real-column":"5","data-injected-source":"enter-next",
        className:"pb-4",
        children:[
          (0,n.jsx)(m.F,{
            "data-source-location":"src/components/app/screens/me-section-screen.tsx:52:7","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":52,"columnNumber":7,"endLine":52,"endColumn":61,"elementType":"ScreenHeader","tagName":"screenheader","attributes":[{"name":"title","hasValue":true,"line":52,"column":20},{"name":"back","hasValue":true,"line":52,"column":34},{"name":"eyebrow","hasValue":true,"line":52,"column":45}],"hasChildren":false,"parentElement":"div"}',"data-element-type":"ScreenHeader","data-line-number":"52","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"52","data-real-column":"7","data-injected-source":"enter-next",
            title:a,
            back:"/me",
            eyebrow:"我的"
          }),
          "wallet"===e?(0,n.jsx)(u,{
            "data-source-location":"src/components/app/screens/me-section-screen.tsx:53:31","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":53,"columnNumber":31,"endLine":53,"endColumn":48,"elementType":"WalletSection","tagName":"walletsection","attributes":[],"hasChildren":false,"parentElement":null}',"data-element-type":"WalletSection","data-line-number":"53","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"53","data-real-column":"31","data-injected-source":"enter-next"
          }):null,
          "trust"===e?(0,n.jsx)(d,{
            "data-source-location":"src/components/app/screens/me-section-screen.tsx:54:30","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":54,"columnNumber":30,"endLine":54,"endColumn":46,"elementType":"TrustSection","tagName":"trustsection","attributes":[],"hasChildren":false,"parentElement":null}',"data-element-type":"TrustSection","data-line-number":"54","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"54","data-real-column":"30","data-injected-source":"enter-next"
          }):null,
          "profile"===e?(0,n.jsx)(p,{
            "data-source-location":"src/components/app/screens/me-section-screen.tsx:55:32","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":55,"columnNumber":32,"endLine":55,"endColumn":50,"elementType":"ProfileSection","tagName":"profilesection","attributes":[],"hasChildren":false,"parentElement":null}',"data-element-type":"ProfileSection","data-line-number":"55","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"55","data-real-column":"32","data-injected-source":"enter-next"
          }):null,
          "availability"===e?(0,n.jsx)(x,{
            "data-source-location":"src/components/app/screens/me-section-screen.tsx:56:37","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":56,"columnNumber":37,"endLine":56,"endColumn":60,"elementType":"AvailabilitySection","tagName":"availabilitysection","attributes":[],"hasChildren":false,"parentElement":null}',"data-element-type":"AvailabilitySection","data-line-number":"56","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"56","data-real-column":"37","data-injected-source":"enter-next"
          }):null,
          "insurance"===e?(0,n.jsx)(N,{
            "data-source-location":"src/components/app/screens/me-section-screen.tsx:57:34","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":57,"columnNumber":34,"endLine":57,"endColumn":54,"elementType":"InsuranceSection","tagName":"insurancesection","attributes":[],"hasChildren":false,"parentElement":null}',"data-element-type":"InsuranceSection","data-line-number":"57","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"57","data-real-column":"34","data-injected-source":"enter-next"
          }):null,
          "notifications"===e?(0,n.jsx)(b,{
            "data-source-location":"src/components/app/screens/me-section-screen.tsx:58:38","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":58,"columnNumber":38,"endLine":58,"endColumn":62,"elementType":"NotificationsSection","tagName":"notificationssection","attributes":[],"hasChildren":false,"parentElement":null}',"data-element-type":"NotificationsSection","data-line-number":"58","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"58","data-real-column":"38","data-injected-source":"enter-next"
          }):null,
          "privacy"===e?(0,n.jsx)(h,{
            "data-source-location":"src/components/app/screens/me-section-screen.tsx:59:32","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":59,"columnNumber":32,"endLine":59,"endColumn":50,"elementType":"PrivacySection","tagName":"privacysection","attributes":[],"hasChildren":false,"parentElement":null}',"data-element-type":"PrivacySection","data-line-number":"59","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"59","data-real-column":"32","data-injected-source":"enter-next"
          }):null,
          i[e]?null:(0,n.jsxs)(m.N,{
            "data-source-location":"src/components/app/screens/me-section-screen.tsx:61:9","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":61,"columnNumber":9,"endLine":64,"endColumn":16,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":61,"column":14}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"61","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"61","data-real-column":"9","data-injected-source":"enter-next",
            className:"p-6 text-center",
            children:[
              (0,n.jsx)("p",{
                "data-source-location":"src/components/app/screens/me-section-screen.tsx:62:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":62,"columnNumber":11,"endLine":62,"endColumn":60,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":62,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"62","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"62","data-real-column":"11","data-injected-source":"enter-next",
                className:"text-[14px] font-bold",
                children:"找不到這個設定頁"
              }),
              (0,n.jsx)(m.K,{
                "data-source-location":"src/components/app/screens/me-section-screen.tsx:63:11","data-source-stack":'{"fileName":"src/components/app/screens/me-section-screen.tsx","lineNumber":63,"columnNumber":11,"endLine":63,"endColumn":60,"elementType":"Button","tagName":"button","attributes":[{"name":"href","hasValue":true,"line":63,"column":18},{"name":"className","hasValue":true,"line":63,"column":29}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"Button","data-line-number":"63","data-real-file":"src/components/app/screens/me-section-screen.tsx","data-real-line":"63","data-real-column":"11","data-injected-source":"enter-next",
                href:"/me",
                className:"mt-3",
                children:"回到我的"
              })
            ]
          })
        ]
      })
    }
  ])
};
