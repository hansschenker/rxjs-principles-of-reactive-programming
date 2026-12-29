import { copyFileSync, mkdirSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig } from 'vitepress';

// Keep the website and GitHub guide in the same order, including numbering gaps.
const guide = readFileSync('README.md', 'utf8');
const modules = guide.split(/^### (?=\d+ · )/m).slice(1).map(section => ({
  text: section.split(/\r?\n/)[0],
  collapsed: true,
  items: Array.from(section.matchAll(/^- \[(.+?)\]\((lessons\/[\d.]+)\.md\)/gm),
    ([, text, path]) => ({ text, link: '/' + path }))
}));

export default defineConfig({
  title: 'RxJS Principles',
  description: 'Principles of Reactive Programming in RxJS with runnable JavaScript examples.',
  themeConfig: {
    nav: [
      { text: 'Course guide', link: '/README' },
      { text: 'Lessons', link: '/lessons/3.1', activeMatch: '^/lessons/' },
      { text: 'Transcripts', link: '/transcripts/' }
    ],
    sidebar: { '/lessons/': modules },
    search: { provider: 'local' },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/hansschenker/rxjs-principles-of-reactive-programming' }
    ]
  },
  // Vite serves plain text directly in development. Preserve the same relative URLs in dist.
  buildEnd({ outDir }) {
    const dest = join(outDir, 'transcripts');
    mkdirSync(dest, { recursive: true });
    for (const name of readdirSync('transcripts').filter(n => n.endsWith('.txt'))) {
      copyFileSync(join('transcripts', name), join(dest, name));
    }
  }
});
