const cmdBtn = document.getElementById('cmdBtn');
const detailBtn = document.getElementById('detailBtn');
const fullBtn = document.getElementById('fullBtn');
const commandView = document.getElementById('commandView');
const detailView = document.getElementById('detailView');
const clock = document.getElementById('clock');
const dateText = document.getElementById('dateText');
const sideClock = document.getElementById('sideClock');
const exportBtn = document.getElementById('exportBtn');
let currentDetailKey = 'overview';

const baseRows = [
  ['26063000123','Urine','WASP','BAP / CHO / MAC','WL2','培養中','green','10:28:31'],
  ['26063000124','Sputum','MSS','BAP / CHO','WL1','培養中','amber','10:27:58'],
  ['26063000125','Blood','WASP','BAP / ANA','WL1','待判讀','cyan','10:26:44'],
  ['26063000126','Wound','MSS','BAP / CHO','WL2','逾時','red','10:25:19']
];

const wlRows = {
  WL1: [
    ['26070100123','Urine','WASP','07-01 13:30','07-01 13:32','自動','green','已上機'],
    ['26070100124','Sputum','MSS','07-01 13:35','07-01 13:36','手動','green','已上機'],
    ['26070100125','Blood','WASP','07-01 13:40','07-01 13:41','自動','green','已上機'],
    ['26070100126','Wound','MSS','07-01 13:45','-','-','amber','待上機'],
    ['26070100127','Urine','WASP','07-01 13:50','-','-','amber','待上機'],
    ['26070100128','Sputum','MSS','07-01 13:55','-','-','amber','待上機'],
    ['26070100129','Blood','WASP','07-01 14:00','-','-','amber','待上機'],
    ['26070100130','Urine','MSS','07-01 14:05','-','-','amber','待上機']
  ],
  WL2: [
    ['26070100201','Urine','WASP','07-01 13:20','07-01 13:22','自動','green','已上機'],
    ['26070100202','Blood','WASP','07-01 13:25','07-01 13:27','自動','green','已上機'],
    ['26070100203','Sputum','MSS','07-01 13:28','07-01 13:30','手動','green','已上機'],
    ['26070100204','Urine','WASP','07-01 13:32','-','-','amber','待上機'],
    ['26070100205','Wound','MSS','07-01 13:36','-','-','amber','待上機'],
    ['26070100206','Blood','WASP','07-01 13:40','-','-','amber','待上機']
  ]
};


const specimenDB = {
  '26063000123': {sid:'26063000123', specimen:'Urine', flow:'WASP', plate:'BAP / CHO / MAC', location:'WL2', status:'培養中', color:'green', updated:'10:28:31', wait:'4 小時 32 分鐘', timeline:[['done','08:31　LIS 簽收'],['done','08:34　WASP 上機'],['done','08:36　接種完成'],['active','08:38　進入 WL2'],['','13:00　T0 Image（預計）'],['','21:00　T1 Image（預計）'],['','明日 09:00　T2 Image（預計）']]},
  '26063000124': {sid:'26063000124', specimen:'Sputum', flow:'MSS', plate:'BAP / CHO', location:'WL1', status:'培養中', color:'amber', updated:'10:27:58', wait:'3 小時 58 分鐘', timeline:[['done','08:30　LIS 簽收'],['done','08:35　MSS 手工流程'],['done','08:41　接種完成'],['active','08:45　進入 WL1']]},
  '26063000125': {sid:'26063000125', specimen:'Blood', flow:'WASP', plate:'BAP / ANA', location:'WL1', status:'待判讀', color:'cyan', updated:'10:26:44', wait:'待判讀', timeline:[['done','08:20　LIS 簽收'],['done','08:24　WASP 上機'],['done','10:26　影像產生'],['active','10:29　等待判讀']]},
  '26063000126': {sid:'26063000126', specimen:'Wound', flow:'MSS', plate:'BAP / CHO', location:'WL2', status:'逾時', color:'red', updated:'10:25:19', wait:'逾時', timeline:[['done','08:10　LIS 簽收'],['done','08:18　MSS 接種'],['active','10:25　流程逾時提醒']]},
  '26070100101': {sid:'26070100101', specimen:'Blood', flow:'WASP', plate:'BAP / ANA', location:'-', status:'延遲上機', color:'red', updated:'1小時52分', wait:'1 小時 52 分', intervention:true, timeline:[['done','08:48　LIS 簽收'],['active','10:40　延遲上機警示'],['','尚未進入 MSS / WASP']]},
  '26070100102': {sid:'26070100102', specimen:'Urine', flow:'MSS', plate:'BAP / CHO', location:'WL1', status:'影像延遲', color:'red', updated:'2小時10分', wait:'2 小時 10 分', intervention:true, timeline:[['done','08:02　LIS 簽收'],['done','08:20　MSS 接種'],['active','10:10　影像延遲警示']]},
  '26070100103': {sid:'26070100103', specimen:'Sputum', flow:'WASP', plate:'BAP / CHO', location:'WL2', status:'判讀逾時', color:'red', updated:'8小時15分', wait:'8 小時 15 分', intervention:true, timeline:[['done','00:30　影像產生'],['active','08:45　判讀逾時警示']]},
  '26070100104': {sid:'26070100104', specimen:'Wound', flow:'WASP', plate:'BAP / CHO', location:'-', status:'延遲上機', color:'red', updated:'1小時22分', wait:'1 小時 22 分', intervention:true, timeline:[['done','09:18　LIS 簽收'],['active','10:40　延遲上機警示']]}
};

