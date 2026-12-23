// Remark plugin: puts what a reader came for first. Entries are written in reading
// order (figure, explanation, …, prompt); the page shows the opening figure beside
// the prompt, and the rest below. So this groups an entry into
//   <div class="work"> [opening figure] [the section holding <Prompt>] </div>
//   <div class="rest"> everything else, in order </div>
// It also reports the prompt's heading, so the table of contents can leave it out.

const div = (cls, children) => ({
  type: 'mdxJsxFlowElement', name: 'div', children,
  attributes: [{ type: 'mdxJsxAttribute', name: 'class', value: cls }],
});
const is = (name) => (n) => n.type === 'mdxJsxFlowElement' && n.name === name;
const isH2 = (n) => n.type === 'heading' && n.depth === 2;
const text = (n) => n.value ?? (n.children ?? []).map(text).join('');

export default function entryLayout() {
  return (tree, file) => {
    const imports = tree.children.filter((n) => n.type === 'mdxjsEsm');
    const rest = tree.children.filter((n) => n.type !== 'mdxjsEsm');
    const work = [];

    const firstH2 = rest.findIndex(isH2);
    const fig = rest.findIndex(is('Figure'));
    if (fig >= 0 && (firstH2 < 0 || fig < firstH2)) work.push(div('prose', rest.splice(fig, 1)));

    const prompt = rest.findIndex(is('Prompt'));
    const start = rest.findLastIndex((n, i) => i < prompt && isH2(n));
    if (prompt >= 0 && start >= 0) {
      const next = rest.findIndex((n, i) => i > prompt && isH2(n));
      const section = rest.splice(start, (next < 0 ? rest.length : next) - start);
      (file.data.astro ??= {}).frontmatter ??= {};
      file.data.astro.frontmatter.promptHeading = text(section[0]);
      work.push(div('prose', section));
    }
    tree.children = [...imports, ...(work.length ? [div('work', work)] : []), div('rest prose', rest)];
  };
}
