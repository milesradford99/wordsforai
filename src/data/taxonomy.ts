// The taxonomy: three levels, field → discipline → topic.
//
// A term is filed in exactly one place: the discipline where the word was coined
// and is used as standard vocabulary (its "ancestry"), then a topic inside it.
// This tree is the site's only classification: no industry tags or other
// parallel categories. `lever` and `family` describe a term; they are not folders.
//
// Rules (see CONTRIBUTING.md):
// - Fields are a fixed list. Adding one is a project decision.
// - A discipline or topic must be listed here before a term uses it. Pages only
//   show the ones that have terms, so listing ahead of time is free.
// - Open a topic only when at least two terms already share it and you can name
//   a third; until then use the discipline's "general" topic. A topic holding a
//   single term is folded back into "general".
// - Term URLs never contain the taxonomy, so reclassifying breaks no link.
// - Each field has a link colour, --field-<id>, and each discipline a picture ground,
//   --pic-<id>, and accent, --mark-<id>, in every theme file.

type L = { en: string; zh: string };
export type Topic = L & { id: string };
export type Discipline = L & { id: string; topics: Topic[] };
export type Field = L & { id: string; blurb: L; disciplines: Discipline[] };

const general: Topic = { id: 'general', en: 'General', zh: '综合' };
const d = (id: string, en: string, zh: string, topics: Topic[] = []): Discipline => ({ id, en, zh, topics: [...topics, general] });
const t = (id: string, en: string, zh: string): Topic => ({ id, en, zh });

export const FIELDS: Field[] = [
  {
    id: 'computing', en: 'Computing', zh: '计算',
    blurb: { en: 'Software, systems and the guarantees they make.', zh: '软件、系统，以及它们做出的保证。' },
    disciplines: [
      d('software-engineering', 'Software engineering', '软件工程'),
      d('distributed-systems', 'Concurrency & distributed systems', '并发与分布式系统', [
        t('correctness', 'Correctness properties', '正确性性质'),
      ]),
      d('web', 'Web & front end', '网页与前端'),
      d('data-ai', 'Data & AI', '数据与 AI'),
      d('security', 'Security', '安全'),
    ],
  },
  {
    id: 'design', en: 'Design', zh: '设计',
    blurb: { en: 'What people perceive, expect and find while using something.', zh: '人在使用时感知、预期和寻找的东西。' },
    disciplines: [
      d('interaction-design', 'Interaction design', '交互设计', [
        t('responsiveness', 'Responsiveness & feedback', '响应与反馈'),
      ]),
      d('information-architecture', 'Information architecture', '信息架构'),
      // Visual design: words coined for screens and print (layout, type, UI colour and contrast).
      // Words coined by painters go under Media & arts › Painting, even when the check also applies to UI.
      d('visual-design', 'Visual design', '视觉设计', [
        t('typography', 'Typography', '字体排印'),
        t('layout', 'Layout & composition', '布局与构图'),
      ]),
      d('design-styles', 'Design styles', '设计风格'),
      d('accessibility', 'Accessibility', '无障碍'),
    ],
  },
  {
    id: 'media-arts', en: 'Media & arts', zh: '媒体与艺术',
    blurb: { en: 'Games, animation, painting, film, sound and writing: the craft of making people feel something.', zh: '游戏、动画、绘画、影视、声音和写作：让人产生感受的手艺。' },
    disciplines: [
      d('game-design', 'Game design', '游戏设计', [t('game-feel', 'Game feel', '手感')]),
      d('animation', 'Animation', '动画'),
      d('visual-art', 'Painting & visual art', '绘画与视觉艺术'),
      d('film', 'Film & video', '影视'),
      d('sound', 'Sound & music', '声音与音乐'),
      d('writing', 'Writing', '写作'),
    ],
  },
  {
    id: 'science-math', en: 'Science & mathematics', zh: '科学与数学',
    blurb: { en: 'Logic, probability and the natural sciences.', zh: '逻辑、概率和自然科学。' },
    disciplines: [
      d('logic', 'Logic', '逻辑'),
      d('statistics', 'Probability & statistics', '概率统计'),
      d('physics', 'Physics', '物理'),
    ],
  },
  {
    id: 'engineering', en: 'Engineering', zh: '工程',
    blurb: { en: 'Machines, structures and the systems that control them.', zh: '机器、结构，以及控制它们的系统。' },
    disciplines: [d('control', 'Control systems', '控制系统'), d('mechanical', 'Mechanical engineering', '机械'), d('civil', 'Civil engineering & construction', '土木与建筑')],
  },
  {
    id: 'business', en: 'Business', zh: '商业',
    blurb: { en: 'Products, markets, money and operations.', zh: '产品、市场、资金和运营。' },
    disciplines: [d('product', 'Product management', '产品管理'), d('marketing', 'Marketing', '营销'), d('finance', 'Finance', '金融'), d('operations', 'Operations', '运营')],
  },
  {
    id: 'law-public', en: 'Law & public sector', zh: '法律与公共',
    blurb: { en: 'Rules, rights and how institutions decide.', zh: '规则、权利，以及机构如何做决定。' },
    disciplines: [d('law', 'Law', '法律'), d('policy', 'Public policy', '公共政策')],
  },
  {
    id: 'health', en: 'Health', zh: '健康',
    blurb: { en: 'Medicine, drugs and mental health.', zh: '医学、药物和心理健康。' },
    disciplines: [d('clinical', 'Clinical medicine', '临床医学'), d('pharma', 'Pharmacology', '药学'), d('mental-health', 'Mental health', '心理健康')],
  },
  {
    id: 'humanities', en: 'Humanities & social sciences', zh: '人文与社会',
    blurb: { en: 'Language, mind and society.', zh: '语言、心智和社会。' },
    disciplines: [d('linguistics', 'Linguistics', '语言学'), d('psychology', 'Psychology', '心理学'), d('economics', 'Economics', '经济学')],
  },
];

export const DISCIPLINE_IDS = FIELDS.flatMap((f) => f.disciplines.map((x) => x.id)) as [string, ...string[]];

/** Field, discipline and topic of a term; throws if the pair is not in the tree. */
export function place(discipline: string, topic = 'general') {
  for (const field of FIELDS)
    for (const dis of field.disciplines)
      if (dis.id === discipline) {
        const top = dis.topics.find((x) => x.id === topic);
        if (!top) throw new Error(`Topic "${topic}" is not listed under discipline "${discipline}" in src/data/taxonomy.ts`);
        return { field, discipline: dis, topic: top };
      }
  throw new Error(`Unknown discipline "${discipline}"`);
}