function makeAlertRows(){
  const seed = [
    ['26070100101','Blood','WASP','BAP / ANA','-','延遲上機','red','1小時52分'],
    ['26070100102','Urine','MSS','BAP / CHO','WL1','影像延遲','red','2小時10分'],
    ['26070100103','Sputum','WASP','BAP / CHO','WL2','判讀逾時','red','8小時15分'],
    ['26070100104','Wound','WASP','BAP / CHO','-','延遲上機','red','1小時22分']
  ];
  const types = [
    ['延遲上機','red','Blood','WASP','BAP / ANA','-','1小時18分'],
    ['延遲上機','red','Urine','MSS','BAP / CHO','-','1小時05分'],
    ['延遲上機','red','Sputum','WASP','BAP / CHO','-','58分'],
    ['延遲上機','red','Wound','MSS','BAP / CHO','-','45分'],
    ['影像延遲','red','Urine','WASP','BAP / CHO','WL1','T+2小時08分'],
    ['影像延遲','red','Blood','WASP','BAP / ANA','WL2','T+2小時03分'],
    ['影像延遲','red','Sputum','MSS','BAP / CHO','WL1','T+2小時01分'],
    ['影像延遲','red','Wound','MSS','BAP / CHO','WL2','T+2小時00分'],
    ['判讀逾時','red','Blood','WASP','BAP / ANA','WL1','8小時12分'],
    ['判讀逾時','red','Urine','MSS','BAP / CHO','WL2','8小時06分'],
    ['判讀逾時','red','Sputum','WASP','BAP / CHO','WL2','8小時02分'],
    ['待上機','amber','Urine','待上機','-','-','38分'],
    ['待上機','amber','Sputum','待上機','-','-','33分'],
    ['待上機','amber','Blood','待上機','-','-','28分'],
    ['待上機','amber','Wound','待上機','-','-','25分'],
    ['待上機','amber','Urine','待上機','-','-','22分'],
    ['待上機','amber','Sputum','待上機','-','-','18分'],
    ['待上機','amber','Blood','待上機','-','-','15分']
  ];
  const rows = seed.slice();
  types.forEach((t, i) => rows.push([`26070100${105+i}`.padEnd(11,'0').slice(0,11), t[2], t[3], t[4], t[5], t[0], t[1], t[6]]));
  return rows.slice(0,21);
}



// v0.6.20: make every row in the 21 active-intervention list searchable by SID/MID.
// This keeps 檢體查詢 / Plate 追蹤 consistent with 需介入案件清單.
function registerInterventionRecords(){
  makeAlertRows().forEach((r) => {
    const [sid, specimen, flow, plate, location, status, color, updated] = r;
    if (!specimenDB[sid]) {
      const isDelayed = status === '延遲上機' || status === '待上機';
      const timeText = isDelayed ? (updated || '待確認') : (updated || '需確認');
      specimenDB[sid] = {
        sid, specimen, flow, plate, location, status, color, updated,
        wait: timeText,
        intervention: true,
        timeline: isDelayed
          ? [['done','08:48　LIS 簽收'],['risk',`目前狀態　${status}`],['', flow === '待上機' ? '尚未進入 MSS / WASP' : '需確認後續流程']]
          : [['done','08:48　LIS 簽收'],['done', flow === '待上機' ? '等待上機' : `${flow} 流程`],['risk',`目前狀態　${status}`]]
      };
    }
  });
}
registerInterventionRecords();

