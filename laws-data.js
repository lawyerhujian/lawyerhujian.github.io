// 法律法规索引数据 · 唯一数据源
// 加一部法规 = 在对应组里加一条 { n, d, u, src }，页面自动渲染
//   n   = 法规名称（保持官方原名）
//   d   = 施行日期（当前版本的施行/修订施行日）
//   u   = 官方文本链接（gov.cn / npc.gov.cn / cac.gov.cn / mohrss.gov.cn /
//         ipc.court.gov.cn / 地方政府门户等官方域名）
//   src = 发布机关
// 所有链接均经 HTTP 200 实测并验证正文关键句命中（2026-11-19）
// 注：民法典为全国人大常委会公报特刊 PDF 直链，其余均为 HTML 全文页
window.LAWS_DATA = {
  updatedAt: '2026-11-19',
  groups: [
    {
      id: 'data',
      title: '数据合规与网络安全',
      sub: '法律 · 行政法规 · 部门规章',
      items: [
        { n: '中华人民共和国网络安全法', d: '2026-01-01 施行（2025-10-28 修正）', u: 'https://www.cac.gov.cn/2025-12/29/c_1768735112911946.htm', src: '全国人大常委会' },
        { n: '中华人民共和国数据安全法', d: '2021-09-01 施行', u: 'http://www.npc.gov.cn/c2/c30834/202106/t20210610_311888.html', src: '全国人大常委会' },
        { n: '中华人民共和国个人信息保护法', d: '2021-11-01 施行', u: 'http://www.npc.gov.cn/npc/c2/c30834/202108/t20210820_313088.html', src: '全国人大常委会' },
        { n: '关键信息基础设施安全保护条例', d: '2021-09-01 施行', u: 'https://www.gov.cn/zhengce/content/2021-08/17/content_5631671.htm', src: '国务院令第745号' },
        { n: '网络数据安全管理条例', d: '2025-01-01 施行', u: 'https://www.gov.cn/gongbao/2024/issue_11646/202410/content_6980863.html', src: '国务院令第790号' },
        { n: '网络安全审查办法', d: '2022-02-15 施行', u: 'https://www.cac.gov.cn/2022-01/04/c_1642894602182845.htm', src: '网信办等13部门令第8号' },
        { n: '数据出境安全评估办法', d: '2022-09-01 施行', u: 'https://www.gov.cn/zhengce/zhengceku/2022-07/08/content_5699851.htm', src: '网信办令第11号' },
        { n: '个人信息出境标准合同办法', d: '2023-06-01 施行', u: 'https://www.cac.gov.cn/2023-02/24/c_1678884830036813.htm', src: '网信办令第13号' },
        { n: '促进和规范数据跨境流动规定', d: '2024-03-22 施行', u: 'https://www.cac.gov.cn/2024-03/22/c_1712776611775634.htm', src: '网信办令第16号' },
        { n: '互联网信息服务算法推荐管理规定', d: '2022-03-01 施行', u: 'https://www.cac.gov.cn/2022-01/04/c_1642894606364259.htm', src: '网信办等四部门令第9号' },
        { n: '互联网信息服务深度合成管理规定', d: '2023-01-10 施行', u: 'https://www.cac.gov.cn/2022-12/11/c_1672221949354811.htm', src: '网信办等三部门' },
        { n: '生成式人工智能服务管理暂行办法', d: '2023-08-15 施行', u: 'https://www.cac.gov.cn/2023-07/13/c_1690898327029107.htm', src: '网信办等七部门' },
        { n: '汽车数据安全管理若干规定（试行）', d: '2021-10-01 施行', u: 'https://www.cac.gov.cn/2021-08/20/c_1631049984897667.htm', src: '网信办等五部门令第7号' },
        { n: '未成年人网络保护条例', d: '2024-01-01 施行', u: 'https://www.gov.cn/zhengce/content/202310/content_6911288.htm', src: '国务院令第766号' },
      ],
    },
    {
      id: 'labor',
      title: '劳动人事',
      sub: '法律 · 行政法规 · 部门规章',
      items: [
        { n: '中华人民共和国劳动法', d: '1995-01-01 施行（2018-12-29 修正）', u: 'https://www.mohrss.gov.cn/xxgk2020/fdzdgknr/zcfg/fl/202011/t20201102_394625.html', src: '全国人大常委会' },
        { n: '中华人民共和国劳动合同法', d: '2008-01-01 施行（2012-12-28 修正）', u: 'https://www.mohrss.gov.cn/xxgk2020/fdzdgknr/zcfg/fl/202011/t20201102_394622.html', src: '全国人大常委会' },
        { n: '中华人民共和国劳动争议调解仲裁法', d: '2008-05-01 施行', u: 'https://www.mohrss.gov.cn/xxgk2020/fdzdgknr/zcfg/fl/202011/t20201102_394628.html', src: '全国人大常委会' },
        { n: '中华人民共和国社会保险法', d: '2011-07-01 施行（2018-12-29 修正）', u: 'https://www.mohrss.gov.cn/xxgk2020/fdzdgknr/zcfg/fl/202011/t20201102_394629.html', src: '全国人大常委会' },
        { n: '工伤保险条例', d: '2011-01-01 修订施行', u: 'https://www.gov.cn/zwgk/2010-12/24/content_1772115.htm', src: '国务院令第586号' },
        { n: '女职工劳动保护特别规定', d: '2012-04-28 施行', u: 'https://www.gov.cn/zwgk/2012-05/07/content_2131567.htm', src: '国务院令第619号' },
        { n: '职工带薪年休假条例', d: '2008-01-01 施行', u: 'https://www.gov.cn/gongbao/content/2008/content_859865.htm', src: '国务院令第514号' },
        { n: '保障农民工工资支付条例', d: '2020-05-01 施行', u: 'https://www.gov.cn/zhengce/content/2020-01/07/content_5467278.htm', src: '国务院令第724号' },
        { n: '劳务派遣暂行规定', d: '2014-03-01 施行', u: 'https://www.gov.cn/gongbao/content/2014/content_2667613.htm', src: '人社部令第22号' },
        { n: '劳动保障监察条例', d: '2004-12-01 施行', u: 'https://www.gov.cn/zhengce/content/2008-03/28/content_7383.htm', src: '国务院令第423号' },
      ],
    },
    {
      id: 'corp',
      title: '公司治理与商事',
      sub: '法律 · 行政法规',
      items: [
        { n: '中华人民共和国民法典', d: '2021-01-01 施行', u: 'http://www.npc.gov.cn/wxzlhgb/c27214/gb2020/202006/P020230313538731037747.pdf', src: '全国人大（公报特刊 PDF）' },
        { n: '中华人民共和国公司法', d: '2024-07-01 施行（2023-12-29 修订）', u: 'http://www.npc.gov.cn/c2/c30834/202312/t20231229_433999.html', src: '全国人大常委会' },
        { n: '中华人民共和国民事诉讼法', d: '2024-01-01 施行（2023-09-01 修正）', u: 'https://ipc.court.gov.cn/zh-cn/news/view-6231.html', src: '全国人大常委会' },
        { n: '中华人民共和国反垄断法', d: '2022-08-01 施行（2022-06-24 修正）', u: 'https://ipc.court.gov.cn/zh-cn/news/view-6248.html', src: '全国人大常委会' },
        { n: '中华人民共和国反不正当竞争法', d: '2025-10-15 施行（2025-06-27 修订）', u: 'http://www.npc.gov.cn/npc/c2/kgfb/202506/t20250627_446260.html', src: '全国人大常委会' },
        { n: '中华人民共和国外商投资法', d: '2020-01-01 施行', u: 'http://www.npc.gov.cn/zgrdw/npc/xinwen/2019-03/15/content_2083532.htm', src: '全国人大' },
        { n: '中华人民共和国企业破产法', d: '2007-06-01 施行', u: 'https://www.gov.cn/gongbao/content/2006/content_413952.htm', src: '全国人大常委会' },
        { n: '中华人民共和国证券法', d: '2020-03-01 施行（2019-12-28 修订）', u: 'http://www.npc.gov.cn/npc/c2/c30834/201912/t20191231_304436.html', src: '全国人大常委会' },
        { n: '中华人民共和国市场主体登记管理条例', d: '2022-03-01 施行', u: 'https://www.gov.cn/gongbao/content/2021/content_5636139.htm', src: '国务院令第746号' },
      ],
    },
    {
      id: 'eng',
      title: '建筑工程',
      sub: '法律 · 行政法规',
      items: [
        { n: '中华人民共和国建筑法', d: '1998-03-01 施行（2019-04-23 修正）', u: 'https://www.beijing.gov.cn/zhengce/zhengcefagui/202208/t20220810_2790245.html', src: '全国人大常委会' },
        { n: '中华人民共和国招标投标法', d: '2000-01-01 施行（2017-12-27 修正）', u: 'https://www.beijing.gov.cn/zhengce/zhengcefagui/qtwj/201806/t20180629_776538.html', src: '全国人大常委会' },
        { n: '中华人民共和国政府采购法', d: '2003-01-01 施行（2014-08-31 修正）', u: 'https://www.gov.cn/gongbao/content/2002/content_61590.htm', src: '全国人大常委会' },
        { n: '招标投标法实施条例', d: '2012-02-01 施行（2019 修订）', u: 'https://www.gov.cn/gongbao/content/2019/content_5468831.htm', src: '国务院令第613号' },
        { n: '建设工程质量管理条例', d: '2000-01-30 施行', u: 'https://www.gov.cn/gongbao/content/2019/content_5468867.htm', src: '国务院令第279号' },
        { n: '建设工程安全生产管理条例', d: '2004-02-01 施行', u: 'https://www.gov.cn/zhengce/content/2008-03/28/content_4443.htm', src: '国务院令第393号' },
        { n: '保障中小企业款项支付条例', d: '2025-06-01 施行（2025 修订）', u: 'https://www.gov.cn/zhengce/zhengceku/202503/content_7015405.htm', src: '国务院令第802号' },
      ],
    },
  ],
};
