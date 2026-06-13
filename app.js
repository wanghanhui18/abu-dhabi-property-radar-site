const translations = {
  zh: {
    brandKicker: "免费数据雷达",
    brandName: "阿布扎比房产雷达",
    navMarket: "市场总览",
    navHeatmap: "成交地图",
    navAreas: "区域雷达",
    navProjects: "项目筛选",
    navBrief: "生成报告",
    navSources: "数据来源",
    sourceNoteTitle: "当前版本",
    sourceNoteBody: "基于公开数据的免费原型",
    eyebrow: "Abu Dhabi Market Intelligence",
    pageTitle: "买房前，先看数据是否支持价格。",
    searchLabel: "搜索区域或项目",
    searchPlaceholder: "搜索区域、项目、买家类型",
    buyerInvestor: "投资买家",
    buyerEndUser: "自住买家",
    buyerAgent: "经纪人",
    metric2025Label: "2025全年交易额",
    metric2025Text: "同比增长44%，42,814笔交易",
    metricQ1Label: "2026年Q1交易额",
    metricQ1Text: "历史最高季度，同比+160.7%",
    metricSalesLabel: "Q1销售与购买",
    metricSalesText: "8,940笔交易，同比价值+228.6%",
    metricFdiLabel: "Q1外资投资",
    metricFdiText: "99个国籍，接近2025全年水平",
    heatmapKicker: "官方成交数据导入",
    heatmapTitle: "成交价格热力地图",
    heatmapSourcePublic: "公开聚合数据",
    heatmapSourceCsv: "逐笔CSV数据",
    dataAlertTitle: "数据接入状态",
    dataAlertBody:
      "阿布扎比逐笔成交数据需要通过 ADREC/DARI/Quanta 授权接口或导出文件接入；当前先导入官方公开聚合数据，导入CSV后会自动切换为逐笔数据热力图。",
    fallbackTitle: "实时底图已启用",
    fallbackBody: "当前使用公开地图底图和自定义热力层；输入 Google Key 后可切换 Google Maps。",
    googleKeyLabel: "Google Maps API Key",
    googleKeyPlaceholder: "粘贴Key，不会写入代码文件",
    loadGoogleMap: "切换 Google 地图",
    heatMetricLabel: "热力指标",
    heatMetricPrice: "成交单价 AED/sqft",
    heatMetricValue: "成交金额",
    heatMetricVolume: "交易量",
    csvImportLabel: "导入授权成交CSV",
    adminUploadTitle: "公开版数据说明",
    adminUploadBody: "当前免费上线版展示公开聚合数据；逐笔成交上传、管理员登录和私有数据管线将在服务器版开放。",
    schemaTitle: "CSV字段模板",
    mapStatRecords: "成交记录",
    mapStatMetric: "当前指标",
    mapStatSource: "数据口径",
    mapStatCoverage: "覆盖区域",
    mapPublicNote: "ADREC公开披露的区域聚合值；价格热力需逐笔成交价与面积。",
    mapCsvNote: "已导入逐笔成交CSV，可按单价/金额/交易量切换。",
    mapNeedsPrice: "当前公开聚合数据没有逐笔面积，单价热力将暂按成交金额强度展示。",
    csvLoaded: "已导入CSV",
    csvInvalid: "CSV没有可用的经纬度/区域成交记录。",
    googleLoaded: "Google 地图已加载",
    googleFailed: "Google 地图加载失败，请检查 Key、域名限制和 Maps JavaScript API。",
    mapKicker: "区域热度地图",
    mapTitle: "重点投资区成交热度",
    legendHigh: "高成交额",
    legendRising: "高关注",
    legendEmerging: "新兴供应",
    areaKicker: "区域判断",
    thesisTitle: "投资逻辑",
    watchTitle: "需要观察",
    rankKicker: "Q1 2026",
    rankTitle: "重点区域交易额",
    sortButton: "切换排序",
    compareKicker: "买家视角",
    compareTitle: "区域对比雷达",
    projectsKicker: "项目筛选",
    projectsTitle: "第一批重点项目观察表",
    freePill: "免费版",
    filterAll: "全部",
    filterLuxury: "高端自住",
    filterYield: "租金回报",
    filterGrowth: "成长区域",
    thProject: "项目",
    thArea: "区域",
    thFit: "适合人群",
    thSignal: "数据观察",
    thScore: "评分",
    briefKicker: "分享工具",
    briefTitle: "生成中英双语短报告",
    briefAreaLabel: "选择区域",
    briefToneLabel: "报告对象",
    generateBrief: "生成报告",
    copyBrief: "复制",
    signupKicker: "免费增长",
    signupTitle: "收集第一批用户",
    leadName: "姓名",
    leadContact: "Email / WhatsApp",
    leadInterest: "关注方向",
    leadSubmit: "订阅免费周报",
    sourcesKicker: "方法说明",
    sourcesTitle: "公开数据来源与口径",
    disclaimer:
      "本原型中的区域评分与项目评分是编辑模型；公开热力图使用ADREC披露的区域聚合口径。正式上线前应接入ADREC/DARI/Quanta授权逐笔数据，或自建经核验的数据管线。",
    factQ1: "Q1成交额",
    factPosition: "市场地位",
    factBuyer: "买家画像",
    factWatch: "观察重点",
    officialNotSplit: "官方公开稿未单列",
    topArea: "官方披露重点区域",
    emergingArea: "成长观察区域",
    radarLiquidity: "流动性",
    radarDemand: "国际需求",
    radarSupply: "供应压力",
    radarEndUser: "自住支撑",
    radarPremium: "资产稀缺",
    noProjects: "没有匹配项目。换一个筛选条件试试。",
    leadThanks: "已记录。第一批用户名单就是这样一点点长出来的。",
    copied: "已复制",
    copyFailed: "请选择文本后手动复制",
    reportSource: "公开数据源：ADREC 2025市场报告、ADREC Q1 2026新闻稿、ADREC Market Data。",
  },
  en: {
    brandKicker: "Free Data Radar",
    brandName: "Abu Dhabi Property Radar",
    navMarket: "Market",
    navHeatmap: "Transaction Map",
    navAreas: "Area Radar",
    navProjects: "Projects",
    navBrief: "Brief Builder",
    navSources: "Sources",
    sourceNoteTitle: "Current build",
    sourceNoteBody: "Free prototype from public data",
    eyebrow: "Abu Dhabi Market Intelligence",
    pageTitle: "Check whether the data supports the price before buying.",
    searchLabel: "Search area or project",
    searchPlaceholder: "Search area, project, buyer type",
    buyerInvestor: "Investor",
    buyerEndUser: "End user",
    buyerAgent: "Agent",
    metric2025Label: "2025 transaction value",
    metric2025Text: "+44% YoY, 42,814 transactions",
    metricQ1Label: "Q1 2026 value",
    metricQ1Text: "Record quarter, +160.7% YoY",
    metricSalesLabel: "Q1 sales and purchases",
    metricSalesText: "8,940 deals, value +228.6% YoY",
    metricFdiLabel: "Q1 foreign investment",
    metricFdiText: "99 nationalities, near full-year 2025 level",
    heatmapKicker: "Official transaction data import",
    heatmapTitle: "Transaction price heatmap",
    heatmapSourcePublic: "Public aggregate data",
    heatmapSourceCsv: "Transaction CSV data",
    dataAlertTitle: "Data connection status",
    dataAlertBody:
      "Abu Dhabi transaction-level data requires an authorized ADREC/DARI/Quanta API or export. This build loads public official aggregates first; CSV import switches the map to transaction-level heat.",
    fallbackTitle: "Live base map enabled",
    fallbackBody: "Using a public base map with a custom heat layer. Enter a Google key to switch to Google Maps.",
    googleKeyLabel: "Google Maps API Key",
    googleKeyPlaceholder: "Paste key; it is not written to code files",
    loadGoogleMap: "Switch to Google Map",
    heatMetricLabel: "Heat metric",
    heatMetricPrice: "Price AED/sqft",
    heatMetricValue: "Transaction value",
    heatMetricVolume: "Transaction volume",
    csvImportLabel: "Import authorized transaction CSV",
    adminUploadTitle: "Public data version",
    adminUploadBody: "This free public launch shows aggregated public data. Transaction uploads, admin login, and private data pipelines will ship with the server version.",
    schemaTitle: "CSV schema",
    mapStatRecords: "Records",
    mapStatMetric: "Current metric",
    mapStatSource: "Data basis",
    mapStatCoverage: "Area coverage",
    mapPublicNote: "ADREC publicly disclosed area aggregates; price heat needs transaction price and size.",
    mapCsvNote: "Transaction CSV imported. Switch between price, value, and volume.",
    mapNeedsPrice: "The public aggregate set has no transaction sizes, so price heat is temporarily shown by value intensity.",
    csvLoaded: "CSV imported",
    csvInvalid: "CSV did not contain usable coordinate or area transaction records.",
    googleLoaded: "Google Map loaded",
    googleFailed: "Google Map failed. Check key, referrer restrictions, and Maps JavaScript API access.",
    mapKicker: "Area heat map",
    mapTitle: "Transaction heat across core zones",
    legendHigh: "High value",
    legendRising: "High attention",
    legendEmerging: "Emerging supply",
    areaKicker: "Area read",
    thesisTitle: "Investment logic",
    watchTitle: "Watch points",
    rankKicker: "Q1 2026",
    rankTitle: "Key area transaction value",
    sortButton: "Toggle sort",
    compareKicker: "Buyer view",
    compareTitle: "Area comparison radar",
    projectsKicker: "Project screen",
    projectsTitle: "First watchlist of priority projects",
    freePill: "Free",
    filterAll: "All",
    filterLuxury: "Luxury living",
    filterYield: "Rental yield",
    filterGrowth: "Growth zones",
    thProject: "Project",
    thArea: "Area",
    thFit: "Best fit",
    thSignal: "Data signal",
    thScore: "Score",
    briefKicker: "Sharing tool",
    briefTitle: "Generate a bilingual brief",
    briefAreaLabel: "Select area",
    briefToneLabel: "Audience",
    generateBrief: "Generate",
    copyBrief: "Copy",
    signupKicker: "Free growth",
    signupTitle: "Collect early users",
    leadName: "Name",
    leadContact: "Email / WhatsApp",
    leadInterest: "Interest",
    leadSubmit: "Subscribe to free weekly update",
    sourcesKicker: "Method",
    sourcesTitle: "Public sources and methodology",
    disclaimer:
      "Area and project scores are editorial models; the public heatmap uses ADREC-disclosed area aggregates. A live product should connect to licensed ADREC/DARI/Quanta transaction data or a verified internal pipeline.",
    factQ1: "Q1 value",
    factPosition: "Position",
    factBuyer: "Buyer profile",
    factWatch: "Watch point",
    officialNotSplit: "Not split in public release",
    topArea: "Officially disclosed key area",
    emergingArea: "Growth watch area",
    radarLiquidity: "Liquidity",
    radarDemand: "Global demand",
    radarSupply: "Supply risk",
    radarEndUser: "End-user depth",
    radarPremium: "Asset scarcity",
    noProjects: "No matching projects. Try another filter.",
    leadThanks: "Saved. This is how the first user list starts growing.",
    copied: "Copied",
    copyFailed: "Select the text and copy manually",
    reportSource: "Public sources: ADREC 2025 market report, ADREC Q1 2026 release, ADREC Market Data.",
  },
};