const viewContent = {
  overview: {
    nav: 'overview',
    title: 'Microbiology Workflow Monitor',
    subtitle: '檢體與 Plate 流程追蹤、今日進片量與需介入案件監控',
    tableTitle: '檢體 / Plate 追蹤清單',
    rows: baseRows,
    result: `<h3>檢體狀態查詢結果 <span>待查詢</span></h3><p class="empty-state">請輸入 SID / MID 或點選左側流程卡片。</p>`,
    locationTitle: '今日進片量',
    events: [
      ['done','10:30:12　進入 WL2（SID:26063000128）'],
      ['done','10:30:05　WASP 上機（SID:26063000129）'],
      ['active','10:29:58　AI 判讀完成（SID:26063000130）'],
      ['','10:29:42　人工確認中（SID:26063000131）'],
      ['','10:28:31　LIS 簽收（SID:26063000132）']
    ]
  },
  lis: {
    nav: 'overview', layout:'single', title: 'LIS 已簽收', subtitle: '當日已由 LIS 完成簽收之檢體總覽。', tableTitle: 'LIS 已簽收清單',
    rows: [
      ['26070100011','Urine','待分流','-','-','已簽收','amber','08:20:15'],
      ['26070100012','Sputum','WASP','BAP / CHO','WL1','培養中','green','08:22:31'],
      ['26070100013','Blood','MSS','BAP / ANA','WL2','培養中','green','08:23:50']
    ],
    result: `<h3>LIS 已簽收 <span>1,245 件</span></h3><p class="empty-state">顯示已由 LIS 完成簽收的 SID / MID，可追蹤是否已進入 MSS 或 WASP。</p>`,
    locationTitle:'今日進片量', events:[['done','08:23:50　LIS 簽收（SID:26070100013）'],['done','08:22:31　LIS 簽收（SID:26070100012）'],['active','08:20:15　待分流（SID:26070100011）']]
  },
  mss: {
    nav: 'mss', layout:'single', title: 'MSS 手工流程', subtitle: '需手工接種或無法全自動上機之檢體流程。', tableTitle: 'MSS 手工流程清單',
    rows: baseRows.filter(r => r[2] === 'MSS'),
    result: `<h3>MSS 手工流程 <span>236 件</span></h3><p class="empty-state">顯示已分流至 MSS 的檢體，供手工接種與後續 Plate 追蹤。</p>`,
    locationTitle:'MSS 後續進片量', events:[['done','10:27:58　MSS 接種完成（SID:26063000124）'],['active','10:25:19　MSS 檢體逾時提醒（SID:26063000126）']]
  },
  wasp: {
    nav: 'wasp', layout:'single', title: 'WASP 自動流程', subtitle: '可全自動上機接種之檢體流程。', tableTitle: 'WASP 自動流程清單',
    rows: baseRows.filter(r => r[2] === 'WASP'),
    result: `<h3>WASP 自動流程 <span>989 件</span></h3><p class="empty-state">顯示已由 WASP 處理的檢體與後續培養位置。</p>`,
    locationTitle:'WASP 後續進片量', events:[['done','10:30:05　WASP 上機（SID:26063000129）'],['done','10:28:31　WASP 接種完成（SID:26063000123）']]
  },
  routing: {
    nav: 'plate', layout:'single', title: 'MSS / WASP 分流平衡', subtitle: 'MSS + WASP 代表已開始處理件數；加上待上機應等於 LIS 已簽收件數。', tableTitle: '分流後檢體清單',
    rows: baseRows, result: `<h3>分流平衡 <span>正常</span></h3><dl><dt>LIS</dt><dd>1,245 件</dd><dt>MSS</dt><dd>236 件</dd><dt>WASP</dt><dd>989 件</dd><dt>平衡</dt><dd>MSS + WASP = 1,225；待上機 20</dd></dl>`,
    locationTitle:'分流後今日進片量', events:[['done','10:30:05　WASP 上機'],['done','10:27:58　MSS 接種完成'],['active','10:25:19　分流異常檢查完成']]
  },
  culture: {
    nav:'culture', layout:'culture', title:'今日進片量', subtitle:'今日進片量與 WL1 / WL2 已畫完片數清單。',
    tableTitle:'今日進片量',
    columns:['SID','檢體','來源','預計上機時間','已上機時間','上機方式','狀態'],
    tabs:`<div class="wl-tabs"><button class="active" type="button" data-wl="WL1">WL1（680 片）</button><button type="button" data-wl="WL2">WL2（620 片）</button></div>`,
    rows: wlRows.WL1,
    result:``,
    locationTitle:'', events:[]
  },
  review: {
    nav:'review', layout:'single', title:'待判讀', subtitle:'已產生影像但尚未完成判讀之檢體。', tableTitle:'待判讀清單',
    rows: [['26063000125','Blood','WASP','BAP / ANA','WL1','待判讀','cyan','10:26:44'],['26063000130','Urine','WASP','BAP / CHO','WL2','待判讀','cyan','10:29:58']],
    result:`<h3>待判讀 <span>128 件</span></h3><p class="empty-state">此區顯示尚未完成判讀的影像件數，影像來源可來自 T1 / T2 / T3。</p>`,
    locationTitle:'待判讀來源位置', events:[['active','10:29:58　AI 判讀完成，等待確認（SID:26063000130）'],['','10:26:44　影像產生，等待判讀（SID:26063000125）']]
  },
  done: {
    nav:'done', layout:'single', title:'檢驗完成', subtitle:'已完成檢驗與今日完成量。', tableTitle:'檢驗完成清單',
    rows: [['26063000140','Urine','WASP','BAP / CHO','-','完成','green','10:35:01'],['26063000141','Sputum','MSS','BAP / CHO','-','完成','green','10:34:12']],
    result:`<h3>檢驗完成 <span>945 件</span></h3><dl><dt>今日完成</dt><dd>945 件</dd><dt>較昨日</dt><dd>+105 件</dd><dt>狀態</dt><dd>已完成</dd></dl>`,
    locationTitle:'完成前進片來源', events:[['done','10:35:01　報告完成（SID:26063000140）'],['done','10:34:12　報告完成（SID:26063000141）']]
  },

  onboardRate: {
    nav:'overview', layout:'single', title:'上機完成率（當日）', subtitle:'已簽收檢體中，完成接種並進入培養作業之比例。', tableTitle:'已上機 / 已接種清單',
    rows: baseRows.filter(r => r[2] === 'WASP' || r[2] === 'MSS'),
    result:`<h3>上機完成率 <span>98.4%</span></h3><dl><dt>已簽收</dt><dd>1,245 件</dd><dt>已上機</dt><dd>1,225 件</dd><dt>待上機</dt><dd>20 件</dd><dt>狀態</dt><dd>注意</dd></dl>`,
    locationTitle:'今日進片量', events:[['done','10:30:05　WASP 上機（SID:26063000129）'],['done','10:27:58　MSS 接種完成（SID:26063000124）']]
  },
  pending: {
    nav:'pending', layout:'single', title:'待上機件數', subtitle:'已完成簽收，但尚未由 MSS 或 WASP 進行接種作業。', tableTitle:'待上機清單',
    rows: [
      ['26070100123','Urine','待上機','-','-','待上機','amber','38 分鐘'],
      ['26070100124','Sputum','待上機','-','-','待上機','amber','33 分鐘'],
      ['26070100125','Blood','待上機','-','-','待上機','amber','28 分鐘'],
      ['26070100126','Wound','待上機','-','-','待上機','amber','25 分鐘']
    ],
    result:`<h3>待上機統計 <span>20 件</span></h3><dl><dt>MSS</dt><dd>12 件</dd><dt>WASP</dt><dd>8 件</dd><dt>延遲上機</dt><dd>8 件</dd><dt>準時待上機</dt><dd>12 件</dd></dl>`,
    locationTitle:'待上機來源', events:[['active','15:18:02　待上機新增（SID:26070100123）'],['','15:12:44　等待 MSS / WASP 處理']]
  },
  delayed: {
    nav:'delayed', layout:'single', title:'延遲上機（≥30 分鐘）', subtitle:'待上機的子集合；自簽收起 ≥30 分鐘仍未被 MSS 或 WASP 處理。', tableTitle:'延遲上機清單',
    rows: [
      ['26070100101','Blood','待上機','-','-','延遲上機','red','1小時52分'],
      ['26070100102','Urine','待上機','-','-','延遲上機','red','1小時37分'],
      ['26070100103','Sputum','待上機','-','-','延遲上機','red','1小時32分'],
      ['26070100104','Wound','待上機','-','-','延遲上機','red','1小時22分']
    ],
    result:`<h3>延遲上機 <span>8 件</span></h3><dl><dt>最大延遲</dt><dd>1 小時 52 分</dd><dt>平均延遲</dt><dd>1 小時 08 分</dd><dt>MSS</dt><dd>4 件</dd><dt>WASP</dt><dd>4 件</dd></dl>`,
    locationTitle:'延遲上機分布', events:[['active','15:18:02　延遲上機警示（SID:26070100101）'],['','15:12:44　延遲上機清單更新']]
  },
  imageDelay: {
    nav:'imageDelay', layout:'single', title:'影像延遲', subtitle:'生成影像時間 T ≥ 原預定拍照時間 2 小時以上。', tableTitle:'影像延遲清單',
    rows: [
      ['26070100201','Urine','WASP','BAP / CHO','WL2','影像延遲','red','T+2小時10分'],
      ['26070100202','Sputum','MSS','BAP / CHO','WL1','影像延遲','red','T+2小時02分']
    ],
    result:`<h3>影像延遲 <span>8 件</span></h3><dl><dt>WL1</dt><dd>4 片</dd><dt>WL2</dt><dd>4 片</dd><dt>最大延遲</dt><dd>2 小時 10 分</dd><dt>狀態</dt><dd>需優先確認影像</dd></dl>`,
    locationTitle:'今日進片量', events:[['active','15:10:10　影像延遲（SID:26070100201）'],['','15:05:31　T1 Image 尚未產生']]
  },
  reviewOverdue: {
    nav:'reviewOverdue', layout:'single', title:'判讀逾時', subtitle:'生成影像後 ≥ 1 個班別時間仍未完成判讀。', tableTitle:'判讀逾時清單',
    rows: [
      ['26070100301','Blood','WASP','BAP / ANA','WL1','判讀逾時','red','8小時15分'],
      ['26070100302','Urine','MSS','BAP / CHO','WL2','判讀逾時','red','8小時03分']
    ],
    result:`<h3>判讀逾時 <span>5 件</span></h3><dl><dt>待判讀</dt><dd>128 件</dd><dt>逾時</dt><dd>5 件</dd><dt>最大等待</dt><dd>8 小時 15 分</dd><dt>狀態</dt><dd>需人工確認</dd></dl>`,
    locationTitle:'待判讀來源', events:[['active','15:08:00　判讀逾時（SID:26070100301）'],['','14:58:22　影像生成後等待判讀']]
  },
  tat: {
    nav:'alerts', layout:'single', title:'TAT 風險', subtitle:'需在 2 小時內確認，避免流程延遲擴大。', tableTitle:'TAT 風險清單',
    rows: [['26070100401','Blood','WASP','BAP / ANA','WL1','TAT風險','amber','剩 42 分'],['26070100402','Urine','MSS','BAP / CHO','WL2','TAT風險','amber','剩 55 分']],
    result:`<h3>TAT 風險 <span>20 件</span></h3><p class="empty-state">此區顯示即將影響流程時效的 SID / MID。</p>`,
    locationTitle:'TAT 風險來源', events:[['active','15:05:02　TAT 風險提醒（SID:26070100401）']]
  },
  search: {
    nav:'search', layout:'search', title:'檢體查詢 / Plate 追蹤', subtitle:'僅支援 SID / MID 查詢。', tableTitle:'查詢紀錄清單',
    columns:['查詢時間','SID / MID','檢體','流程','位置','狀態','保存期限'], rows: [],
    result:`<h3>檢體狀態查詢結果 <span>待查詢</span></h3><p class="empty-state">請輸入 SID / MID 進行查詢；右側會保留 3 天內查詢紀錄。</p>`, locationTitle:'', events:[['','請輸入 SID / MID 查詢檢體狀態。']]
  },
  plate: {
    nav:'search', layout:'search', title:'檢體查詢 / Plate 追蹤', subtitle:'整併 SID / MID 查詢與 Plate 追蹤。', tableTitle:'查詢紀錄清單',
    columns:['查詢時間','SID / MID','檢體','流程','位置','狀態','保存期限'], rows: [],
    result:`<h3>檢體查詢 / Plate 追蹤 <span>待查詢</span></h3><p class="empty-state">請輸入 SID / MID 或點選清單檢視 Plate 狀態；右側會保留 3 天內查詢紀錄。</p>`, locationTitle:'', events:[]
  },
  alerts: {
    nav:'alerts', layout:'single', title:'需介入案件', subtitle:'待上機、延遲上機、影像延遲與判讀逾時等目前需人工介入之案件。', tableTitle:'需介入案件清單',
    rows: makeAlertRows(),
    result:`<h3>需介入案件 <span>21 件</span></h3><dl><dt>待上機</dt><dd>20 件</dd><dt>延遲上機</dt><dd>8 件</dd><dt>影像延遲</dt><dd>8 件</dd><dt>判讀逾時</dt><dd>5 件</dd></dl>`, locationTitle:'警示相關進片量', events:[['active','15:18:02　延遲上機警示（SID:26070100101）'],['','15:12:44　影像延遲警示（SID:26070100102）']]
  },
  reports: {
    nav:'reports', layout:'search', title:'報表統計', subtitle:'今日完成量、完成率與班別摘要。', tableTitle:'報表統計清單',
    columns:['項目','數值','單位','備註','狀態','趨勢','最後更新'],
    rows: [
      ['白班新增','+428','件','今日新增檢體','正常','上升','15:00:00'],
      ['完成率','75.9','%','今日完成比例','正常','持平','15:00:00'],
      ['延遲上機','8','件','≥30分鐘','注意','下降','15:00:00'],
      ['待判讀','128','件','未完成判讀影像','注意','持平','15:00:00']
    ],
    result:`<h3>報表統計 <span>圖表</span></h3>
      <div class="chart-grid">
        <div class="chart-card"><b>流程分布</b><div class="donut" style="--p:81"><span>WASP<br>81%</span></div><small>MSS 19% / WASP 81%</small></div>
        <div class="chart-card"><b>今日件數</b><div class="bar-chart"><p><span>LIS</span><i style="width:100%"></i><b>1245</b></p><p><span>WASP</span><i style="width:79%"></i><b>989</b></p><p><span>MSS</span><i style="width:19%"></i><b>236</b></p><p><span>完成</span><i style="width:76%"></i><b>945</b></p></div></div>
        <div class="chart-card full"><b>完成趨勢</b><div class="line-chart"><svg viewBox="0 0 420 110" preserveAspectRatio="none"><polyline points="10,82 80,70 150,74 220,48 290,55 360,28 410,36" fill="none" stroke="currentColor" stroke-width="4"/><g><circle cx="10" cy="82" r="4"/><circle cx="80" cy="70" r="4"/><circle cx="150" cy="74" r="4"/><circle cx="220" cy="48" r="4"/><circle cx="290" cy="55" r="4"/><circle cx="360" cy="28" r="4"/><circle cx="410" cy="36" r="4"/></g></svg></div><small>依現有展示資料產生，後續可串接真實統計。</small></div>
      </div>`, locationTitle:'', events:[]
  },
  settings: {
    nav:'settings', layout:'single', title:'系統設定', subtitle:'MWM 參數、帳號權限、SLA、Protocol 與警示規則設定。', tableTitle:'系統設定項目',
    columns:['代碼','類別','項目','設定值','狀態','權限','最後更新'],
    rows: [
      ['SLA-001','Workflow SLA','待上機逾時','30 分鐘','啟用','Admin','2026-07-01'],
      ['SLA-002','Workflow SLA','影像延遲','T + 2 小時','啟用','Admin','2026-07-01'],
      ['SLA-003','Workflow SLA','判讀逾時','1 個班別 / 8 小時','啟用','Admin','2026-07-01'],
      ['AUTH-001','帳號權限','Supervisor','檢視 / 匯出 / 設定','啟用','Admin','2026-07-01'],
      ['MAP-001','Protocol Map','000PP702 + 01','BP/Orient','啟用','Engineer','2026-07-01']
    ],
    result:`<h3>系統設定 <span>MWM</span></h3><p class="empty-state">此頁保留作為 MWM 參數、帳號權限、SLA、Alert Threshold 與 Protocol Plate Map 設定。</p>`, locationTitle:'', events:[]
  }
};

