import {test} from 'node:test';
import assert from 'node:assert/strict';
import {lessonSteps, markStep, recommended} from '../src/course.mjs';
import {restore} from '../src/lessons.mjs';

test('migrates card stars but never grants lesson credit for flipping pages', () => {
  const prior = {version:1,lang:'ru',ru:{page:6,book:'Ё',match:'Б',listen:'Ь'}};
  const {ru,en} = restore(prior,'en');
  assert.equal(ru.book,'Ё');
  assert.equal(ru.match,'Б');
  assert.equal(ru.listen,'Ь');
  assert.equal(recommended(ru),6);
  assert.equal(ru.path.reduce((a,b)=>a+b),0);
  assert.equal(en.path.length,26);
  assert.equal(ru.path.length,33);
});

test('each letter can be resumed independently, and practice never removes credit', () => {
  const state = restore(null,'en');
  state.ru.page=6;
  markStep(state.ru,4);
  assert.equal(state.ru.path[6],0);
  markStep(state.ru,1);
  state.ru.page=3;
  markStep(state.ru,1);
  const {ru,en} = restore(JSON.parse(JSON.stringify(state)), 'en');
  assert.equal(recommended(ru),3);
  assert.equal(en.path[3],0);
  for(let n=2; n<=lessonSteps; n++) markStep(ru,n);
  assert.equal(recommended(ru),6);
  markStep(ru,1);
  assert.equal(ru.path[3],lessonSteps);
  ru.page=6;
  for(let n=2; n<=lessonSteps; n++) markStep(ru,n);
  assert.equal(recommended(ru),7);
  ru.path.fill(lessonSteps);
  assert.equal(recommended(ru),6);
});

test('broken step and resume fields cannot select a missing card', () => {
  const s = restore({version:1,ru:{path:[5,-1,'1',2,1.8],resume:100}}, 'ru');
  assert.deepEqual(s.ru.path.slice(0,5),[0,0,0,2,0]);
  assert.equal(s.ru.resume,null);
});
