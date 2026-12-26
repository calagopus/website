import type { SiteConfig } from 'vitepress';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { compareFaqs } from '../data/compare-faqs.ts';
import { faqs } from '../data/faqs.ts';
import { featureCategories } from '../data/features.ts';
import { docsSidebar } from '../data/sidebar.ts';
import { MARKDOWN_EXPANDERS } from './benchmarks.ts';
import { expandSnippetImports } from './snippet-imports.ts';

interface SidebarNode {
  text?: string;
  link?: string;
  items?: SidebarNode[];
}

const mdUrl = (siteUrl: string, link: string): string =>
  link.endsWith('/') ? `${siteUrl}${link}index.md` : `${siteUrl}${link}.md`;

function sectionLinks(node: SidebarNode, siteUrl: string): string[] {
  const lines: string[] = [];
  const walk = (n: SidebarNode) => {
    if (n.link && n.text) lines.push(`- [${n.text}](${mdUrl(siteUrl, n.link)})`);
    n.items?.forEach(walk);
  };
  walk(node);
  return lines;
}

async function pageTitle(file: string, fallback: string): Promise<string> {
  const source = await readFile(file, 'utf8');
  return source.match(/^---[\s\S]*?^title:\s*(.+?)\s*$[\s\S]*?^---/m)?.[1] ?? fallback;
}

const featureMark = (value: boolean | null): string => (value === true ? 'Yes' : value === false ? 'No' : '-');

function featureTableMarkdown(id: string): string {
  const category = featureCategories.find((c) => c.id === id);
  if (!category) return '';
  const parts: string[] = [];
  if (category.description) parts.push(category.description);
  if (category.rows?.length) {
    parts.push(
      [
        '| Feature | Calagopus | Pterodactyl 2.0 | Pelican | AMP |',
        '| --- | --- | --- | --- | --- |',
        ...category.rows.map(
          (r) =>
            `| ${r.name} | ${featureMark(r.calagopus)} | ${featureMark(r.pterodactyl)} | ${featureMark(r.pelican)} | ${featureMark(r.amp)} |`,
        ),
      ].join('\n'),
    );
    if (category.rows.some((r) => r.pterodactyl === null || r.pelican === null || r.amp === null)) {
      parts.push('- = not independently verified for that product');
    }
  }
  if (category.bullets?.length) {
    parts.push(
      ['Also included in Calagopus:', ...category.bullets.map((b) => `- **${b.name}** - ${b.description}`)].join('\n'),
    );
  }
  return parts.join('\n\n');
}

export function pageUrlPath(page: string): string {
  return `/${page}`.replace(/index\.md$/, '').replace(/\.md$/, '');
}

function absoluteLinks(markdown: string, page: string): string {
  const base = new URL(pageUrlPath(page), 'https://site.invalid');

  const resolve = (target: string): string | null => {
    if (/^[a-z][a-z\d+.-]*:/i.test(target) || target.startsWith('/') || target.startsWith('#')) return null;

    try {
      const url = new URL(target, base);
      const path = url.pathname.replace(/\.md$/, '').replace(/\/index$/, '');
      return `${path === '' ? '/' : path}${url.hash}`;
    } catch {
      return null;
    }
  };

  return markdown
    .replace(/\]\(([^)\s]+)\)/g, (whole, target: string) => {
      const resolved = resolve(target);
      return resolved === null ? whole : `](${resolved})`;
    })
    .replace(/(<img\b[^>]*?\bsrc=")([^"]+)(")/gi, (whole, head: string, target: string, tail: string) => {
      const resolved = resolve(target);
      return resolved === null ? whole : `${head}${resolved}${tail}`;
    });
}

function compareFaqMarkdown(page: string): string {
  const questions = (compareFaqs[page] ?? []).map(({ q, a }) => {
    const answer = a.replace(/<a href="([^"]+)"[^>]*>([^<]+)<\/a>/g, '[$2]($1)');
    return `### ${q}\n\n${answer}`;
  });
  return ['## Frequently Asked Questions', ...questions].join('\n\n');
}