function switchView(view){
  const isCommand = view === 'command';
  commandView.classList.toggle('active-view', isCommand);
  detailView.classList.toggle('active-view', !isCommand);
  cmdBtn.classList.toggle('active', isCommand);
  detailBtn.classList.toggle('active', !isCommand);
  document.body.classList.toggle('command-mode', isCommand);
  document.body.classList.toggle('detail-mode', !isCommand);
}

function setActiveNav(nav){
  document.querySelectorAll('.sidebar button[data-nav]').forEach(btn => {
    btn.classList.toggle('side-active', btn.dataset.nav === nav);
  });
}

function renderRows(rows){
  return rows.map(r => {
    if (r.length === 8 && ['green','amber','cyan','red'].includes(r[6])) {
      return `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td><td><span class="pill ${r[6]}">${r[5]}</span></td><td>${r[7]}</td></tr>`;
    }
    return `<tr>${r.map(cell => `<td>${cell}</td>`).join('')}</tr>`;
  }).join('');
}
function renderHeader(columns){
  const cols = columns || ['SID','檢體','流程','Plate','位置','狀態','最後更新'];
  return cols.map(c => `<th>${c}</th>`).join('');
}
function applyDetailLayout(layout){
  const grid = document.querySelector('.dash-grid');
  grid.classList.remove('overview-layout','single-layout','culture-layout','search-layout');
  grid.classList.add((layout || 'overview') + '-layout');
  const focused = !!(layout && layout !== 'overview');
  document.body.classList.toggle('detail-focused', focused);
  document.body.classList.toggle('detail-overview', !focused);
  document.body.classList.toggle('detail-search', layout === 'search');
}

