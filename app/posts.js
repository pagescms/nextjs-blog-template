import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';

const dir = join(process.cwd(), 'content/posts');

export function posts() {
  return readdirSync(dir)
    .filter(file => file.endsWith('.md'))
    .map(file => {
      const source = readFileSync(join(dir, file), 'utf8');
      const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(source);
      if (!match) throw new Error('Missing front matter in ' + file);
      const data = parse(match[1]);
      return { ...data, slug: file.slice(0, -3), body: source.slice(match[0].length) };
    })
    .sort((a, b) => String(b.date).localeCompare(String(a.date)));
}