const areas = [
  {
    name: "Hudayriyat Island",
    q1Value: 11.97,
    q1Display: "AED 11.97B",
    score: 91,
    position: { zh: "Q1 2026成交额第一", en: "No. 1 by Q1 2026 transaction value" },
    buyer: { zh: "中高净值投资、自住升级、长期持有", en: "HNW investors, lifestyle upgrades, long holds" },
    watch: { zh: "新供应节奏、社区成熟度、转售深度", en: "Delivery pace, community maturity, resale depth" },
    thesis: {
      zh: "Hudayriyat在Q1 2026以约AED 119.7亿交易额成为官方披露的最高热度区域，说明市场正在给新大型海岛生活方式资产定价。",
      en: "Hudayriyat led the official Q1 2026 area list with about AED 11.97B in transactions, showing the market is pricing a new large-scale lifestyle island.",
    },
    risk: {
      zh: "第一阶段要重点跟踪交付、配套兑现和二级市场成交深度。早期热度很高，但估值需要用后续真实成交反复验证。",
      en: "Track delivery, amenities, and secondary-market depth. Early heat is strong, but valuation should be tested against future resale data.",
    },
    radar: { liquidity: 84, demand: 92, supply: 72, endUser: 86, premium: 94 },
  },
  {
    name: "Al Reem Island",
    q1Value: 9.45,
    q1Display: "AED 9.45B",
    score: 86,
    position: { zh: "Q1 2026成交额第二", en: "No. 2 by Q1 2026 transaction value" },
    buyer: { zh: "城市通勤、自住出租两用、现金流买家", en: "Urban commuters, rent-and-live flexibility, cash-flow buyers" },
    watch: { zh: "楼盘分化、老盘维护、同质化竞争", en: "Building divergence, maintenance, similar-unit competition" },
    thesis: {
      zh: "Reem是成熟城市公寓市场，成交深度和租赁需求更容易被验证，适合作为免费版用户最先理解的基准区域。",
      en: "Reem is a mature urban apartment market with verifiable depth and rental demand, making it a useful benchmark area for free users.",
    },
    risk: {
      zh: "同一区域不同楼盘差异很大，不能只看区域均价。后续产品要做到楼盘级维护、租金和成交对比。",
      en: "Buildings vary widely within the same area, so area averages are not enough. The live product needs building-level pricing, rent, and condition reads.",
    },
    radar: { liquidity: 92, demand: 76, supply: 64, endUser: 82, premium: 70 },
  },
  {
    name: "Saadiyat Island",
    q1Value: 8.8,
    q1Display: "AED 8.8B",
    score: 89,
    position: { zh: "Q1 2026成交额第三", en: "No. 3 by Q1 2026 transaction value" },
    buyer: { zh: "高端自住、文化海岛、长期保值", en: "Luxury end users, cultural island buyers, preservation buyers" },
    watch: { zh: "总价门槛、项目差异、买家流动性", en: "Entry price, project differences, buyer liquidity" },
    thesis: {
      zh: "Saadiyat的核心不是短期租金，而是文化资产、海滩资源和高端社区稀缺性。它适合做高端资产的英文与中文展示样板。",
      en: "Saadiyat is less about short-term rent and more about cultural anchors, beach access, and luxury scarcity. It is ideal as the premium showcase area.",
    },
    risk: {
      zh: "高端资产抗跌能力强，但买入价极其关键。免费版要提醒用户比较同类项目的成交而不是只听销售口径。",
      en: "Luxury assets can be resilient, but entry price matters. The free product should push users to compare comparable transactions, not sales claims only.",
    },
    radar: { liquidity: 78, demand: 94, supply: 70, endUser: 88, premium: 96 },
  },
  {
    name: "Yas Island",
    q1Value: 5.5,
    q1Display: "AED 5.5B+",
    score: 84,
    position: { zh: "Q1 2026交易额超过AED 55亿", en: "Q1 2026 value above AED 5.5B" },
    buyer: { zh: "家庭自住、出租、娱乐文旅配套", en: "Families, rental buyers, leisure-led living" },
    watch: { zh: "新盘供应、价格层级、短租与长租差异", en: "New supply, price bands, short-let versus long-let demand" },
    thesis: {
      zh: "Yas的优势是家庭生活、主题乐园、学校和文旅配套组合，适合做中高端家庭和出租需求的交叉分析。",
      en: "Yas combines family living with leisure, schools, and entertainment infrastructure, making it useful for family and rental demand analysis.",
    },
    risk: {
      zh: "不同产品线价格差异明显，需要把别墅、联排、公寓拆开看，不能用单一均价判断。",
      en: "Product lines differ materially, so villas, townhouses, and apartments should be separated rather than judged by one average.",
    },
    radar: { liquidity: 82, demand: 85, supply: 68, endUser: 90, premium: 78 },
  },
  {
    name: "Al Raha Beach",
    q1Value: null,
    q1Display: null,
    score: 79,
    position: { zh: "成熟滨水生活带", en: "Mature waterfront corridor" },
    buyer: { zh: "家庭、通勤、稳健租金买家", en: "Families, commuters, steady-rent buyers" },
    watch: { zh: "楼龄、服务费、景观溢价真实性", en: "Age, service charges, true view premium" },
    thesis: {
      zh: "Al Raha适合作为稳健型样本：它不像新海岛那么热，但生活便利和租赁需求更容易理解。",
      en: "Al Raha works as a steady-market sample: less headline heat than new islands, but easier to understand for livability and rental demand.",
    },
    risk: {
      zh: "正式版需要加入楼龄、服务费和空置周期，否则无法准确解释价格差异。",
      en: "The live product needs age, service charges, and vacancy cycle data to explain price differences properly.",
    },
    radar: { liquidity: 74, demand: 70, supply: 61, endUser: 84, premium: 68 },
  },
  {
    name: "Masdar City",
    q1Value: null,
    q1Display: null,
    score: 73,
    position: { zh: "成长型可负担区域", en: "Emerging affordability zone" },
    buyer: { zh: "预算型投资、租金回报、长期城市发展", en: "Budget investors, yield seekers, long-term urban growth" },
    watch: { zh: "供应释放、租客结构、交通连接", en: "Supply releases, tenant mix, transport links" },
    thesis: {
      zh: "Masdar可以承接价格敏感型用户，是免费版里做租金回报和入门预算内容的好区域。",
      en: "Masdar can serve price-sensitive users and is a strong free-content area for yield and entry-budget analysis.",
    },
    risk: {
      zh: "成长区域不能只看低总价，必须追踪供应、出租速度和未来配套兑现。",
      en: "For growth areas, low ticket size is not enough; track supply, leasing speed, and future amenity delivery.",
    },
    radar: { liquidity: 62, demand: 58, supply: 76, endUser: 63, premium: 52 },
  },
  {
    name: "Jubail Island",
    q1Value: null,
    q1Display: null,
    score: 81,
    position: { zh: "低密生态型高端住宅", en: "Low-density ecological luxury living" },
    buyer: { zh: "别墅买家、自然资源偏好、长期自住", en: "Villa buyers, nature-led buyers, long-term end users" },
    watch: { zh: "流动性、产品稀缺性是否转化为成交", en: "Liquidity and whether scarcity converts into transactions" },
    thesis: {
      zh: "Jubail适合做高端别墅与生态生活方式的专项页面，和Saadiyat形成不同类型的高端资产对比。",
      en: "Jubail works as a dedicated luxury villa and ecological lifestyle page, contrasting with Saadiyat's cultural beach premium.",
    },
    risk: {
      zh: "低密资产通常成交频次低，样本不足时要避免给出过度精确结论。",
      en: "Low-density assets can trade less often, so avoid over-precise conclusions when sample size is thin.",
    },
    radar: { liquidity: 56, demand: 80, supply: 58, endUser: 86, premium: 90 },
  },
];

