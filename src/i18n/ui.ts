export const LANGS = ['en', 'zh'] as const;
export type Lang = (typeof LANGS)[number];

const ui = {
  en: {
    siteName: 'Words for AI',
    tagline: 'Learn the words experts use, so you can ask for exactly what you mean.',
    intro: 'Each entry is one term: what it names, the numbers behind it, how to check it was done right, and how to say it to an AI. Most come with something you can play with.',
    searchLabel: 'Search terms, or describe the problem in plain words',
    searchPlaceholder: 'e.g. "I pressed jump but fell"',
    noResults: 'No term matches yet.',
    noMatch: (q: string) => `No term matches “${q}”. Try fewer words, or describe what went wrong instead of naming it.`, clearSearch: 'Clear search',
    emptyField: 'Nothing is filed under this field yet.', browseAll: 'Browse all terms',
    onThisPage: 'On this page',
    sources: 'Sources',
    lever: 'Lever', typical: 'Typical', family: 'Family', figures: 'Figures', also: 'also',
    levers: { parameter: 'parameter', metric: 'metric', property: 'property', pattern: 'pattern', 'anti-pattern': 'anti-pattern', principle: 'principle' },
    visuals: { interactive: 'interactive', animated: 'animated', static: 'static' },
    fig: 'Fig.', prompt: 'Prompt', copy: 'Copy prompt', copied: 'Copied',
    related: 'Related terms', footer: 'Numbers are starting points, not standards. Content CC BY 4.0, code MIT.',
    terms: 'terms', allTerms: 'All terms', switchTo: '中文', home: 'Home', breadcrumb: 'Breadcrumb',
    browse: 'Browse', expandAll: 'Expand all', collapseAll: 'Collapse all', open: 'Open page', byField: 'Browse by field', comingSoon: 'Not yet covered', termCount: (n: number) => `${n} term${n === 1 ? '' : 's'}`,
  },
  zh: {
    siteName: 'Words for AI',
    tagline: '学会专家用的词，才能准确说出你想要什么。',
    intro: '每个词条讲一个术语：它命名了什么、背后的数字、怎么验收，以及怎么对 AI 说。大多数词条都带一个可以动手玩的演示。',
    searchLabel: '搜索术语，或者直接用大白话描述问题',
    searchPlaceholder: '例如：“我按了跳却掉下去了”',
    noResults: '还没有匹配的词。',
    noMatch: (q: string) => `没有词条匹配“${q}”。试试少写几个字，或者直接描述出了什么问题。`, clearSearch: '清空搜索',
    emptyField: '这个门类下还没有收录词条。', browseAll: '浏览全部词条',
    onThisPage: '本页目录',
    sources: '来源',
    lever: '杠杆', typical: '常用值', family: '家族', figures: '图示', also: '也叫',
    levers: { parameter: '参数', metric: '指标', property: '性质', pattern: '模式', 'anti-pattern': '反模式', principle: '原则' },
    visuals: { interactive: '交互', animated: '动画', static: '静态' },
    fig: '图', prompt: '提示词', copy: '复制提示词', copied: '已复制',
    related: '相关词条', footer: '数值是起点，不是标准。内容采用 CC BY 4.0，代码采用 MIT。',
    terms: '个词', allTerms: '全部词条', switchTo: 'English', home: '首页', breadcrumb: '所在位置',
    browse: '目录', expandAll: '全部展开', collapseAll: '全部收起', open: '打开页面', byField: '按门类浏览', comingSoon: '尚未收录', termCount: (n: number) => `${n} 个词`,
  },
} as const;

export const t = (lang: string) => ui[(lang === 'zh' ? 'zh' : 'en') as Lang];
export const other = (lang: string): Lang => (lang === 'zh' ? 'en' : 'zh');
/** Absolute path inside the site, with the GitHub Pages base. */
export const href = (p: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${p.replace(/^\//, '')}`;
/** "==value==" in a summary becomes highlighted. Input is trusted repo content. */
export const highlight = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/==(.+?)==/g, '<em>$1</em>');
export const plain = (s: string) => s.replace(/==(.+?)==/g, '$1');
