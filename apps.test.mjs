import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const html = readFileSync('apps.html', 'utf8');
const ordem = [...readFileSync('js/apps.js', 'utf8').match(/ORDEM = \[(.*?)\]/s)[1].matchAll(/'(.*?)'/g)].map((m) => m[1]);
const apps = [...html.matchAll(/<a class="app" id="([^"]+)"([^>]*)>/g)].filter((m) => !m[2].includes('data-janela'));
const pastaDe = (m) => m[2].match(/data-pasta="([^"]+)"/)?.[1];

test('todo app tem uma pasta que existe, ícone, tela e onde funciona', () => {
  assert.ok(apps.length > 0);
  for (const m of apps) {
    assert.ok(ordem.includes(pastaDe(m)), `${m[1]} está sem pasta`);
    assert.ok(existsSync(`img/apps/${m[1]}.webp`), `${m[1]} está sem ícone`);
    assert.ok(existsSync(`img/apps/${m[1]}-tela.webp`), `${m[1]} está sem tela`);
    assert.match(m[2], /data-onde="[^"]+"/);
  }
});

test('nenhuma pasta fica vazia', () => {
  for (const nome of ordem) assert.ok(apps.some((m) => pastaDe(m) === nome), nome);
});

test('projetos do currículo têm ícone e o mesmo link da página de apps', () => {
  const cv = readFileSync('curriculo.html', 'utf8');
  const projetos = [...cv.matchAll(/projeto"><img src="img\/apps\/(\w+)\.webp"[^>]*><span><strong><a href="([^"]+)"/g)];
  assert.equal(projetos.length, 7);
  for (const [, id, link] of projetos) {
    assert.ok(existsSync(`img/apps/${id}.webp`), id);
    assert.ok(html.includes(`id="${id}"`) && html.includes(`href="${link}"`), `${id}: ${link}`);
  }
});