function renderEvents(events){
  return events.map(e => `<li class="${e[0]}">${e[1]}</li>`).join('');
}


const QUERY_HISTORY_KEY = 'MWM_QUERY_HISTORY_V1';
const QUERY_HISTORY_DAYS = 3;
function getQueryHistory(){
  const cutoff = Date.now() - QUERY_HISTORY_DAYS * 24 * 60 * 60 * 1000;
  let list = [];
  try { list = JSON.parse(localStorage.getItem(QUERY_HISTORY_KEY) || '[]'); } catch(e) { list = []; }
  list = list.filter(item => item && item.ts && item.ts >= cutoff);
  try { localStorage.setItem(QUERY_HISTORY_KEY, JSON.stringify(list)); } catch(e) {}
  return list;
}
function addQueryHistory(sid){
  const now = Date.now();
  const record = specimenDB[sid] || {sid, specimen:'查無資料', flow:'-', location:'-', status:'未找到'};
  const list = getQueryHistory().filter(item => item.sid !== sid);
  list.unshift({
    sid, ts: now,
    specimen: record.specimen || '—',
    flow: record.flow || '—',
    location: record.location || '—',
    status: record.status || '—'
  });
  try { localStorage.setItem(QUERY_HISTORY_KEY, JSON.stringify(list.slice(0,30))); } catch(e) {}
}
function getQueryHistoryRows(){
  const fmt = new Intl.DateTimeFormat('zh-TW', {month:'2-digit', day:'2-digit', hour:'2-digit', minute:'2-digit', hour12:false});
  const rows = getQueryHistory().map(item => [
    fmt.format(new Date(item.ts)).replace('/', '-'),
    item.sid,
    item.specimen || 'Urine',
    item.flow || 'WASP',
    item.location || 'WL2',
    item.status || '培養中',
    '3 天'
  ]);
  if (!rows.length) return [['—','尚無查詢紀錄','—','—','—','—','3 天內']];
  return rows;
}
function refreshQueryHistoryTable(){
  const data = viewContent.search;
  document.getElementById('tableTitle').innerHTML = '查詢紀錄清單';
  document.getElementById('trackingHead').innerHTML = renderHeader(data.columns);
  document.getElementById('trackingRows').innerHTML = renderRows(getQueryHistoryRows());
}

