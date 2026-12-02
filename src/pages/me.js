// Compiled module from src/components/app/screens/me-screen.tsx.
export default e=>{
  "use strict";
  var a=e.i(50629),n=e.i(83331),t=e.i(25778),s=e.i(12694),l=e.i(53864),r=e.i(20013),o=e.i(40635);
  let c=[
    {slug:"wallet",label:"錢包",hint:"待確認、可提領與提領紀錄",icon:t.n},
    {slug:"trust",label:"信任檔案",hint:"完成班次、準時率與技能徽章",icon:t.z},
    {slug:"profile",label:"個人資料",hint:"基本資料、聯絡方式與技能",icon:t.q},
    {slug:"availability",label:"可上工時段與偏好",hint:"每週日期、時段與不接受條件",icon:t.o},
    {slug:"insurance",label:"加保／保障中心",hint:"保障狀態與上工前確認",icon:t.Q},
    {slug:"notifications",label:"通知設定",hint:"班前提醒、錄取與薪資通知",icon:t._},
    {slug:"privacy",label:"隱私與安全",hint:"登入裝置、改手機與停用帳號",icon:t.N}
  ];
  e.s([
    "MeScreen",
    0,
    function(){
      let{state:e,updateProfile:u}=(0,s.useDemo)(),m=e.shifts.find(e=>"upcoming"===e.status||"future"===e.status),[avatarError,setAvatarError]=(0,o.useState)(""),[avatarEditing,setAvatarEditing]=(0,o.useState)(!1),[photoConsent,setPhotoConsent]=(0,o.useState)(!1),avatarInput=(0,o.useRef)(null);
      return(0,a.jsxs)("div",{
        "data-source-location":"src/components/app/screens/me-screen.tsx:39:5","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":39,"columnNumber":5,"endLine":181,"endColumn":11,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":39,"column":9}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"39","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"39","data-real-column":"5","data-injected-source":"enter-next",
        className:"pb-2",
        children:[
          (0,a.jsxs)("header",{
            "data-source-location":"src/components/app/screens/me-screen.tsx:40:7","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":40,"columnNumber":7,"endLine":49,"endColumn":16,"elementType":"header","tagName":"header","attributes":[{"name":"className","hasValue":true,"line":40,"column":14}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"header","data-line-number":"40","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"40","data-real-column":"7","data-injected-source":"enter-next",
            className:"flex items-start justify-between pb-3 pt-1",
            children:[
              (0,a.jsxs)("div",{
                "data-source-location":"src/components/app/screens/me-screen.tsx:41:9","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":41,"columnNumber":9,"endLine":45,"endColumn":15,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"header"}',"data-element-type":"div","data-line-number":"41","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"41","data-real-column":"9","data-injected-source":"enter-next",
                children:[
                  (0,a.jsx)(r.Q,{
                    "data-source-location":"src/components/app/screens/me-screen.tsx:42:11","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":42,"columnNumber":11,"endLine":42,"endColumn":36,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Label","data-line-number":"42","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"42","data-real-column":"11","data-injected-source":"enter-next",
                    children:"我的 PROFILE"
                  }),
                  (0,a.jsx)("h1",{
                    "data-source-location":"src/components/app/screens/me-screen.tsx:43:11","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":43,"columnNumber":11,"endLine":43,"endColumn":93,"elementType":"h1","tagName":"h1","attributes":[{"name":"className","hasValue":true,"line":43,"column":14}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"h1","data-line-number":"43","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"43","data-real-column":"11","data-injected-source":"enter-next",
                    className:"mt-1 text-[21px] font-bold leading-tight",
                    children:e.profile.name
                  }),
                  (0,a.jsx)("p",{
                    "data-source-location":"src/components/app/screens/me-screen.tsx:44:11","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":44,"columnNumber":11,"endLine":44,"endColumn":92,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":44,"column":13}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"44","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"44","data-real-column":"11","data-injected-source":"enter-next",
                    className:"mt-0.5 font-mono text-[11px] text-ink/65",
                    children:e.profile.phone
                  })
                ]
              }),
              (0,a.jsxs)("div",{
                className:"flex flex-col items-end",
                children:[
                  (0,a.jsxs)("div",{
                    className:"relative size-11 shrink-0",
                    children:[
                      (0,a.jsx)("input",{
                        ref:avatarInput,
                        type:"file",
                        accept:"image/*",
                        "aria-label":"選擇頭像照片",
                        className:"sr-only",
                        onChange:async e=>{
                          let file=e.target.files?.[0];
                          e.target.value="";
                          if(!file)return;
                          if(!file.type.startsWith("image/")){
                            setAvatarError("請選擇圖片檔案。");
                            return;
                          }
                          let bitmap;
                          try{
                            bitmap=await createImageBitmap(file);
                            let canvas=document.createElement("canvas"),scale=Math.min(1,512/Math.max(bitmap.width,bitmap.height));
                            canvas.width=Math.max(1,Math.round(bitmap.width*scale));
                            canvas.height=Math.max(1,Math.round(bitmap.height*scale));
                            let context=canvas.getContext("2d");
                            if(!context)throw Error("Canvas 2D context is unavailable");
                            context.drawImage(bitmap,0,0,canvas.width,canvas.height);
                            u({avatar:canvas.toDataURL("image/jpeg",.82)});
                            setAvatarError("");
                          }catch(error){
                            console.error("Could not process profile avatar",error);
                            setAvatarError("照片無法讀取，請選擇其他圖片。");
                          }finally{
                            bitmap?.close();
                          }
                        }
                      }),
                      (0,a.jsx)("button",{
                        type:"button",
                        "aria-label":"編輯大頭貼",
                        className:"block size-11 overflow-hidden rounded-full p-0",
                        onClick:()=>setAvatarEditing(!0),
                        children:e.profile.avatar
                          ? (0,a.jsx)("img",{src:e.profile.avatar,alt:"",className:"size-11 rounded-full object-cover"})
                          : (0,a.jsx)("span",{className:"flex size-11 items-center justify-center rounded-full bg-ink text-[15px] font-bold text-lime",children:e.profile.name.trim().slice(0,1)})
                      })
                    ]
                  })
                ]
              })
            ]
          }),
          (0,a.jsxs)(r.N,{
            "data-source-location":"src/components/app/screens/me-screen.tsx:51:7","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":51,"columnNumber":7,"endLine":77,"endColumn":14,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":51,"column":12}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Card","data-line-number":"51","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"51","data-real-column":"7","data-injected-source":"enter-next",
            className:"overflow-hidden",
            children:[
              (0,a.jsxs)("div",{
                "data-source-location":"src/components/app/screens/me-screen.tsx:52:9","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":52,"columnNumber":9,"endLine":68,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":52,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"52","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"52","data-real-column":"9","data-injected-source":"enter-next",
                className:"grid grid-cols-3 divide-x divide-ink/[0.08] py-3",
                children:[
                  (0,a.jsxs)("div",{
                    "data-source-location":"src/components/app/screens/me-screen.tsx:53:11","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":53,"columnNumber":11,"endLine":56,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":53,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"53","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"53","data-real-column":"11","data-injected-source":"enter-next",
                    className:"px-3 text-center",
                    children:[
                      (0,a.jsx)("p",{
                        "data-source-location":"src/components/app/screens/me-screen.tsx:54:13","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":54,"columnNumber":13,"endLine":54,"endColumn":97,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":54,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"54","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"54","data-real-column":"13","data-injected-source":"enter-next",
                        className:"text-[18px] font-bold leading-none",
                        children:l.w.completedShifts
                      }),
                      (0,a.jsx)("p",{
                        "data-source-location":"src/components/app/screens/me-screen.tsx:55:13","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":55,"columnNumber":13,"endLine":55,"endColumn":65,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":55,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"55","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"55","data-real-column":"13","data-injected-source":"enter-next",
                        className:"mt-1 text-[10px] text-ink/65",
                        children:"完成班次"
                      })
                    ]
                  }),
                  (0,a.jsxs)("div",{
                    "data-source-location":"src/components/app/screens/me-screen.tsx:57:11","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":57,"columnNumber":11,"endLine":60,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":57,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"57","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"57","data-real-column":"11","data-injected-source":"enter-next",
                    className:"px-3 text-center",
                    children:[
                      (0,a.jsxs)("p",{
                        "data-source-location":"src/components/app/screens/me-screen.tsx:58:13","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":58,"columnNumber":13,"endLine":58,"endColumn":93,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":58,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"58","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"58","data-real-column":"13","data-injected-source":"enter-next",
                        className:"text-[18px] font-bold leading-none",
                        children:[l.w.onTimeRate,"%"]
                      }),
                      (0,a.jsx)("p",{
                        "data-source-location":"src/components/app/screens/me-screen.tsx:59:13","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":59,"columnNumber":13,"endLine":59,"endColumn":64,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":59,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"59","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"59","data-real-column":"13","data-injected-source":"enter-next",
                        className:"mt-1 text-[10px] text-ink/65",
                        children:"準時率"
                      })
                    ]
                  }),
                  (0,a.jsxs)("div",{
                    "data-source-location":"src/components/app/screens/me-screen.tsx:61:11","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":61,"columnNumber":11,"endLine":67,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":61,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"61","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"61","data-real-column":"11","data-injected-source":"enter-next",
                    className:"px-3 text-center",
                    children:[
                      (0,a.jsxs)("p",{
                        "data-source-location":"src/components/app/screens/me-screen.tsx:62:13","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":62,"columnNumber":13,"endLine":65,"endColumn":17,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":62,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"62","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"62","data-real-column":"13","data-injected-source":"enter-next",
                        className:"flex items-center justify-center gap-1 text-[18px] font-bold leading-none",
                        children:[
                          l.w.rating,
                          (0,a.jsx)(t.F,{
                            "data-source-location":"src/components/app/screens/me-screen.tsx:64:15","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":64,"columnNumber":15,"endLine":64,"endColumn":60,"elementType":"RiStarFill","tagName":"ristarfill","attributes":[{"name":"size","hasValue":true,"line":64,"column":26},{"name":"className","hasValue":true,"line":64,"column":36}],"hasChildren":false,"parentElement":"p"}',"data-element-type":"RiStarFill","data-line-number":"64","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"64","data-real-column":"15","data-injected-source":"enter-next",
                            size:12,
                            className:"text-ink"
                          })
                        ]
                      }),
                      (0,a.jsxs)("p",{
                        "data-source-location":"src/components/app/screens/me-screen.tsx:66:13","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":66,"columnNumber":13,"endLine":66,"endColumn":91,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":66,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"66","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"66","data-real-column":"13","data-injected-source":"enter-next",
                        className:"mt-1 text-[10px] text-ink/65",
                        children:[l.w.ratingCount," 則評價"]
                      })
                    ]
                  })
                ]
              }),
              (0,a.jsxs)("div",{
                "data-source-location":"src/components/app/screens/me-screen.tsx:69:9","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":69,"columnNumber":9,"endLine":76,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":69,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"69","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"69","data-real-column":"9","data-injected-source":"enter-next",
                className:"flex flex-wrap gap-1.5 border-t border-ink/[0.08] px-3.5 py-2.5",
                children:[
                  l.w.badges.slice(0,3).map(e=>(0,a.jsx)(r.Z,{
                    "data-source-location":"src/components/app/screens/me-screen.tsx:71:13","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":71,"columnNumber":13,"endLine":71,"endColumn":58,"elementType":"Pill","tagName":"pill","attributes":[{"name":"key","hasValue":true,"line":71,"column":18},{"name":"tone","hasValue":true,"line":71,"column":30}],"hasChildren":true,"parentElement":null}',"data-element-type":"Pill","data-line-number":"71","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"71","data-real-column":"13","data-injected-source":"enter-next",
                    tone:"muted",
                    children:e
                  },e)),
                  (0,a.jsxs)(n.default,{
                    "data-source-location":"src/components/app/screens/me-screen.tsx:73:11","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":73,"columnNumber":11,"endLine":75,"endColumn":18,"elementType":"Link","tagName":"link","attributes":[{"name":"href","hasValue":true,"line":73,"column":16},{"name":"className","hasValue":true,"line":73,"column":33}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Link","data-line-number":"73","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"73","data-real-column":"11","data-injected-source":"enter-next",
                    href:"/me/trust",
                    className:"ml-auto flex items-center text-[10.5px] text-ink/[0.45]",
                    children:[
                      "信任檔案 ",
                      (0,a.jsx)(t.s,{
                        "data-source-location":"src/components/app/screens/me-screen.tsx:74:18","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":74,"columnNumber":18,"endLine":74,"endColumn":49,"elementType":"RiArrowRightSLine","tagName":"riarrowrightsline","attributes":[{"name":"size","hasValue":true,"line":74,"column":36}],"hasChildren":false,"parentElement":"Link"}',"data-element-type":"RiArrowRightSLine","data-line-number":"74","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"74","data-real-column":"18","data-injected-source":"enter-next",
                        size:12
                      })
                    ]
                  })
                ]
              })
            ]
          }),
          (0,a.jsx)(n.default,{
            "data-source-location":"src/components/app/screens/me-screen.tsx:79:7","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":79,"columnNumber":7,"endLine":97,"endColumn":14,"elementType":"Link","tagName":"link","attributes":[{"name":"href","hasValue":true,"line":79,"column":12},{"name":"className","hasValue":true,"line":79,"column":30}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Link","data-line-number":"79","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"79","data-real-column":"7","data-injected-source":"enter-next",
            href:"/me/wallet",
            className:"mt-3 block",
            children:(0,a.jsxs)(r.N,{
              "data-source-location":"src/components/app/screens/me-screen.tsx:80:9","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":80,"columnNumber":9,"endLine":96,"endColumn":16,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":80,"column":14}],"hasChildren":true,"parentElement":"Link"}',"data-element-type":"Card","data-line-number":"80","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"80","data-real-column":"9","data-injected-source":"enter-next",
              className:"bg-lime px-4 py-3.5",
              children:[
                (0,a.jsxs)("div",{
                  "data-source-location":"src/components/app/screens/me-screen.tsx:81:11","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":81,"columnNumber":11,"endLine":89,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":81,"column":15}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"81","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"81","data-real-column":"11","data-injected-source":"enter-next",
                  className:"flex items-center justify-between",
                  children:[
                    (0,a.jsxs)("div",{
                      "data-source-location":"src/components/app/screens/me-screen.tsx:82:13","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":82,"columnNumber":13,"endLine":85,"endColumn":19,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"82","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"82","data-real-column":"13","data-injected-source":"enter-next",
                      children:[
                        (0,a.jsx)(r.Q,{
                          "data-source-location":"src/components/app/screens/me-screen.tsx:83:15","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":83,"columnNumber":15,"endLine":83,"endColumn":59,"elementType":"Label","tagName":"label","attributes":[{"name":"className","hasValue":true,"line":83,"column":21}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Label","data-line-number":"83","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"83","data-real-column":"15","data-injected-source":"enter-next",
                          className:"text-ink/65",
                          children:"可提領金額"
                        }),
                        (0,a.jsx)("p",{
                          "data-source-location":"src/components/app/screens/me-screen.tsx:84:15","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":84,"columnNumber":15,"endLine":84,"endColumn":105,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":84,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"84","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"84","data-real-column":"15","data-injected-source":"enter-next",
                          className:"mt-1 text-[26px] font-bold leading-none",
                          children:(0,r.z)(e.wallet.available)
                        })
                      ]
                    }),
                    (0,a.jsx)("span",{
                      "data-source-location":"src/components/app/screens/me-screen.tsx:86:13","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":86,"columnNumber":13,"endLine":88,"endColumn":20,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":86,"column":18}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"86","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"86","data-real-column":"13","data-injected-source":"enter-next",
                      className:"flex size-11 items-center justify-center rounded-full bg-ink text-lime",
                      children:(0,a.jsx)(t.j,{
                        "data-source-location":"src/components/app/screens/me-screen.tsx:87:15","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":87,"columnNumber":15,"endLine":87,"endColumn":52,"elementType":"RiMoneyDollarCircleLine","tagName":"rimoneydollarcircleline","attributes":[{"name":"size","hasValue":true,"line":87,"column":39}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"RiMoneyDollarCircleLine","data-line-number":"87","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"87","data-real-column":"15","data-injected-source":"enter-next",
                        size:21
                      })
                    })
                  ]
                }),
                (0,a.jsxs)("div",{
                  "data-source-location":"src/components/app/screens/me-screen.tsx:90:11","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":90,"columnNumber":11,"endLine":95,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":90,"column":15}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"90","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"90","data-real-column":"11","data-injected-source":"enter-next",
                  className:"mt-3 flex items-center gap-4 border-t border-ink/10 pt-2.5 text-[11px] text-ink/60",
                  children:[
                    (0,a.jsxs)("span",{
                      "data-source-location":"src/components/app/screens/me-screen.tsx:91:13","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":91,"columnNumber":13,"endLine":91,"endColumn":61,"elementType":"span","tagName":"span","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"91","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"91","data-real-column":"13","data-injected-source":"enter-next",
                      children:["待店家確認 ",(0,r.z)(e.wallet.pending)]
                    }),
                    (0,a.jsxs)("span",{
                      "data-source-location":"src/components/app/screens/me-screen.tsx:92:13","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":92,"columnNumber":13,"endLine":94,"endColumn":20,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":92,"column":18}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"92","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"92","data-real-column":"13","data-injected-source":"enter-next",
                      className:"flex items-center gap-1 text-ink",
                      children:[
                        "前往錢包 ",
                        (0,a.jsx)(t.s,{
                          "data-source-location":"src/components/app/screens/me-screen.tsx:93:20","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":93,"columnNumber":20,"endLine":93,"endColumn":51,"elementType":"RiArrowRightSLine","tagName":"riarrowrightsline","attributes":[{"name":"size","hasValue":true,"line":93,"column":38}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"RiArrowRightSLine","data-line-number":"93","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"93","data-real-column":"20","data-injected-source":"enter-next",
                          size:12
                        })
                      ]
                    })
                  ]
                })
              ]
            })
          }),
          (0,a.jsxs)(r.N,{
            "data-source-location":"src/components/app/screens/me-screen.tsx:99:7","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":99,"columnNumber":7,"endLine":118,"endColumn":14,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":99,"column":12}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Card","data-line-number":"99","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"99","data-real-column":"7","data-injected-source":"enter-next",
            className:"mt-3 p-4",
            children:[
              (0,a.jsxs)("div",{
                "data-source-location":"src/components/app/screens/me-screen.tsx:100:9","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":100,"columnNumber":9,"endLine":110,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":100,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"100","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"100","data-real-column":"9","data-injected-source":"enter-next",
                className:"flex items-center justify-between",
                children:[
                  (0,a.jsxs)("div",{
                    "data-source-location":"src/components/app/screens/me-screen.tsx:101:11","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":101,"columnNumber":11,"endLine":106,"endColumn":17,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"101","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"101","data-real-column":"11","data-injected-source":"enter-next",
                    children:[
                      (0,a.jsx)("p",{
                        "data-source-location":"src/components/app/screens/me-screen.tsx:102:13","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":102,"columnNumber":13,"endLine":102,"endColumn":64,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":102,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"102","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"102","data-real-column":"13","data-injected-source":"enter-next",
                        className:"text-[12.5px] font-semibold",
                        children:"下一個班"
                      }),
                      (0,a.jsx)("p",{
                        "data-source-location":"src/components/app/screens/me-screen.tsx:103:13","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":103,"columnNumber":13,"endLine":105,"endColumn":17,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":103,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"103","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"103","data-real-column":"13","data-injected-source":"enter-next",
                        className:"mt-0.5 text-[11px] text-ink/[0.55]",
                        children:m?`${m.dateLabel} ${m.start} \xb7 ${m.employerName}`:"目前沒有安排"
                      })
                    ]
                  }),
                  (0,a.jsxs)(n.default,{
                    "data-source-location":"src/components/app/screens/me-screen.tsx:107:11","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":107,"columnNumber":11,"endLine":109,"endColumn":18,"elementType":"Link","tagName":"link","attributes":[{"name":"href","hasValue":true,"line":107,"column":16},{"name":"className","hasValue":true,"line":107,"column":31}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Link","data-line-number":"107","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"107","data-real-column":"11","data-injected-source":"enter-next",
                    href:"/shifts",
                    className:"flex items-center text-[11px] underline decoration-ink/25",
                    children:[
                      "查看 ",
                      (0,a.jsx)(t.s,{
                        "data-source-location":"src/components/app/screens/me-screen.tsx:108:16","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":108,"columnNumber":16,"endLine":108,"endColumn":47,"elementType":"RiArrowRightSLine","tagName":"riarrowrightsline","attributes":[{"name":"size","hasValue":true,"line":108,"column":34}],"hasChildren":false,"parentElement":"Link"}',"data-element-type":"RiArrowRightSLine","data-line-number":"108","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"108","data-real-column":"16","data-injected-source":"enter-next",
                        size:12
                      })
                    ]
                  })
                ]
              }),
              (0,a.jsxs)("div",{
                "data-source-location":"src/components/app/screens/me-screen.tsx:111:9","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":111,"columnNumber":9,"endLine":117,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":111,"column":13}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"111","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"111","data-real-column":"9","data-injected-source":"enter-next",
                className:"mt-2 flex flex-wrap gap-1.5",
                children:[
                  (0,a.jsxs)(r.Z,{
                    "data-source-location":"src/components/app/screens/me-screen.tsx:112:11","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":112,"columnNumber":11,"endLine":115,"endColumn":18,"elementType":"Pill","tagName":"pill","attributes":[{"name":"tone","hasValue":true,"line":112,"column":16}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Pill","data-line-number":"112","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"112","data-real-column":"11","data-injected-source":"enter-next",
                    tone:"outline",
                    children:[
                      (0,a.jsx)(t.z,{
                        "data-source-location":"src/components/app/screens/me-screen.tsx:113:13","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":113,"columnNumber":13,"endLine":113,"endColumn":44,"elementType":"RiShieldCheckLine","tagName":"rishieldcheckline","attributes":[{"name":"size","hasValue":true,"line":113,"column":31}],"hasChildren":false,"parentElement":"Pill"}',"data-element-type":"RiShieldCheckLine","data-line-number":"113","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"113","data-real-column":"13","data-injected-source":"enter-next",
                        size:11
                      }),
                      "保障：",
                      m?.insuranceStatus??"尚未需要"
                    ]
                  }),
                  (0,a.jsxs)(r.Z,{
                    "data-source-location":"src/components/app/screens/me-screen.tsx:116:11","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":116,"columnNumber":11,"endLine":116,"endColumn":97,"elementType":"Pill","tagName":"pill","attributes":[{"name":"tone","hasValue":true,"line":116,"column":16}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Pill","data-line-number":"116","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"116","data-real-column":"11","data-injected-source":"enter-next",
                    tone:"muted",
                    children:["通知：",e.profile.notifications.shiftReminder?"開啟":"關閉"]
                  })
                ]
              })
            ]
          }),
          (0,a.jsxs)("div",{
            "data-source-location":"src/components/app/screens/me-screen.tsx:120:7","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":120,"columnNumber":7,"endLine":146,"endColumn":13,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":120,"column":11}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"120","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"120","data-real-column":"7","data-injected-source":"enter-next",
            className:"mt-5",
            children:[
              (0,a.jsxs)("div",{
                "data-source-location":"src/components/app/screens/me-screen.tsx:121:9","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":121,"columnNumber":9,"endLine":124,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":121,"column":13}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"121","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"121","data-real-column":"9","data-injected-source":"enter-next",
                className:"flex items-center justify-between",
                children:[
                  (0,a.jsx)("p",{
                    "data-source-location":"src/components/app/screens/me-screen.tsx:122:11","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":122,"columnNumber":11,"endLine":122,"endColumn":57,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":122,"column":13}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"122","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"122","data-real-column":"11","data-injected-source":"enter-next",
                    className:"text-[15px] font-bold",
                    children:"帳戶與紀錄"
                  }),
                  (0,a.jsx)(r.R,{
                    "data-source-location":"src/components/app/screens/me-screen.tsx:123:11","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":123,"columnNumber":11,"endLine":123,"endColumn":38,"elementType":"DemoBadge","tagName":"demobadge","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"DemoBadge","data-line-number":"123","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"123","data-real-column":"11","data-injected-source":"enter-next",
                    children:"示範資料"
                  })
                ]
              }),
              (0,a.jsx)(r.N,{
                "data-source-location":"src/components/app/screens/me-screen.tsx:125:9","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":125,"columnNumber":9,"endLine":145,"endColumn":16,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":125,"column":14}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Card","data-line-number":"125","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"125","data-real-column":"9","data-injected-source":"enter-next",
                className:"mt-2 divide-y divide-ink/[0.08] px-1 py-1",
                children:c.map(e=>{
                  let s=e.icon;
                  return(0,a.jsxs)(n.default,{
                    "data-source-location":"src/components/app/screens/me-screen.tsx:129:15","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":129,"columnNumber":15,"endLine":142,"endColumn":22,"elementType":"Link","tagName":"link","attributes":[{"name":"key","hasValue":true,"line":130,"column":16},{"name":"href","hasValue":true,"line":131,"column":16},{"name":"className","hasValue":true,"line":132,"column":16}],"hasChildren":true,"parentElement":null}',"data-element-type":"Link","data-line-number":"129","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"129","data-real-column":"15","data-injected-source":"enter-next",
                    href:`/me/${e.slug}`,
                    className:"flex items-center gap-3 px-3 py-3 transition hover:bg-ink/[0.03]",
                    children:[
                      (0,a.jsx)("span",{
                        "data-source-location":"src/components/app/screens/me-screen.tsx:134:17","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":134,"columnNumber":17,"endLine":136,"endColumn":24,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":134,"column":22}],"hasChildren":true,"parentElement":"Link"}',"data-element-type":"span","data-line-number":"134","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"134","data-real-column":"17","data-injected-source":"enter-next",
                        className:"flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-ink/70",
                        children:(0,a.jsx)(s,{
                          "data-source-location":"src/components/app/screens/me-screen.tsx:135:19","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":135,"columnNumber":19,"endLine":135,"endColumn":37,"elementType":"Icon","tagName":"icon","attributes":[{"name":"size","hasValue":true,"line":135,"column":24}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"Icon","data-line-number":"135","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"135","data-real-column":"19","data-injected-source":"enter-next",
                          size:16
                        })
                      }),
                      (0,a.jsxs)("div",{
                        "data-source-location":"src/components/app/screens/me-screen.tsx:137:17","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":137,"columnNumber":17,"endLine":140,"endColumn":23,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":137,"column":21}],"hasChildren":true,"parentElement":"Link"}',"data-element-type":"div","data-line-number":"137","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"137","data-real-column":"17","data-injected-source":"enter-next",
                        className:"min-w-0 flex-1",
                        children:[
                          (0,a.jsx)("p",{
                            "data-source-location":"src/components/app/screens/me-screen.tsx:138:19","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":138,"columnNumber":19,"endLine":138,"endColumn":77,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":138,"column":21}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"138","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"138","data-real-column":"19","data-injected-source":"enter-next",
                            className:"text-[13px] font-medium",
                            children:e.label
                          }),
                          (0,a.jsx)("p",{
                            "data-source-location":"src/components/app/screens/me-screen.tsx:139:19","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":139,"columnNumber":19,"endLine":139,"endColumn":98,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":139,"column":21}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"139","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"139","data-real-column":"19","data-injected-source":"enter-next",
                            className:"mt-0.5 truncate text-[10.5px] text-ink/[0.45]",
                            children:e.hint
                          })
                        ]
                      }),
                      (0,a.jsx)(t.s,{
                        "data-source-location":"src/components/app/screens/me-screen.tsx:141:17","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":141,"columnNumber":17,"endLine":141,"endColumn":72,"elementType":"RiArrowRightSLine","tagName":"riarrowrightsline","attributes":[{"name":"size","hasValue":true,"line":141,"column":35},{"name":"className","hasValue":true,"line":141,"column":45}],"hasChildren":false,"parentElement":"Link"}',"data-element-type":"RiArrowRightSLine","data-line-number":"141","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"141","data-real-column":"17","data-injected-source":"enter-next",
                        size:15,
                        className:"text-ink/25"
                      })
                    ]
                  },e.slug)
                })
              })
            ]
          }),
          (0,a.jsxs)("div",{
            "data-source-location":"src/components/app/screens/me-screen.tsx:148:7","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":148,"columnNumber":7,"endLine":167,"endColumn":13,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":148,"column":11}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"148","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"148","data-real-column":"7","data-injected-source":"enter-next",
            className:"mt-4 grid grid-cols-2 gap-2",
            children:[
              (0,a.jsxs)(n.default,{
                "data-source-location":"src/components/app/screens/me-screen.tsx:149:9","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":149,"columnNumber":9,"endLine":157,"endColumn":16,"elementType":"Link","tagName":"link","attributes":[{"name":"href","hasValue":true,"line":149,"column":14},{"name":"className","hasValue":true,"line":149,"column":31}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Link","data-line-number":"149","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"149","data-real-column":"9","data-injected-source":"enter-next",
                href:"/employer",
                className:"flex items-center gap-2.5 rounded-2xl bg-card px-3 py-3 ink-line",
                children:[
                  (0,a.jsx)("span",{
                    "data-source-location":"src/components/app/screens/me-screen.tsx:150:11","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":150,"columnNumber":11,"endLine":152,"endColumn":18,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":150,"column":16}],"hasChildren":true,"parentElement":"Link"}',"data-element-type":"span","data-line-number":"150","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"150","data-real-column":"11","data-injected-source":"enter-next",
                    className:"flex size-8 items-center justify-center rounded-full bg-ink text-lime",
                    children:(0,a.jsx)(t.I,{
                      "data-source-location":"src/components/app/screens/me-screen.tsx:151:13","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":151,"columnNumber":13,"endLine":151,"endColumn":39,"elementType":"RiStore3Line","tagName":"ristore3line","attributes":[{"name":"size","hasValue":true,"line":151,"column":26}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"RiStore3Line","data-line-number":"151","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"151","data-real-column":"13","data-injected-source":"enter-next",
                      size:15
                    })
                  }),
                  (0,a.jsxs)("div",{
                    "data-source-location":"src/components/app/screens/me-screen.tsx:153:11","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":153,"columnNumber":11,"endLine":156,"endColumn":17,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"Link"}',"data-element-type":"div","data-line-number":"153","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"153","data-real-column":"11","data-injected-source":"enter-next",
                    children:[
                      (0,a.jsx)("p",{
                        "data-source-location":"src/components/app/screens/me-screen.tsx:154:13","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":154,"columnNumber":13,"endLine":154,"endColumn":62,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":154,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"154","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"154","data-real-column":"13","data-injected-source":"enter-next",
                        className:"text-[11.5px] font-medium",
                        children:"商家後台"
                      }),
                      (0,a.jsx)("p",{
                        "data-source-location":"src/components/app/screens/me-screen.tsx:155:13","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":155,"columnNumber":13,"endLine":155,"endColumn":67,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":155,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"155","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"155","data-real-column":"13","data-injected-source":"enter-next",
                        className:"text-[9.5px] text-ink/[0.45]",
                        children:"切換資方視角"
                      })
                    ]
                  })
                ]
              }),
              (0,a.jsxs)(n.default,{
                "data-source-location":"src/components/app/screens/me-screen.tsx:158:9","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":158,"columnNumber":9,"endLine":166,"endColumn":16,"elementType":"Link","tagName":"link","attributes":[{"name":"href","hasValue":true,"line":158,"column":14},{"name":"className","hasValue":true,"line":158,"column":31}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Link","data-line-number":"158","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"158","data-real-column":"9","data-injected-source":"enter-next",
                href:"/messages",
                className:"flex items-center gap-2.5 rounded-2xl bg-card px-3 py-3 ink-line",
                children:[
                  (0,a.jsx)("span",{
                    "data-source-location":"src/components/app/screens/me-screen.tsx:159:11","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":159,"columnNumber":11,"endLine":161,"endColumn":18,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":159,"column":16}],"hasChildren":true,"parentElement":"Link"}',"data-element-type":"span","data-line-number":"159","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"159","data-real-column":"11","data-injected-source":"enter-next",
                    className:"flex size-8 items-center justify-center rounded-full bg-secondary",
                    children:(0,a.jsx)(t.G,{
                      "data-source-location":"src/components/app/screens/me-screen.tsx:160:13","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":160,"columnNumber":13,"endLine":160,"endColumn":49,"elementType":"RiCustomerService2Line","tagName":"ricustomerservice2line","attributes":[{"name":"size","hasValue":true,"line":160,"column":36}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"RiCustomerService2Line","data-line-number":"160","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"160","data-real-column":"13","data-injected-source":"enter-next",
                      size:15
                    })
                  }),
                  (0,a.jsxs)("div",{
                    "data-source-location":"src/components/app/screens/me-screen.tsx:162:11","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":162,"columnNumber":11,"endLine":165,"endColumn":17,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"Link"}',"data-element-type":"div","data-line-number":"162","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"162","data-real-column":"11","data-injected-source":"enter-next",
                    children:[
                      (0,a.jsx)("p",{
                        "data-source-location":"src/components/app/screens/me-screen.tsx:163:13","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":163,"columnNumber":13,"endLine":163,"endColumn":65,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":163,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"163","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"163","data-real-column":"13","data-injected-source":"enter-next",
                        className:"text-[11.5px] font-medium",
                        children:"客服與常見問題"
                      }),
                      (0,a.jsx)("p",{
                        "data-source-location":"src/components/app/screens/me-screen.tsx:164:13","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":164,"columnNumber":13,"endLine":164,"endColumn":69,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":164,"column":15}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"164","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"164","data-real-column":"13","data-injected-source":"enter-next",
                        className:"text-[9.5px] text-ink/[0.45]",
                        children:"工時、保障與安全"
                      })
                    ]
                  })
                ]
              })
            ]
          }),
          (0,a.jsxs)(r.N,{
            "data-source-location":"src/components/app/screens/me-screen.tsx:169:7","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":169,"columnNumber":7,"endLine":176,"endColumn":14,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":169,"column":12}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Card","data-line-number":"169","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"169","data-real-column":"7","data-injected-source":"enter-next",
            className:"mt-3 flex items-start gap-3 p-3.5",
            children:[
              (0,a.jsx)("span",{
                "data-source-location":"src/components/app/screens/me-screen.tsx:170:9","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":170,"columnNumber":9,"endLine":172,"endColumn":16,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":170,"column":14}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"span","data-line-number":"170","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"170","data-real-column":"9","data-injected-source":"enter-next",
                className:"flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary",
                children:(0,a.jsx)(t.f,{
                  "data-source-location":"src/components/app/screens/me-screen.tsx:171:11","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":171,"columnNumber":11,"endLine":171,"endColumn":40,"elementType":"RiUserHeartLine","tagName":"riuserheartline","attributes":[{"name":"size","hasValue":true,"line":171,"column":27}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"RiUserHeartLine","data-line-number":"171","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"171","data-real-column":"11","data-injected-source":"enter-next",
                  size:15
                })
              }),
              (0,a.jsx)("p",{
                "data-source-location":"src/components/app/screens/me-screen.tsx:173:9","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":173,"columnNumber":9,"endLine":175,"endColumn":13,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":173,"column":11}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"p","data-line-number":"173","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"173","data-real-column":"9","data-injected-source":"enter-next",
                className:"text-[10.5px] leading-relaxed text-ink/65",
                children:"信任檔案只呈現可驗證的紀錄，不設單一黑箱能力分數。遇到問題可在爭議與申訴頁提出。"
              })
            ]
          }),
          (0,a.jsxs)("div",{
            "data-source-location":"src/components/app/screens/me-screen.tsx:178:7","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":178,"columnNumber":7,"endLine":180,"endColumn":13,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":178,"column":11}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"178","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"178","data-real-column":"7","data-injected-source":"enter-next",
            className:"mt-3 flex items-center justify-center gap-1.5 text-[10px] text-ink/[0.35]",
            children:[
              (0,a.jsx)(t.e,{
                "data-source-location":"src/components/app/screens/me-screen.tsx:179:9","data-source-stack":'{"fileName":"src/components/app/screens/me-screen.tsx","lineNumber":179,"columnNumber":9,"endLine":179,"endColumn":37,"elementType":"RiBankCardLine","tagName":"ribankcardline","attributes":[{"name":"size","hasValue":true,"line":179,"column":24}],"hasChildren":false,"parentElement":"div"}',"data-element-type":"RiBankCardLine","data-line-number":"179","data-real-file":"src/components/app/screens/me-screen.tsx","data-real-line":"179","data-real-column":"9","data-injected-source":"enter-next",
                size:12
              }),
              " 提領與加保為示範流程，不會送出真實資料"
            ]
          }),
          avatarEditing&&(0,a.jsxs)("div",{
            className:"fixed inset-0 z-[100] flex items-center justify-center bg-ink/55 px-5 backdrop-blur-xl",
            children:[
              (0,a.jsx)("button",{
                type:"button",
                className:"absolute inset-0",
                "aria-label":"關閉頭像編輯",
                onClick:()=>{
                  setAvatarEditing(!1);
                  setPhotoConsent(!1);
                }
              }),
              (0,a.jsxs)("div",{
                role:"dialog",
                "aria-modal":"true",
                "aria-label":"編輯個人頭像",
                className:"relative z-10 flex flex-col items-center",
                children:[
                  (0,a.jsxs)("div",{
                    className:"relative size-[68vw] max-h-[500px] max-w-[500px] rounded-full bg-white shadow-2xl",
                    children:[
                      e.profile.avatar
                        ? (0,a.jsx)("img",{src:e.profile.avatar,alt:`${e.profile.name}大頭貼`,className:"size-full rounded-full object-cover"})
                        : (0,a.jsx)("span",{className:"flex size-full items-center justify-center rounded-full text-[64px] font-bold text-ink",children:e.profile.name.trim().slice(0,1)}),
                      (0,a.jsx)("button",{
                        type:"button",
                        "aria-label":"編輯並選擇照片",
                        className:"absolute -bottom-1 -right-1 flex size-16 items-center justify-center rounded-full bg-ink text-white shadow-xl md:size-20",
                        onClick:()=>setPhotoConsent(!0),
                        children:(0,a.jsxs)("svg",{
                          viewBox:"0 0 24 24",
                          fill:"none",
                          stroke:"currentColor",
                          strokeWidth:"2",
                          strokeLinecap:"round",
                          strokeLinejoin:"round",
                          className:"size-7 md:size-8",
                          "aria-hidden":!0,
                          children:[
                            (0,a.jsx)("path",{d:"M12 20h9",key:0}),
                            (0,a.jsx)("path",{d:"M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z",key:1})
                          ]
                        })
                      })
                    ]
                  }),
                  avatarError&&(0,a.jsx)("p",{className:"mt-4 text-center text-sm text-white",role:"alert",children:avatarError})
                ]
              }),
              photoConsent&&(0,a.jsx)("div",{
                className:"fixed inset-0 z-[110] flex items-center justify-center bg-ink/30 px-5 backdrop-blur-sm",
                children:(0,a.jsxs)("div",{
                  role:"dialog",
                  "aria-modal":"true",
                  "aria-label":"照片存取說明",
                  className:"w-full max-w-sm rounded-3xl bg-card p-5 text-ink shadow-2xl",
                  children:[
                    (0,a.jsx)("h2",{className:"text-lg font-bold",children:"選擇個人頭像照片"}),
                    (0,a.jsx)("p",{className:"mt-2 text-sm leading-relaxed text-ink/65",children:"有班只會處理你在系統相簿中選取的照片來更新頭像，不會瀏覽其他相片。繼續後將開啟手機的照片選擇器。"}),
                    (0,a.jsxs)("div",{
                      className:"mt-5 grid grid-cols-2 gap-2",
                      children:[
                        (0,a.jsx)("button",{
                          type:"button",
                          className:"rounded-full border border-ink/15 px-3 py-2.5 text-sm font-medium",
                          onClick:()=>setPhotoConsent(!1),
                          children:"取消"
                        }),
                        (0,a.jsx)("button",{
                          type:"button",
                          className:"rounded-full bg-ink px-3 py-2.5 text-sm font-semibold text-lime",
                          onClick:()=>{
                            setPhotoConsent(!1);
                            avatarInput.current?.click();
                          },
                          children:"允許並開啟相簿"
                        })
                      ]
                    })
                  ]
                })
              })
            ]
          })
        ]
      })
    }
  ])
};
