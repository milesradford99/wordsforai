// The taxonomy. A term lives in exactly one domain: the craft whose results it
// describes. Order matters: when two fit, the first one in this list wins.
// Each domain's colour is a theme token (see src/styles/themes/*.css).
export const DOMAINS = [
  { id: 'game-feel', en: 'Game feel', zh: '游戏手感', blurb: { en: 'How a game answers your hands, frame by frame.', zh: '游戏如何一帧一帧地回应你的手。' } },
  { id: 'motion', en: 'Animation & motion', zh: '动画与动效', blurb: { en: 'Timing, emphasis and movement on screen.', zh: '画面上的节奏、强调和运动。' } },
  { id: 'art', en: 'Visual art & aesthetics', zh: '艺术与审美', blurb: { en: 'Light, depth, edges and composition that make an image work.', zh: '让一幅画面立起来的光影、纵深、边缘与构图。' } },
  { id: 'ux', en: 'Interaction design', zh: '交互设计', blurb: { en: 'What people perceive, expect and find while using an interface.', zh: '人在使用界面时感知、预期和寻找的东西。' } },
  { id: 'web', en: 'Web & front end', zh: '网页与前端', blurb: { en: 'How pages load, behave and hold up in real browsers.', zh: '页面在真实浏览器里如何加载、运行和扛住意外。' } },
  { id: 'distributed', en: 'Concurrency & distributed systems', zh: '并发与分布式系统', blurb: { en: 'Guarantees that hold when many things happen at once.', zh: '很多事同时发生时，依然成立的保证。' } },
  { id: 'logic', en: 'Logic & testing', zh: '逻辑与测试', blurb: { en: 'When a statement, or a test, is actually saying something.', zh: '一句断言或一个测试，什么时候才真的说明了问题。' } },
] as const;

export type DomainId = (typeof DOMAINS)[number]['id'];
export const DOMAIN_IDS = DOMAINS.map((d) => d.id) as unknown as [DomainId, ...DomainId[]];
export const domainOf = (id: string) => DOMAINS.find((d) => d.id === id)!;
