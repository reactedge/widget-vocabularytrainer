import { readFileSync } from 'node:fs';

const files = ['main.css', 'vocabularytrainer.css', 'card.css', 'loading.css'];
const css = files.map((file) => readFileSync(new URL(`../../styles/${file}`, import.meta.url), 'utf8')).join('\n');

export const ssrStyles = `@scope (.reactedge-vocabularytrainer) {\n${css}\n}`;
