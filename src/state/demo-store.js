// Compiled module from src/lib/demo/store.tsx.
export default e=>{
  "use strict";
  var t=e.i(50629),i=e.i(40635);
  let r=__YOUBAN_DATA__("jobs"),a=__YOUBAN_DATA__("shifts"),n=__YOUBAN_DATA__("invitations"),s=__YOUBAN_DATA__("messages"),o=__YOUBAN_DATA__("wallet"),d=__YOUBAN_DATA__("profile"),l=__YOUBAN_DATA__("applicants"),m=__YOUBAN_DATA__("disputes");
  r.map(e=>e.id),a.map(e=>e.id),e.s([
    "b",
    0,
    l,
    "Q",
    0,
    m,
    "P",
    0,
    {
      name:"好初食堂",
      taxId:"2458 1122",
      owner:"陳建良",
      verified:!0,
      address:"台北市大安區復興南路一段 107 巷 12 號",
      payout:"台新銀行 ···8820 · 每月 5 日結算",
      activeJobId:"job-1"
    },
    "u",
    0,
    [
      {
        id:"emp-1",
        name:"好初食堂",
        category:"餐飲",
        rating:4.7,
        hires:128,
        responseRate:96,
        verified:!0,
        since:"2021",
        blurb:"大安區巷內的丼飯與定食。晚班外場分工清楚，休息時間固定。"
      },
      {
        id:"emp-2",
        name:"小島咖啡",
        category:"餐飲",
        rating:4.6,
        hires:74,
        responseRate:92,
        verified:!0,
        since:"2022",
        blurb:"中山區的老屋咖啡館，週末吧台助手以簡單飲品與備料為主。"
      },
      {
        id:"emp-3",
        name:"聲現場",
        category:"活動",
        rating:4.8,
        hires:210,
        responseRate:98,
        verified:!0,
        since:"2019",
        blurb:"演唱會與戶外活動執行團隊，集合與收工流程都有書面說明。"
      },
      {
        id:"emp-4",
        name:"日日生活",
        category:"零售",
        rating:4.2,
        hires:66,
        responseRate:84,
        verified:!0,
        since:"2023",
        blurb:"板橋的社區生活用品店，夜間盤點以兩人一組進行。"
      },
      {
        id:"emp-5",
        name:"快遞盒子",
        category:"物流",
        rating:4.4,
        hires:152,
        responseRate:90,
        verified:!0,
        since:"2020",
        blurb:"中和的電商出貨中心，提供手套與飲水，休息 60 分鐘計薪。"
      },
      {
        id:"emp-6",
        name:"光盒展演",
        category:"展場",
        rating:4.9,
        hires:48,
        responseRate:95,
        verified:!0,
        since:"2021",
        blurb:"信義區展演空間，接待與動線引導，提供識別證與站位圖。"
      }
    ],
    "B",
    0,
    n,
    "Y",
    0,
    r,
    "_",
    0,
    [
      {title:"早期取消",text:"班前 24 小時以上取消，留下紀錄，不公開扣分。"},
      {title:"首次確認未到",text:"警示與短暫限制，可於 48 小時內提出申訴。"},
      {title:"第二次確認未到",text:"限制接班 7–14 天，並通知雙方。"},
      {title:"第三次",text:"人工審查，並可能延長限制期間。"},
      {title:"永久停權",text:"僅限詐欺、偽造、暴力或多帳號濫用。"}
    ],
    "M",
    0,
    d,
    "a",
    0,
    a,
    "H",
    0,
    s,
    "w",
    0,
    {
      completedShifts:24,
      onTimeRate:96,
      cancellations:1,
      badges:["餐飲外場","活動引導","收銀結帳","基礎備料"],
      repeatHires:5,
      rating:4.8,
      ratingCount:19
    },
    "R",
    0,
    o
  ],53864);
  let u="youban.demo.v2";
  function c(){
    return{
      hydrated:!1,
      signedIn:!1,
      profileComplete:!1,
      onboardingSeen:!1,
      consented:!1,
      phone:"",
      profile:{...d,areas:[...d.areas],bank:null},
      savedJobIds:["job-1","job-2","job-6"],
      applications:{},
      jobs:r,
      invites:n.map(e=>({...e})),
      shifts:a.map(e=>({...e})),
      threads:s.map(e=>({...e,messages:[...e.messages]})),
      wallet:{...o,entries:o.entries.map(e=>({...e}))},
      applicants:l.map(e=>({...e})),
      disputes:m.map(e=>({...e})),
      qrTokens:{},
      payoutCount:0
    }
  }
  let p=(0,i.createContext)(null);
  function f(){
    return new Date().toLocaleTimeString("zh-TW",{hour:"2-digit",minute:"2-digit",hour12:!1})
  }
  function b(e,t){
    let i=e=>{
      let[t,i]=e.split(":").map(Number);
      return 60*t+i
    },r=i(t)-i(e);
    return r<=0&&(r+=1440),Math.round(r/60*10)/10
  }
  e.s([
    "DemoProvider",
    0,
    function({children:e}){
      let[r,a]=(0,i.useState)(c);
      (0,i.useEffect)(()=>{
        let e=window.setTimeout(()=>{
          let e=function(){
            try{
              let e=window.localStorage.getItem(u);
              if(!e)return null;
              let t=JSON.parse(e);
              return{...c(),...t,hydrated:!0}
            }catch{
              return null
            }
          }();
          a(t=>e??{...t,hydrated:!0})
        },0);
        return()=>window.clearTimeout(e)
      },[]),(0,i.useEffect)(()=>{
        if(r.hydrated)try{
          window.localStorage.setItem(u,JSON.stringify(r))
        }catch{}
      },[r]);
      let n=(0,i.useCallback)(e=>{
        a(t=>e(t))
      },[]),
      s=(0,i.useCallback)((e,t)=>{
        let i=r.jobs.find(t=>t.id===e),a=i?.instant?"offered":"waitlist";
        return n(r=>{
          let n=[...r.shifts];
          return"offered"===a&&i&&!n.some(e=>e.jobId===i.id)&&n.unshift({
            id:`shift-${i.id}`,
            jobId:i.id,
            employerId:i.employerId,
            employerName:r.jobs.find(e=>e.id===i.id)?.title?({"emp-1":"好初食堂","emp-2":"小島咖啡","emp-3":"聲現場","emp-4":"日日生活","emp-5":"快遞盒子","emp-6":"光盒展演"})[i.employerId]??"店家":"店家",
            title:i.title,
            dateLabel:i.dateLabel,
            start:i.start,
            end:i.end,
            rate:i.rate,
            hours:b(i.start,i.end),
            location:`${i.city}${i.district}${i.address}`,
            meetingPoint:i.meetingPoint,
            contactName:"店家聯絡人",
            contactPhone:"02-0000-0000",
            dressCode:i.dressCode,
            bring:i.bring,
            insuranceStatus:i.insuranceRequired?"待補資料":"尚未需要",
            check:"idle",
            workerConfirmedHours:!1,
            employerConfirmedHours:!1,
            payStatus:"pending",
            status:"future",
            note:"應徵當下錄取。行前確認會在班前 24 小時開放。",
            review:null
          }),{...r,shifts:n,applications:{...r.applications,[e]:{status:a,slot:t,at:f()}}}
        }),a
      },[n,r.jobs]),
      o=(0,i.useMemo)(()=>({
        state:r,
        completeOnboarding:()=>n(e=>({...e,onboardingSeen:!0})),
        signIn:e=>n(t=>({...t,signedIn:!0,phone:e,consented:!0})),
        startDemoSession:()=>n(e=>({...e,signedIn:!0,profileComplete:!0,onboardingSeen:!0,consented:!0,phone:e.phone||"0912 345 678"})),
        completeProfile:e=>n(t=>({...t,profileComplete:!0,profile:{...t.profile,...e}})),
        signOut:()=>n(e=>({...e,signedIn:!1,profileComplete:!1})),
        resetDemo:()=>{
          try{
            window.localStorage.removeItem(u)
          }catch{}
          a({...c(),hydrated:!0})
        },
        saveApplication:s,
        toggleSaved:e=>n(t=>({...t,savedJobIds:t.savedJobIds.includes(e)?t.savedJobIds.filter(t=>t!==e):[...t.savedJobIds,e]})),
        respondInvite:(e,t,i)=>n(r=>{
          let a=r.invites.find(t=>t.id===e),n=r.invites.map(i=>i.id===e?{...i,status:t?"accepted":"declined"}:i);
          if(!t||!a)return{...r,invites:n};
          let s=r.jobs.find(e=>e.id===a.jobId),
          o=r.shifts.some(e=>e.jobId===a.jobId)?r.shifts:[
            {
              id:`shift-${a.id}`,
              jobId:a.jobId,
              employerId:a.employerId,
              employerName:a.employerName,
              title:a.title,
              dateLabel:a.dateLabel,
              start:a.start,
              end:a.end,
              rate:a.rate,
              hours:b(a.start,a.end),
              location:s?`${s.city}${s.district}${s.address}`:"地點依店家通知",
              meetingPoint:s?.meetingPoint??"依店家通知",
              contactName:"店家聯絡人",
              contactPhone:"02-0000-0000",
              dressCode:s?.dressCode??"依店家通知",
              bring:s?.bring??["身分證件"],
              insuranceStatus:s?.insuranceRequired?"待補資料":"尚未需要",
              check:"idle",
              workerConfirmedHours:!1,
              employerConfirmedHours:!1,
              payStatus:"pending",
              status:"future",
              note:i?`已接受邀請。${i}`:"已接受邀請，行前確認會在班前開放。",
              review:null
            },
            ...r.shifts
          ];
          return{...r,invites:n,shifts:o}
        }),
        markShift:(e,t)=>n(i=>({...i,shifts:i.shifts.map(i=>i.id===e?{...i,...t}:i)})),
        checkIn:e=>n(t=>({
          ...t,
          shifts:t.shifts.map(t=>t.id===e?{...t,check:"checkedIn",status:"upcoming",note:"已於現場掃描 QR 報到，上工時間開始計算。"}:t)
        })),
        checkOut:e=>n(t=>({
          ...t,
          shifts:t.shifts.map(t=>t.id===e?{...t,check:"checkedOut",status:"completed",payStatus:"pending",note:"已下工打卡，等待店家確認實際工時。"}:t)
        })),
        confirmHours:(e,t)=>n(i=>{
          let r=0,
          a=i.shifts.map(i=>{
            if(i.id!==e)return i;
            let a={
              ...i,
              workerConfirmedHours:"worker"===t||i.workerConfirmedHours,
              employerConfirmedHours:"employer"===t||i.employerConfirmedHours
            };
            return a.workerConfirmedHours&&a.employerConfirmedHours&&"available"!==i.payStatus?(r=Math.round(i.rate*i.hours),{...a,payStatus:"available",status:"completed",note:"雙方已確認工時，薪資轉為可提領。"}):a
          });
          if(!r)return{...i,shifts:a};
          let n=[
            {
              id:`w-${e}-${i.wallet.entries.length}`,
              label:`${i.shifts.find(t=>t.id===e)?.employerName??"班次"} \xb7 工時確認完成`,
              date:"剛剛",
              amount:r,
              status:"available",
              note:"雙方已確認工時"
            },
            ...i.wallet.entries
          ];
          return{
            ...i,
            shifts:a,
            wallet:{...i.wallet,available:i.wallet.available+r,pending:Math.max(0,i.wallet.pending-r),entries:n}
          }
        }),
        submitReview:(e,t,i)=>n(r=>({
          ...r,
          shifts:r.shifts.map(r=>r.id===e&&r.review?{...r,review:{...r.review,submitted:!0,scores:t,note:i,feedback:r.review.feedback}}:r)
        })),
        markThreadRead:e=>n(t=>({...t,threads:t.threads.map(t=>t.id===e?{...t,unread:0}:t)})),
        sendMessage:(e,t)=>n(i=>({
          ...i,
          threads:i.threads.map(i=>{
            if(i.id!==e)return i;
            let r={id:`m-${i.messages.length}-${Date.now()}`,from:"me",text:t,time:f()};
            return{...i,messages:[...i.messages,r]}
          })
        })),
        toggleBlock:e=>n(t=>({...t,threads:t.threads.map(t=>t.id===e?{...t,blocked:!t.blocked}:t)})),
        addBank:(e,t)=>n(i=>({...i,profile:{...i.profile,bank:{bank:e,account:t}}})),
        requestPayout:()=>n(e=>{
          if(e.wallet.available<=0)return e;
          let t=e.wallet.available;
          return{
            ...e,
            payoutCount:e.payoutCount+1,
            wallet:{
              available:0,
              pending:e.wallet.pending,
              entries:[
                {
                  id:`payout-${e.payoutCount+1}`,
                  label:`提領至${e.profile.bank?.bank??"銀行帳戶"}`,
                  date:"剛剛",
                  amount:t,
                  status:"paid",
                  note:"示範提領，不會真的匯款"
                },
                ...e.wallet.entries
              ]
            }
          }
        }),
        updateProfile:e=>n(t=>({...t,profile:{...t.profile,...e}})),
        updateAvailability:e=>n(t=>({...t,profile:{...t.profile,availability:{...t.profile.availability,...e}}})),
        updateNotifications:e=>n(t=>({...t,profile:{...t.profile,notifications:{...t.profile.notifications,...e}}})),
        issueQr:e=>{
          let t=`YB-${Math.random().toString(36).slice(2,6).toUpperCase()}-${Math.floor(90*Math.random()+10)}`;
          return n(i=>({...i,qrTokens:{...i.qrTokens,[e]:t}})),t
        },
        decideApplicant:(e,t)=>n(i=>({...i,applicants:i.applicants.map(i=>i.id===e?{...i,status:t}:i)})),
        postJob:e=>n(t=>({...t,jobs:[e,...t.jobs]})),
        reportNoShow:(e,t)=>n(i=>({
          ...i,
          disputes:[
            {
              id:`case-${i.disputes.length+1}`,
              shiftId:e,
              employerName:"好初食堂",
              kind:"未到回報",
              raisedBy:"employer",
              status:"待補件",
              openedAt:"剛剛",
              evidence:[t],
              timeline:[{at:"剛剛",text:"店家回報未到，並填寫原因"},{at:"剛剛",text:"系統比對 QR、時間、定位與訊息紀錄"},{at:"剛剛",text:"已通知工作者，可於 48 小時內申訴"}]
            },
            ...i.disputes
          ]
        })),
        addAppeal:e=>n(t=>({
          ...t,
          disputes:[
            {
              id:`case-${t.disputes.length+1}`,
              shiftId:e.shiftId,
              employerName:t.shifts.find(t=>t.id===e.shiftId)?.employerName??"店家",
              kind:e.kind,
              raisedBy:"worker",
              status:"審核中",
              openedAt:"剛剛",
              evidence:e.files.length?e.files:[e.note],
              timeline:[{at:"剛剛",text:`你提出${e.kind}申訴`},{at:"剛剛",text:"系統保留文字、照片與時間紀錄"},{at:"剛剛",text:"進入審核，預計 24–48 小時回覆"}]
            },
            ...t.disputes
          ]
        }))
      }),[n,s,r]);
      return(0,t.jsx)(p.Provider,{
        "data-source-location":"src/lib/demo/store.tsx:471:10","data-source-stack":'{"fileName":"src/lib/demo/store.tsx","lineNumber":471,"columnNumber":10,"endLine":471,"endColumn":77,"elementType":"DemoContext.Provider","tagName":"democontext.provider","attributes":[{"name":"value","hasValue":true,"line":471,"column":31}],"hasChildren":true,"parentElement":null}',"data-element-type":"DemoContext.Provider","data-line-number":"471","data-real-file":"src/lib/demo/store.tsx","data-real-line":"471","data-real-column":"10","data-injected-source":"enter-next",
        value:o,
        children:e
      })
    },
    "useDemo",
    0,
    function(){
      let e=(0,i.useContext)(p);
      if(!e)throw Error("useDemo must be used inside DemoProvider");
      return e
    }
  ],12694)
};