const areaCentroids = {
  "Hudayriyat Island": { lat: 24.4247, lng: 54.3519 },
  "Al Reem Island": { lat: 24.4941, lng: 54.4074 },
  "Saadiyat Island": { lat: 24.5395, lng: 54.4358 },
  "Yas Island": { lat: 24.4909, lng: 54.6092 },
  "Al Raha Beach": { lat: 24.4473, lng: 54.5947 },
  "Masdar City": { lat: 24.4283, lng: 54.6187 },
  "Jubail Island": { lat: 24.5205, lng: 54.5148 },
};

const publicHeatmapRecords = areas
  .filter((area) => areaCentroids[area.name])
  .map((area) => ({
    id: `public-${area.name}`,
    area: area.name,
    project: area.name,
    lat: areaCentroids[area.name].lat,
    lng: areaCentroids[area.name].lng,
    amountAED: area.q1Value ? area.q1Value * 1_000_000_000 : area.score * 50_000_000,
    sizeSqft: null,
    pricePsf: null,
    volume: area.q1Value ? Math.round(area.q1Value * 10) : Math.round(area.score / 2),
    source: "ADREC public aggregate",
  }));

const projects = [
  {
    name: "Mamsha Al Saadiyat",
    area: "Saadiyat Island",
    category: ["luxury"],
    score: 91,
    fit: { zh: "高端自住、海滩资产、长期保值", en: "Luxury living, beach asset, long-term value preservation" },
    signal: { zh: "看同类海滨成交，不只看挂牌溢价", en: "Compare beachfront transactions, not listing premiums only" },
  },
  {
    name: "Louvre Abu Dhabi Residences",
    area: "Saadiyat Island",
    category: ["luxury", "growth"],
    score: 88,
    fit: { zh: "文化资产偏好、品牌住宅买家", en: "Cultural-anchor buyers and branded residence demand" },
    signal: { zh: "品牌溢价要和未来出租及转售深度一起看", en: "Brand premium should be tested against future rent and resale depth" },
  },
  {
    name: "Reem Hills",
    area: "Al Reem Island",
    category: ["growth", "yield"],
    score: 84,
    fit: { zh: "城市改善、自住与出租兼顾", en: "Urban upgrade buyers balancing living and rental use" },
    signal: { zh: "Reem成熟需求强，但新供应需要拆项目看", en: "Reem demand is mature, but new supply needs project-level analysis" },
  },
  {
    name: "Pixel",
    area: "Al Reem Island",
    category: ["yield"],
    score: 82,
    fit: { zh: "年轻租客、城市公寓、现金流", en: "Young tenants, urban apartments, cash-flow focus" },
    signal: { zh: "重点看实际出租速度和同户型成交", en: "Track leasing speed and comparable unit transactions" },
  },
  {
    name: "Yas Acres",
    area: "Yas Island",
    category: ["luxury"],
    score: 87,
    fit: { zh: "家庭自住、联排/别墅升级", en: "Family end users and townhouse/villa upgrades" },
    signal: { zh: "生活配套支撑强，价格要按产品线拆分", en: "Strong lifestyle support; pricing must be split by product line" },
  },
  {
    name: "Noya",
    area: "Yas Island",
    category: ["yield", "growth"],
    score: 83,
    fit: { zh: "家庭租赁、入门别墅/联排投资", en: "Family rental demand and entry townhouse investment" },
    signal: { zh: "关注交付后出租表现和二手流动性", en: "Watch post-handover leasing and resale liquidity" },
  },
  {
    name: "Gardenia Bay",
    area: "Yas Island",
    category: ["yield", "growth"],
    score: 80,
    fit: { zh: "中端预算、度假感公寓、长期出租", en: "Mid-market budgets, resort-style apartments, long-term rentals" },
    signal: { zh: "需对比Yas同类公寓未来供应", en: "Needs comparison with future Yas apartment supply" },
  },
  {
    name: "Jubail Island Villas",
    area: "Jubail Island",
    category: ["luxury"],
    score: 86,
    fit: { zh: "自然资源、高端低密自住", en: "Nature-led, low-density luxury end users" },
    signal: { zh: "成交样本可能较少，报告要提示样本限制", en: "Transaction samples may be thin; reports should flag sample limits" },
  },
  {
    name: "Al Raha Lofts",
    area: "Al Raha Beach",
    category: ["yield"],
    score: 77,
    fit: { zh: "稳健出租、机场/市区通勤", en: "Steady rental demand and airport/city commuting" },
    signal: { zh: "看楼龄、服务费和真实空置周期", en: "Check age, service charges, and true vacancy cycles" },
  },
  {
    name: "The Source",
    area: "Saadiyat Island",
    category: ["luxury", "growth"],
    score: 85,
    fit: { zh: "健康生活方式、文化区长持", en: "Wellness-led lifestyle and cultural-district long holds" },
    signal: { zh: "高端定位清晰，但入场价要用周边成交验证", en: "Clear premium positioning; entry price needs nearby comps" },
  },
  {
    name: "Reportage Village",
    area: "Khalifa City",
    category: ["yield", "growth"],
    score: 72,
    fit: { zh: "预算控制、成长型社区", en: "Budget-controlled buyers and growth-community exposure" },
    signal: { zh: "关注交付密度、租客结构和转售速度", en: "Watch delivery density, tenant mix, and resale velocity" },
  },
  {
    name: "Masdar City Apartments",
    area: "Masdar City",
    category: ["yield", "growth"],
    score: 74,
    fit: { zh: "入门预算、租金回报、长期持有", en: "Entry budgets, yield focus, long-term holding" },
    signal: { zh: "低门槛不等于低风险，要看供应释放", en: "Lower entry price does not remove risk; monitor supply release" },
  },
];