function homeMarkdown(source: string): string {
  return [
    '# Calagopus',
    source.match(/^description:\s*(.+?)\s*$/m)?.[1] ?? '',
    [
      '- [Documentation](/docs)',
      '- [Install the panel](/docs/panel/installation/)',
      '- [Live demo](https://demo.calagopus.com)',
      '- [Feature reference](/docs/about/features)',
      '- [Benchmarks](/docs/about/benchmarks)',
      '- [Compare Calagopus with other panels](/compare/)',
      '- [Migrate from Pterodactyl](/docs/additional/migrations/pterodactyl)',
      '- [Migrate from Pelican](/docs/additional/migrations/pelican)',
    ].join('\n'),
    '## Frequently asked questions',
    ...faqs.map(({ q, a }) => `### ${q}\n\n${a}`),
    '<FeaturedSponsors />',
  ].join('\n\n');
}

function cleanMarkdownExport(source: string, page: string): string {
  const expand = MARKDOWN_EXPANDERS[page];
  if (expand) return absoluteLinks(expand(source), page);

  const body = source
    .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n+/, '')
    .replace(/<script setup(?:\s[^>]*)?>[\s\S]*?<\/script>\s*/g, '')
    .replace(/<style(?:\s[^>]*)?>[\s\S]*?<\/style>\s*/g, '')
    .replace(/<FeatureTable\s+id="([^"]+)"\s*\/>/g, (_, id) => featureTableMarkdown(id))
    .replace(/<CompareFaq\s*\/>/g, () => compareFaqMarkdown(page))
    .replace(/<HomePage\s*\/>/g, () => homeMarkdown(source))
    .replace(/ *<Badge [^>]*text="([^"]+)"[^>]*\/>/g, ' ($1)')
    .replace(/<(Yes|No) \/>/g, '$1')
    .replace(/^(:{3,} details .*?) \{open\}$/gm, '$1');

  return absoluteLinks(body, page);
}

export async function generateLlmsArtifacts(siteConfig: SiteConfig, siteUrl: string): Promise<void> {
  const { outDir, srcDir, pages, site } = siteConfig;

  for (const page of pages) {
    const dest = join(outDir, page);
    await mkdir(dirname(dest), { recursive: true });
    const file = join(srcDir, page);
    const source = expandSnippetImports(await readFile(file, 'utf8'), { srcDir, file });
    await writeFile(dest, cleanMarkdownExport(source, page));
  }

  const sections: string[] = [];

  for (const group of docsSidebar as SidebarNode[]) {
    const links = sectionLinks(group, siteUrl);
    if (group.text && links.length > 0) sections.push(`## ${group.text}\n\n${links.join('\n')}`);
  }

  const comparePages = pages.filter((p) => p.startsWith('compare/')).sort();
  if (comparePages.length > 0) {
    const links = await Promise.all(
      comparePages.map(async (page) => {
        const slug = page.replace(/\.md$/, '');
        const title = await pageTitle(join(srcDir, page), slug);
        return `- [${title}](${siteUrl}/${page})`;
      }),
    );
    sections.push(`## Comparisons\n\n${links.join('\n')}`);
  }

  const content = `# Calagopus

> ${site.description}

Calagopus is free for personal and commercial use (MIT-licensed core), runs apps, bots and game servers in Linux Docker containers, and provides migration tooling for Pterodactyl and Pelican. Source code: https://github.com/calagopus

Every page below links to its raw Markdown version. Appending \`.md\` to any page URL returns that page as Markdown, as does requesting it with an \`Accept: text/markdown\` header; the rendered HTML lives at the same URL without the \`.md\` suffix.

- [Homepage](${siteUrl}/index.md)

${sections.join('\n\n')}

## Optional

- [Extension development bundle (all extension docs, single file)](${siteUrl}/ai-doc/extensions.md)
`;

  await writeFile(join(outDir, 'llms.txt'), content);
}
