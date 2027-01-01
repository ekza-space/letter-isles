import {test} from 'node:test';
import assert from 'node:assert/strict';
import {alphabet, restore, makeRound, award, roundSize, splitWord} from '../src/lessons.mjs';
import {picture} from '../src/pictures.mjs';
import {island} from '../src/islands.mjs';
import {kitten} from '../src/kitten.mjs';

for (const [lang, canonical] of Object.entries({
  ru:'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ',
  en:'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
})) {
  const rows = alphabet[lang];
  test(lang + ' covers the whole alphabet with valid example words and pictures', () => {
    assert.equal(rows.map(r => r[0]).join(''),canonical);
    for (const row of rows) {
      const [letter, word, image, name] = row;
      const [prefix, focus, suffix] = splitWord(row);
      assert.equal(prefix + focus + suffix, word);
      assert.equal(focus.toUpperCase(), letter);
      if (!'ЪЫЬ'.includes(letter)) assert.equal(prefix,'');
      assert.ok(name.length);
      assert.notEqual(picture(image),picture('absent'));
      assert.doesNotMatch(picture(image),/undefined|NaN|https?:\/\/(?!www.w3.org)/);
    }
  });

  test(lang + ' prioritizes new letters without repeating questions or options', () => {
    for (const rand of [0, .4, .99999]) {
      const state = restore(null, lang)[lang];
      for (let i=0; i<Math.ceil(rows.length/roundSize); i++) {
        const round = makeRound(rows, state.match, ()=>rand);
        assert.equal(round.length,roundSize);
        assert.equal(new Set(round.map(q => q.row[0])).size, roundSize);
        for (const {row, choices} of round) {
          assert.equal(choices.length, 3);
          assert.equal(new Set(choices).size,3);
          assert.ok(choices.includes(row[0]));
          for (const letter of choices) assert.ok(canonical.includes(letter));
          award(state,'match',row[0]);
        }
      }
      assert.equal(state.match.length,rows.length);
      assert.equal(state.listen,'');
      assert.equal(state.book,'');
    }
  });
}

test('stars are unique per letter, language and activity',()=>{
  const state = restore(null,'ru');
  for (let i=0; i<5; i++) award(state.ru,'book','Ё');
  award(state.ru,'match','Ё');
  state.ru.page=6;
  state.sound=false;
  state.lang='en';
  assert.equal(state.ru.book,'Ё');
  assert.equal(state.en.book,'');
  assert.deepEqual(restore(JSON.parse(JSON.stringify(state)), 'ru'),state);
  assert.ok(JSON.stringify(state).length < 1024);
});

test('rejects malformed or out-of-range saves',()=>{
  for (const bad of [null, 8, [], {}, {version:2}, {lang:'ru'}])
    assert.deepEqual(restore(bad,'en'),restore(null,'en'));
  const r = restore({version:1,lang:'constructor',ru:{page:33, book:'ААXЯ'},en:{page:-1,listen:[]}}, 'ru');
  assert.equal(r.lang,'ru');
  assert.deepEqual(r.ru,{page:0,book:'АЯ',match:'',listen:''});
  assert.equal(r.en.page,0);
  assert.equal(r.en.listen,'');
});

test('the map artwork is self-contained and has no shared paint IDs',()=>{
  const svg = [island('book'),island('match'),island('listen'),kitten()].join('');
  assert.doesNotMatch(svg,/undefined|NaN|<script|https?:\/\/(?!www.w3.org)/);
  const defs = Array.from(svg.matchAll(/ id="([^"]+)"/g),m=>m[1]);
  assert.ok(defs.length > 10);
  assert.equal(new Set(defs).size,defs.length);
  for(const [,id] of svg.matchAll(/url\(#([^)]+)\)/g)) assert.ok(defs.includes(id),id);
});