const state = {
  lang: "zh",
  selectedArea: "Hudayriyat Island",
  sortDesc: true,
  activeFilter: "all",
  compareSelected: ["Hudayriyat Island", "Al Reem Island", "Saadiyat Island"],
  transactionSource: "public",
  heatMetric: "pricePsf",
};

let activeHeatmapRecords = [...publicHeatmapRecords];
let leafletMap = null;
let leafletHeatLayer = null;
let googleMap = null;
let googleOverlay = null;

function t(key) {
  return translations[state.lang][key] || key;
}

function localized(value) {
  if (!value) return "";
  if (typeof value === "string") return value;
  return value[state.lang] || value.en || "";
}

function applyTranslations() {
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    node.placeholder = t(node.dataset.i18nPlaceholder);
  });
}

function findArea(name) {
  return areas.find((area) => area.name === name) || areas[0];
}

function formatCompactNumber(value) {
  if (!Number.isFinite(value)) return "-";
  if (value >= 1_000_000_000) return `AED ${(value / 1_000_000_000).toFixed(2)}B`;
  if (value >= 1_000_000) return `AED ${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `AED ${(value / 1_000).toFixed(1)}K`;
  return `${Math.round(value)}`;
}

function getHeatMetricLabel() {
  const labels = {
    pricePsf: t("heatMetricPrice"),
    amount: t("heatMetricValue"),
    volume: t("heatMetricVolume"),
  };
  return labels[state.heatMetric] || labels.pricePsf;
}

function getRecordWeight(record) {
  if (state.heatMetric === "pricePsf") {
    return Number.isFinite(record.pricePsf) ? record.pricePsf : record.amountAED;
  }
  if (state.heatMetric === "volume") {
    return Number.isFinite(record.volume) ? record.volume : 1;
  }
  return Number.isFinite(record.amountAED) ? record.amountAED : 1;
}

function getWeightedRecords() {
  const usable = activeHeatmapRecords.filter(
    (record) => Number.isFinite(record.lat) && Number.isFinite(record.lng),
  );
  const weights = usable.map(getRecordWeight).filter((value) => Number.isFinite(value));
  const max = Math.max(...weights, 1);
  const min = Math.min(...weights, max);
  return usable.map((record) => {
    const rawWeight = getRecordWeight(record);
    const normalized = max === min ? 0.75 : (rawWeight - min) / (max - min);
    return {
      ...record,
      rawWeight,
      heatWeight: Math.max(0.18, Math.min(1, normalized)),
    };
  });
}

function drawHeatPoint(ctx, x, y, radius, weight) {
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
  gradient.addColorStop(0, `rgba(201, 93, 66, ${0.7 * weight})`);
  gradient.addColorStop(0.28, `rgba(196, 147, 51, ${0.48 * weight})`);
  gradient.addColorStop(0.62, `rgba(17, 115, 95, ${0.22 * weight})`);
  gradient.addColorStop(1, "rgba(17, 115, 95, 0)");
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

function drawFallbackHeatmap() {
  const canvas = document.getElementById("fallbackHeatCanvas");
  if (!canvas) return;
  const stage = canvas.parentElement;
  const rect = stage.getBoundingClientRect();
  const scale = window.devicePixelRatio || 1;
  canvas.width = Math.max(1, Math.floor(rect.width * scale));
  canvas.height = Math.max(1, Math.floor(rect.height * scale));
  canvas.style.width = `${rect.width}px`;
  canvas.style.height = `${rect.height}px`;
  const ctx = canvas.getContext("2d");
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  ctx.clearRect(0, 0, rect.width, rect.height);

  const bounds = { minLat: 24.34, maxLat: 24.58, minLng: 54.29, maxLng: 54.66 };
  getWeightedRecords().forEach((record) => {
    const x = ((record.lng - bounds.minLng) / (bounds.maxLng - bounds.minLng)) * rect.width;
    const y = ((bounds.maxLat - record.lat) / (bounds.maxLat - bounds.minLat)) * rect.height;
    drawHeatPoint(ctx, x, y, 52 + record.heatWeight * 58, record.heatWeight);
  });
}

function createLeafletHeatLayer() {
  if (!window.L || !leafletMap) return null;
  const layer = L.Layer.extend({
    onAdd(map) {
      this.map = map;
      this.canvas = L.DomUtil.create("canvas", "leaflet-heat-canvas");
      this.canvas.style.pointerEvents = "none";
      map.getPanes().overlayPane.appendChild(this.canvas);
      map.on("move zoom resize", this.draw, this);
      this.draw();
    },
    onRemove(map) {
      map.off("move zoom resize", this.draw, this);
      if (this.canvas) this.canvas.remove();
    },
    draw() {
      if (!this.canvas || !this.map) return;
      const size = this.map.getSize();
      const scale = window.devicePixelRatio || 1;
      this.canvas.width = Math.max(1, Math.floor(size.x * scale));
      this.canvas.height = Math.max(1, Math.floor(size.y * scale));
      this.canvas.style.width = `${size.x}px`;
      this.canvas.style.height = `${size.y}px`;

      const topLeft = this.map.containerPointToLayerPoint([0, 0]);
      L.DomUtil.setPosition(this.canvas, topLeft);
      const ctx = this.canvas.getContext("2d");
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.clearRect(0, 0, size.x, size.y);

      getWeightedRecords().forEach((record) => {
        const layerPoint = this.map.latLngToLayerPoint([record.lat, record.lng]);
        const x = layerPoint.x - topLeft.x;
        const y = layerPoint.y - topLeft.y;
        drawHeatPoint(ctx, x, y, 42 + record.heatWeight * 78, record.heatWeight);
      });
    },
  });
  return new layer();
}

function initLeafletMap() {
  const element = document.getElementById("leafletMap");
  if (!element || !window.L || leafletMap) return;
  document.getElementById("fallbackHeatCanvas").classList.add("is-hidden");
  leafletMap = L.map(element, {
    center: [24.478, 54.49],
    zoom: 11,
    zoomControl: true,
    attributionControl: true,
    scrollWheelZoom: true,
  });
  L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
    attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
    maxZoom: 19,
  }).addTo(leafletMap);

  getWeightedRecords().forEach((record) => {
    L.circleMarker([record.lat, record.lng], {
      radius: 5,
      color: "#0f7664",
      weight: 1,
      fillColor: "#ffffff",
      fillOpacity: 0.9,
    })
      .bindTooltip(`${record.area}<br>${formatCompactNumber(record.amountAED)}`, {
        direction: "top",
        opacity: 0.92,
      })
      .addTo(leafletMap);
  });

  leafletHeatLayer = createLeafletHeatLayer();
  leafletHeatLayer.addTo(leafletMap);
  setTimeout(() => leafletMap.invalidateSize(), 50);
}

function renderMapStats(message) {
  const coverage = new Set(activeHeatmapRecords.map((record) => record.area).filter(Boolean)).size;
  const hasCsv = state.transactionSource === "csv";
  const hasPrice = activeHeatmapRecords.some((record) => Number.isFinite(record.pricePsf));
  const note = hasCsv ? t("mapCsvNote") : state.heatMetric === "pricePsf" && !hasPrice ? t("mapNeedsPrice") : t("mapPublicNote");
  const rows = [
    [t("mapStatRecords"), activeHeatmapRecords.length.toLocaleString()],
    [t("mapStatMetric"), getHeatMetricLabel()],
    [t("mapStatCoverage"), `${coverage}`],
    [t("mapStatSource"), hasCsv ? t("heatmapSourceCsv") : t("heatmapSourcePublic")],
  ];

  document.getElementById("heatmapSourcePill").textContent = hasCsv ? t("heatmapSourceCsv") : t("heatmapSourcePublic");
  document.getElementById("mapStats").innerHTML = `
    ${message ? `<p class="map-message">${message}</p>` : ""}
    ${rows
      .map(
        ([label, value]) => `
          <div>
            <span>${label}</span>
            <strong>${value}</strong>
          </div>
        `,
      )
      .join("")}
    <p class="map-note">${note}</p>
  `;
}

function redrawHeatmap() {
  drawFallbackHeatmap();
  if (leafletHeatLayer) leafletHeatLayer.draw();
  if (googleOverlay) {
    googleOverlay.records = getWeightedRecords();
    googleOverlay.draw();
  }
  renderMapStats();
}

function createGoogleOverlay(map) {
  const overlay = new google.maps.OverlayView();
  overlay.records = getWeightedRecords();
  overlay.onAdd = function onAdd() {
    this.canvas = document.createElement("canvas");
    this.canvas.className = "google-heat-canvas";
    this.getPanes().overlayLayer.appendChild(this.canvas);
  };
  overlay.draw = function draw() {
    if (!this.canvas) return;
    const mapDiv = map.getDiv();
    const rect = mapDiv.getBoundingClientRect();
    const scale = window.devicePixelRatio || 1;
    this.canvas.width = Math.max(1, Math.floor(rect.width * scale));
    this.canvas.height = Math.max(1, Math.floor(rect.height * scale));
    this.canvas.style.width = `${rect.width}px`;
    this.canvas.style.height = `${rect.height}px`;
    this.canvas.style.position = "absolute";
    this.canvas.style.left = "0";
    this.canvas.style.top = "0";
    this.canvas.style.pointerEvents = "none";

    const ctx = this.canvas.getContext("2d");
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.clearRect(0, 0, rect.width, rect.height);
    const projection = this.getProjection();
    this.records.forEach((record) => {
      const point = projection.fromLatLngToDivPixel(new google.maps.LatLng(record.lat, record.lng));
      if (!point) return;
      drawHeatPoint(ctx, point.x, point.y, 46 + record.heatWeight * 72, record.heatWeight);
    });
  };
  overlay.onRemove = function onRemove() {
    if (this.canvas) this.canvas.remove();
    this.canvas = null;
  };
  overlay.setMap(map);
  return overlay;
}

function loadGoogleMapsApi(key) {
  if (window.google?.maps) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const existing = document.querySelector("script[data-google-maps]");
    if (existing) existing.remove();
    window.__initAdRadarMap = () => resolve();
    const script = document.createElement("script");
    script.dataset.googleMaps = "true";
    script.async = true;
    script.defer = true;
    script.onerror = () => reject(new Error("Google Maps failed"));
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&v=weekly&callback=__initAdRadarMap`;
    document.head.appendChild(script);
  });
}

