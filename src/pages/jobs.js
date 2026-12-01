// Compiled module from src/components/app/screens/jobs-screen.tsx.
export default e=>{
  "use strict";
  var n=e.i(50629),a=e.i(83331),t=e.i(40635),s=e.i(25778),r=e.i(53864),l=e.i(12694),c=e.i(33384),o=e.i(20013),m=e.i(47221);
  let i="2026-11-30",u=["餐飲","活動","零售","物流","展場"],d=["早班 06–12","午班 12–18","晚班 18–24","夜班 00–06"],p={query:"",date:"all",slots:[],distance:0,categories:[],minRate:0,instant:!1,sort:"nearest"},b=[{value:"all",label:"不限日期"},{value:"today",label:"今天"},{value:"3days",label:"未來三天"},{value:"week",label:"本週"}],
  areasByCity={"台北市":["中正區","大同區","中山區","松山區","大安區","萬華區","信義區","士林區","北投區","內湖區","南港區","文山區"],"新北市":["板橋區","三重區","中和區","永和區","新莊區","新店區","土城區","蘆洲區","汐止區","樹林區","鶯歌區","三峽區","淡水區","瑞芳區","五股區","泰山區","林口區","深坑區","石碇區","坪林區","三芝區","石門區","八里區","平溪區","雙溪區","貢寮區","金山區","萬里區","烏來區"],"桃園市":["桃園區","中壢區","大溪區","楊梅區","蘆竹區","大園區","龜山區","八德區","龍潭區","平鎮區","新屋區","觀音區","復興區"],"台中市":["中區","東區","南區","西區","北區","西屯區","南屯區","北屯區","豐原區","大里區","太平區","清水區","沙鹿區","大甲區","東勢區","梧棲區","烏日區","神岡區","大肚區","大雅區","后里區","霧峰區","潭子區","龍井區","外埔區","和平區","石岡區","大安區","新社區"],"台南市":["中西區","東區","南區","北區","安平區","安南區","永康區","歸仁區","新化區","左鎮區","玉井區","楠西區","南化區","仁德區","關廟區","龍崎區","官田區","麻豆區","佳里區","西港區","七股區","將軍區","學甲區","北門區","新營區","後壁區","白河區","東山區","六甲區","下營區","柳營區","鹽水區","善化區","大內區","山上區","新市區","安定區"],"高雄市":["新興區","前金區","苓雅區","鹽埕區","鼓山區","旗津區","前鎮區","三民區","楠梓區","小港區","左營區","仁武區","大社區","岡山區","路竹區","阿蓮區","田寮區","燕巢區","橋頭區","梓官區","彌陀區","永安區","湖內區","鳳山區","大寮區","林園區","鳥松區","大樹區","旗山區","美濃區","六龜區","內門區","杉林區","甲仙區","桃源區","那瑪夏區","茂林區","茄萣區"]},
  cities=[{name:"台北市",latitude:25.033,longitude:121.5654},{name:"新北市",latitude:25.012,longitude:121.4657},{name:"桃園市",latitude:24.9937,longitude:121.301},{name:"台中市",latitude:24.1477,longitude:120.6736},{name:"台南市",latitude:22.9999,longitude:120.2269},{name:"高雄市",latitude:22.6273,longitude:120.3014}],
  distance=(e,n)=>{let a=Math.PI/180,t=(n.latitude-e.latitude)*a,s=(n.longitude-e.longitude)*a,r=Math.sin(t/2)**2+Math.cos(e.latitude*a)*Math.cos(n.latitude*a)*Math.sin(s/2)**2;return 12742*Math.asin(Math.sqrt(r))};
  // District labels follow the MIT-licensed use-tw-zipcode dataset; see THIRD_PARTY_NOTICES.md.
  let areaOptions={"台北市":["中正區","大同區","中山區","松山區","大安區","萬華區","信義區","士林區","北投區","內湖區","南港區","文山區"],"基隆市":["仁愛區","信義區","中正區","中山區","安樂區","暖暖區","七堵區"],"新北市":["萬里區","金山區","板橋區","汐止區","深坑區","石碇區","瑞芳區","平溪區","雙溪區","貢寮區","新店區","坪林區","烏來區","永和區","中和區","土城區","三峽區","樹林區","鶯歌區","三重區","新莊區","泰山區","林口區","蘆洲區","五股區","八里區","淡水區","三芝區","石門區"],"桃園市":["中壢區","平鎮區","龍潭區","楊梅區","新屋區","觀音區","桃園區","龜山區","八德區","大溪區","復興區","大園區","蘆竹區"],"新竹市":["東區","北區","香山區"],"新竹縣":["竹北市","湖口鄉","新豐鄉","新埔鎮","關西鎮","芎林鄉","寶山鄉","竹東鎮","五峰鄉","橫山鄉","尖石鄉","北埔鄉","峨眉鄉"],"苗栗縣":["竹南鎮","頭份市","三灣鄉","南庄鄉","獅潭鄉","後龍鎮","通霄鎮","苑裡鎮","苗栗市","造橋鄉","頭屋鄉","公館鄉","大湖鄉","泰安鄉","銅鑼鄉","三義鄉","西湖鄉","卓蘭鎮"],"台中市":["中區","東區","南區","西區","北區","北屯區","西屯區","南屯區","太平區","大里區","霧峰區","烏日區","豐原區","后里區","石岡區","東勢區","和平區","新社區","潭子區","大雅區","神岡區","大肚區","沙鹿區","龍井區","梧棲區","清水區","大甲區","外埔區","大安區"],"彰化縣":["彰化市","芬園鄉","花壇鄉","秀水鄉","鹿港鎮","福興鄉","線西鄉","和美鎮","伸港鄉","員林市","社頭鄉","永靖鄉","埔心鄉","溪湖鎮","大村鄉","埔鹽鄉","田中鎮","北斗鎮","田尾鄉","埤頭鄉","溪州鄉","竹塘鄉","二林鎮","大城鄉","芳苑鄉","二水鄉"],"南投縣":["南投市","中寮鄉","草屯鎮","國姓鄉","埔里鎮","仁愛鄉","名間鄉","集集鎮","水里鄉","魚池鄉","信義鄉","竹山鎮","鹿谷鄉"],"雲林縣":["斗南鎮","大埤鄉","虎尾鎮","土庫鎮","褒忠鄉","東勢鄉","臺西鄉","崙背鄉","麥寮鄉","斗六市","林內鄉","古坑鄉","莿桐鄉","西螺鎮","二崙鄉","北港鎮","水林鄉","口湖鄉","四湖鄉","元長鄉"],"嘉義市":["東區","西區"],"嘉義縣":["番路鄉","梅山鄉","竹崎鄉","阿里山","中埔鄉","大埔鄉","水上鄉","鹿草鄉","太保市","朴子市","東石鄉","六腳鄉","新港鄉","民雄鄉","大林鎮","溪口鄉","義竹鄉","布袋鎮"],"台南市":["中西區","東區","南區","北區","安平區","安南區","永康區","歸仁區","新化區","左鎮區","玉井區","楠西區","南化區","仁德區","關廟區","龍崎區","官田區","麻豆區","佳里區","西港區","七股區","將軍區","學甲區","北門區","新營區","後壁區","白河區","東山區","六甲區","下營區","柳營區","鹽水區","善化區","大內區","山上區","新市區","安定區"],"高雄市":["新興區","前金區","苓雅區","鹽埕區","鼓山區","旗津區","前鎮區","三民區","楠梓區","小港區","左營區","仁武區","大社區","東沙群島","南沙群島","岡山區","路竹區","阿蓮區","田寮區","燕巢區","橋頭區","梓官區","彌陀區","永安區","湖內區","鳳山區","大寮區","林園區","鳥松區","大樹區","旗山區","美濃區","六龜區","內門區","杉林區","甲仙區","桃源區","那瑪夏區","茂林區","茄萣區"],"屏東縣":["屏東市","三地門鄉","霧臺鄉","瑪家鄉","九如鄉","里港鄉","高樹鄉","鹽埔鄉","長治鄉","麟洛鄉","竹田鄉","內埔鄉","萬丹鄉","潮州鎮","泰武鄉","來義鄉","萬巒鄉","崁頂鄉","新埤鄉","南州鄉","林邊鄉","東港鎮","琉球鄉","佳冬鄉","新園鄉","枋寮鄉","枋山鄉","春日鄉","獅子鄉","車城鄉","牡丹鄉","恆春鎮","滿州鄉"],"台東縣":["臺東市","綠島鄉","蘭嶼鄉","延平鄉","卑南鄉","鹿野鄉","關山鎮","海端鄉","池上鄉","東河鄉","成功鎮","長濱鄉","太麻里鄉","金峰鄉","大武鄉","達仁鄉"],"花蓮縣":["花蓮市","新城鄉","秀林鄉","吉安鄉","壽豐鄉","鳳林鎮","光復鄉","豐濱鄉","瑞穗鄉","萬榮鄉","玉里鎮","卓溪鄉","富里鄉"],"宜蘭縣":["宜蘭市","頭城鎮","礁溪鄉","壯圍鄉","員山鄉","羅東鎮","三星鄉","大同鄉","五結鄉","冬山鄉","蘇澳鎮","南澳鄉","釣魚台列嶼"],"澎湖縣":["馬公市","西嶼鄉","望安鄉","七美鄉","白沙鄉","湖西鄉"],"金門縣":["金沙鎮","金湖鎮","金寧鄉","金城鎮","烈嶼鄉","烏坵鄉"],"連江縣":["南竿鄉","北竿鄉","莒光鄉","東引鄉"]},
  cityCenters=[{name:"台北市",latitude:25.033,longitude:121.5654},{name:"基隆市",latitude:25.1283,longitude:121.7419},{name:"新北市",latitude:25.012,longitude:121.4657},{name:"桃園市",latitude:24.9937,longitude:121.301},{name:"新竹市",latitude:24.8138,longitude:120.9675},{name:"新竹縣",latitude:24.839,longitude:121.007},{name:"苗栗縣",latitude:24.56,longitude:120.82},{name:"台中市",latitude:24.1477,longitude:120.6736},{name:"彰化縣",latitude:24.0717,longitude:120.541},{name:"南投縣",latitude:23.9157,longitude:120.685},{name:"雲林縣",latitude:23.7092,longitude:120.431},{name:"嘉義市",latitude:23.4801,longitude:120.449},{name:"嘉義縣",latitude:23.459,longitude:120.333},{name:"台南市",latitude:22.9999,longitude:120.2269},{name:"高雄市",latitude:22.6273,longitude:120.3014},{name:"屏東縣",latitude:22.676,longitude:120.493},{name:"台東縣",latitude:22.755,longitude:121.145},{name:"花蓮縣",latitude:23.987,longitude:121.601},{name:"宜蘭縣",latitude:24.757,longitude:121.753},{name:"澎湖縣",latitude:23.57,longitude:119.57},{name:"金門縣",latitude:24.45,longitude:118.32},{name:"連江縣",latitude:26.16,longitude:119.95}];
  function x({title:e,count:t,href:r}){
    return(0,n.jsxs)("div",{
      "data-source-location":"src/components/app/screens/jobs-screen.tsx:101:5","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":101,"columnNumber":5,"endLine":111,"endColumn":11,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":101,"column":9}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"101","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"101","data-real-column":"5","data-injected-source":"enter-next",
      className:"mb-2.5 mt-6 flex items-end justify-between",
      children:[
        (0,n.jsxs)("h2",{
          "data-source-location":"src/components/app/screens/jobs-screen.tsx:102:7","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":102,"columnNumber":7,"endLine":105,"endColumn":12,"elementType":"h2","tagName":"h2","attributes":[{"name":"className","hasValue":true,"line":102,"column":10}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"h2","data-line-number":"102","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"102","data-real-column":"7","data-injected-source":"enter-next",
          className:"text-[15px] font-bold",
          children:[
            e,
            "number"==typeof t?(0,n.jsx)("span",{
              "data-source-location":"src/components/app/screens/jobs-screen.tsx:104:38","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":104,"columnNumber":38,"endLine":104,"endColumn":111,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":104,"column":43}],"hasChildren":true,"parentElement":null}',"data-element-type":"span","data-line-number":"104","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"104","data-real-column":"38","data-injected-source":"enter-next",
              className:"ml-1.5 font-mono text-[11px] text-ink/60",
              children:t
            }):null
          ]
        }),
        r?(0,n.jsxs)(a.default,{
          "data-source-location":"src/components/app/screens/jobs-screen.tsx:107:9","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":107,"columnNumber":9,"endLine":109,"endColumn":16,"elementType":"Link","tagName":"link","attributes":[{"name":"href","hasValue":true,"line":107,"column":14},{"name":"className","hasValue":true,"line":107,"column":26}],"hasChildren":true,"parentElement":null}',"data-element-type":"Link","data-line-number":"107","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"107","data-real-column":"9","data-injected-source":"enter-next",
          href:r,
          className:"flex items-center text-[11.5px] text-ink/65",
          children:[
            "看全部 ",
            (0,n.jsx)(s.s,{
              "data-source-location":"src/components/app/screens/jobs-screen.tsx:108:15","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":108,"columnNumber":15,"endLine":108,"endColumn":46,"elementType":"RiArrowRightSLine","tagName":"riarrowrightsline","attributes":[{"name":"size","hasValue":true,"line":108,"column":33}],"hasChildren":false,"parentElement":"Link"}',"data-element-type":"RiArrowRightSLine","data-line-number":"108","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"108","data-real-column":"15","data-injected-source":"enter-next",
              size:14
            })
          ]
        }):null
      ]
    })
  }
  e.s([
    "JobsScreen",
    0,
    function(){
      let{state:e}=(0,l.useDemo)(),[N,j]=(0,t.useState)(p),[h,f]=(0,t.useState)(p),[y,C]=(0,t.useState)(!1),[locationOpen,setLocationOpen]=(0,t.useState)(!1),[position,setPosition]=(0,t.useState)(null),[locationStatus,setLocationStatus]=(0,t.useState)("正在取得位置…"),[selectedCity,setSelectedCity]=(0,t.useState)(e.profile.city),[selectedAreas,setSelectedAreas]=(0,t.useState)(e.profile.areas),_detectedLocation=(0,t.useRef)({city:null,district:null}),
      _locationEffect=(0,t.useEffect)(()=>{
        if(!navigator.geolocation){setLocationStatus("此裝置不支援定位");return}
        let watchId=navigator.geolocation.watchPosition(({coords})=>{
          let point={latitude:coords.latitude,longitude:coords.longitude};
          setPosition(point);
          let city=cityCenters.reduce((best,item)=>distance(point,item)<distance(point,best)?item:best,cityCenters[0]);
          if(distance(point,city)<120){
            let cityChanged=_detectedLocation.current.city!==city.name;
            if(cityChanged){
              setSelectedCity(city.name);
              setSelectedAreas([])
            }
            if(city.name==="台北市"){
              let taipeiCenters={"中正區":[25.0324,121.5199],"大同區":[25.0636,121.513],"中山區":[25.064,121.533],"松山區":[25.05,121.577],"大安區":[25.026,121.543],"萬華區":[25.035,121.499],"信義區":[25.033,121.57],"士林區":[25.092,121.525],"北投區":[25.132,121.498],"內湖區":[25.083,121.589],"南港區":[25.055,121.607],"文山區":[24.989,121.57]};
              let district=Object.entries(taipeiCenters).reduce((best,[name,coords])=>distance(point,{latitude:coords[0],longitude:coords[1]})<distance(point,{latitude:best[1][0],longitude:best[1][1]})?[name,coords]:best,Object.entries(taipeiCenters)[0])[0];
              if(cityChanged||_detectedLocation.current.district!==district)setSelectedAreas([district]);
              _detectedLocation.current={city:city.name,district}
            }else if(cityChanged){
              _detectedLocation.current={city:city.name,district:null}
            }
          }
          setLocationStatus("已更新目前位置")
        },()=>setLocationStatus("無法取得位置，請確認定位權限"),{enableHighAccuracy:!0,maximumAge:5000,timeout:15000});
        return()=>navigator.geolocation.clearWatch(watchId)
      },[]),
      nearbyJobs=(0,t.useMemo)(()=>{
        return r.Y.map(job=>({...job,distanceKm:position&&job.latitude&&job.longitude?distance(position,job):job.distanceKm})).filter(job=>job.distanceKm<=10).sort((a,b)=>a.distanceKm-b.distanceKm)
      },[position]),
      k=(0,t.useMemo)(()=>{
        let e;
        return e=N.query.trim().toLowerCase(),r.Y.map(n=>({...n,distanceKm:position&&n.latitude&&n.longitude?distance(position,n):n.distanceKm})).filter(n=>{
          var a;
          let t=r.u.find(e=>e.id===n.employerId),s=`${n.title} ${n.district} ${n.category} ${t?.name??""} ${n.tags.join(" ")}`.toLowerCase();
          return(!e||s.includes(e))&&n.city===selectedCity&&(!selectedAreas.length||selectedAreas.includes(n.district))&&("all"===(a=N.date)||("today"===a?n.date===i:"3days"===a?n.date>i&&n.date<="2026-12-03":n.date<="2026-12-07"))&&function(e,n){
            if(!n.length)return!0;
            let a=Number(e.start.split(":")[0]);
            return n.includes(d[0])&&a>=6&&a<12||n.includes(d[1])&&a>=12&&a<18||n.includes(d[2])&&a>=18&&a<24||n.includes(d[3])&&a<6
          }(n,N.slots)&&(!N.distance||n.distanceKm<=N.distance)&&(!N.categories.length||N.categories.includes(n.category))&&(!N.minRate||n.rate>=N.minRate)&&(!N.instant||n.instant)
        }).sort((e,n)=>"rate"===N.sort?n.rate-e.rate:"newest"===N.sort?n.date.localeCompare(e.date):e.distanceKm-n.distanceKm)
      },[N,selectedCity,selectedAreas,position]),v=+("all"!==N.date)+ +!!N.slots.length+ +!!N.distance+ +!!N.categories.length+ +!!N.minRate+ +!!N.instant,g=v>0||N.query.trim().length>0,L=r.Y.filter(job=>job.city===selectedCity&&(!selectedAreas.length||selectedAreas.includes(job.district))&&job.date===i),V=r.Y.filter(job=>job.city===selectedCity&&(!selectedAreas.length||selectedAreas.includes(job.district))&&(job.instant||job.rate>=250)),T=r.Y.filter(job=>job.city===selectedCity&&(!selectedAreas.length||selectedAreas.includes(job.district))&&["emp-1","emp-2","emp-6"].includes(job.employerId)),E=(e,n)=>e.includes(n)?e.filter(e=>e!==n):[...e,n];
      return(0,n.jsxs)("div",{
        "data-source-location":"src/components/app/screens/jobs-screen.tsx:144:5","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":144,"columnNumber":5,"endLine":492,"endColumn":11,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":144,"column":9}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"144","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"144","data-real-column":"5","data-injected-source":"enter-next",
        className:"flex flex-col pb-2",
        children:[
          (0,n.jsxs)("header",{
            "data-source-location":"src/components/app/screens/jobs-screen.tsx:145:7","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":145,"columnNumber":7,"endLine":160,"endColumn":16,"elementType":"header","tagName":"header","attributes":[{"name":"className","hasValue":true,"line":145,"column":14}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"header","data-line-number":"145","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"145","data-real-column":"7","data-injected-source":"enter-next",
            className:"flex items-center justify-between pb-3 pt-1",
            children:[
              (0,n.jsxs)("div",{
                "data-source-location":"src/components/app/screens/jobs-screen.tsx:146:9","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":146,"columnNumber":9,"endLine":149,"endColumn":15,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"header"}',"data-element-type":"div","data-line-number":"146","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"146","data-real-column":"9","data-injected-source":"enter-next",
                children:[
                  (0,n.jsx)(o.Q,{
                    "data-source-location":"src/components/app/screens/jobs-screen.tsx:147:11","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":147,"columnNumber":11,"endLine":147,"endColumn":35,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Label","data-line-number":"147","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"147","data-real-column":"11","data-injected-source":"enter-next",
                    children:"有班 YOUBAN"
                  }),
                  (0,n.jsx)("h1",{
                    "data-source-location":"src/components/app/screens/jobs-screen.tsx:148:11","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":148,"columnNumber":11,"endLine":148,"endColumn":84,"elementType":"h1","tagName":"h1","attributes":[{"name":"className","hasValue":true,"line":148,"column":14}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"h1","data-line-number":"148","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"148","data-real-column":"11","data-injected-source":"enter-next",
                    className:"mt-1 text-[21px] font-bold leading-tight",
                    children:"薇薇，今天想上什麼班？"
                  })
                ]
              }),
              (0,n.jsxs)(a.default,{
                "data-source-location":"src/components/app/screens/jobs-screen.tsx:150:9","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":150,"columnNumber":9,"endLine":159,"endColumn":16,"elementType":"Link","tagName":"link","attributes":[{"name":"href","hasValue":true,"line":151,"column":10},{"name":"aria-label","hasValue":true,"line":152,"column":10},{"name":"className","hasValue":true,"line":153,"column":10}],"hasChildren":true,"parentElement":"header"}',"data-element-type":"Link","data-line-number":"150","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"150","data-real-column":"9","data-injected-source":"enter-next",
                href:"/messages",
                "aria-label":"訊息與通知",
                className:"relative flex size-10 items-center justify-center rounded-full border border-ink/[0.12] bg-card",
                children:[
                  (0,n.jsx)(s._,{
                    "data-source-location":"src/components/app/screens/jobs-screen.tsx:155:11","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":155,"columnNumber":11,"endLine":155,"endColumn":35,"elementType":"RiBellLine","tagName":"ribellline","attributes":[{"name":"size","hasValue":true,"line":155,"column":22}],"hasChildren":false,"parentElement":"Link"}',"data-element-type":"RiBellLine","data-line-number":"155","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"155","data-real-column":"11","data-injected-source":"enter-next",
                    size:18
                  }),
                  e.threads.some(e=>e.unread>0)?(0,n.jsx)("span",{
                    "data-source-location":"src/components/app/screens/jobs-screen.tsx:157:13","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":157,"columnNumber":13,"endLine":157,"endColumn":87,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":157,"column":18}],"hasChildren":false,"parentElement":null}',"data-element-type":"span","data-line-number":"157","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"157","data-real-column":"13","data-injected-source":"enter-next",
                    className:"absolute right-2 top-2 size-1.5 rounded-full bg-flame"
                  }):null
                ]
              })
            ]
          }),
          (0,n.jsxs)("button",{
            type:"button",
            onClick:()=>setLocationOpen(!0),
            "aria-label":"選擇所在縣市與地區",
            className:"mb-3 flex w-fit items-center gap-1.5 rounded-full border border-ink/[0.12] bg-card px-3 py-1.5 text-[11.5px]",
            children:[
              (0,n.jsx)(s.V,{
                "data-source-location":"src/components/app/screens/jobs-screen.tsx:166:9","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":166,"columnNumber":9,"endLine":166,"endColumn":60,"elementType":"RiMapPin2Line","tagName":"rimappin2line","attributes":[{"name":"size","hasValue":true,"line":166,"column":23},{"name":"className","hasValue":true,"line":166,"column":33}],"hasChildren":false,"parentElement":"Link"}',"data-element-type":"RiMapPin2Line","data-line-number":"166","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"166","data-real-column":"9","data-injected-source":"enter-next",
                size:13,
                className:"text-ink/65"
              }),
              selectedCity,
              " · ",
              selectedAreas.join("、")||"選擇地區",
              (0,n.jsx)(s.s,{
                "data-source-location":"src/components/app/screens/jobs-screen.tsx:168:9","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":168,"columnNumber":9,"endLine":168,"endColumn":64,"elementType":"RiArrowRightSLine","tagName":"riarrowrightsline","attributes":[{"name":"size","hasValue":true,"line":168,"column":27},{"name":"className","hasValue":true,"line":168,"column":37}],"hasChildren":false,"parentElement":"Link"}',"data-element-type":"RiArrowRightSLine","data-line-number":"168","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"168","data-real-column":"9","data-injected-source":"enter-next",
                size:13,
                className:"text-ink/65"
              })
            ]
          }),
          (0,n.jsxs)("div",{
            "data-source-location":"src/components/app/screens/jobs-screen.tsx:171:7","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":171,"columnNumber":7,"endLine":236,"endColumn":13,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":171,"column":11}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"171","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"171","data-real-column":"7","data-injected-source":"enter-next",
            className:"sticky top-0 z-10 -mx-5 bg-background/90 px-5 pb-2 pt-1 backdrop-blur",
            children:[
              (0,n.jsxs)("div",{
                "data-source-location":"src/components/app/screens/jobs-screen.tsx:172:9","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":172,"columnNumber":9,"endLine":190,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":172,"column":13}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"172","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"172","data-real-column":"9","data-injected-source":"enter-next",
                className:"flex h-11 items-center gap-2 rounded-full border border-ink/[0.12] bg-card px-4",
                children:[
                  (0,n.jsx)(s.Z,{
                    "data-source-location":"src/components/app/screens/jobs-screen.tsx:173:11","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":173,"columnNumber":11,"endLine":173,"endColumn":61,"elementType":"RiSearchLine","tagName":"risearchline","attributes":[{"name":"size","hasValue":true,"line":173,"column":24},{"name":"className","hasValue":true,"line":173,"column":34}],"hasChildren":false,"parentElement":"div"}',"data-element-type":"RiSearchLine","data-line-number":"173","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"173","data-real-column":"11","data-injected-source":"enter-next",
                    size:16,
                    className:"text-ink/60"
                  }),
                  (0,n.jsx)("input",{
                    "data-source-location":"src/components/app/screens/jobs-screen.tsx:174:11","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":174,"columnNumber":11,"endLine":180,"endColumn":13,"elementType":"input","tagName":"input","attributes":[{"name":"value","hasValue":true,"line":175,"column":12},{"name":"onChange","hasValue":true,"line":176,"column":12},{"name":"placeholder","hasValue":true,"line":177,"column":12},{"name":"aria-label","hasValue":true,"line":178,"column":12},{"name":"className","hasValue":true,"line":179,"column":12}],"hasChildren":false,"parentElement":"div"}',"data-element-type":"input","data-line-number":"174","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"174","data-real-column":"11","data-injected-source":"enter-next",
                    value:N.query,
                    onChange:e=>j({...N,query:e.target.value}),
                    placeholder:"搜尋職缺、店家或區域",
                    "aria-label":"搜尋職缺",
                    className:"h-full w-full bg-transparent text-[13px] outline-none placeholder:text-ink/[0.35]"
                  }),
                  N.query?(0,n.jsx)("button",{
                    "data-source-location":"src/components/app/screens/jobs-screen.tsx:182:13","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":182,"columnNumber":13,"endLine":188,"endColumn":22,"elementType":"button","tagName":"button","attributes":[{"name":"type","hasValue":true,"line":183,"column":14},{"name":"onClick","hasValue":true,"line":184,"column":14},{"name":"className","hasValue":true,"line":185,"column":14}],"hasChildren":true,"parentElement":null}',"data-element-type":"button","data-line-number":"182","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"182","data-real-column":"13","data-injected-source":"enter-next",
                    type:"button",
                    onClick:()=>j({...N,query:""}),
                    className:"text-[11px] text-ink/60",
                    children:"清除"
                  }):null
                ]
              }),
              (0,n.jsxs)("div",{
                "data-source-location":"src/components/app/screens/jobs-screen.tsx:191:9","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":191,"columnNumber":9,"endLine":235,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":191,"column":13}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"191","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"191","data-real-column":"9","data-injected-source":"enter-next",
                className:"no-scrollbar mt-2 flex items-center gap-2 overflow-x-auto pb-1",
                children:[
                  (0,n.jsxs)("button",{
                    "data-source-location":"src/components/app/screens/jobs-screen.tsx:192:11","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":192,"columnNumber":11,"endLine":202,"endColumn":20,"elementType":"button","tagName":"button","attributes":[{"name":"type","hasValue":true,"line":193,"column":12},{"name":"onClick","hasValue":true,"line":194,"column":12},{"name":"className","hasValue":true,"line":195,"column":12}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"button","data-line-number":"192","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"192","data-real-column":"11","data-injected-source":"enter-next",
                    type:"button",
                    onClick:()=>{
                      f(N),C(!0)
                    },
                    className:(0,m.f)("flex h-8 shrink-0 items-center gap-1.5 rounded-full border px-3 text-[12px] font-medium",v?"border-ink bg-ink text-paper":"border-ink/[0.15] bg-card"),
                    children:[
                      (0,n.jsx)(s.R,{
                        "data-source-location":"src/components/app/screens/jobs-screen.tsx:200:13","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":200,"columnNumber":13,"endLine":200,"endColumn":40,"elementType":"RiFilter3Line","tagName":"rifilter3line","attributes":[{"name":"size","hasValue":true,"line":200,"column":27}],"hasChildren":false,"parentElement":"button"}',"data-element-type":"RiFilter3Line","data-line-number":"200","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"200","data-real-column":"13","data-injected-source":"enter-next",
                        size:14
                      }),
                      "篩選",
                      v?` \xb7 ${v}`:""
                    ]
                  }),
                  [{value:"nearest",label:"最近"},{value:"rate",label:"時薪高"},{value:"newest",label:"最新"}].map(e=>(0,n.jsx)("button",{
                    "data-source-location":"src/components/app/screens/jobs-screen.tsx:210:13","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":210,"columnNumber":13,"endLine":222,"endColumn":22,"elementType":"button","tagName":"button","attributes":[{"name":"key","hasValue":true,"line":211,"column":14},{"name":"type","hasValue":true,"line":212,"column":14},{"name":"onClick","hasValue":true,"line":213,"column":14},{"name":"className","hasValue":true,"line":214,"column":14}],"hasChildren":true,"parentElement":null}',"data-element-type":"button","data-line-number":"210","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"210","data-real-column":"13","data-injected-source":"enter-next",
                    type:"button",
                    onClick:()=>j({...N,sort:e.value}),
                    className:(0,m.f)("h-8 shrink-0 rounded-full border px-3 text-[12px]",N.sort===e.value?"border-ink/70 bg-lime font-medium text-ink":"border-ink/[0.15] bg-card text-ink/60"),
                    children:e.label
                  },e.value)),
                  (0,n.jsxs)("button",{
                    "data-source-location":"src/components/app/screens/jobs-screen.tsx:224:11","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":224,"columnNumber":11,"endLine":234,"endColumn":20,"elementType":"button","tagName":"button","attributes":[{"name":"type","hasValue":true,"line":225,"column":12},{"name":"onClick","hasValue":true,"line":226,"column":12},{"name":"className","hasValue":true,"line":227,"column":12}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"button","data-line-number":"224","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"224","data-real-column":"11","data-injected-source":"enter-next",
                    type:"button",
                    onClick:()=>j({...N,instant:!N.instant}),
                    className:(0,m.f)("flex h-8 shrink-0 items-center gap-1 rounded-full border px-3 text-[12px]",N.instant?"border-ink/70 bg-lime font-medium":"border-ink/[0.15] bg-card text-ink/60"),
                    children:[
                      (0,n.jsx)(s.T,{
                        "data-source-location":"src/components/app/screens/jobs-screen.tsx:232:13","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":232,"columnNumber":13,"endLine":232,"endColumn":43,"elementType":"RiFlashlightFill","tagName":"riflashlightfill","attributes":[{"name":"size","hasValue":true,"line":232,"column":30}],"hasChildren":false,"parentElement":"button"}',"data-element-type":"RiFlashlightFill","data-line-number":"232","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"232","data-real-column":"13","data-injected-source":"enter-next",
                        size:12
                      }),
                      "可即時上工"
                    ]
                  })
                ]
              })
            ]
          }),
          g?(0,n.jsxs)(n.Fragment,{
            children:[
              (0,n.jsx)(x,{
                "data-source-location":"src/components/app/screens/jobs-screen.tsx:240:11","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":240,"columnNumber":11,"endLine":240,"endColumn":63,"elementType":"SectionTitle","tagName":"sectiontitle","attributes":[{"name":"title","hasValue":true,"line":240,"column":24},{"name":"count","hasValue":true,"line":240,"column":37}],"hasChildren":false,"parentElement":null}',"data-element-type":"SectionTitle","data-line-number":"240","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"240","data-real-column":"11","data-injected-source":"enter-next",
                title:"符合條件",
                count:k.length
              }),
              k.length?(0,n.jsx)("div",{
                "data-source-location":"src/components/app/screens/jobs-screen.tsx:242:13","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":242,"columnNumber":13,"endLine":246,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":242,"column":17}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"242","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"242","data-real-column":"13","data-injected-source":"enter-next",
                className:"space-y-3",
                children:k.map(e=>(0,n.jsx)(c.P,{
                  "data-source-location":"src/components/app/screens/jobs-screen.tsx:244:17","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":244,"columnNumber":17,"endLine":244,"endColumn":51,"elementType":"JobCard","tagName":"jobcard","attributes":[{"name":"key","hasValue":true,"line":244,"column":25},{"name":"job","hasValue":true,"line":244,"column":38}],"hasChildren":false,"parentElement":null}',"data-element-type":"JobCard","data-line-number":"244","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"244","data-real-column":"17","data-injected-source":"enter-next",
                  job:e
                },e.id))
              }):(0,n.jsx)(o.k,{
                "data-source-location":"src/components/app/screens/jobs-screen.tsx:248:13","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":248,"columnNumber":13,"endLine":252,"endColumn":15,"elementType":"EmptyState","tagName":"emptystate","attributes":[{"name":"title","hasValue":true,"line":249,"column":14},{"name":"text","hasValue":true,"line":250,"column":14},{"name":"action","hasValue":true,"line":251,"column":14}],"hasChildren":false,"parentElement":null}',"data-element-type":"EmptyState","data-line-number":"248","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"248","data-real-column":"13","data-injected-source":"enter-next",
                title:"目前沒有符合的班",
                text:"放寬日期或距離，或關掉「可即時上工」，看看其他時段。",
                action:(0,n.jsx)(o.K,{
                  "data-source-location":"src/components/app/screens/jobs-screen.tsx:251:23","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":251,"columnNumber":23,"endLine":251,"endColumn":105,"elementType":"Button","tagName":"button","attributes":[{"name":"variant","hasValue":true,"line":251,"column":30},{"name":"onClick","hasValue":true,"line":251,"column":48}],"hasChildren":true,"parentElement":null}',"data-element-type":"Button","data-line-number":"251","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"251","data-real-column":"23","data-injected-source":"enter-next",
                  variant:"outline",
                  onClick:()=>j(p),
                  children:"清除篩選"
                })
              })
            ]
          }):(0,n.jsxs)(n.Fragment,{
            children:[
              (0,n.jsxs)(o.N,{
                "data-source-location":"src/components/app/screens/jobs-screen.tsx:257:11","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":257,"columnNumber":11,"endLine":283,"endColumn":18,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":257,"column":16}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"257","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"257","data-real-column":"11","data-injected-source":"enter-next",
                className:"mt-3 overflow-hidden bg-lime p-0",
                children:[
                  (0,n.jsxs)("div",{
                    "data-source-location":"src/components/app/screens/jobs-screen.tsx:258:13","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":258,"columnNumber":13,"endLine":267,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":258,"column":17}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"258","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"258","data-real-column":"13","data-injected-source":"enter-next",
                    className:"flex items-center justify-between px-4 py-3.5",
                    children:[
                      (0,n.jsxs)("div",{
                        "data-source-location":"src/components/app/screens/jobs-screen.tsx:259:15","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":259,"columnNumber":15,"endLine":263,"endColumn":21,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"259","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"259","data-real-column":"15","data-injected-source":"enter-next",
                        children:[
                          (0,n.jsxs)(o.Q,{
                            "data-source-location":"src/components/app/screens/jobs-screen.tsx:260:17","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":260,"columnNumber":17,"endLine":260,"endColumn":74,"elementType":"Label","tagName":"label","attributes":[{"name":"className","hasValue":true,"line":260,"column":23}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Label","data-line-number":"260","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"260","data-real-column":"17","data-injected-source":"enter-next",
                            className:"text-ink/65",
                            children:["今天 · ","11/30（一）"]
                          }),
                          (0,n.jsxs)("p",{
                            "data-source-location":"src/components/app/screens/jobs-screen.tsx:261:17","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":261,"columnNumber":17,"endLine":261,"endColumn":104,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":261,"column":19}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"261","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"261","data-real-column":"17","data-injected-source":"enter-next",
                            className:"mt-1 text-[17px] font-bold leading-tight",
                            children:["今天有 ",L.length," 個班等你"]
                          }),
                          (0,n.jsxs)("p",{
                            "data-source-location":"src/components/app/screens/jobs-screen.tsx:262:17","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":262,"columnNumber":17,"endLine":262,"endColumn":129,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":262,"column":19}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"262","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"262","data-real-column":"17","data-injected-source":"enter-next",
                            className:"mt-1 text-[11.5px] text-ink/60",
                            children:["離你最近的 ",Math.min(...L.map(e=>e.distanceKm))," 公里"]
                          })
                        ]
                      }),
                      (0,n.jsx)("span",{
                        "data-source-location":"src/components/app/screens/jobs-screen.tsx:264:15","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":264,"columnNumber":15,"endLine":266,"endColumn":22,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":264,"column":20}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"span","data-line-number":"264","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"264","data-real-column":"15","data-injected-source":"enter-next",
                        className:"flex size-14 items-center justify-center rounded-full bg-ink text-lime",
                        children:(0,n.jsx)(s.T,{
                          "data-source-location":"src/components/app/screens/jobs-screen.tsx:265:17","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":265,"columnNumber":17,"endLine":265,"endColumn":47,"elementType":"RiFlashlightFill","tagName":"riflashlightfill","attributes":[{"name":"size","hasValue":true,"line":265,"column":34}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"RiFlashlightFill","data-line-number":"265","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"265","data-real-column":"17","data-injected-source":"enter-next",
                          size:24
                        })
                      })
                    ]
                  }),
                  (0,n.jsx)("div",{
                    "data-source-location":"src/components/app/screens/jobs-screen.tsx:268:13","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":268,"columnNumber":13,"endLine":282,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":268,"column":17}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"268","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"268","data-real-column":"13","data-injected-source":"enter-next",
                    className:"flex gap-2 overflow-x-auto border-t border-ink/10 px-4 py-3 no-scrollbar",
                    children:L.map(e=>(0,n.jsxs)(a.default,{
                      "data-source-location":"src/components/app/screens/jobs-screen.tsx:270:17","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":270,"columnNumber":17,"endLine":280,"endColumn":24,"elementType":"Link","tagName":"link","attributes":[{"name":"key","hasValue":true,"line":271,"column":18},{"name":"href","hasValue":true,"line":272,"column":18},{"name":"className","hasValue":true,"line":273,"column":18}],"hasChildren":true,"parentElement":null}',"data-element-type":"Link","data-line-number":"270","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"270","data-real-column":"17","data-injected-source":"enter-next",
                      href:`/jobs/${e.id}`,
                      className:"min-w-[168px] rounded-2xl bg-card/90 px-3 py-2.5 text-[12px] transition hover:bg-card",
                      children:[
                        (0,n.jsx)("p",{
                          "data-source-location":"src/components/app/screens/jobs-screen.tsx:275:19","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":275,"columnNumber":19,"endLine":275,"endColumn":72,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":275,"column":21}],"hasChildren":true,"parentElement":"Link"}',"data-element-type":"p","data-line-number":"275","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"275","data-real-column":"19","data-injected-source":"enter-next",
                          className:"truncate font-semibold",
                          children:e.title
                        }),
                        (0,n.jsxs)("p",{
                          "data-source-location":"src/components/app/screens/jobs-screen.tsx:276:19","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":276,"columnNumber":19,"endLine":279,"endColumn":23,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":276,"column":21}],"hasChildren":true,"parentElement":"Link"}',"data-element-type":"p","data-line-number":"276","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"276","data-real-column":"19","data-injected-source":"enter-next",
                          className:"mt-1 flex items-center gap-1 text-[11px] text-ink/60",
                          children:[
                            (0,n.jsx)(s.c,{
                              "data-source-location":"src/components/app/screens/jobs-screen.tsx:277:21","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":277,"columnNumber":21,"endLine":277,"endColumn":45,"elementType":"RiTimeLine","tagName":"ritimeline","attributes":[{"name":"size","hasValue":true,"line":277,"column":32}],"hasChildren":false,"parentElement":"p"}',"data-element-type":"RiTimeLine","data-line-number":"277","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"277","data-real-column":"21","data-injected-source":"enter-next",
                              size:11
                            }),
                            e.start,
                            "–",
                            e.end,
                            " · ",
                            (0,o.z)(e.rate),
                            "/時"
                          ]
                        })
                      ]
                    },e.id))
                  })
                ]
              }),
              (0,n.jsx)(x,{
                "data-source-location":"src/components/app/screens/jobs-screen.tsx:285:11","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":285,"columnNumber":11,"endLine":285,"endColumn":60,"elementType":"SectionTitle","tagName":"sectiontitle","attributes":[{"name":"title","hasValue":true,"line":285,"column":24},{"name":"count","hasValue":true,"line":285,"column":37}],"hasChildren":false,"parentElement":null}',"data-element-type":"SectionTitle","data-line-number":"285","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"285","data-real-column":"11","data-injected-source":"enter-next",
                title:"附近職缺",
                count:nearbyJobs.length
              }),
              (0,n.jsx)(o.N,{
                "data-source-location":"src/components/app/screens/jobs-screen.tsx:286:11","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":286,"columnNumber":11,"endLine":317,"endColumn":18,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":286,"column":16}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"286","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"286","data-real-column":"11","data-injected-source":"enter-next",
                className:"overflow-hidden p-0",
                children:(0,n.jsxs)("div",{
                  "data-source-location":"src/components/app/screens/jobs-screen.tsx:287:13","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":287,"columnNumber":13,"endLine":316,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":287,"column":17}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"287","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"287","data-real-column":"13","data-injected-source":"enter-next",
                  className:"paper-grid relative h-[168px] bg-[#EFE9DA]",
                  children:[
                    (0,n.jsx)("div",{
                      "data-source-location":"src/components/app/screens/jobs-screen.tsx:288:15","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":288,"columnNumber":15,"endLine":288,"endColumn":108,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":288,"column":19}],"hasChildren":false,"parentElement":"div"}',"data-element-type":"div","data-line-number":"288","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"288","data-real-column":"15","data-injected-source":"enter-next",
                      className:"absolute inset-x-0 top-1/2 h-8 -translate-y-1/2 rotate-[-6deg] bg-card/70"
                    }),
                    (0,n.jsx)("div",{
                      "data-source-location":"src/components/app/screens/jobs-screen.tsx:289:15","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":289,"columnNumber":15,"endLine":289,"endColumn":91,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":289,"column":19}],"hasChildren":false,"parentElement":"div"}',"data-element-type":"div","data-line-number":"289","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"289","data-real-column":"15","data-injected-source":"enter-next",
                      className:"absolute inset-y-0 left-1/3 w-7 rotate-[9deg] bg-card/60"
                    }),
                    position?(0,n.jsxs)("div",{
                      className:"absolute left-1/2 top-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center",
                      "aria-label":"目前所在位置",
                      children:[
                        (0,n.jsx)("span",{className:"size-4 rounded-full border-2 border-card bg-flame shadow-md"}),
                        (0,n.jsx)("span",{className:"mt-1 rounded-full bg-card/95 px-2 py-0.5 text-[9px] font-medium shadow-sm",children:"你的位置"})
                      ]
                    }):null,
                    nearbyJobs.slice(0,3).map((e,t)=>(0,n.jsxs)(a.default,{
                      "data-source-location":"src/components/app/screens/jobs-screen.tsx:291:17","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":291,"columnNumber":17,"endLine":306,"endColumn":24,"elementType":"Link","tagName":"link","attributes":[{"name":"key","hasValue":true,"line":292,"column":18},{"name":"href","hasValue":true,"line":293,"column":18},{"name":"className","hasValue":true,"line":294,"column":18},{"name":"style","hasValue":true,"line":295,"column":18}],"hasChildren":true,"parentElement":null}',"data-element-type":"Link","data-line-number":"291","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"291","data-real-column":"17","data-injected-source":"enter-next",
                      href:`https://www.google.com/maps/dir/?api=1${position?`&origin=${position.latitude},${position.longitude}`:""}&destination=${encodeURIComponent(`${e.city}${e.district}${e.address}`)}&travelmode=walking`,
                      target:"_blank",
                      rel:"noopener noreferrer",
                      className:"absolute flex flex-col items-center",
                      style:{left:`${22+24*t}%`,top:`${24+t%2*30}%`},
                      children:[
                        (0,n.jsx)("span",{
                          "data-source-location":"src/components/app/screens/jobs-screen.tsx:300:19","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":300,"columnNumber":19,"endLine":302,"endColumn":26,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":300,"column":24}],"hasChildren":true,"parentElement":"Link"}',"data-element-type":"span","data-line-number":"300","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"300","data-real-column":"19","data-injected-source":"enter-next",
                          className:"flex size-9 items-center justify-center rounded-full border-2 border-card bg-ink text-lime shadow-md",
                          children:(0,n.jsx)(s.W,{
                            "data-source-location":"src/components/app/screens/jobs-screen.tsx:301:21","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":301,"columnNumber":21,"endLine":301,"endColumn":47,"elementType":"RiMapPinLine","tagName":"rimappinline","attributes":[{"name":"size","hasValue":true,"line":301,"column":34}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"RiMapPinLine","data-line-number":"301","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"301","data-real-column":"21","data-injected-source":"enter-next",
                            size:17
                          })
                        }),
                        (0,n.jsxs)("span",{
                          "data-source-location":"src/components/app/screens/jobs-screen.tsx:303:19","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":303,"columnNumber":19,"endLine":305,"endColumn":26,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":303,"column":24}],"hasChildren":true,"parentElement":"Link"}',"data-element-type":"span","data-line-number":"303","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"303","data-real-column":"19","data-injected-source":"enter-next",
                          className:"mt-1 whitespace-nowrap rounded-full bg-card/95 px-2 py-0.5 text-[10px] font-medium shadow-sm",
                          children:[(0,o.z)(e.rate)," · ",e.district.replace("區","")]
                        })
                      ]
                    },e.id)),
                    (0,n.jsxs)("div",{
                      "data-source-location":"src/components/app/screens/jobs-screen.tsx:308:15","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":308,"columnNumber":15,"endLine":311,"endColumn":21,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":308,"column":19}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"308","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"308","data-real-column":"15","data-injected-source":"enter-next",
                      className:"absolute bottom-2.5 left-3 flex items-center gap-1.5 rounded-full bg-card/90 px-2.5 py-1 text-[10px] text-ink/60",
                      children:[
                        (0,n.jsx)(s.A,{
                          "data-source-location":"src/components/app/screens/jobs-screen.tsx:309:17","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":309,"columnNumber":17,"endLine":309,"endColumn":45,"elementType":"RiCompass3Line","tagName":"ricompass3line","attributes":[{"name":"size","hasValue":true,"line":309,"column":32}],"hasChildren":false,"parentElement":"div"}',"data-element-type":"RiCompass3Line","data-line-number":"309","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"309","data-real-column":"17","data-injected-source":"enter-next",
                          size:12
                        }),
                        position?`距離目前位置 ${nearbyJobs[0]?.distanceKm.toFixed(1)??"—"} 公里 · 10 公里內`:"允許定位以尋找 10 公里內職缺"
                      ]
                    }),
                    (0,n.jsxs)("div",{
                      "data-source-location":"src/components/app/screens/jobs-screen.tsx:312:15","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":312,"columnNumber":15,"endLine":315,"endColumn":21,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":312,"column":19}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"312","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"312","data-real-column":"15","data-injected-source":"enter-next",
                      className:"absolute bottom-2.5 right-3 flex items-center gap-1 rounded-full bg-ink px-2.5 py-1 text-[10px] text-paper",
                      children:[
                        (0,n.jsx)(s.V,{
                          "data-source-location":"src/components/app/screens/jobs-screen.tsx:313:17","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":313,"columnNumber":17,"endLine":313,"endColumn":44,"elementType":"RiMapPin2Line","tagName":"rimappin2line","attributes":[{"name":"size","hasValue":true,"line":313,"column":31}],"hasChildren":false,"parentElement":"div"}',"data-element-type":"RiMapPin2Line","data-line-number":"313","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"313","data-real-column":"17","data-injected-source":"enter-next",
                          size:11
                        }),
                        "開啟地圖找班"
                      ]
                    })
                  ]
                })
              }),
              (0,n.jsx)(x,{
                "data-source-location":"src/components/app/screens/jobs-screen.tsx:319:11","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":319,"columnNumber":11,"endLine":319,"endColumn":67,"elementType":"SectionTitle","tagName":"sectiontitle","attributes":[{"name":"title","hasValue":true,"line":319,"column":24},{"name":"count","hasValue":true,"line":319,"column":37}],"hasChildren":false,"parentElement":null}',"data-element-type":"SectionTitle","data-line-number":"319","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"319","data-real-column":"11","data-injected-source":"enter-next",
                title:"推薦給你",
                count:V.length
              }),
              (0,n.jsx)("div",{
                "data-source-location":"src/components/app/screens/jobs-screen.tsx:320:11","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":320,"columnNumber":11,"endLine":326,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":320,"column":15}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"320","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"320","data-real-column":"11","data-injected-source":"enter-next",
                className:"-mx-5 flex gap-3 overflow-x-auto px-5 pb-1 no-scrollbar",
                children:V.map(e=>(0,n.jsx)("div",{
                  "data-source-location":"src/components/app/screens/jobs-screen.tsx:322:15","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":322,"columnNumber":15,"endLine":324,"endColumn":21,"elementType":"div","tagName":"div","attributes":[{"name":"key","hasValue":true,"line":322,"column":19},{"name":"className","hasValue":true,"line":322,"column":32}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"322","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"322","data-real-column":"15","data-injected-source":"enter-next",
                  className:"w-[278px] shrink-0",
                  children:(0,n.jsx)(c.P,{
                    "data-source-location":"src/components/app/screens/jobs-screen.tsx:323:17","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":323,"columnNumber":17,"endLine":323,"endColumn":46,"elementType":"JobCard","tagName":"jobcard","attributes":[{"name":"job","hasValue":true,"line":323,"column":25},{"name":"compact","hasValue":false,"line":323,"column":35}],"hasChildren":false,"parentElement":"div"}',"data-element-type":"JobCard","data-line-number":"323","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"323","data-real-column":"17","data-injected-source":"enter-next",
                    job:e,
                    compact:!0
                  })
                },e.id))
              }),
              (0,n.jsx)(x,{
                "data-source-location":"src/components/app/screens/jobs-screen.tsx:328:11","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":328,"columnNumber":11,"endLine":328,"endColumn":78,"elementType":"SectionTitle","tagName":"sectiontitle","attributes":[{"name":"title","hasValue":true,"line":328,"column":24},{"name":"count","hasValue":true,"line":328,"column":42}],"hasChildren":false,"parentElement":null}',"data-element-type":"SectionTitle","data-line-number":"328","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"328","data-real-column":"11","data-injected-source":"enter-next",
                title:"收藏店家的最新職缺",
                count:T.length
              }),
              (0,n.jsx)("div",{
                "data-source-location":"src/components/app/screens/jobs-screen.tsx:329:11","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":329,"columnNumber":11,"endLine":336,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":329,"column":15}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"329","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"329","data-real-column":"11","data-injected-source":"enter-next",
                className:"mb-1 flex flex-wrap gap-1.5",
                children:["好初食堂","小島咖啡","光盒展演"].map(e=>(0,n.jsxs)(o.Z,{
                  "data-source-location":"src/components/app/screens/jobs-screen.tsx:331:15","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":331,"columnNumber":15,"endLine":334,"endColumn":22,"elementType":"Pill","tagName":"pill","attributes":[{"name":"key","hasValue":true,"line":331,"column":20},{"name":"tone","hasValue":true,"line":331,"column":31}],"hasChildren":true,"parentElement":null}',"data-element-type":"Pill","data-line-number":"331","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"331","data-real-column":"15","data-injected-source":"enter-next",
                  tone:"outline",
                  children:[
                    (0,n.jsx)(s.I,{
                      "data-source-location":"src/components/app/screens/jobs-screen.tsx:332:17","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":332,"columnNumber":17,"endLine":332,"endColumn":43,"elementType":"RiStore3Line","tagName":"ristore3line","attributes":[{"name":"size","hasValue":true,"line":332,"column":30}],"hasChildren":false,"parentElement":"Pill"}',"data-element-type":"RiStore3Line","data-line-number":"332","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"332","data-real-column":"17","data-injected-source":"enter-next",
                      size:11
                    }),
                    e
                  ]
                },e))
              }),
              (0,n.jsx)("div",{
                "data-source-location":"src/components/app/screens/jobs-screen.tsx:337:11","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":337,"columnNumber":11,"endLine":341,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":337,"column":15}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"337","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"337","data-real-column":"11","data-injected-source":"enter-next",
                className:"-mx-5 flex gap-3 overflow-x-auto px-5 pb-1 no-scrollbar",
                children:T.map(e=>(0,n.jsx)("div",{
                  className:"w-[278px] shrink-0",
                  children:(0,n.jsx)(c.P,{job:e,compact:!0})
                },e.id))
              }),
              (0,n.jsxs)(o.N,{
                "data-source-location":"src/components/app/screens/jobs-screen.tsx:343:11","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":343,"columnNumber":11,"endLine":351,"endColumn":18,"elementType":"Card","tagName":"card","attributes":[{"name":"className","hasValue":true,"line":343,"column":16}],"hasChildren":true,"parentElement":null}',"data-element-type":"Card","data-line-number":"343","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"343","data-real-column":"11","data-injected-source":"enter-next",
                className:"mt-5 flex items-center gap-3 px-4 py-3.5",
                children:[
                  (0,n.jsx)("span",{
                    "data-source-location":"src/components/app/screens/jobs-screen.tsx:344:13","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":344,"columnNumber":13,"endLine":346,"endColumn":20,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":344,"column":18}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"span","data-line-number":"344","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"344","data-real-column":"13","data-injected-source":"enter-next",
                    className:"flex size-9 items-center justify-center rounded-full bg-secondary",
                    children:(0,n.jsx)(s.i,{
                      "data-source-location":"src/components/app/screens/jobs-screen.tsx:345:15","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":345,"columnNumber":15,"endLine":345,"endColumn":43,"elementType":"RiBookmarkLine","tagName":"ribookmarkline","attributes":[{"name":"size","hasValue":true,"line":345,"column":30}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"RiBookmarkLine","data-line-number":"345","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"345","data-real-column":"15","data-injected-source":"enter-next",
                      size:16
                    })
                  }),
                  (0,n.jsxs)("div",{
                    "data-source-location":"src/components/app/screens/jobs-screen.tsx:347:13","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":347,"columnNumber":13,"endLine":350,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":347,"column":17}],"hasChildren":true,"parentElement":"Card"}',"data-element-type":"div","data-line-number":"347","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"347","data-real-column":"13","data-injected-source":"enter-next",
                    className:"flex-1",
                    children:[
                      (0,n.jsxs)("p",{
                        "data-source-location":"src/components/app/screens/jobs-screen.tsx:348:15","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":348,"columnNumber":15,"endLine":348,"endColumn":95,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":348,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"348","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"348","data-real-column":"15","data-injected-source":"enter-next",
                        className:"text-[12.5px] font-medium",
                        children:["你收藏了 ",e.savedJobIds.length," 個職缺"]
                      }),
                      (0,n.jsx)("p",{
                        "data-source-location":"src/components/app/screens/jobs-screen.tsx:349:15","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":349,"columnNumber":15,"endLine":349,"endColumn":86,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":349,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"349","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"349","data-real-column":"15","data-injected-source":"enter-next",
                        className:"text-[11px] text-muted-foreground",
                        children:"店家開新班時，會優先在邀請頁通知你。"
                      })
                    ]
                  })
                ]
              })
            ]
          }),
          (0,n.jsx)(o.j,{
            open:locationOpen,
            onClose:()=>setLocationOpen(!1),
            title:"選擇工作地區",
            children:(0,n.jsxs)("div",{
              className:"space-y-4",
              children:[
                (0,n.jsxs)("p",{className:"text-[12px] text-muted-foreground",children:[locationStatus," · 僅在此裝置使用定位"]}),
                (0,n.jsx)("div",{
                  className:"flex flex-wrap gap-2",
                  children:Object.keys(areaOptions).map(city=>(0,n.jsx)("button",{
                    type:"button",
                    onClick:()=>{setSelectedCity(city);setSelectedAreas([])},
                    className:(0,m.f)("rounded-full border px-3 py-1.5 text-[12px]",selectedCity===city?"border-ink bg-lime font-medium":"border-ink/[0.15]"),
                    children:city
                  },city))
                }),
                (0,n.jsx)("p",{className:"text-[12px] font-medium",children:[selectedCity," · ",(areaOptions[selectedCity]||[]).length," 個行政區"]}),
                (0,n.jsx)("div",{
                  className:"flex flex-wrap gap-2",
                  children:(areaOptions[selectedCity]||[]).map(area=>(0,n.jsx)("button",{
                    type:"button",
                    onClick:()=>setSelectedAreas(E(selectedAreas,area)),
                    className:(0,m.f)("rounded-full border px-3 py-1.5 text-[12px]",selectedAreas.includes(area)?"border-ink bg-lime font-medium":"border-ink/[0.15]"),
                    children:area
                  },area))
                })
              ]
            })
          }),
          (0,n.jsx)(o.j,{
            "data-source-location":"src/components/app/screens/jobs-screen.tsx:355:7","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":355,"columnNumber":7,"endLine":491,"endColumn":15,"elementType":"Sheet","tagName":"sheet","attributes":[{"name":"open","hasValue":true,"line":356,"column":8},{"name":"onClose","hasValue":true,"line":357,"column":8},{"name":"title","hasValue":true,"line":358,"column":8},{"name":"footer","hasValue":true,"line":359,"column":8}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Sheet","data-line-number":"355","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"355","data-real-column":"7","data-injected-source":"enter-next",
            open:y,
            onClose:()=>C(!1),
            title:"篩選職缺",
            footer:(0,n.jsxs)("div",{
              "data-source-location":"src/components/app/screens/jobs-screen.tsx:360:11","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":360,"columnNumber":11,"endLine":374,"endColumn":17,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":360,"column":15}],"hasChildren":true,"parentElement":null}',"data-element-type":"div","data-line-number":"360","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"360","data-real-column":"11","data-injected-source":"enter-next",
              className:"flex gap-2",
              children:[
                (0,n.jsx)(o.K,{
                  "data-source-location":"src/components/app/screens/jobs-screen.tsx:361:13","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":361,"columnNumber":13,"endLine":363,"endColumn":22,"elementType":"Button","tagName":"button","attributes":[{"name":"variant","hasValue":true,"line":361,"column":20},{"name":"size","hasValue":true,"line":361,"column":38},{"name":"className","hasValue":true,"line":361,"column":48},{"name":"onClick","hasValue":true,"line":361,"column":67}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"361","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"361","data-real-column":"13","data-injected-source":"enter-next",
                  variant:"outline",
                  size:"md",
                  className:"flex-1",
                  onClick:()=>f(p),
                  children:"重設"
                }),
                (0,n.jsx)(o.K,{
                  "data-source-location":"src/components/app/screens/jobs-screen.tsx:364:13","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":364,"columnNumber":13,"endLine":373,"endColumn":22,"elementType":"Button","tagName":"button","attributes":[{"name":"size","hasValue":true,"line":365,"column":14},{"name":"className","hasValue":true,"line":366,"column":14},{"name":"onClick","hasValue":true,"line":367,"column":14}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Button","data-line-number":"364","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"364","data-real-column":"13","data-injected-source":"enter-next",
                  size:"md",
                  className:"flex-[1.4]",
                  onClick:()=>{
                    j({...h,query:N.query}),C(!1)
                  },
                  children:"套用篩選"
                })
              ]
            }),
            children:(0,n.jsxs)("div",{
              "data-source-location":"src/components/app/screens/jobs-screen.tsx:377:9","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":377,"columnNumber":9,"endLine":490,"endColumn":15,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":377,"column":13}],"hasChildren":true,"parentElement":"Sheet"}',"data-element-type":"div","data-line-number":"377","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"377","data-real-column":"9","data-injected-source":"enter-next",
              className:"space-y-4",
              children:[
                (0,n.jsxs)("div",{
                  "data-source-location":"src/components/app/screens/jobs-screen.tsx:378:11","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":378,"columnNumber":11,"endLine":395,"endColumn":17,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"378","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"378","data-real-column":"11","data-injected-source":"enter-next",
                  children:[
                    (0,n.jsx)(o.Q,{
                      "data-source-location":"src/components/app/screens/jobs-screen.tsx:379:13","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":379,"columnNumber":13,"endLine":379,"endColumn":30,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Label","data-line-number":"379","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"379","data-real-column":"13","data-injected-source":"enter-next",
                      children:"日期"
                    }),
                    (0,n.jsx)("div",{
                      "data-source-location":"src/components/app/screens/jobs-screen.tsx:380:13","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":380,"columnNumber":13,"endLine":394,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":380,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"380","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"380","data-real-column":"13","data-injected-source":"enter-next",
                      className:"mt-2 flex flex-wrap gap-1.5",
                      children:b.map(e=>(0,n.jsx)("button",{
                        "data-source-location":"src/components/app/screens/jobs-screen.tsx:382:17","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":382,"columnNumber":17,"endLine":392,"endColumn":26,"elementType":"button","tagName":"button","attributes":[{"name":"key","hasValue":true,"line":383,"column":18},{"name":"type","hasValue":true,"line":384,"column":18},{"name":"onClick","hasValue":true,"line":385,"column":18},{"name":"className","hasValue":true,"line":386,"column":18}],"hasChildren":true,"parentElement":null}',"data-element-type":"button","data-line-number":"382","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"382","data-real-column":"17","data-injected-source":"enter-next",
                        type:"button",
                        onClick:()=>f({...h,date:e.value}),
                        className:(0,m.f)("rounded-full border px-3 py-1.5 text-[12px]",h.date===e.value?"border-ink bg-lime font-medium":"border-ink/[0.15]"),
                        children:e.label
                      },e.value))
                    })
                  ]
                }),
                (0,n.jsx)(o.V,{
                  "data-source-location":"src/components/app/screens/jobs-screen.tsx:396:11","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":396,"columnNumber":11,"endLine":396,"endColumn":22,"elementType":"Divider","tagName":"divider","attributes":[],"hasChildren":false,"parentElement":"div"}',"data-element-type":"Divider","data-line-number":"396","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"396","data-real-column":"11","data-injected-source":"enter-next"
                }),
                (0,n.jsxs)("div",{
                  "data-source-location":"src/components/app/screens/jobs-screen.tsx:397:11","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":397,"columnNumber":11,"endLine":414,"endColumn":17,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"397","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"397","data-real-column":"11","data-injected-source":"enter-next",
                  children:[
                    (0,n.jsx)(o.Q,{
                      "data-source-location":"src/components/app/screens/jobs-screen.tsx:398:13","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":398,"columnNumber":13,"endLine":398,"endColumn":37,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Label","data-line-number":"398","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"398","data-real-column":"13","data-injected-source":"enter-next",
                      children:"上工時段（可複選）"
                    }),
                    (0,n.jsx)("div",{
                      "data-source-location":"src/components/app/screens/jobs-screen.tsx:399:13","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":399,"columnNumber":13,"endLine":413,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":399,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"399","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"399","data-real-column":"13","data-injected-source":"enter-next",
                      className:"mt-2 flex flex-wrap gap-1.5",
                      children:d.map(e=>(0,n.jsx)("button",{
                        "data-source-location":"src/components/app/screens/jobs-screen.tsx:401:17","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":401,"columnNumber":17,"endLine":411,"endColumn":26,"elementType":"button","tagName":"button","attributes":[{"name":"key","hasValue":true,"line":402,"column":18},{"name":"type","hasValue":true,"line":403,"column":18},{"name":"onClick","hasValue":true,"line":404,"column":18},{"name":"className","hasValue":true,"line":405,"column":18}],"hasChildren":true,"parentElement":null}',"data-element-type":"button","data-line-number":"401","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"401","data-real-column":"17","data-injected-source":"enter-next",
                        type:"button",
                        onClick:()=>f({...h,slots:E(h.slots,e)}),
                        className:(0,m.f)("rounded-full border px-3 py-1.5 text-[12px]",h.slots.includes(e)?"border-ink bg-lime font-medium":"border-ink/[0.15]"),
                        children:e
                      },e))
                    })
                  ]
                }),
                (0,n.jsx)(o.V,{
                  "data-source-location":"src/components/app/screens/jobs-screen.tsx:415:11","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":415,"columnNumber":11,"endLine":415,"endColumn":22,"elementType":"Divider","tagName":"divider","attributes":[],"hasChildren":false,"parentElement":"div"}',"data-element-type":"Divider","data-line-number":"415","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"415","data-real-column":"11","data-injected-source":"enter-next"
                }),
                (0,n.jsxs)("div",{
                  "data-source-location":"src/components/app/screens/jobs-screen.tsx:416:11","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":416,"columnNumber":11,"endLine":433,"endColumn":17,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"416","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"416","data-real-column":"11","data-injected-source":"enter-next",
                  children:[
                    (0,n.jsx)(o.Q,{
                      "data-source-location":"src/components/app/screens/jobs-screen.tsx:417:13","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":417,"columnNumber":13,"endLine":417,"endColumn":30,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Label","data-line-number":"417","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"417","data-real-column":"13","data-injected-source":"enter-next",
                      children:"距離"
                    }),
                    (0,n.jsx)("div",{
                      "data-source-location":"src/components/app/screens/jobs-screen.tsx:418:13","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":418,"columnNumber":13,"endLine":432,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":418,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"418","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"418","data-real-column":"13","data-injected-source":"enter-next",
                      className:"mt-2 flex flex-wrap gap-1.5",
                      children:[0,3,5,10].map(e=>(0,n.jsx)("button",{
                        "data-source-location":"src/components/app/screens/jobs-screen.tsx:420:17","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":420,"columnNumber":17,"endLine":430,"endColumn":26,"elementType":"button","tagName":"button","attributes":[{"name":"key","hasValue":true,"line":421,"column":18},{"name":"type","hasValue":true,"line":422,"column":18},{"name":"onClick","hasValue":true,"line":423,"column":18},{"name":"className","hasValue":true,"line":424,"column":18}],"hasChildren":true,"parentElement":null}',"data-element-type":"button","data-line-number":"420","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"420","data-real-column":"17","data-injected-source":"enter-next",
                        type:"button",
                        onClick:()=>f({...h,distance:e}),
                        className:(0,m.f)("rounded-full border px-3 py-1.5 text-[12px]",h.distance===e?"border-ink bg-lime font-medium":"border-ink/[0.15]"),
                        children:e?`${e} 公里內`:"不限距離"
                      },e))
                    })
                  ]
                }),
                (0,n.jsx)(o.V,{
                  "data-source-location":"src/components/app/screens/jobs-screen.tsx:434:11","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":434,"columnNumber":11,"endLine":434,"endColumn":22,"elementType":"Divider","tagName":"divider","attributes":[],"hasChildren":false,"parentElement":"div"}',"data-element-type":"Divider","data-line-number":"434","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"434","data-real-column":"11","data-injected-source":"enter-next"
                }),
                (0,n.jsxs)("div",{
                  "data-source-location":"src/components/app/screens/jobs-screen.tsx:435:11","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":435,"columnNumber":11,"endLine":452,"endColumn":17,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"435","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"435","data-real-column":"11","data-injected-source":"enter-next",
                  children:[
                    (0,n.jsx)(o.Q,{
                      "data-source-location":"src/components/app/screens/jobs-screen.tsx:436:13","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":436,"columnNumber":13,"endLine":436,"endColumn":37,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Label","data-line-number":"436","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"436","data-real-column":"13","data-injected-source":"enter-next",
                      children:"職務類別（可複選）"
                    }),
                    (0,n.jsx)("div",{
                      "data-source-location":"src/components/app/screens/jobs-screen.tsx:437:13","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":437,"columnNumber":13,"endLine":451,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":437,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"437","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"437","data-real-column":"13","data-injected-source":"enter-next",
                      className:"mt-2 flex flex-wrap gap-1.5",
                      children:u.map(e=>(0,n.jsx)("button",{
                        "data-source-location":"src/components/app/screens/jobs-screen.tsx:439:17","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":439,"columnNumber":17,"endLine":449,"endColumn":26,"elementType":"button","tagName":"button","attributes":[{"name":"key","hasValue":true,"line":440,"column":18},{"name":"type","hasValue":true,"line":441,"column":18},{"name":"onClick","hasValue":true,"line":442,"column":18},{"name":"className","hasValue":true,"line":443,"column":18}],"hasChildren":true,"parentElement":null}',"data-element-type":"button","data-line-number":"439","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"439","data-real-column":"17","data-injected-source":"enter-next",
                        type:"button",
                        onClick:()=>f({...h,categories:E(h.categories,e)}),
                        className:(0,m.f)("rounded-full border px-3 py-1.5 text-[12px]",h.categories.includes(e)?"border-ink bg-lime font-medium":"border-ink/[0.15]"),
                        children:e
                      },e))
                    })
                  ]
                }),
                (0,n.jsx)(o.V,{
                  "data-source-location":"src/components/app/screens/jobs-screen.tsx:453:11","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":453,"columnNumber":11,"endLine":453,"endColumn":22,"elementType":"Divider","tagName":"divider","attributes":[],"hasChildren":false,"parentElement":"div"}',"data-element-type":"Divider","data-line-number":"453","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"453","data-real-column":"11","data-injected-source":"enter-next"
                }),
                (0,n.jsxs)("div",{
                  "data-source-location":"src/components/app/screens/jobs-screen.tsx:454:11","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":454,"columnNumber":11,"endLine":471,"endColumn":17,"elementType":"div","tagName":"div","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"454","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"454","data-real-column":"11","data-injected-source":"enter-next",
                  children:[
                    (0,n.jsx)(o.Q,{
                      "data-source-location":"src/components/app/screens/jobs-screen.tsx:455:13","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":455,"columnNumber":13,"endLine":455,"endColumn":32,"elementType":"Label","tagName":"label","attributes":[],"hasChildren":true,"parentElement":"div"}',"data-element-type":"Label","data-line-number":"455","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"455","data-real-column":"13","data-injected-source":"enter-next",
                      children:"時薪區間"
                    }),
                    (0,n.jsx)("div",{
                      "data-source-location":"src/components/app/screens/jobs-screen.tsx:456:13","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":456,"columnNumber":13,"endLine":470,"endColumn":19,"elementType":"div","tagName":"div","attributes":[{"name":"className","hasValue":true,"line":456,"column":17}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"div","data-line-number":"456","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"456","data-real-column":"13","data-injected-source":"enter-next",
                      className:"mt-2 flex flex-wrap gap-1.5",
                      children:[0,200,230,250].map(e=>(0,n.jsx)("button",{
                        "data-source-location":"src/components/app/screens/jobs-screen.tsx:458:17","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":458,"columnNumber":17,"endLine":468,"endColumn":26,"elementType":"button","tagName":"button","attributes":[{"name":"key","hasValue":true,"line":459,"column":18},{"name":"type","hasValue":true,"line":460,"column":18},{"name":"onClick","hasValue":true,"line":461,"column":18},{"name":"className","hasValue":true,"line":462,"column":18}],"hasChildren":true,"parentElement":null}',"data-element-type":"button","data-line-number":"458","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"458","data-real-column":"17","data-injected-source":"enter-next",
                        type:"button",
                        onClick:()=>f({...h,minRate:e}),
                        className:(0,m.f)("rounded-full border px-3 py-1.5 text-[12px]",h.minRate===e?"border-ink bg-lime font-medium":"border-ink/[0.15]"),
                        children:e?`${e} 元以上`:"不限時薪"
                      },e))
                    })
                  ]
                }),
                (0,n.jsx)(o.V,{
                  "data-source-location":"src/components/app/screens/jobs-screen.tsx:472:11","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":472,"columnNumber":11,"endLine":472,"endColumn":22,"elementType":"Divider","tagName":"divider","attributes":[],"hasChildren":false,"parentElement":"div"}',"data-element-type":"Divider","data-line-number":"472","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"472","data-real-column":"11","data-injected-source":"enter-next"
                }),
                (0,n.jsxs)("button",{
                  "data-source-location":"src/components/app/screens/jobs-screen.tsx:473:11","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":473,"columnNumber":11,"endLine":486,"endColumn":20,"elementType":"button","tagName":"button","attributes":[{"name":"type","hasValue":true,"line":474,"column":12},{"name":"onClick","hasValue":true,"line":475,"column":12},{"name":"aria-pressed","hasValue":true,"line":476,"column":12},{"name":"className","hasValue":true,"line":477,"column":12}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"button","data-line-number":"473","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"473","data-real-column":"11","data-injected-source":"enter-next",
                  type:"button",
                  onClick:()=>f({...h,instant:!h.instant}),
                  "aria-pressed":h.instant,
                  className:"flex w-full items-center justify-between rounded-2xl border border-ink/[0.12] px-3 py-3 text-left",
                  children:[
                    (0,n.jsxs)("span",{
                      "data-source-location":"src/components/app/screens/jobs-screen.tsx:479:13","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":479,"columnNumber":13,"endLine":482,"endColumn":20,"elementType":"span","tagName":"span","attributes":[],"hasChildren":true,"parentElement":"button"}',"data-element-type":"span","data-line-number":"479","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"479","data-real-column":"13","data-injected-source":"enter-next",
                      children:[
                        (0,n.jsx)("span",{
                          "data-source-location":"src/components/app/screens/jobs-screen.tsx:480:15","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":480,"columnNumber":15,"endLine":480,"endColumn":77,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":480,"column":20}],"hasChildren":true,"parentElement":"span"}',"data-element-type":"span","data-line-number":"480","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"480","data-real-column":"15","data-injected-source":"enter-next",
                          className:"block text-[13px] font-medium",
                          children:"只看可即時上工"
                        }),
                        (0,n.jsx)("span",{
                          "data-source-location":"src/components/app/screens/jobs-screen.tsx:481:15","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":481,"columnNumber":15,"endLine":481,"endColumn":85,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":481,"column":20}],"hasChildren":true,"parentElement":"span"}',"data-element-type":"span","data-line-number":"481","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"481","data-real-column":"15","data-injected-source":"enter-next",
                          className:"text-[11px] text-muted-foreground",
                          children:"今天通知就能出發的班次"
                        })
                      ]
                    }),
                    (0,n.jsx)("span",{
                      "data-source-location":"src/components/app/screens/jobs-screen.tsx:483:13","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":483,"columnNumber":13,"endLine":485,"endColumn":20,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":483,"column":18}],"hasChildren":true,"parentElement":"button"}',"data-element-type":"span","data-line-number":"483","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"483","data-real-column":"13","data-injected-source":"enter-next",
                      className:(0,m.f)("flex h-6 w-11 items-center rounded-full p-0.5 transition",h.instant?"bg-ink":"bg-ink/[0.15]"),
                      children:(0,n.jsx)("span",{
                        "data-source-location":"src/components/app/screens/jobs-screen.tsx:484:15","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":484,"columnNumber":15,"endLine":484,"endColumn":131,"elementType":"span","tagName":"span","attributes":[{"name":"className","hasValue":true,"line":484,"column":20}],"hasChildren":false,"parentElement":"span"}',"data-element-type":"span","data-line-number":"484","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"484","data-real-column":"15","data-injected-source":"enter-next",
                        className:(0,m.f)("size-5 rounded-full bg-card transition",h.instant?"translate-x-5":"translate-x-0")
                      })
                    })
                  ]
                }),
                (0,n.jsx)("p",{
                  "data-source-location":"src/components/app/screens/jobs-screen.tsx:487:11","data-source-stack":'{"fileName":"src/components/app/screens/jobs-screen.tsx","lineNumber":487,"columnNumber":11,"endLine":489,"endColumn":15,"elementType":"p","tagName":"p","attributes":[{"name":"className","hasValue":true,"line":487,"column":13}],"hasChildren":true,"parentElement":"div"}',"data-element-type":"p","data-line-number":"487","data-real-file":"src/components/app/screens/jobs-screen.tsx","data-real-line":"487","data-real-column":"11","data-injected-source":"enter-next",
                  className:"text-[10.5px] leading-relaxed text-muted-foreground",
                  children:"排序方式為單選，會在列表上方切換。篩選結果會即時套用到職缺列表。"
                })
              ]
            })
          })
        ]
      })
    }
  ])
};
