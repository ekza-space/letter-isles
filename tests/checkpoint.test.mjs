import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {checkpoint, summary} from '../src/checkpoint.mjs';
import {alphabet, restore, solveQuestion, startRound, roundSize} from '../src/lessons.mjs';
import {lessonSteps, markStep} from '../src/course.mjs';

const grant = JSON.parse(readFileSync(new URL('../app.json', import.meta.url), 'utf8'));

test('schema 1 cards, per-language checkpoints and credits migrate without emitting attempts', () => {
  const clean = restore(null,'en');
  assert.deepEqual(summary(clean,'en'), {active:false,completed:0,total:59,resume:''});
  const old = restore({version:1,lang:'ru',sound:false,ru:{page:6,book:'ЁА',match:'Б',listen:'Ь'}},'en');
  const [snapshot,activity] = checkpoint(old,'ru');
  assert.deepEqual(activity,{progress:{active:true,completed:0,total:59,resume:''}});
  assert.equal(snapshot.ru.book, 'АЁ');
  assert.equal(snapshot.sound,false);
  const mid = restore({...snapshot,ru:{...snapshot.ru,path:[4,0,0,0,0,0,2],resume:6},en:{path:[4,4]}},'zh');
  assert.equal(summary(mid,'ru').resume,'Буква Ё · продолжить');
  assert.equal(summary(mid,'en').resume,'Continue with Ё');
  assert.equal(summary(mid,'zh').resume,'继续学习字母 Ё');
  assert.equal(summary(mid,'ru').completed,3);
  assert.deepEqual(checkpoint(mid,'en'),checkpoint(restore(mid,'ru'),'en'));
  assert.ok(!checkpoint(mid,'zh')[1].practice);
});

test('one distinct practice id on each completion, no double credit when replaying a letter', () => {
  const state = restore(null,'ru');
  const names = new Set();
  for (const [lang,rows] of Object.entries(alphabet)) {
    state.lang = lang;
    for (let i=0; i<rows.length; ++i) {
      state[lang].page = i;
      for (let step=1;step<=lessonSteps;step++) markStep(state[lang],step);
      const [saved,{progress,practice}] = checkpoint(state,'en',true);
      names.add(practice.lesson);
      assert.match(practice.lesson,/^(ru-[0-9]{2}|en-[a-z])$/);
      assert.match(practice.attemptId,/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/);
      assert.equal(practice.correct,grant.steps);
      assert.equal(progress.completed,names.size);
      const restored = restore(JSON.parse(JSON.stringify(saved)),'zh');
      assert.deepEqual(checkpoint(restored,'en')[1],{progress});
      const repeat = checkpoint(restored,'en',true)[1];
      assert.notEqual(repeat.practice.attemptId,practice.attemptId);
      assert.deepEqual(repeat.progress,progress);
    }
  }
  assert.equal(names.size,grant.units);
  assert.equal(grant.steps,lessonSteps);
  assert.ok(names.has('ru-07') && names.has('ru-33') && names.has('en-z'));
  assert.deepEqual(summary(state,'ru'), {active:false,completed:59,total:59,resume:''});
});

test('both mixed activities resume with the same choices, isolated by alphabet and mode', () => {
  for (const [lang, rows] of Object.entries(alphabet)) {
    for (const mode of ['match','listen']) {
      const state = restore(null,lang);
      const first = startRound(state[lang],rows,mode);
      solveQuestion(state[lang],mode,0);
      solveQuestion(state[lang],mode,0);
      const [saved,report] = checkpoint(state,'en');
      assert.ok(!report.practice);
      assert.equal(report.progress.completed,0);
      assert.equal(report.progress.active,true);
      const next = restore(saved,lang);
      const record = next[lang];
      const resumed = startRound(record,rows,mode);
      assert.deepEqual(resumed.round,first.round);
      assert.equal(resumed.step,1);
      assert.equal(record[mode],first.round[0].row[0]);
      assert.equal(next[lang === 'ru' ? 'en':'ru'][mode+'Round'],undefined);
      assert.equal(record[mode === 'match' ? 'listenRound':'matchRound'],undefined);
      for(let step=1;step<roundSize;step++) solveQuestion(record,mode,step);
      assert.equal(record[mode+'Round'],undefined);
      assert.equal(record[mode].length,roundSize);
      assert.equal(startRound(record,rows,mode).step,0);
    }
  }
});

test('bad quiz snapshots cannot inject markup, unknown characters, duplicate choices or indices', () => {
  const valid = {step:2, questions:['AABC','BABC','CABC','DABD','EABE']};
  const restoreRound = matchRound => restore({version:1,en:{matchRound}},'en').en.matchRound;
  assert.deepEqual(restoreRound(valid),valid);
  for (const bad of [null, {}, {step:5}, {step:-1}, {questions:[]}, {step:'0'}]) {
    const data = bad && Object.keys(bad).length ? {...valid,...bad} : bad;
    assert.equal(restoreRound(data),undefined);
  }
  for(const first of [null, 1, 'AABB', 'ZABC','ABCD', 'BABC','<svg>', 'ААВС']) {
    assert.equal(restoreRound({...valid,questions:[first,...valid.questions.slice(1)]}),undefined);
  }
});