async function initGoogleMapFromKey() {
  const input = document.getElementById("googleMapsKey");
  const key = input.value.trim();
  if (!key) return;
  localStorage.setItem("adRadarGoogleMapsKey", key);
  try {
    await loadGoogleMapsApi(key);
    const mapElement = document.getElementById("googleMap");
    googleMap = new google.maps.Map(mapElement, {
      center: { lat: 24.478, lng: 54.49 },
      zoom: 11,
      mapTypeControl: false,
      streetViewControl: false,
      fullscreenControl: true,
    });
    googleOverlay = createGoogleOverlay(googleMap);
    document.getElementById("leafletMap").classList.add("is-hidden");
    document.getElementById("googleMap").classList.add("is-active");
    document.getElementById("mapFallback").classList.add("is-hidden");
    document.getElementById("fallbackHeatCanvas").classList.add("is-hidden");
    renderMapStats(t("googleLoaded"));
  } catch (error) {
    renderMapStats(t("googleFailed"));
  }
}

function parseCsvRows(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    const next = text[index + 1];
    if (char === '"' && quoted && next === '"') {
      cell += '"';
      index += 1;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (char === "," && !quoted) {
      row.push(cell.trim());
      cell = "";
    } else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && next === "\n") index += 1;
      row.push(cell.trim());
      if (row.some(Boolean)) rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += char;
    }
  }
  row.push(cell.trim());
  if (row.some(Boolean)) rows.push(row);
  return rows;
}