function openDetailSection(key='overview'){
  currentDetailKey = key;
  const data = viewContent[key] || viewContent.overview;
  if (key === 'search' || key === 'plate') data.rows = getQueryHistoryRows();
  const layout = data.layout || 'overview';
  document.getElementById('detailTitle').textContent = data.title;
  document.getElementById('detailSubtitle').textContent = data.subtitle;
  document.getElementById('tableTitle').innerHTML = data.tabs ? `${data.tableTitle}${data.tabs}` : data.tableTitle;
  document.getElementById('trackingHead').innerHTML = renderHeader(data.columns);
  document.getElementById('trackingRows').innerHTML = renderRows(data.rows || []);
  document.getElementById('searchResult').innerHTML = data.result || '';
  document.getElementById('locationTitle').textContent = data.locationTitle || '';
  document.getElementById('eventTitle').textContent = key === 'alerts' ? '警示事件紀錄' : '即時事件紀錄';
  document.getElementById('eventRows').innerHTML = renderEvents(data.events || []);
  applyDetailLayout(layout);
  if (key === 'culture') attachWlTabs();
  setActiveNav(data.nav || key);
  switchView('detail');
}

function attachWlTabs(){
  document.querySelectorAll('.wl-tabs button[data-wl]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.wl-tabs button[data-wl]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const rows = wlRows[btn.dataset.wl] || wlRows.WL1;
      document.getElementById('trackingRows').innerHTML = renderRows(rows);
    });
  });
}

