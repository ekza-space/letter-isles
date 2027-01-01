import {test} from 'node:test';
import assert from 'node:assert/strict';
import {alphabet} from '../src/lessons.mjs';
import {lessonSteps} from '../src/course.mjs';
import {focusTasks, tryTile} from '../src/focus-tasks.mjs';

for (const [lang, rows] of Object.entries(alphabet)) {
  test(lang + ' keeps the same target through case, word, gap and spelling', () => {
    for (const [index, [ch, word, image]] of rows.entries()) {
      for (const random of [() => 0, () => .42, () => .99999]) {
        const tasks = focusTasks(lang,index,random);
        assert.equal(tasks.length, lessonSteps);
        const [pair, find, gap, spell] = tasks;
        const lower = ch.toLowerCase();
        assert.deepEqual(pair.answers, [lower]);
        assert.deepEqual(find.choices.filter(value => value.includes(lower)), [word]);
        assert.equal(find.pictures[find.choices.indexOf(word)], image);
        assert.equal(gap.prefix + lower + gap.suffix, word);
        assert.deepEqual(gap.answers, [lower]);
        for (const task of [pair, find, gap]) {
          assert.equal(new Set(task.choices).size, 3);
          assert.ok(task.choices.includes(task.answers[0]));
        }
        assert.equal(spell.answers.join(''), word);
        assert.notEqual(spell.choices.join(''), word);
        assert.deepEqual([...spell.choices].sort(), [...word].sort());
      }
    }
  });

  test(lang + ' hints can always complete the task without reusing a tile', () => {
    for (const [index] of rows.entries()) {
      for (const task of focusTasks(lang,index, () => .19)) {
        let used = [];
        for (const value of task.answers) {
          const wrong = task.choices.findIndex(v => v !== value);
          assert.equal(tryTile(task, used, wrong), used);
          const fresh = task.choices.findLastIndex((v,i) => v === value && !used.includes(i));
          const next = tryTile(task, used, fresh);
          assert.equal(next.length, used.length + 1);
          assert.equal(tryTile(task, next, fresh), next);
          used = next;
        }
        assert.equal(used.length, task.answers.length);
        assert.equal(tryTile(task, used, 0), used);
      }
    }
  });
}

test('repeated letters accept either matching slot, but no double taps', () => {
  const jelly = focusTasks('en', 9, () => .7)[3];
  assert.equal(jelly.answers.join(''), 'jellyfish');
  const index = c => jelly.choices.indexOf(c);
  const used = [index('j'), index('e'), jelly.choices.lastIndexOf('l')];
  for (const invalid of [-1, used[2], '0', NaN, 1.5, 100]) {
    assert.equal(tryTile(jelly, used, invalid), used);
  }
  assert.deepEqual(tryTile(jelly, used, index('l')), [...used, index('l')]);
});