function normalizeHeader(value) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
}

function parseNumber(value) {
  if (value === undefined || value === null || value === "") return null;
  const parsed = Number(String(value).replace(/[^0-9.-]/g, ""));
  return Number.isFinite(parsed) ? parsed : null;
}

function importTransactionCsv(text) {
  const rows = parseCsvRows(text);
  if (rows.length < 2) return [];
  const headers = rows[0].map(normalizeHeader);
  return rows
    .slice(1)
    .map((row, index) => {
      const item = Object.fromEntries(headers.map((header, col) => [header, row[col] || ""]));
      const area = item.area || item.community || item.location || "";
      const centroid = areaCentroids[area];
      const lat = parseNumber(item.lat || item.latitude) ?? centroid?.lat;
      const lng = parseNumber(item.lng || item.lon || item.longitude) ?? centroid?.lng;
      const amountAED = parseNumber(item.amount_aed || item.amount || item.transaction_value || item.value_aed);
      const sizeSqft = parseNumber(item.size_sqft || item.area_sqft || item.property_size_sqft || item.size);
      const pricePsf = parseNumber(item.price_psf || item.price_per_sqft) ?? (amountAED && sizeSqft ? amountAED / sizeSqft : null);
      return {
        id: item.transaction_id || item.id || `csv-${index}`,
        date: item.transaction_date || item.date || "",
        area,
        project: item.project || item.building || item.master_project || area,
        propertyType: item.property_type || item.type || "",
        registrationType: item.registration_type || item.status || "",
        lat,
        lng,
        amountAED,
        sizeSqft,
        pricePsf,
        volume: 1,
        source: "CSV import",
      };
    })
    .filter((record) => Number.isFinite(record.lat) && Number.isFinite(record.lng));
}

