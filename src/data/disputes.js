export default [
  {
    id:"case-1",
    shiftId:"shift-4",
    employerName:"日日生活",
    kind:"工時不符",
    raisedBy:"worker",
    status:"審核中",
    openedAt:"11/19 09:12",
    evidence:["下工打卡紀錄 02:04","與組長的訊息 01:58","現場盤點表照片"],
    timeline:[
      {at:"11/18 22:00",text:"掃描 QR 報到成功"},
      {at:"11/19 02:04",text:"掃描 QR 下工，你記錄 4 小時"},
      {at:"11/19 08:30",text:"店家確認 3.5 小時，系統通知你"},
      {at:"11/19 09:12",text:"你提出申訴並附上三項證據"},
      {at:"11/19 09:15",text:"進入平台審核，預計 24–48 小時"}
    ]
  },
  {
    id:"case-2",
    shiftId:"shift-5",
    employerName:"好初食堂",
    kind:"無法報到",
    raisedBy:"worker",
    status:"已判定",
    openedAt:"11/12 06:40",
    evidence:["取消紀錄","與店長的訊息"],
    timeline:[{at:"11/11 04:00",text:"你在期限內取消班次"},{at:"11/12 06:40",text:"店家回報未到，系統自動比對取消紀錄"},{at:"11/12 11:20",text:"判定為已取消，不列未到"}],
    outcome:"判定：取消紀錄成立，不影響信任檔案。"
  }
];