cmdBtn.addEventListener('click', () => switchView('command'));
detailBtn.addEventListener('click', () => openDetailSection('overview'));
const isIOSDevice = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const isStandaloneMode = () => window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
const appModeModal = document.getElementById('appModeModal');

function openAppModeModal(){
  if (!appModeModal) return;
  appModeModal.hidden = false;
  appModeModal.setAttribute('aria-hidden','false');
  document.body.classList.add('modal-open');
}
function closeAppModeModal(){
  if (!appModeModal) return;
  appModeModal.hidden = true;
  appModeModal.setAttribute('aria-hidden','true');
  document.body.classList.remove('modal-open');
}
function configureDisplayButton(){
  if (!fullBtn) return;
  if (isIOSDevice) {
    fullBtn.textContent = isStandaloneMode() ? '✓ App 模式' : '▣ App 模式';
    fullBtn.setAttribute('aria-label','App 模式');
  } else {
    fullBtn.textContent = document.fullscreenElement ? '⛶ 離開全螢幕' : '⛶ 全螢幕';
  }
}

fullBtn.addEventListener('click', async () => {
  if (isIOSDevice) {
    if (isStandaloneMode()) {
      openAppModeModal();
      const title = document.getElementById('appModeTitle');
      if (title) title.textContent = '目前已使用 App 模式';
      const dialogText = appModeModal?.querySelector('p');
      if (dialogText) dialogText.textContent = 'MWM 已從主畫面開啟，目前正使用最佳顯示模式。';
    } else {
      openAppModeModal();
    }
    return;
  }
  try {
    if (!document.fullscreenElement) await document.documentElement.requestFullscreen();
    else await document.exitFullscreen();
  } catch (err) {
    console.warn('Fullscreen unavailable:', err);
  }
  configureDisplayButton();
});

document.addEventListener('fullscreenchange', configureDisplayButton);
document.querySelectorAll('[data-close-app-modal]').forEach(el => el.addEventListener('click', closeAppModeModal));
document.getElementById('appModeConfirm')?.addEventListener('click', closeAppModeModal);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAppModeModal(); });
configureDisplayButton();

document.body.classList.add('command-mode');

