import { readdirSync } from 'node:fs';

export default {
  watch: ['*.txt'],
  load() {
    return readdirSync('transcripts')
      .filter(name => name.endsWith('.txt'))
      .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))
      .map(name => ({
        // Vite resolves a literal comma in the title of lesson 5.16.
        file: encodeURIComponent(name).replaceAll('%2C', ','),
        title: name.replace(/\.txt$/, '').replace(/\s+/g, ' '),
        lesson: name.trim().split(/\s+/).slice(0, 2).join('.')
      }));
  }
};
