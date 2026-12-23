import { marked } from 'marked';
import DOMPurify from 'dompurify';
import type { Page } from './catalog';

export function render(page: Page) {
  const markdown = page.markdown
    .slice(page.markdown.indexOf('\n'))
    .replace(
      /^:::(tip|note|warning|danger) *(.*)\n([\s\S]*?)^[ \t]*:::[ \t]*$/gm,
      (_, kind, title, body) => `\n<div class="callout ${kind}">\n\n**${title}**\n\n${body}\n\n</div>\n`
    );
  const body = document.createElement('div');
  body.append(DOMPurify.sanitize(marked.parse(markdown, { async: false }), { RETURN_DOM_FRAGMENT: true }));
  const anchors = new Set<string>();
  const headings = Array.from(body.querySelectorAll('h2,h3')).map((node) => {
    const text = node.textContent || '';
    let id = text.toLowerCase().replace(/\s+/g, '-');
    while (anchors.has(id)) id += '-';
    anchors.add(id);
    node.id = id;
    const anchor = document.createElement('a');
    anchor.href = '#/' + page.id + '#' + id;
    anchor.textContent = '#';
    anchor.className = 'permalink';
    anchor.setAttribute('aria-label', '链接到' + text);
    node.append(anchor);
    return { id, text, sub: node.tagName === 'H3' };
  });
  body.querySelectorAll<HTMLAnchorElement>('a[href^="#"]:not([href^="#/"])').forEach((a) => {
    a.href = '#/' + page.id + a.hash;
  });
  body.querySelectorAll<HTMLAnchorElement>('a[href^="./"][href$=".pdf"]').forEach((a) => {
    const download = document.createElement('a');
    download.href = a.href;
    download.download = '';
    download.textContent = '下载原件';
    a.target = '_blank';
    a.rel = 'noopener';
    a.after('　·　', download);
  });
  body.querySelectorAll('pre').forEach((pre) => {
    const button = document.createElement('button');
    button.textContent = '复制';
    button.className = 'copy-code';
    pre.prepend(button);
  });
  return { html: body.innerHTML, headings };
}
