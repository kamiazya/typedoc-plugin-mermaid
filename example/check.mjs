// Checks what the integration test produced:
// - both published entry points (ESM and CommonJS) load and export `load`
// - the generated documentation contains mermaid diagrams
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const esm = await import('typedoc-plugin-mermaid');
assert.equal(typeof esm.load, 'function', 'the ESM entry point must export load()');

const cjs = createRequire(import.meta.url)('typedoc-plugin-mermaid');
assert.equal(typeof cjs.load, 'function', 'the CommonJS entry point must export load()');

const docs = new URL('./docs/', import.meta.url);
const pages = readdirSync(docs, { recursive: true })
  .filter((file) => file.endsWith('.html'))
  .filter((file) => readFileSync(new URL(file, docs), 'utf8').includes('class="mermaid-block"'));
assert.ok(pages.length > 0, 'the generated documentation must contain mermaid diagrams');

console.log(`ok: both entry points load, ${pages.length} pages contain mermaid diagrams`);