function handleCsvImport(file) {
  const reader = new FileReader();
  reader.onload = () => {
    const records = importTransactionCsv(String(reader.result || ""));
    if (!records.length) {
      renderMapStats(t("csvInvalid"));
      return;
    }
    activeHeatmapRecords = records;
    state.transactionSource = "csv";
    redrawHeatmap();
    renderMapStats(`${t("csvLoaded")}: ${records.length.toLocaleString()}`);
  };
  reader.readAsText(file);
}

function renderAreaDetail() {
  const area = findArea(state.selectedArea);
  document.getElementById("selectedAreaPill").textContent = area.name;
  document.getElementById("areaTitle").textContent = area.name;
  document.getElementById("areaScore").textContent = area.score;
  document.getElementById("areaThesis").textContent = localized(area.thesis);
  document.getElementById("areaWatch").textContent = localized(area.risk);

  const facts = [
    [t("factQ1"), area.q1Display || t("officialNotSplit")],
    [t("factPosition"), localized(area.position)],
    [t("factBuyer"), localized(area.buyer)],
    [t("factWatch"), localized(area.watch)],
  ];

  document.getElementById("areaFacts").innerHTML = facts
    .map(
      ([label, value]) => `
        <div>
          <dt>${label}</dt>
          <dd>${value}</dd>
        </div>
      `,
    )
    .join("");

  document.querySelectorAll(".zone-marker").forEach((marker) => {
    marker.classList.toggle("active", marker.dataset.area === area.name);
  });
}

function renderAreaChart() {
  const chartAreas = areas
    .filter((area) => area.q1Value)
    .sort((a, b) => (state.sortDesc ? b.q1Value - a.q1Value : a.q1Value - b.q1Value));
  const max = Math.max(...chartAreas.map((area) => area.q1Value));

  document.getElementById("areaChart").innerHTML = chartAreas
    .map((area) => {
      const width = Math.max(12, Math.round((area.q1Value / max) * 100));
      return `
        <button class="bar-item ghost-btn" type="button" data-area="${area.name}">
          <span class="bar-label">${area.name}</span>
          <span class="bar-track"><span class="bar-fill" style="width:${width}%"></span></span>
          <span class="bar-value">${area.q1Display}</span>
        </button>
      `;
    })
    .join("");

  document.querySelectorAll(".bar-item").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedArea = button.dataset.area;
      renderAreaDetail();
      renderBriefOptions();
    });
  });
}

function renderCompareControls() {
  document.getElementById("compareControls").innerHTML = areas
    .slice(0, 7)
    .map(
      (area) => `
        <label class="compare-chip">
          <input type="checkbox" value="${area.name}" ${state.compareSelected.includes(area.name) ? "checked" : ""} />
          ${area.name}
        </label>
      `,
    )
    .join("");

  document.querySelectorAll(".compare-chip input").forEach((input) => {
    input.addEventListener("change", () => {
      const selected = [...document.querySelectorAll(".compare-chip input:checked")].map((item) => item.value);
      state.compareSelected = selected.length ? selected : [input.value];
      renderComparison();
    });
  });
}

function renderComparison() {
  const metrics = [
    ["liquidity", t("radarLiquidity")],
    ["demand", t("radarDemand")],
    ["supply", t("radarSupply")],
    ["endUser", t("radarEndUser")],
    ["premium", t("radarPremium")],
  ];

  document.getElementById("radarList").innerHTML = state.compareSelected
    .map((name) => {
      const area = findArea(name);
      return `
        <div class="radar-row">
          <strong class="radar-name">${area.name}</strong>
          <div class="radar-bars">
            ${metrics
              .map(
                ([key, label]) => `
                  <div class="mini-bar">
                    <span>${label}</span>
                    <span class="mini-track"><span class="mini-fill" style="width:${area.radar[key]}%"></span></span>
                  </div>
                `,
              )
              .join("")}
          </div>
        </div>
      `;
    })
    .join("");
}

function projectMatches(project, query) {
  if (!query) return true;
  const haystack = [project.name, project.area, localized(project.fit), localized(project.signal)].join(" ").toLowerCase();
  return haystack.includes(query.toLowerCase());
}

