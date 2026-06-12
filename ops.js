(() => {
  const apiOptions = [
    "/openapi/v1/tiktok/creator/rank",
    "/openapi/v1/tiktok/creator/detail",
    "/openapi/v1/tiktok/product/rank",
    "/openapi/v1/tiktok/product/detail",
    "/openapi/v1/tiktok/video/rank",
    "/openapi/v1/tiktok/video/detail",
    "/openapi/v1/tiktok/livestream/rank",
    "/openapi/v1/tiktok/livestream/detail",
  ];

  const currencies = ["CNY", "USD", "EUR", "SGD"];
  const owners = ["李敏", "陈轩", "王岚", "赵宁"];
  const customerTypes = ["品牌客户", "服务商客户", "渠道代理", "技术团队"];

  const dashboardData = {
    kpis: [
      { label: "已接入 API 客户数", value: 268, suffix: "家" },
      { label: "成交金额", value: 1876200, suffix: "元" },
      { label: "购买次数总额度", value: 9650000, suffix: "次" },
      { label: "已使用调用次数", value: 6243800, suffix: "次" },
      { label: "剩余调用次数", value: 3401200, suffix: "次" },
    ],
    customerTypeDistribution: [
      { label: "品牌客户", value: 98 },
      { label: "服务商客户", value: 76 },
      { label: "渠道代理", value: 52 },
      { label: "技术团队", value: 42 },
      { label: "ISV 合作方", value: 24 },
      { label: "跨境卖家", value: 30 },
      { label: "MCN 机构", value: 22 },
      { label: "培训机构", value: 17 },
      { label: "电商代运营", value: 26 },
      { label: "海外本地团队", value: 19 },
      { label: "创业团队", value: 14 },
      { label: "渠道共建伙伴", value: 11 },
    ],
    apiDistribution: [
      { label: "/creator/rank", value: 28 },
      { label: "/product/rank", value: 22 },
      { label: "/creator/detail", value: 18 },
      { label: "/product/detail", value: 15 },
      { label: "/video/rank", value: 10 },
      { label: "/video/detail", value: 9 },
      { label: "/livestream/rank", value: 8 },
      { label: "/livestream/detail", value: 7 },
      { label: "/shop/rank", value: 6 },
      { label: "/shop/detail", value: 5 },
      { label: "/category/rank", value: 4 },
      { label: "其他接口", value: 8 },
    ],
    nationDistribution: [
      { label: "美国", value: 72 },
      { label: "印度尼西亚", value: 45 },
      { label: "巴西", value: 33 },
      { label: "新加坡", value: 21 },
      { label: "墨西哥", value: 19 },
      { label: "英国", value: 18 },
      { label: "越南", value: 17 },
      { label: "日本", value: 15 },
      { label: "泰国", value: 14 },
      { label: "马来西亚", value: 13 },
      { label: "菲律宾", value: 10 },
      { label: "其他", value: 56 },
    ],
    funnelByDate: [
      { date: "2026-06-01", siteUv: 2870, docsUv: 2180, pricingUv: 1620, buyUv: 980, agreementUv: 810, paidUv: 520 },
      { date: "2026-06-02", siteUv: 2940, docsUv: 2235, pricingUv: 1688, buyUv: 1012, agreementUv: 840, paidUv: 536 },
      { date: "2026-06-03", siteUv: 3010, docsUv: 2318, pricingUv: 1726, buyUv: 1060, agreementUv: 866, paidUv: 554 },
      { date: "2026-06-04", siteUv: 3092, docsUv: 2380, pricingUv: 1782, buyUv: 1102, agreementUv: 894, paidUv: 580 },
      { date: "2026-06-05", siteUv: 3158, docsUv: 2416, pricingUv: 1810, buyUv: 1148, agreementUv: 930, paidUv: 598 },
      { date: "2026-06-06", siteUv: 3196, docsUv: 2445, pricingUv: 1836, buyUv: 1186, agreementUv: 952, paidUv: 610 },
      { date: "2026-06-07", siteUv: 3212, docsUv: 2452, pricingUv: 1840, buyUv: 1195, agreementUv: 968, paidUv: 616 },
      { date: "2026-06-08", siteUv: 3240, docsUv: 2460, pricingUv: 1850, buyUv: 1210, agreementUv: 980, paidUv: 620 },
      { date: "2026-06-09", siteUv: 3375, docsUv: 2580, pricingUv: 1920, buyUv: 1270, agreementUv: 1008, paidUv: 648 },
      { date: "2026-06-10", siteUv: 3490, docsUv: 2624, pricingUv: 1998, buyUv: 1315, agreementUv: 1051, paidUv: 670 },
      { date: "2026-06-11", siteUv: 3562, docsUv: 2740, pricingUv: 2102, buyUv: 1390, agreementUv: 1118, paidUv: 724 },
      { date: "2026-06-12", siteUv: 3720, docsUv: 2890, pricingUv: 2216, buyUv: 1468, agreementUv: 1162, paidUv: 758 },
    ],
  };

  const products = [
    { id: "P-90021", apiName: apiOptions[0], calls: 5000, currency: "USD", price: 289, createdAt: "2026-04-03 10:22", createdBy: "李敏", updatedAt: "2026-06-07 11:04", updatedBy: "王岚", scopedUserIds: ["U100861", "U100862"] },
    { id: "P-90022", apiName: apiOptions[1], calls: 5000, currency: "USD", price: 245, createdAt: "2026-04-03 10:33", createdBy: "李敏", updatedAt: "2026-05-22 15:31", updatedBy: "李敏", scopedUserIds: [] },
    { id: "P-90023", apiName: apiOptions[2], calls: 10000, currency: "CNY", price: 1680, createdAt: "2026-04-06 14:08", createdBy: "陈轩", updatedAt: "2026-06-11 09:22", updatedBy: "赵宁", scopedUserIds: ["U100864"] },
    { id: "P-90024", apiName: apiOptions[3], calls: 5000, currency: "CNY", price: 920, createdAt: "2026-04-08 12:16", createdBy: "王岚", updatedAt: "2026-06-01 17:42", updatedBy: "王岚", scopedUserIds: [] },
    { id: "P-90025", apiName: apiOptions[4], calls: 5000, currency: "EUR", price: 210, createdAt: "2026-04-18 09:28", createdBy: "赵宁", updatedAt: "2026-06-08 14:18", updatedBy: "陈轩", scopedUserIds: ["U100862", "U100864"] },
    { id: "P-90026", apiName: apiOptions[6], calls: 5000, currency: "SGD", price: 355, createdAt: "2026-05-02 11:53", createdBy: "陈轩", updatedAt: "2026-05-30 10:12", updatedBy: "陈轩", scopedUserIds: [] },
    { id: "P-90027", apiName: apiOptions[5], calls: 10000, currency: "CNY", price: 1420, createdAt: "2026-05-05 10:15", createdBy: "李敏", updatedAt: "2026-06-04 18:11", updatedBy: "李敏", scopedUserIds: ["U100865", "U100869"] },
    { id: "P-90028", apiName: apiOptions[7], calls: 5000, currency: "USD", price: 268, createdAt: "2026-05-09 09:45", createdBy: "王岚", updatedAt: "2026-06-09 10:19", updatedBy: "王岚", scopedUserIds: [] },
    { id: "P-90029", apiName: apiOptions[0], calls: 20000, currency: "CNY", price: 6380, createdAt: "2026-05-11 13:32", createdBy: "赵宁", updatedAt: "2026-06-10 11:22", updatedBy: "赵宁", scopedUserIds: ["U100866"] },
    { id: "P-90030", apiName: apiOptions[2], calls: 50000, currency: "USD", price: 2380, createdAt: "2026-05-15 15:06", createdBy: "陈轩", updatedAt: "2026-06-12 08:34", updatedBy: "陈轩", scopedUserIds: ["U100870", "U100871", "U100872"] },
    { id: "P-90031", apiName: apiOptions[4], calls: 10000, currency: "SGD", price: 620, createdAt: "2026-05-20 09:22", createdBy: "李敏", updatedAt: "2026-06-12 09:04", updatedBy: "王岚", scopedUserIds: [] },
    { id: "P-90032", apiName: apiOptions[6], calls: 20000, currency: "EUR", price: 840, createdAt: "2026-05-22 11:27", createdBy: "赵宁", updatedAt: "2026-06-12 13:15", updatedBy: "赵宁", scopedUserIds: ["U100867", "U100868"] },
  ];

  const users = [
    {
      userId: "U100861",
      customerType: "品牌客户",
      purchaseStatus: "已购买",
      browseDau30: 23,
      dealOrders: 12,
      phone: "13800090001",
      owner: "李敏",
      amount: 92800,
      apiCount: 5,
      totalCalls: 520000,
      remainCalls: 165000,
      usedCalls: 355000,
      interfaces: [
        { apiName: apiOptions[0], total: 200000, used: 126000, remain: 74000, trend: [90, 110, 128, 146, 155, 162, 172] },
        { apiName: apiOptions[2], total: 120000, used: 98000, remain: 22000, trend: [40, 52, 60, 75, 70, 68, 81] },
      ],
      behavior: { latestPath: "用户进入首页 -> 浏览 API 文档 -> 浏览定价页 -> 未点击购买", stats: { siteVisit: 82, docsClick: 51, pricingClick: 37, buyClick: 0, agreementClick: 0, paidUv: 0 } },
    },
    {
      userId: "U100862",
      customerType: "服务商客户",
      purchaseStatus: "已购买",
      browseDau30: 28,
      dealOrders: 21,
      phone: "13800090002",
      owner: "王岚",
      amount: 148700,
      apiCount: 6,
      totalCalls: 810000,
      remainCalls: 302000,
      usedCalls: 508000,
      interfaces: [
        { apiName: apiOptions[1], total: 260000, used: 128000, remain: 132000, trend: [68, 74, 82, 96, 110, 118, 121] },
        { apiName: apiOptions[3], total: 200000, used: 156000, remain: 44000, trend: [88, 90, 95, 101, 120, 126, 130] },
      ],
      behavior: { latestPath: "用户进入首页 -> 浏览 API 文档 -> 浏览定价页 -> 点击购买 -> 勾选协议 -> 支付成功", stats: { siteVisit: 96, docsClick: 72, pricingClick: 61, buyClick: 48, agreementClick: 45, paidUv: 33 } },
    },
    {
      userId: "U100863",
      customerType: "技术团队",
      purchaseStatus: "未购买",
      browseDau30: 14,
      dealOrders: 0,
      phone: "13800090003",
      owner: "赵宁",
      amount: 0,
      apiCount: 0,
      totalCalls: 0,
      remainCalls: 0,
      usedCalls: 0,
      interfaces: [],
      behavior: { latestPath: "用户进入首页 -> 浏览 API 文档 -> 浏览定价页 -> 未点击购买", stats: { siteVisit: 39, docsClick: 21, pricingClick: 12, buyClick: 0, agreementClick: 0, paidUv: 0 } },
    },
    {
      userId: "U100864",
      customerType: "渠道代理",
      purchaseStatus: "已购买",
      browseDau30: 19,
      dealOrders: 8,
      phone: "13800090004",
      owner: "陈轩",
      amount: 62400,
      apiCount: 4,
      totalCalls: 420000,
      remainCalls: 206000,
      usedCalls: 214000,
      interfaces: [
        { apiName: apiOptions[4], total: 180000, used: 90000, remain: 90000, trend: [36, 40, 44, 47, 52, 56, 63] },
        { apiName: apiOptions[6], total: 160000, used: 88000, remain: 72000, trend: [30, 35, 33, 39, 41, 46, 49] },
      ],
      behavior: { latestPath: "用户进入首页 -> 浏览 API 文档 -> 浏览定价页 -> 点击购买 -> 勾选协议 -> 未支付", stats: { siteVisit: 61, docsClick: 38, pricingClick: 32, buyClick: 19, agreementClick: 12, paidUv: 4 } },
    },
    {
      userId: "U100865",
      customerType: "品牌客户",
      purchaseStatus: "已购买",
      browseDau30: 26,
      dealOrders: 15,
      phone: "13800090005",
      owner: "李敏",
      amount: 110600,
      apiCount: 5,
      totalCalls: 650000,
      remainCalls: 260000,
      usedCalls: 390000,
      interfaces: [{ apiName: apiOptions[5], total: 220000, used: 135000, remain: 85000, trend: [58, 60, 64, 70, 74, 81, 86] }],
      behavior: { latestPath: "用户进入首页 -> 浏览 API 文档 -> 浏览定价页 -> 点击购买 -> 支付成功", stats: { siteVisit: 74, docsClick: 56, pricingClick: 43, buyClick: 29, agreementClick: 27, paidUv: 21 } },
    },
    {
      userId: "U100866",
      customerType: "服务商客户",
      purchaseStatus: "已购买",
      browseDau30: 31,
      dealOrders: 24,
      phone: "13800090006",
      owner: "王岚",
      amount: 168200,
      apiCount: 7,
      totalCalls: 930000,
      remainCalls: 312000,
      usedCalls: 618000,
      interfaces: [{ apiName: apiOptions[0], total: 320000, used: 240000, remain: 80000, trend: [118, 122, 128, 136, 145, 149, 154] }],
      behavior: { latestPath: "用户进入首页 -> 浏览 API 文档 -> 点击购买 -> 支付成功", stats: { siteVisit: 112, docsClick: 86, pricingClick: 68, buyClick: 52, agreementClick: 49, paidUv: 37 } },
    },
    {
      userId: "U100867",
      customerType: "渠道代理",
      purchaseStatus: "已购买",
      browseDau30: 17,
      dealOrders: 6,
      phone: "13800090007",
      owner: "赵宁",
      amount: 48600,
      apiCount: 3,
      totalCalls: 320000,
      remainCalls: 182000,
      usedCalls: 138000,
      interfaces: [{ apiName: apiOptions[6], total: 140000, used: 70000, remain: 70000, trend: [28, 33, 31, 36, 39, 43, 46] }],
      behavior: { latestPath: "用户进入首页 -> 浏览定价页 -> 点击购买 -> 未支付", stats: { siteVisit: 52, docsClick: 29, pricingClick: 25, buyClick: 14, agreementClick: 8, paidUv: 2 } },
    },
    {
      userId: "U100868",
      customerType: "技术团队",
      purchaseStatus: "未购买",
      browseDau30: 11,
      dealOrders: 0,
      phone: "13800090008",
      owner: "陈轩",
      amount: 0,
      apiCount: 0,
      totalCalls: 0,
      remainCalls: 0,
      usedCalls: 0,
      interfaces: [],
      behavior: { latestPath: "用户进入首页 -> 浏览 API 文档 -> 退出", stats: { siteVisit: 34, docsClick: 23, pricingClick: 9, buyClick: 0, agreementClick: 0, paidUv: 0 } },
    },
    {
      userId: "U100869",
      customerType: "品牌客户",
      purchaseStatus: "已购买",
      browseDau30: 22,
      dealOrders: 10,
      phone: "13800090009",
      owner: "李敏",
      amount: 70800,
      apiCount: 4,
      totalCalls: 470000,
      remainCalls: 204000,
      usedCalls: 266000,
      interfaces: [{ apiName: apiOptions[5], total: 180000, used: 86000, remain: 94000, trend: [34, 37, 40, 48, 52, 57, 61] }],
      behavior: { latestPath: "用户进入首页 -> 浏览 API 文档 -> 浏览定价页 -> 点击购买 -> 勾选协议", stats: { siteVisit: 67, docsClick: 44, pricingClick: 35, buyClick: 16, agreementClick: 10, paidUv: 3 } },
    },
    {
      userId: "U100870",
      customerType: "服务商客户",
      purchaseStatus: "已购买",
      browseDau30: 27,
      dealOrders: 17,
      phone: "13800090010",
      owner: "王岚",
      amount: 126500,
      apiCount: 5,
      totalCalls: 760000,
      remainCalls: 344000,
      usedCalls: 416000,
      interfaces: [{ apiName: apiOptions[2], total: 280000, used: 160000, remain: 120000, trend: [62, 66, 72, 81, 88, 94, 99] }],
      behavior: { latestPath: "用户进入首页 -> 浏览 API 文档 -> 浏览定价页 -> 支付成功", stats: { siteVisit: 88, docsClick: 69, pricingClick: 52, buyClick: 34, agreementClick: 29, paidUv: 24 } },
    },
    {
      userId: "U100871",
      customerType: "渠道代理",
      purchaseStatus: "已购买",
      browseDau30: 16,
      dealOrders: 5,
      phone: "13800090011",
      owner: "赵宁",
      amount: 45200,
      apiCount: 3,
      totalCalls: 280000,
      remainCalls: 126000,
      usedCalls: 154000,
      interfaces: [{ apiName: apiOptions[2], total: 120000, used: 74000, remain: 46000, trend: [25, 28, 32, 35, 38, 42, 45] }],
      behavior: { latestPath: "用户进入首页 -> 浏览定价页 -> 点击购买 -> 支付中断", stats: { siteVisit: 49, docsClick: 24, pricingClick: 28, buyClick: 11, agreementClick: 6, paidUv: 1 } },
    },
    {
      userId: "U100872",
      customerType: "技术团队",
      purchaseStatus: "未购买",
      browseDau30: 13,
      dealOrders: 0,
      phone: "13800090012",
      owner: "陈轩",
      amount: 0,
      apiCount: 0,
      totalCalls: 0,
      remainCalls: 0,
      usedCalls: 0,
      interfaces: [],
      behavior: { latestPath: "用户进入首页 -> 浏览 API 文档 -> 浏览定价页 -> 未点击购买", stats: { siteVisit: 41, docsClick: 27, pricingClick: 15, buyClick: 0, agreementClick: 0, paidUv: 0 } },
    },
  ];

  const orders = [
    { orderNo: "KO2026061101", userId: "U100862", payStatus: "支付成功", apiName: apiOptions[1], calls: 50000, owner: "王岚", createdAt: "2026-06-11 10:20", endAt: "2027-06-10 23:59" },
    { orderNo: "KO2026061102", userId: "U100861", payStatus: "支付成功", apiName: apiOptions[0], calls: 30000, owner: "李敏", createdAt: "2026-06-11 14:12", endAt: "2027-06-10 23:59" },
    { orderNo: "KO2026061103", userId: "U100864", payStatus: "支付中", apiName: apiOptions[6], calls: 20000, owner: "陈轩", createdAt: "2026-06-11 16:08", endAt: "-" },
    { orderNo: "KO2026061201", userId: "U100862", payStatus: "支付成功", apiName: apiOptions[3], calls: 40000, owner: "王岚", createdAt: "2026-06-12 09:16", endAt: "2027-06-11 23:59" },
    { orderNo: "KO2026061202", userId: "U100864", payStatus: "支付失败", apiName: apiOptions[4], calls: 20000, owner: "陈轩", createdAt: "2026-06-12 11:45", endAt: "-" },
    { orderNo: "KO2026061203", userId: "U100861", payStatus: "支付成功", apiName: apiOptions[2], calls: 25000, owner: "李敏", createdAt: "2026-06-12 13:32", endAt: "2027-06-11 23:59" },
    { orderNo: "KO2026061204", userId: "U100865", payStatus: "支付成功", apiName: apiOptions[5], calls: 36000, owner: "李敏", createdAt: "2026-06-12 15:10", endAt: "2027-06-11 23:59" },
    { orderNo: "KO2026061205", userId: "U100866", payStatus: "支付成功", apiName: apiOptions[0], calls: 70000, owner: "王岚", createdAt: "2026-06-12 16:05", endAt: "2027-06-11 23:59" },
    { orderNo: "KO2026061206", userId: "U100867", payStatus: "支付中", apiName: apiOptions[6], calls: 12000, owner: "赵宁", createdAt: "2026-06-12 17:26", endAt: "-" },
    { orderNo: "KO2026061207", userId: "U100869", payStatus: "支付成功", apiName: apiOptions[5], calls: 28000, owner: "李敏", createdAt: "2026-06-12 18:12", endAt: "2027-06-11 23:59" },
    { orderNo: "KO2026061208", userId: "U100870", payStatus: "支付成功", apiName: apiOptions[2], calls: 45000, owner: "王岚", createdAt: "2026-06-12 19:08", endAt: "2027-06-11 23:59" },
    { orderNo: "KO2026061209", userId: "U100871", payStatus: "支付失败", apiName: apiOptions[2], calls: 15000, owner: "赵宁", createdAt: "2026-06-12 19:55", endAt: "-" },
    { orderNo: "KO2026061210", userId: "U100865", payStatus: "支付成功", apiName: apiOptions[7], calls: 18000, owner: "李敏", createdAt: "2026-06-12 20:14", endAt: "2027-06-11 23:59" },
    { orderNo: "KO2026061211", userId: "U100866", payStatus: "支付成功", apiName: apiOptions[1], calls: 42000, owner: "王岚", createdAt: "2026-06-12 21:02", endAt: "2027-06-11 23:59" },
    { orderNo: "KO2026061212", userId: "U100862", payStatus: "支付中", apiName: apiOptions[3], calls: 22000, owner: "王岚", createdAt: "2026-06-12 21:46", endAt: "-" },
  ];

  const tickets = [
    {
      ticketId: "TK-30081",
      userId: "U100863",
      type: "咨询报价",
      product: "/openapi/v1/tiktok/product/rank",
      content: "想了解 10 万次购买包是否有阶梯价",
      phone: "13800090003",
      follower: "赵宁",
      timeline: [
        { time: "2026-06-12 10:14", event: "用户提交工单", detail: "咨询报价" },
        { time: "2026-06-12 10:30", event: "运营已受理", detail: "指派给赵宁" },
      ],
    },
    {
      ticketId: "TK-30082",
      userId: "U100861",
      type: "咨询接口",
      product: "/openapi/v1/tiktok/creator/detail",
      content: "字段中的 creator_type 是否支持历史变更",
      phone: "13800090001",
      follower: "李敏",
      timeline: [
        { time: "2026-06-12 09:22", event: "用户提交工单", detail: "咨询接口字段" },
        { time: "2026-06-12 09:40", event: "运营已受理", detail: "等待技术确认" },
      ],
    },
    {
      ticketId: "TK-30083",
      userId: "U100864",
      type: "其他咨询",
      product: "无",
      content: "希望提供企业年度采购方案",
      phone: "13800090004",
      follower: "陈轩",
      timeline: [
        { time: "2026-06-11 17:10", event: "用户提交工单", detail: "其他咨询" },
        { time: "2026-06-11 17:26", event: "运营已受理", detail: "已联系客户" },
      ],
    },
    {
      ticketId: "TK-30084",
      userId: "U100865",
      type: "咨询报价",
      product: "/openapi/v1/tiktok/video/detail",
      content: "季度采购是否支持统一合同折扣",
      phone: "13800090005",
      follower: "李敏",
      timeline: [
        { time: "2026-06-12 08:20", event: "用户提交工单", detail: "咨询报价" },
        { time: "2026-06-12 08:42", event: "运营已受理", detail: "准备报价方案" },
      ],
    },
    {
      ticketId: "TK-30085",
      userId: "U100866",
      type: "咨询接口",
      product: "/openapi/v1/tiktok/creator/rank",
      content: "能否增加分页上限到 200",
      phone: "13800090006",
      follower: "王岚",
      timeline: [
        { time: "2026-06-12 09:18", event: "用户提交工单", detail: "咨询接口能力" },
        { time: "2026-06-12 09:36", event: "运营已受理", detail: "转技术评估" },
      ],
    },
    {
      ticketId: "TK-30086",
      userId: "U100867",
      type: "其他咨询",
      product: "无",
      content: "希望增加专属客户群支持",
      phone: "13800090007",
      follower: "赵宁",
      timeline: [
        { time: "2026-06-12 10:05", event: "用户提交工单", detail: "服务支持" },
        { time: "2026-06-12 10:28", event: "运营已受理", detail: "客服经理跟进" },
      ],
    },
    {
      ticketId: "TK-30087",
      userId: "U100868",
      type: "咨询接口",
      product: "/openapi/v1/tiktok/livestream/rank",
      content: "直播榜单是否支持类目过滤",
      phone: "13800090008",
      follower: "陈轩",
      timeline: [
        { time: "2026-06-12 10:42", event: "用户提交工单", detail: "咨询参数能力" },
        { time: "2026-06-12 11:00", event: "运营已受理", detail: "已登记需求" },
      ],
    },
    {
      ticketId: "TK-30088",
      userId: "U100869",
      type: "咨询报价",
      product: "/openapi/v1/tiktok/video/detail",
      content: "按年采购是否可赠送调用包",
      phone: "13800090009",
      follower: "李敏",
      timeline: [
        { time: "2026-06-12 11:24", event: "用户提交工单", detail: "年付咨询" },
        { time: "2026-06-12 11:41", event: "运营已受理", detail: "待销售确认" },
      ],
    },
    {
      ticketId: "TK-30089",
      userId: "U100870",
      type: "咨询接口",
      product: "/openapi/v1/tiktok/product/rank",
      content: "是否支持 region 批量入参",
      phone: "13800090010",
      follower: "王岚",
      timeline: [
        { time: "2026-06-12 12:08", event: "用户提交工单", detail: "批量参数咨询" },
        { time: "2026-06-12 12:20", event: "运营已受理", detail: "排期评估中" },
      ],
    },
    {
      ticketId: "TK-30090",
      userId: "U100871",
      type: "其他咨询",
      product: "无",
      content: "希望提供客户培训材料",
      phone: "13800090011",
      follower: "赵宁",
      timeline: [
        { time: "2026-06-12 12:36", event: "用户提交工单", detail: "资料咨询" },
        { time: "2026-06-12 12:58", event: "运营已受理", detail: "发送资料包" },
      ],
    },
    {
      ticketId: "TK-30091",
      userId: "U100872",
      type: "咨询报价",
      product: "/openapi/v1/tiktok/product/detail",
      content: "试用期结束后如何续费",
      phone: "13800090012",
      follower: "陈轩",
      timeline: [
        { time: "2026-06-12 13:20", event: "用户提交工单", detail: "续费咨询" },
        { time: "2026-06-12 13:40", event: "运营已受理", detail: "引导到价格页" },
      ],
    },
    {
      ticketId: "TK-30092",
      userId: "U100862",
      type: "咨询接口",
      product: "/openapi/v1/tiktok/creator/detail",
      content: "是否支持返回达人历史粉丝增速",
      phone: "13800090002",
      follower: "王岚",
      timeline: [
        { time: "2026-06-12 14:18", event: "用户提交工单", detail: "字段扩展咨询" },
        { time: "2026-06-12 14:33", event: "运营已受理", detail: "产品确认中" },
      ],
    },
    {
      ticketId: "TK-30093",
      userId: "U100861",
      type: "其他咨询",
      product: "无",
      content: "希望增加专属 SLA 协议",
      phone: "13800090001",
      follower: "李敏",
      timeline: [
        { time: "2026-06-12 15:06", event: "用户提交工单", detail: "服务协议咨询" },
        { time: "2026-06-12 15:22", event: "运营已受理", detail: "法务对接中" },
      ],
    },
  ];

  const state = {
    module: "dashboard",
    funnelDate: dashboardData.funnelByDate[dashboardData.funnelByDate.length - 1].date,
    distributionPages: { customerType: 1, api: 1, nation: 1 },
    pagination: {
      products: { page: 1, pageSize: 10 },
      users: { page: 1, pageSize: 10 },
      orders: { page: 1, pageSize: 10 },
      tickets: { page: 1, pageSize: 10 },
    },
    productFilterApi: "",
    productFilterCurrency: "",
    productEditingId: null,
    userFilters: { userId: "", purchase: "", views: "", owner: "", customerType: "" },
    selectedUserId: "",
    selectedUserApi: "",
    orderFilters: { userId: "", owner: "", status: "", apiName: "" },
    selectedTicketId: "",
  };

  function byId(id) {
    return document.getElementById(id);
  }

  function formatNumber(value) {
    return new Intl.NumberFormat("zh-CN").format(value);
  }

  function formatMoney(value, currency) {
    return new Intl.NumberFormat("zh-CN", { style: "currency", currency, maximumFractionDigits: 2 }).format(value);
  }

  function paginateRows(rows, pager) {
    const total = rows.length;
    const totalPages = Math.max(1, Math.ceil(total / pager.pageSize));
    pager.page = Math.min(Math.max(1, pager.page), totalPages);
    const start = (pager.page - 1) * pager.pageSize;
    const pageRows = rows.slice(start, start + pager.pageSize);
    const startIndex = total === 0 ? 0 : start + 1;
    const endIndex = total === 0 ? 0 : start + pageRows.length;
    return { pageRows, total, totalPages, startIndex, endIndex };
  }

  function renderTablePager(prefix, pager, pageMeta) {
    const pageSizeSelect = byId(`${prefix}PageSize`);
    const pageSelect = byId(`${prefix}PageSelect`);
    const prevButton = byId(`${prefix}Prev`);
    const nextButton = byId(`${prefix}Next`);
    const info = byId(`${prefix}PagerInfo`);

    if (pageSizeSelect) pageSizeSelect.value = String(pager.pageSize);
    if (pageSelect) {
      pageSelect.innerHTML = Array.from({ length: pageMeta.totalPages }, (_, index) => {
        const page = index + 1;
        return `<option value="${page}">第 ${page}/${pageMeta.totalPages} 页</option>`;
      }).join("");
      pageSelect.value = String(pager.page);
    }
    if (prevButton) prevButton.disabled = pager.page <= 1;
    if (nextButton) nextButton.disabled = pager.page >= pageMeta.totalPages;
    if (info) info.textContent = `共 ${pageMeta.total} 条，显示 ${pageMeta.startIndex}-${pageMeta.endIndex}`;
  }

  function bindTablePager(prefix, key, renderFn) {
    const pager = state.pagination[key];
    const pageSizeSelect = byId(`${prefix}PageSize`);
    const pageSelect = byId(`${prefix}PageSelect`);
    const prevButton = byId(`${prefix}Prev`);
    const nextButton = byId(`${prefix}Next`);
    if (!pager || !pageSizeSelect || !pageSelect || !prevButton || !nextButton) return;

    pageSizeSelect.value = String(pager.pageSize);
    pageSizeSelect.addEventListener("change", () => {
      pager.pageSize = Number(pageSizeSelect.value) || 10;
      pager.page = 1;
      renderFn();
    });
    prevButton.addEventListener("click", () => {
      if (pager.page > 1) {
        pager.page -= 1;
        renderFn();
      }
    });
    nextButton.addEventListener("click", () => {
      pager.page += 1;
      renderFn();
    });
    pageSelect.addEventListener("change", () => {
      pager.page = Number(pageSelect.value) || 1;
      renderFn();
    });
  }

  function nowText() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    return `${y}-${m}-${d} ${hh}:${mm}`;
  }

  function renderKpis() {
    byId("kpiGrid").innerHTML = dashboardData.kpis
      .map((item) => `<article class="ops-kpi-item"><strong>${formatNumber(item.value)}${item.suffix}</strong><span>${item.label}</span></article>`)
      .join("");
  }

  function renderDistribution(containerId, source, key, pageSize = 4) {
    const total = source.reduce((sum, item) => sum + item.value, 0);
    const max = Math.max(...source.map((item) => item.value), 1);
    const totalPages = Math.max(1, Math.ceil(source.length / pageSize));
    const currentPage = Math.min(state.distributionPages[key] || 1, totalPages);
    state.distributionPages[key] = currentPage;
    const start = (currentPage - 1) * pageSize;
    const currentRows = source.slice(start, start + pageSize);
    const rows = currentRows
      .map((item) => {
        const width = (item.value / max) * 100;
        const ratio = ((item.value / total) * 100).toFixed(1);
        return `<div class="ops-bar-row">
          <div class="ops-bar-label">${item.label}</div>
          <div class="ops-bar-track"><div class="ops-bar-fill" style="width:${width}%"></div></div>
          <div class="ops-bar-value">${ratio}%</div>
        </div>`;
      })
      .join("");
    const pager = `<div class="ops-dist-pager">
      <span class="muted">第 ${currentPage}/${totalPages} 页</span>
      <div>
        <button class="btn" data-action="dist-prev" data-key="${key}" ${currentPage <= 1 ? "disabled" : ""}>上一页</button>
        <button class="btn" data-action="dist-next" data-key="${key}" ${currentPage >= totalPages ? "disabled" : ""}>下一页</button>
      </div>
    </div>`;
    byId(containerId).innerHTML = rows + pager;
  }

  function renderFunnel() {
    const select = byId("funnelDateSelect");
    if (!select.dataset.ready) {
      select.innerHTML = dashboardData.funnelByDate.map((item) => `<option value="${item.date}">${item.date}</option>`).join("");
      select.value = state.funnelDate;
      select.dataset.ready = "1";
    }
    const current = dashboardData.funnelByDate.find((item) => item.date === state.funnelDate) || dashboardData.funnelByDate[0];
    const steps = [
      { key: "siteUv", label: "站点总UV" },
      { key: "docsUv", label: "点击 API 文档 UV" },
      { key: "pricingUv", label: "点击定价页 UV" },
      { key: "buyUv", label: "点击购买按钮 UV" },
      { key: "agreementUv", label: "点击勾选协议 UV" },
      { key: "paidUv", label: "支付 UV" },
    ];
    byId("funnelContainer").innerHTML = `<div class="ops-funnel">${steps
      .map((step, index) => {
        const value = current[step.key];
        const prevValue = index === 0 ? value : current[steps[index - 1].key];
        const rate = prevValue ? `${((value / prevValue) * 100).toFixed(1)}%` : "100%";
        return `<article class="ops-funnel-step">
          <strong>${formatNumber(value)}</strong>
          <span>${step.label}</span>
          <em>环比转化：${rate}</em>
        </article>`;
      })
      .join("")}</div>`;
  }

  function buildSelectOptions(select, values, includeAllLabel) {
    select.innerHTML = [`<option value="">${includeAllLabel}</option>`, ...values.map((value) => `<option value="${value}">${value}</option>`)].join("");
  }

  function renderProducts() {
    const filtered = products.filter((item) => {
      const byApi = !state.productFilterApi || item.apiName === state.productFilterApi;
      const byCurrency = !state.productFilterCurrency || item.currency === state.productFilterCurrency;
      return byApi && byCurrency;
    });
    const pager = state.pagination.products;
    const pageMeta = paginateRows(filtered, pager);
    byId("productTableBody").innerHTML = pageMeta.pageRows
      .map(
        (item) => `<tr>
      <td>${item.id}</td>
      <td class="mono">${item.apiName}</td>
      <td>${formatNumber(item.calls)}</td>
      <td>${item.currency}</td>
      <td>${formatMoney(item.price, item.currency)}</td>
      <td>${item.createdAt}</td>
      <td>${item.createdBy}</td>
      <td>${item.updatedAt}</td>
      <td>${item.updatedBy}</td>
      <td>
        <button class="ops-action" data-action="product-detail" data-id="${item.id}">详情</button>
        <button class="ops-action danger" data-action="product-delete" data-id="${item.id}">删除</button>
      </td>
    </tr>`
      )
      .join("");
    if (!pageMeta.pageRows.length) {
      byId("productTableBody").innerHTML = `<tr><td colspan="10" class="muted">无匹配商品</td></tr>`;
    }
    renderTablePager("product", pager, pageMeta);
  }

  function getFilteredUsers() {
    return users.filter((item) => {
      const byIdText = !state.userFilters.userId || item.userId.toLowerCase().includes(state.userFilters.userId.toLowerCase());
      const byPurchase = !state.userFilters.purchase || item.purchaseStatus === state.userFilters.purchase;
      const byOwner = !state.userFilters.owner || item.owner === state.userFilters.owner;
      const byCustomerType = !state.userFilters.customerType || item.customerType === state.userFilters.customerType;
      let byViews = true;
      if (state.userFilters.views === "lt10") byViews = item.browseDau30 < 10;
      if (state.userFilters.views === "10to20") byViews = item.browseDau30 >= 10 && item.browseDau30 <= 20;
      if (state.userFilters.views === "gt20") byViews = item.browseDau30 > 20;
      return byIdText && byPurchase && byOwner && byCustomerType && byViews;
    });
  }

  function renderUsers() {
    const filtered = getFilteredUsers();
    const pager = state.pagination.users;
    const pageMeta = paginateRows(filtered, pager);
    byId("userTableBody").innerHTML = pageMeta.pageRows
      .map(
        (item) => `<tr>
      <td>${item.userId}</td>
      <td>${item.customerType}</td>
      <td>${item.purchaseStatus}</td>
      <td>${item.browseDau30}</td>
      <td>${item.dealOrders}</td>
      <td>${item.phone}</td>
      <td>${item.owner}</td>
      <td>${formatMoney(item.amount, "CNY")}</td>
      <td>${item.apiCount}</td>
      <td>${formatNumber(item.totalCalls)}</td>
      <td>${formatNumber(item.remainCalls)}</td>
      <td>${formatNumber(item.usedCalls)}</td>
      <td><button class="ops-action" data-action="user-detail" data-id="${item.userId}">详情</button></td>
    </tr>`
      )
      .join("");
    if (!pageMeta.pageRows.length) {
      byId("userTableBody").innerHTML = `<tr><td colspan="13" class="muted">无匹配用户</td></tr>`;
    }
    renderTablePager("user", pager, pageMeta);
  }

  function renderUserInterfaceTable(user) {
    const body = byId("userInterfaceTableBody");
    if (!user.interfaces.length) {
      body.innerHTML = `<tr><td colspan="5" class="muted">该用户未购买接口</td></tr>`;
      byId("userTrendSvg").innerHTML = "";
      return;
    }
    if (!state.selectedUserApi) state.selectedUserApi = user.interfaces[0].apiName;
    body.innerHTML = user.interfaces
      .map(
        (item) => `<tr>
      <td class="mono">${item.apiName}</td>
      <td>${formatNumber(item.total)}</td>
      <td>${formatNumber(item.used)}</td>
      <td>${formatNumber(item.remain)}</td>
      <td><button class="ops-action" data-action="user-api-trend" data-api="${item.apiName}">${state.selectedUserApi === item.apiName ? "已选择" : "查看趋势"}</button></td>
    </tr>`
      )
      .join("");
    renderUserTrend(user.interfaces.find((item) => item.apiName === state.selectedUserApi)?.trend || []);
  }

  function renderUserTrend(values) {
    if (!values.length) {
      byId("userTrendSvg").innerHTML = "";
      return;
    }
    const width = 820;
    const height = 220;
    const padX = 34;
    const padY = 20;
    const max = Math.max(...values, 1);
    const min = Math.min(...values, 0);
    const plotW = width - padX * 2;
    const plotH = height - padY * 2;
    const points = values.map((value, index) => {
      const x = padX + (index / (values.length - 1 || 1)) * plotW;
      const y = padY + (1 - (value - min) / (max - min || 1)) * plotH;
      return [x, y];
    });
    const line = points.map((item) => `${item[0]},${item[1]}`).join(" ");
    byId("userTrendSvg").innerHTML = `
      <line x1="${padX}" y1="${height - padY}" x2="${width - padX}" y2="${height - padY}" stroke="#d6e3ff" />
      <line x1="${padX}" y1="${padY}" x2="${padX}" y2="${height - padY}" stroke="#d6e3ff" />
      <polyline fill="none" stroke="#2f6bff" stroke-width="3" points="${line}" />
      ${points.map((point) => `<circle cx="${point[0]}" cy="${point[1]}" r="3.2" fill="#1f58e8"/>`).join("")}
      <text x="${padX}" y="16" fill="#5a6f95" font-size="11">调用次数</text>
      <text x="${width - 66}" y="${height - 8}" fill="#5a6f95" font-size="11">最近7天</text>
    `;
  }

  function renderUserBehavior(user) {
    byId("userLatestPath").textContent = user.behavior.latestPath;
    const mappings = [
      { key: "siteVisit", label: "站点浏览总次数" },
      { key: "docsClick", label: "点击 API 文档次数" },
      { key: "pricingClick", label: "点击定价页面次数" },
      { key: "buyClick", label: "点击购买按钮次数" },
      { key: "agreementClick", label: "点击勾选协议次数" },
      { key: "paidUv", label: "支付 UV 总次数" },
    ];
    byId("userBehaviorStats").innerHTML = mappings
      .map((item) => `<article class="ops-mini-stat"><strong>${formatNumber(user.behavior.stats[item.key] || 0)}</strong><span>${item.label}</span></article>`)
      .join("");
  }

  function openUserDetail(userId) {
    const user = users.find((item) => item.userId === userId);
    if (!user) return;
    state.selectedUserId = user.userId;
    state.selectedUserApi = user.interfaces[0]?.apiName || "";
    byId("userDetailTitle").textContent = `用户详情 - ${user.userId}`;
    renderUserInterfaceTable(user);
    renderUserBehavior(user);
    byId("userDetailDialog").showModal();
  }

  function getFilteredOrders() {
    return orders.filter((item) => {
      const byUser = !state.orderFilters.userId || item.userId.toLowerCase().includes(state.orderFilters.userId.toLowerCase());
      const byOwner = !state.orderFilters.owner || item.owner === state.orderFilters.owner;
      const byStatus = !state.orderFilters.status || item.payStatus === state.orderFilters.status;
      const byApi = !state.orderFilters.apiName || item.apiName === state.orderFilters.apiName;
      return byUser && byOwner && byStatus && byApi;
    });
  }

  function renderOrders() {
    const filtered = getFilteredOrders();
    const pager = state.pagination.orders;
    const pageMeta = paginateRows(filtered, pager);
    byId("orderTableBody").innerHTML = pageMeta.pageRows
      .map(
        (item) => `<tr>
      <td>${item.orderNo}</td>
      <td>${item.userId}</td>
      <td>${item.payStatus}</td>
      <td class="mono">${item.apiName}</td>
      <td>${formatNumber(item.calls)}</td>
      <td>${item.owner}</td>
      <td>${item.createdAt}</td>
      <td>${item.endAt}</td>
    </tr>`
      )
      .join("");
    if (!pageMeta.pageRows.length) {
      byId("orderTableBody").innerHTML = `<tr><td colspan="8" class="muted">无匹配订单</td></tr>`;
    }
    renderTablePager("order", pager, pageMeta);
  }

  function renderTickets() {
    const pager = state.pagination.tickets;
    const pageMeta = paginateRows(tickets, pager);
    byId("ticketTableBody").innerHTML = pageMeta.pageRows
      .map(
        (item) => `<tr>
      <td>${item.ticketId}</td>
      <td>${item.userId}</td>
      <td>${item.type}</td>
      <td class="mono">${item.product}</td>
      <td>${item.content}</td>
      <td>${item.phone}</td>
      <td>${item.follower}</td>
      <td><button class="ops-action" data-action="ticket-detail" data-id="${item.ticketId}">详情</button></td>
    </tr>`
      )
      .join("");
    if (!pageMeta.pageRows.length) {
      byId("ticketTableBody").innerHTML = `<tr><td colspan="8" class="muted">无工单数据</td></tr>`;
    }
    renderTablePager("ticket", pager, pageMeta);
  }

  function openTicketDetail(ticketId) {
    const ticket = tickets.find((item) => item.ticketId === ticketId);
    if (!ticket) return;
    state.selectedTicketId = ticket.ticketId;
    byId("ticketDetailTitle").textContent = `工单详情 - ${ticket.ticketId}`;
    byId("ticketTimeline").innerHTML = ticket.timeline
      .map((item) => `<li><strong>${item.event}</strong><span>${item.time} · ${item.detail}</span></li>`)
      .join("");
    byId("ticketFollowForm").reset();
    byId("transferFields").classList.add("hidden");
    byId("ticketDetailDialog").showModal();
  }

  function exportUsersCsv() {
    const headers = [
      "userid",
      "客户类型",
      "购买状态",
      "近30天浏览次数",
      "成交单量",
      "联系电话",
      "客户负责人",
      "成交金额",
      "购买接口数量",
      "总调用次数",
      "剩余调用次数",
      "已使用调用次数",
    ];
    const rows = getFilteredUsers().map((item) => [
      item.userId,
      item.customerType,
      item.purchaseStatus,
      item.browseDau30,
      item.dealOrders,
      item.phone,
      item.owner,
      item.amount,
      item.apiCount,
      item.totalCalls,
      item.remainCalls,
      item.usedCalls,
    ]);
    const csv = [headers, ...rows]
      .map((line) => line.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `用户管理导出_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  function switchModule(module) {
    state.module = module;
    document.querySelectorAll(".ops-nav-item").forEach((item) => {
      item.classList.toggle("active", item.dataset.module === module);
    });
    document.querySelectorAll(".ops-module").forEach((item) => {
      item.classList.toggle("active", item.id === `module-${module}`);
    });
  }

  function bindDashboard() {
    byId("funnelDateSelect").addEventListener("change", (event) => {
      state.funnelDate = event.target.value;
      renderFunnel();
    });
    ["customerTypeDistribution", "apiDistribution", "nationDistribution"].forEach((containerId) => {
      byId(containerId).addEventListener("click", (event) => {
        const target = event.target;
        if (!(target instanceof HTMLElement)) return;
        const action = target.dataset.action;
        const key = target.dataset.key;
        if (!action || !key) return;
        if (action === "dist-prev") state.distributionPages[key] = Math.max(1, (state.distributionPages[key] || 1) - 1);
        if (action === "dist-next") state.distributionPages[key] = (state.distributionPages[key] || 1) + 1;
        renderDistribution("customerTypeDistribution", dashboardData.customerTypeDistribution, "customerType");
        renderDistribution("apiDistribution", dashboardData.apiDistribution, "api");
        renderDistribution("nationDistribution", dashboardData.nationDistribution, "nation");
      });
    });
  }

  function bindProducts() {
    const apiFilter = byId("productApiFilter");
    const currencyFilter = byId("productCurrencyFilter");
    buildSelectOptions(apiFilter, apiOptions, "全部接口");
    buildSelectOptions(currencyFilter, currencies, "全部币种");

    apiFilter.addEventListener("change", () => {
      state.productFilterApi = apiFilter.value;
      state.pagination.products.page = 1;
      renderProducts();
    });
    currencyFilter.addEventListener("change", () => {
      state.productFilterCurrency = currencyFilter.value;
      state.pagination.products.page = 1;
      renderProducts();
    });
    byId("productResetBtn").addEventListener("click", () => {
      state.productFilterApi = "";
      state.productFilterCurrency = "";
      state.pagination.products.page = 1;
      apiFilter.value = "";
      currencyFilter.value = "";
      renderProducts();
    });

    byId("createProductBtn").addEventListener("click", () => byId("productCreateDialog").showModal());

    byId("productTableBody").addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;
      const action = target.dataset.action;
      const productId = target.dataset.id;
      if (!action || !productId) return;
      const current = products.find((item) => item.id === productId);
      if (!current) return;
      if (action === "product-delete") {
        const index = products.findIndex((item) => item.id === productId);
        if (index >= 0 && window.confirm(`确认删除商品 ${productId} 吗？`)) {
          products.splice(index, 1);
          renderProducts();
        }
      }
      if (action === "product-detail") {
        state.productEditingId = productId;
        byId("detailProductId").value = current.id;
        byId("detailApiName").value = current.apiName;
        byId("detailCalls").value = String(current.calls);
        byId("detailCurrency").value = current.currency;
        byId("detailPrice").value = String(current.price);
        byId("detailScopedUsers").value = current.scopedUserIds.length ? current.scopedUserIds.join(", ") : "全部用户";
        byId("productDetailDialog").showModal();
      }
    });

    byId("productDetailForm").addEventListener("submit", (event) => {
      event.preventDefault();
      const current = products.find((item) => item.id === state.productEditingId);
      if (!current) return;
      const nextPrice = Number(byId("detailPrice").value);
      current.price = Number.isFinite(nextPrice) ? nextPrice : current.price;
      current.updatedAt = nowText();
      current.updatedBy = "当前管理员";
      byId("productDetailDialog").close();
      renderProducts();
    });

    const createApiName = byId("createApiName");
    const createCalls = byId("createCalls");
    const createCurrency = byId("createCurrency");
    const createScopedUsers = byId("createScopedUsers");
    createApiName.innerHTML = apiOptions.map((item) => `<option value="${item}">${item}</option>`).join("");
    createCalls.innerHTML = [5000, 10000, 20000, 50000].map((item) => `<option value="${item}">${formatNumber(item)}</option>`).join("");
    createCurrency.innerHTML = currencies.map((item) => `<option value="${item}">${item}</option>`).join("");
    byId("productCreateForm").addEventListener("submit", (event) => {
      event.preventDefault();
      const scopedUserIds = Array.from(
        new Set(
          String(createScopedUsers.value || "")
            .split(/[\s,，;；]+/)
            .map((item) => item.trim())
            .filter(Boolean)
        )
      );
      const newItem = {
        id: `P-${Math.floor(90000 + Math.random() * 9000)}`,
        apiName: createApiName.value,
        calls: Number(createCalls.value),
        currency: createCurrency.value,
        price: Number(byId("createPrice").value || 0),
        createdAt: nowText(),
        createdBy: "当前管理员",
        updatedAt: nowText(),
        updatedBy: "当前管理员",
        scopedUserIds,
      };
      products.unshift(newItem);
      state.pagination.products.page = 1;
      byId("productCreateDialog").close();
      byId("productCreateForm").reset();
      renderProducts();
    });
  }

  function bindUsers() {
    const purchaseFilter = byId("userPurchaseFilter");
    const viewFilter = byId("userViewFilter");
    const ownerFilter = byId("userOwnerFilter");
    const typeFilter = byId("userTypeFilter");
    buildSelectOptions(purchaseFilter, ["已购买", "未购买"], "全部状态");
    viewFilter.innerHTML = [
      '<option value="">全部范围</option>',
      '<option value="lt10">小于 10</option>',
      '<option value="10to20">10 - 20</option>',
      '<option value="gt20">大于 20</option>',
    ].join("");
    buildSelectOptions(ownerFilter, owners, "全部负责人");
    buildSelectOptions(typeFilter, customerTypes, "全部类型");

    byId("userIdFilter").addEventListener("input", (event) => {
      state.userFilters.userId = event.target.value;
      state.pagination.users.page = 1;
      renderUsers();
    });
    purchaseFilter.addEventListener("change", () => {
      state.userFilters.purchase = purchaseFilter.value;
      state.pagination.users.page = 1;
      renderUsers();
    });
    viewFilter.addEventListener("change", () => {
      state.userFilters.views = viewFilter.value;
      state.pagination.users.page = 1;
      renderUsers();
    });
    ownerFilter.addEventListener("change", () => {
      state.userFilters.owner = ownerFilter.value;
      state.pagination.users.page = 1;
      renderUsers();
    });
    typeFilter.addEventListener("change", () => {
      state.userFilters.customerType = typeFilter.value;
      state.pagination.users.page = 1;
      renderUsers();
    });
    byId("userResetBtn").addEventListener("click", () => {
      state.userFilters = { userId: "", purchase: "", views: "", owner: "", customerType: "" };
      state.pagination.users.page = 1;
      byId("userIdFilter").value = "";
      purchaseFilter.value = "";
      viewFilter.value = "";
      ownerFilter.value = "";
      typeFilter.value = "";
      renderUsers();
    });
    byId("exportUsersBtn").addEventListener("click", exportUsersCsv);

    byId("userTableBody").addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;
      if (target.dataset.action === "user-detail" && target.dataset.id) openUserDetail(target.dataset.id);
    });

    byId("userInterfaceTableBody").addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;
      if (target.dataset.action !== "user-api-trend" || !target.dataset.api) return;
      state.selectedUserApi = target.dataset.api;
      const user = users.find((item) => item.userId === state.selectedUserId);
      if (user) renderUserInterfaceTable(user);
    });

    byId("closeUserDialogBtn").addEventListener("click", () => byId("userDetailDialog").close());

    document.querySelectorAll(".ops-subtab").forEach((button) => {
      button.addEventListener("click", () => {
        const key = button.dataset.subtab;
        document.querySelectorAll(".ops-subtab").forEach((item) => item.classList.toggle("active", item === button));
        byId("userInterfacesPanel").classList.toggle("active", key === "interfaces");
        byId("userBehaviorPanel").classList.toggle("active", key === "behavior");
      });
    });
  }

  function bindOrders() {
    const ownerFilter = byId("orderOwnerFilter");
    const statusFilter = byId("orderStatusFilter");
    const apiFilter = byId("orderApiFilter");
    buildSelectOptions(ownerFilter, owners, "全部负责人");
    buildSelectOptions(statusFilter, ["支付成功", "支付中", "支付失败"], "全部状态");
    buildSelectOptions(apiFilter, apiOptions, "全部接口");

    byId("orderUserFilter").addEventListener("input", (event) => {
      state.orderFilters.userId = event.target.value;
      state.pagination.orders.page = 1;
      renderOrders();
    });
    ownerFilter.addEventListener("change", () => {
      state.orderFilters.owner = ownerFilter.value;
      state.pagination.orders.page = 1;
      renderOrders();
    });
    statusFilter.addEventListener("change", () => {
      state.orderFilters.status = statusFilter.value;
      state.pagination.orders.page = 1;
      renderOrders();
    });
    apiFilter.addEventListener("change", () => {
      state.orderFilters.apiName = apiFilter.value;
      state.pagination.orders.page = 1;
      renderOrders();
    });
    byId("orderResetBtn").addEventListener("click", () => {
      state.orderFilters = { userId: "", owner: "", status: "", apiName: "" };
      state.pagination.orders.page = 1;
      byId("orderUserFilter").value = "";
      ownerFilter.value = "";
      statusFilter.value = "";
      apiFilter.value = "";
      renderOrders();
    });
  }

  function bindTickets() {
    byId("ticketTableBody").addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;
      if (target.dataset.action === "ticket-detail" && target.dataset.id) openTicketDetail(target.dataset.id);
    });

    const transferOwner = byId("transferOwner");
    transferOwner.innerHTML = ['<option value="">请选择转交人</option>', ...owners.map((item) => `<option value="${item}">${item}</option>`)].join("");
    const transferFields = byId("transferFields");
    byId("ticketFollowForm").addEventListener("change", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;
      if (target instanceof HTMLInputElement && target.name === "followConclusion") {
        transferFields.classList.toggle("hidden", target.value !== "transfer");
      }
    });

    byId("ticketFollowForm").addEventListener("submit", (event) => {
      event.preventDefault();
      const ticket = tickets.find((item) => item.ticketId === state.selectedTicketId);
      if (!ticket) return;
      const formData = new FormData(byId("ticketFollowForm"));
      const conclusion = String(formData.get("followConclusion") || "");
      if (!conclusion) return;

      let eventTitle = "关闭工单";
      let detail = "";
      if (conclusion === "close_onboard") detail = "无额外需求 - 按照新客户对接";
      if (conclusion === "close_extra") detail = "用户有额外需求";
      if (conclusion === "close_low_convert") detail = "无额外需求 - 转化率低，不投入精力";
      if (conclusion === "transfer") {
        const nextOwner = String(byId("transferOwner").value || "");
        const reason = String(byId("transferReason").value || "").trim();
        if (!nextOwner || !reason) {
          window.alert("转交工单时必须填写转交人与转交原因。");
          return;
        }
        eventTitle = "转交工单";
        detail = `转交给 ${nextOwner}，原因：${reason}`;
        ticket.follower = nextOwner;
      }

      ticket.timeline.unshift({ time: nowText(), event: eventTitle, detail });
      byId("ticketDetailDialog").close();
      renderTickets();
    });
  }

  function bindSideNav() {
    document.querySelectorAll(".ops-nav-item").forEach((item) => {
      item.addEventListener("click", () => switchModule(item.dataset.module));
    });
  }

  function init() {
    bindSideNav();
    bindDashboard();
    bindProducts();
    bindUsers();
    bindOrders();
    bindTickets();
    bindTablePager("product", "products", renderProducts);
    bindTablePager("user", "users", renderUsers);
    bindTablePager("order", "orders", renderOrders);
    bindTablePager("ticket", "tickets", renderTickets);

    renderKpis();
    renderDistribution("customerTypeDistribution", dashboardData.customerTypeDistribution, "customerType");
    renderDistribution("apiDistribution", dashboardData.apiDistribution, "api");
    renderDistribution("nationDistribution", dashboardData.nationDistribution, "nation");
    renderFunnel();
    renderProducts();
    renderUsers();
    renderOrders();
    renderTickets();
    switchModule(state.module);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
