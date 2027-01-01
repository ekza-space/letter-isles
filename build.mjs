import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { build } from 'vite';

const bundle = await build({
  configFile: false, publicDir: false, logLevel: 'warn',
  build: {
    target: 'safari15', write: false, minify: false,
    lib: {entry: 'src/game.mjs', name: 'LetterIsles', formats: ['iife']},
  },
});
const script = bundle[0].output.find(chunk => chunk.type === 'chunk').code;
const css = (await Promise.all(['style','course','practice'].map(name => readFile('src/'+name+'.css','utf8')))).join('\n');
const font = (await readFile('assets/Nunito.ttf')).toString('base64');
const notices = await Promise.all(['assets/OFL.txt', 'node_modules/@ekza/space-game-sdk/LICENSE']
  .map(path => readFile(path, 'utf8')));
const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Letter Isles · Острова букв</title>
<style>@font-face{font-family:Nunito;src:url(data:font/ttf;base64,${font}) format('truetype');font-weight:200 1000;font-display:swap}
${css}</style></head>
<body><main id="game"></main>
<script type="text/plain" id="licenses">${notices.join('\n\n')}</script>
<script>${script.replace(/<\/script/gi, '<\\/script')}</script></body></html>`;
await mkdir('build', {recursive:true});
await writeFile('build/index.html', html);
console.log('Built Letter Isles', Buffer.byteLength(html), 'bytes');
