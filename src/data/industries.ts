// Industries are tags: who uses a term, not where it lives.
// The list mirrors the "大类 → 行业" table in the project's Notion research space.
type L = { en: string; zh: string };
export type Industry = L & { id: string; group: L };

const g = {
  edu: { en: 'Education & knowledge', zh: '教育与知识' },
  pro: { en: 'Professional services', zh: '专业服务' },
  fin: { en: 'Finance', zh: '金融' },
  hlt: { en: 'Healthcare', zh: '医疗健康' },
  cre: { en: 'Content & creative', zh: '内容与创意' },
  com: { en: 'Commerce & consumer', zh: '商业与消费' },
  ind: { en: 'Industry & physical', zh: '工业与实体' },
  tec: { en: 'Technology & software', zh: '科技与软件' },
  pub: { en: 'Public sector', zh: '公共部门' },
  lif: { en: 'Everyday services', zh: '生活服务' },
};
const i = (id: string, group: L, en: string, zh: string): Industry => ({ id, group, en, zh });

export const INDUSTRIES: Industry[] = [
  i('education', g.edu, 'Education', '教育'), i('research', g.edu, 'Academic research', '学术科研'), i('publishing', g.edu, 'Publishing & paid knowledge', '出版与知识付费'),
  i('legal', g.pro, 'Legal', '法律'), i('accounting', g.pro, 'Accounting, audit & tax', '会计、审计与税务'), i('consulting', g.pro, 'Management consulting', '管理咨询'), i('hr', g.pro, 'HR & recruiting', '人力资源与招聘'),
  i('banking', g.fin, 'Banking', '银行'), i('insurance', g.fin, 'Insurance', '保险'), i('securities', g.fin, 'Securities & asset management', '证券与资管'),
  i('clinical-care', g.hlt, 'Hospitals & clinical care', '医院与临床'), i('pharma-rd', g.hlt, 'Drug R&D', '医药研发'), i('health-payers', g.hlt, 'Health insurance & payment', '医保与支付'),
  i('film', g.cre, 'Film & short drama', '短剧与影视'), i('web-fiction', g.cre, 'Web fiction', '网文'), i('games', g.cre, 'Games', '游戏'), i('advertising', g.cre, 'Advertising & marketing', '广告与营销'), i('news', g.cre, 'News media', '新闻媒体'), i('design-industry', g.cre, 'Design', '设计'),
  i('ecommerce', g.com, 'E-commerce', '电商'), i('retail', g.com, 'Retail & food service', '零售与餐饮'), i('customer-service', g.com, 'Customer service', '客户服务'),
  i('manufacturing', g.ind, 'Manufacturing', '制造'), i('energy', g.ind, 'Energy & power', '能源与电力'), i('construction', g.ind, 'Construction & engineering', '建筑与工程'), i('logistics', g.ind, 'Logistics & supply chain', '物流与供应链'), i('agriculture', g.ind, 'Agriculture', '农业'),
  i('software', g.tec, 'Software development', '软件开发'), i('it-ops', g.tec, 'IT operations & security', 'IT 运维与安全'),
  i('government', g.pub, 'Government services', '政务服务'), i('judiciary', g.pub, 'Judiciary', '司法'),
  i('real-estate', g.lif, 'Real estate', '房地产'), i('travel', g.lif, 'Travel & hospitality', '旅游与酒店'),
];

export const INDUSTRY_IDS = INDUSTRIES.map((x) => x.id) as [string, ...string[]];
export const industryOf = (id: string) => INDUSTRIES.find((x) => x.id === id)!;