function tick(){
  const now = new Date();
  const time = now.toLocaleTimeString('zh-TW', {hour12:false});
  clock.textContent = time;
  if (sideClock) sideClock.textContent = time;
  dateText.textContent = now.toLocaleDateString('zh-TW', {year:'numeric', month:'2-digit', day:'2-digit', weekday:'short'}).replace(/\//g,'-');
}
setInterval(tick,1000); tick();


function renderSpecimenResult(sid, targetId='searchResult', addHistoryFlag=true){
  const record = specimenDB[sid];
  if (addHistoryFlag) addQueryHistory(sid);
  const target = document.getElementById(targetId);
  if (!target) return;
  if (!record) {
    target.innerHTML = `
      <h3>檢體狀態查詢結果 <span>查無資料</span></h3>
      <p class="empty-state">查無此 SID / MID：${sid}<br>請確認條碼或 MID 是否輸入正確。</p>`;
    return;
  }
  const timeline = (record.timeline || []).map(item => {
    const text = String(item[1] || '');
    const risk = /逾時|延遲|警示|提醒|未進入|尚未/.test(text);
    const cls = risk ? 'risk' : (item[0] || '');
    return `<li class="${cls}">${item[1]}</li>`;
  }).join('');
  target.innerHTML = `
    <h3>檢體狀態查詢結果 <span class="${record.color || ''}">${record.status}</span></h3>
    <dl>
      <dt>SID / MID</dt><dd>${record.sid}</dd><dt>檢體種類</dt><dd>${record.specimen}</dd>
      <dt>流程類型</dt><dd>${record.flow}</dd><dt>目前位置</dt><dd>${record.location}</dd>
      <dt>培養基</dt><dd>${record.plate}</dd><dt>停留/等待時間</dt><dd>${record.wait || record.updated}</dd>
    </dl>
    <h4>檢體時間軸</h4>
    <ol class="timeline">${timeline}</ol>`;
}

function showSpecimen(sid = '26063000123', options = {}){
  const navigate = options.navigate !== false;
  if (navigate) {
    openDetailSection('search');
    refreshQueryHistoryTable();
  }
  renderSpecimenResult(sid, 'searchResult', true);
  if (!navigate && currentDetailKey === 'search') refreshQueryHistoryTable();
}


function exportCurrentTable(){
  const data = viewContent[currentDetailKey] || viewContent.overview;
  const headers = data.columns || ['SID','檢體','流程','Plate','位置','狀態','最後更新'];
  const rows = data.rows || [];
  const csv = [headers, ...rows.map(r => [r[0], r[1], r[2], r[3], r[4], r[5], r[7]])]
    .map(row => row.map(cell => '"' + String(cell ?? '').replace(/"/g,'""') + '"').join(','))
    .join('\n');
  const blob = new Blob(['\ufeff' + csv], {type:'text/csv;charset=utf-8'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `MWM_${currentDetailKey}_${new Date().toISOString().slice(0,10)}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
if (exportBtn) exportBtn.addEventListener('click', exportCurrentTable);


function runSidSearch(){
  const sid = document.getElementById('sidInput').value.trim() || '26063000123';
  const ok = /^(SID|MID)?[A-Za-z0-9-]{6,24}$/.test(sid);
  if (!ok) { alert('僅支援 SID / MID 查詢，請輸入有效代碼。'); return; }
  // 在即時總覽頁查詢時，只更新右側「檢體狀態查詢結果」，不跳到檢體查詢 / Plate 追蹤頁。
  if (currentDetailKey === 'overview') {
    showSpecimen(sid, {navigate:false});
    return;
  }
  showSpecimen(sid);
}
document.getElementById('searchBtn').addEventListener('click', runSidSearch);
document.getElementById('sidInput').addEventListener('keydown', (event) => {
  if (event.key === 'Enter') runSidSearch();
});

// v0.6.19: allow previous query history rows to be clicked and reloaded.
document.getElementById('trackingRows').addEventListener('click', (event) => {
  if (currentDetailKey !== 'search') return;
  const tr = event.target.closest('tr');
  if (!tr || !tr.cells || tr.cells.length < 2) return;
  const sid = tr.cells[1].textContent.trim();
  if (!sid || sid === '尚無查詢紀錄') return;
  const input = document.getElementById('sidInput');
  if (input) input.value = sid;
  showSpecimen(sid);
});

document.addEventListener('click', (event) => {
  const focusTarget = event.target.closest('[data-focus]');
  if (focusTarget) {
    event.preventDefault();
    openDetailSection(focusTarget.dataset.focus);
    return;
  }
  const navTarget = event.target.closest('.sidebar button[data-nav]');
  if (navTarget) {
    event.preventDefault();
    openDetailSection(navTarget.dataset.nav === 'plate' ? 'search' : navTarget.dataset.nav);
  }
});

window.openDetailSection = openDetailSection;

document.addEventListener('keydown', (event) => {
  const target = event.target.closest && event.target.closest('[data-focus], .sidebar button[data-nav]');
  if (!target) return;
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    if (target.dataset.focus) openDetailSection(target.dataset.focus);
    if (target.dataset.nav) openDetailSection(target.dataset.nav === 'plate' ? 'search' : target.dataset.nav);
  }
});

// v0.6.30: reliable mobile/PWA touch navigation for iPhone, iPad and Android.
(function(){
  let lastHandledAt = 0;
  function findActionTarget(el){
    if (!el || !el.closest) return null;
    return el.closest('[data-focus], .sidebar button[data-nav], #cmdBtn, #detailBtn, #fullBtn, #searchBtn, .tab-btn');
  }
  function activate(target, event){
    if (!target) return false;
    if (target.closest('input,textarea,select')) return false;
    const now = Date.now();
    if (now - lastHandledAt < 350) return true;

    if (target.dataset && target.dataset.focus) {
      event.preventDefault();
      lastHandledAt = now;
      openDetailSection(target.dataset.focus);
      return true;
    }
    if (target.dataset && target.dataset.nav) {
      event.preventDefault();
      lastHandledAt = now;
      openDetailSection(target.dataset.nav === 'plate' ? 'search' : target.dataset.nav);
      return true;
    }
    if (target.id === 'searchBtn') {
      event.preventDefault();
      lastHandledAt = now;
      runSidSearch();
      return true;
    }
    if (target.id === 'cmdBtn') {
      event.preventDefault();
      lastHandledAt = now;
      setView(true);
      return true;
    }
    if (target.id === 'detailBtn') {
      event.preventDefault();
      lastHandledAt = now;
      openDetailSection('overview');
      return true;
    }
    if (target.id === 'fullBtn') {
      // Keep the original click handler as the single source of App Mode/fullscreen behavior.
      event.preventDefault();
      lastHandledAt = now;
      target.click();
      return true;
    }
    if (target.classList && target.classList.contains('tab-btn')) {
      event.preventDefault();
      lastHandledAt = now;
      target.click();
      return true;
    }
    return false;
  }
  document.addEventListener('pointerup', function(event){
    if (event.pointerType === 'mouse') return;
    activate(findActionTarget(event.target), event);
  }, {passive:false});
  document.addEventListener('touchend', function(event){
    activate(findActionTarget(event.target), event);
  }, {passive:false});
})();


// PWA service worker: works on HTTPS/GitHub Pages and localhost.
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./service-worker.js').catch(err => console.warn('Service worker registration failed:', err)));
}