function renderProjects() {
  const query = document.getElementById("searchInput").value.trim();
  const filtered = projects.filter((project) => {
    const categoryMatch = state.activeFilter === "all" || project.category.includes(state.activeFilter);
    return categoryMatch && projectMatches(project, query);
  });

  const rows = filtered
    .map(
      (project) => `
        <tr>
          <td>
            <div class="project-name">${project.name}</div>
            <span class="tag">${project.category.map((item) => t(`filter${item[0].toUpperCase()}${item.slice(1)}`)).join(" / ")}</span>
          </td>
          <td>${project.area}</td>
          <td>${localized(project.fit)}</td>
          <td>${localized(project.signal)}</td>
          <td><span class="project-score">${project.score}</span></td>
        </tr>
      `,
    )
    .join("");

  document.getElementById("projectRows").innerHTML =
    rows ||
    `<tr><td colspan="5"><strong>${t("noProjects")}</strong></td></tr>`;
}

function renderBriefOptions() {
  const select = document.getElementById("briefArea");
  select.innerHTML = areas.map((area) => `<option value="${area.name}">${area.name}</option>`).join("");
  select.value = state.selectedArea;
}

function buildBilingualBrief() {
  const area = findArea(document.getElementById("briefArea").value);
  const tone = document.getElementById("briefTone").value;
  const toneKeys = {
    investor: "buyerInvestor",
    enduser: "buyerEndUser",
    agent: "buyerAgent",
  };
  const toneZh = translations.zh[toneKeys[tone]] || translations.zh.buyerInvestor;
  const toneEn = translations.en[toneKeys[tone]] || translations.en.buyerInvestor;
  const q1Zh = area.q1Display || translations.zh.officialNotSplit;
  const q1En = area.q1Display || translations.en.officialNotSplit;

  return `【中文简报】
区域：${area.name}
对象：${toneZh}
Q1公开成交信号：${q1Zh}
判断：${area.thesis.zh}
提醒：${area.risk.zh}
建议：先用同区域、同产品类型、同交付状态的成交做横向对比，再决定是否进入看房和议价阶段。

【English Brief】
Area: ${area.name}
Audience: ${toneEn}
Q1 public transaction signal: ${q1En}
View: ${area.thesis.en}
Watch: ${area.risk.en}
Next step: Compare transactions by area, product type, and handover status before moving into viewing and negotiation.

${translations.zh.reportSource}`;
}

function renderInitialBrief() {
  document.getElementById("briefOutput").value = buildBilingualBrief();
}

function wireEvents() {
  document.querySelectorAll(".lang-btn").forEach((button) => {
    button.addEventListener("click", () => {
      state.lang = button.dataset.lang;
      document.querySelectorAll(".lang-btn").forEach((btn) => btn.classList.toggle("active", btn === button));
      applyTranslations();
      renderAreaDetail();
      renderAreaChart();
      renderCompareControls();
      renderComparison();
      renderProjects();
      renderInitialBrief();
      redrawHeatmap();
    });
  });

  document.querySelectorAll(".zone-marker").forEach((marker) => {
    marker.addEventListener("click", () => {
      state.selectedArea = marker.dataset.area;
      renderAreaDetail();
      renderBriefOptions();
      renderInitialBrief();
    });
  });

  document.getElementById("sortAreas").addEventListener("click", () => {
    state.sortDesc = !state.sortDesc;
    renderAreaChart();
  });

  document.querySelectorAll(".filter-btn").forEach((button) => {
    button.addEventListener("click", () => {
      state.activeFilter = button.dataset.filter;
      document.querySelectorAll(".filter-btn").forEach((btn) => btn.classList.toggle("active", btn === button));
      renderProjects();
    });
  });

  document.getElementById("searchInput").addEventListener("input", renderProjects);
  document.getElementById("heatMetric").addEventListener("change", (event) => {
    state.heatMetric = event.target.value;
    redrawHeatmap();
  });
  document.getElementById("loadGoogleMap").addEventListener("click", initGoogleMapFromKey);
  const transactionCsvInput = document.getElementById("transactionCsv");
  if (transactionCsvInput) {
    transactionCsvInput.addEventListener("change", (event) => {
      const [file] = event.target.files || [];
      if (file) handleCsvImport(file);
    });
  }
  window.addEventListener("resize", () => {
    drawFallbackHeatmap();
    if (googleOverlay) googleOverlay.draw();
  });
  document.getElementById("generateBrief").addEventListener("click", renderInitialBrief);
  document.getElementById("briefArea").addEventListener("change", (event) => {
    state.selectedArea = event.target.value;
    renderAreaDetail();
    renderInitialBrief();
  });
  document.getElementById("briefTone").addEventListener("change", renderInitialBrief);

  document.getElementById("copyBrief").addEventListener("click", async () => {
    const output = document.getElementById("briefOutput");
    const button = document.getElementById("copyBrief");
    try {
      await navigator.clipboard.writeText(output.value);
      const original = button.textContent;
      button.textContent = t("copied");
      setTimeout(() => {
        button.textContent = original;
      }, 1200);
    } catch {
      output.select();
      button.textContent = t("copyFailed");
    }
  });

  document.getElementById("leadForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const lead = Object.fromEntries(form.entries());
    const leads = JSON.parse(localStorage.getItem("adPropertyRadarLeads") || "[]");
    leads.push({ ...lead, createdAt: new Date().toISOString() });
    localStorage.setItem("adPropertyRadarLeads", JSON.stringify(leads));
    document.getElementById("leadMessage").textContent = t("leadThanks");
    event.currentTarget.reset();
  });
}

function init() {
  const savedKey = localStorage.getItem("adRadarGoogleMapsKey");
  if (savedKey) document.getElementById("googleMapsKey").value = savedKey;
  applyTranslations();
  renderAreaDetail();
  renderAreaChart();
  renderCompareControls();
  renderComparison();
  renderProjects();
  renderBriefOptions();
  renderInitialBrief();
  initLeafletMap();
  drawFallbackHeatmap();
  renderMapStats();
  wireEvents();
}

window.ADPropertyRadar = {
  importTransactionCsv,
  getActiveHeatmapRecords: () => [...activeHeatmapRecords],
  useTransactionRecords: (records) => {
    activeHeatmapRecords = records;
    state.transactionSource = "csv";
    redrawHeatmap();
  },
};

init();
