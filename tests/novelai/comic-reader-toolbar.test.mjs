import assert from 'node:assert/strict';
import fs from 'node:fs';
const source = fs.readFileSync(new URL('../../modules/draw/providers/novelai/floating-panel.js', import.meta.url), 'utf8');
assert.doesNotMatch(source, /阅读漫画|nd-btn-reader|openComicReaderForFloor|createComicReader/);
assert.match(source, /layerIdle\.append\(drawBtn, sep, clearBtn, createEl\('div', 'nd-sep'\), menuBtn\)/);
assert.match(source, /layerIdle\.append\(drawBtn, sep, menuBtn\)/);
assert.match(source, /async function clearComicFloor\(messageId\)/);
console.log('comic reader toolbar removal: ok');
