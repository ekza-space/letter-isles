import {connectGame} from '@ekza/space-game-sdk/frame';
import {alphabet, modes, restore, startRound, solveQuestion, award, splitWord} from './lessons.mjs';
import {lessonSteps, markStep, recommended} from './course.mjs';
import {checkpoint} from './checkpoint.mjs';
import {practice} from './practice.mjs';
import {kitten} from './kitten.mjs';
import {island} from './islands.mjs';
import {picture} from './pictures.mjs';
import {icon, sea} from './sea.mjs';

const copy = {
  ru: {
    title: 'Острова букв', book: 'Учим буквы', course:'Учим', continue:'Продолжить', practice:'Тренировка', learned:'Пройдено букв', alphabet:'Алфавит', match: 'Найди пару', listen: 'Слова',
    invite: 'Куда поплывём?', map: 'Карта', exit: 'Выйти', sound: 'Звук', voice: 'Послушать',
    matchTask: 'Где маленькая буква?', listenTask: 'Какая буква спряталась?',
    hint: 'Подсказка', again: 'Попробуй ещё!', correct: 'Верно!', next: 'Дальше', finish: 'Готово',
    repeat: 'Ещё раз', victory: 'Отличная работа!', progress: 'Собрано звёзд', prev: 'Назад',
    noVoice: 'Голос недоступен. Нажми на лампочку.', read: 'Голос недоступен на устройстве',
    letter: 'Буква', choose: 'Выбери букву', round: 'Задание',
  },
  en: {
    title: 'Letter Isles', book: 'Alphabet', course:'Learn', continue:'Continue', practice:'Practice', learned:'Letters completed', alphabet:'Alphabet', match: 'Match pairs', listen: 'Word hunt',
    invite: 'Where to next?', map: 'Map', exit: 'Exit', sound: 'Sound', voice: 'Listen',
    matchTask: 'Find the little letter', listenTask: 'Which letter is missing?',
    hint: 'Hint', again: 'Try again!', correct: 'Well done!', next: 'Next', finish: 'Finish',
    repeat: 'Play again', victory: 'Great work!', progress: 'Stars collected', prev: 'Previous',
    noVoice: 'No voice available. Tap the light bulb.', read: 'No voice on this device',
    letter: 'Letter', choose: 'Choose a letter', round: 'Question',
  },
  zh: {
    title: '字母群岛', book: '学字母', course:'学习', continue:'继续', practice:'练习', learned:'已学字母', alphabet:'字母表',
    match: '大小写配对', listen: '单词游戏', invite: '去哪里？', map:'地图', exit:'退出', sound:'声音', voice:'听一听',
    matchTask:'哪个是小写字母？', listenTask:'缺了哪个字母？', hint:'提示', again:'再试试！', correct:'答对了！',
    next:'下一步', finish:'完成', repeat:'再玩一次', victory:'太棒了！', progress:'收集的星星', prev:'上一步',
    noVoice:'没有语音，请点灯泡。', read:'此设备没有对应的语音', letter:'字母', choose:'选一个字母', round:'题目',
  },
};

function button(action, label, content, cls = '', attrs = '') {
  return `<button type="button" class="${cls}" data-do="${action}" aria-label="${label}" ${attrs}>${content}</button>`;
}
const stars = n => Array.from({length: n},()=>icon('star', 32)).join('');
const logo = title => `<h1 aria-label="${title}">${[...title].map((ch,i) =>
  `<span aria-hidden="true" style="--tilt:${[-7,4,-3,6,-5,2][i%6]}deg">${ch === ' ' ? '&nbsp;' : ch}</span>`).join('')}</h1>`;

function narration() {
  const synth = window.speechSynthesis;
  let active;
  function stop() {
    if (!active) return;
    active = null;
    synth.cancel();
  }
  function say([,word,,name], lang, missing) {
    stop();
    try {
      const voices = synth.getVoices().filter(v => v.localService && v.lang.toLowerCase().split(/[-_]/)[0] === lang);
      const preferred = lang === 'ru' ? 'ru-RU' : 'en-US';
      const voice = voices.find(v => v.lang === preferred) ?? voices[0];
      if (!voice) return missing();
      const phrase = lang === 'ru' ? `Буква ${name}. ${word}.` : `${name}. ${word}.`;
      const utterance = new SpeechSynthesisUtterance(phrase);
      utterance.voice = voice;
      utterance.lang = voice.lang;
      utterance.rate = 0.84;
      utterance.onerror = () => { if (active === utterance) missing(); };
      utterance.onend = () => { if (active === utterance) active = null; };
      active = utterance;
      synth.speak(utterance);
    } catch { missing(); }
  }
  // Request the device list early. Some browsers populate it asynchronously.
  try { synth?.getVoices(); } catch { /* Visual clues are always available. */ }
  return {say, stop};
}

export function start({context, saved, save, exit, embedded}) {
  const root = document.getElementById('game');
  const state = restore(saved, context.language);
  const voice = narration();
  let mode = 'map', round = [], step = 0, solved = false, hint = false, missed = '';
  let audio;
  const book = () => alphabet[state.lang];
  const record = () => state[state.lang];
  // The host chooses the interface. The child chooses what to study.
  const ui = context.language === 'ru' || context.language === 'zh' ? context.language : 'en';
  const text = () => copy[ui];
  const persist = (finished = false) => save(...checkpoint(state, ui, finished));
  let disposeLesson;
  function stopLesson() {
    disposeLesson?.();
    disposeLesson = null;
    voice.stop();
  }
  const target = () => mode === 'book' ? book()[record().page] : round[step]?.row;
  const question = () => (mode === 'match' || mode === 'listen') && step < round.length;

  function pop(success) {
    if (!state.sound) return;
    try {
      audio ??= new AudioContext();
      if (audio.state === 'suspended') void audio.resume().catch(()=>{});
      const osc = audio.createOscillator(), gain = audio.createGain(), now = audio.currentTime;
      osc.frequency.setValueAtTime(success ? 440 : 280, now);
      osc.frequency.exponentialRampToValueAtTime(success ? 960 : 380, now + .12);
      gain.gain.setValueAtTime(.055, now);
      gain.gain.exponentialRampToValueAtTime(.001, now + .18);
      osc.connect(gain).connect(audio.destination);
      osc.start(); osc.stop(now + .19);
    } catch { /* Sound is optional. */ }
  }

  function say(explicit = false) {
    const row = target();
    if (!row || !state.sound) return;
    voice.say(row, state.lang, () => {
      if (!explicit) return;
      const notice = root.querySelector('.voice-notice');
      if (notice) notice.textContent = question() && !solved ? text().noVoice : text().read;
    });
  }
  function header() {
    const t = text(), onMap = mode === 'map';
    const count = modes.reduce((total,k) => total + record()[k].length, 0);
    const progress = `<div class="total" aria-label="${t.progress}">${icon('star',29)}${count}<small>/ ${book().length * 3}</small></div>`;
    const sw = `<div class="langs" role="group" aria-label="${t.alphabet}">${['ru','en'].map(lang =>
      button(lang, lang==='ru'?'Русский':'English',lang==='ru'?'А–Я':'A–Z','',
        `aria-pressed="${state.lang === lang}" lang="${lang}"`)).join('')}</div>`;
    return `<header class="${embedded ? 'embedded' : ''}">
      ${onMap ? progress : button('map',t.map,icon('back') + t.map,'pill')}
      <div class="right-tools">
        ${onMap || mode==='book' ? sw : progress}
        ${button('toggle',t.sound,icon(state.sound?'volume':'muted'),'circle',`aria-pressed="${state.sound}"`)}
      </div>
    </header>`;
  }

  function map() {
    const t = text();
    const next = recommended(record());
    const ch = book()[next][0];
    const label = (record().resume !== null ? t.continue : record().path[next] === lessonSteps ? t.repeat : t.course) + ' ' + ch + ch.toLowerCase();
    return `<div class="map">
      ${logo(t.title)}
      <div class="isles">
        <svg class="route" viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true">
          <path class="wide" d="M430 440Q-35 407 157 217T500 125Q800 10 851 221T543 441"/>
          <path class="tall" d="M227 409Q-15 225 210 96T766 90Q1041 213 773 310T250 420"/>
        </svg>
        ${modes.map(key => button(key,t[key],
          `<span class="art">${island(key)}</span>
           <span class="sign">${t[key]} ${icon('next',20)}</span>
           <span class="earned">${icon('star',20)} ${record()[key].length} / ${book().length}</span>`,
          'destination '+key)).join('')}
        <div class="mascot">${kitten()}${button('resume',label,label + icon('next',20),'speech study-link')}</div>
      </div>
    </div>`;
  }
  function word(row, masked) {
    const [before,letter,after] = splitWord(row);
    return `<strong lang="${state.lang}" class="word">${before}<b>${masked ? '?' : letter}</b>${after}</strong>`;
  }
  function playVoice() {
    return button('say',text().voice,icon('volume',24),'circle play');
  }
  function library() {
    const t = text(), row = target(), [ch,,pic] = row;
    const completed = record().path.filter(n => n===lessonSteps).length;
    const progress = record().path[record().page];
    const action = progress === lessonSteps ? t.repeat : progress ? t.continue : t.practice;
    const label = action + ' ' + ch + ch.toLowerCase();
    return `<div class="lesson library">
      <section class="page">
        <div class="letter">${ch}<small>${ch.toLowerCase()}</small></div>
        <div class="picture">${picture(pic)}</div>
        <div class="wordline">${word(row,false)}${playVoice()}</div>
        <div class="paging">${button('prev',t.prev,icon('next'),'circle reverse')}
          ${button('practice',label,label + icon('next',18),'pill primary drill')}
          ${button('next',t.next,icon('next'),'circle')}</div>
        <span class="voice-notice" role="status"></span>
      </section>
      <section class="alphabet"><h2>${t.choose}</h2>
      <div class="course-progress"><label for="course-meter">${t.learned} · ${completed} / ${book().length}</label>
        <progress id="course-meter" max="${book().length}" value="${completed}"></progress>
      </div>
      <div class="grid" lang="${state.lang}">
      ${book().map(([letter],i) => button('page',letter, letter + (record().path[i] === lessonSteps ? icon('star',18) : record().path[i] ? '<i></i>' : ''),
        (record().book.includes(letter) ? 'seen ' : '') + (letter === ch ? 'selected' : ''),
        `data-key="${i}" aria-pressed="${letter === ch}"`)).join('')}
      </div></section>
    </div>`;
  }
  function quiz() {
    const t = text(), match = mode === 'match';
    if (!question()) return `<section class="victory">
      <div class="trophy">${kitten()}</div>
      <h2>${t.victory}</h2><div class="prizes">${stars(round.length)}</div>
      <div class="collect">${round.map(({row}) => `<span>${row[0]}${row[0].toLowerCase()}</span>`).join('')}</div>
      <div class="again">${button('map',t.map,icon('back')+t.map,'pill')}${button('again',t.repeat,icon('retry')+t.repeat,'pill primary')}</div>
    </section>`;
    const {row, choices} = round[step], [ch,,pic] = row;
    const show = solved || hint;
    return `<section class="quiz">
      <div class="steps" aria-label="${t.round} ${step+1} / ${round.length}">${round.map((_,i) => `<span class="${i < step || i === step && solved ? 'filled' : ''}">${icon('star',27)}</span>`).join('')}</div>
      <h2>${match ? t.matchTask : t.listenTask}</h2>
      <div class="challenge ${match ? 'pairs' : ''}">
        <div class="picture">${picture(pic)}</div>
        <div class="prompt">${match ? `<div class="letter">${ch}<small>${show ? ch.toLowerCase() : '?'}</small></div>` : ''}
          <div class="wordline">${word(row, !show)}${playVoice()}</div></div>
      </div>
      <div class="choices">${choices.map(letter => {
        const label = match ? letter.toLowerCase() : letter;
        const feedback = letter === missed ? 'miss' : show && letter===ch ? (solved?'win':'clue') : '';
        return button('answer',label,label,feedback,`data-key="${letter}" ${solved?'disabled':''}`);
      }).join('')}</div>
      <div class="feedback" aria-live="polite">
        ${solved ? `<b>${icon('check')}${t.correct}</b>`+button('advance',step+1 === round.length?t.finish:t.next,
          (step+1 === round.length?t.finish:t.next)+icon('next',19),'pill primary') :
          `<span>${missed ? t.again : ''}</span>` + button('hint',t.hint,icon('hint',20)+t.hint,'pill hint')}
      </div>
      <span class="voice-notice" role="status"></span>
    </section>`;
  }

  root.innerHTML = sea() + '<div id="view"></div>';
  const view = document.getElementById('view');
  function render(focus) {
    document.documentElement.lang = ui;
    root.className = mode === 'map' ? 'home' : 'learning';
    view.innerHTML = header() + (mode==='map' ? map() :
      `<div class="desk">${mode==='book' ? library() : quiz()}</div>`);
    if (focus) view.querySelector(focus)?.focus({preventScroll:true});
  }
  function select(index) {
    record().page = (index + book().length) % book().length;
    award(record(),'book',target()[0]);
  }
  function page(index) {
    select(index);
    persist();
  }
  function train(index) {
    mode = 'book';
    select(index);
    const active = record();
    const seen = active.path[index];
    mode = 'practice';
    const returnToBook = (next) => {
      stopLesson();
      mode = 'book';
      if (next) page(recommended(active));
      render('[data-do="practice"]');
    };
    if (seen < lessonSteps) active.resume = index;
    persist();
    root.className = 'learning';
    disposeLesson = practice({
      root:view, lang:state.lang, ui, embedded, index, step:seen === lessonSteps ? 0 : seen,
      speak(row) {
        if (!state.sound) { state.sound = true; persist(); }
        voice.say(row,state.lang, () => {
          const notice = view.querySelector('.voice-notice');
          if (notice) notice.textContent = text().read;
        });
      },
      onStep(n) {
        markStep(active,n);
        persist(n === lessonSteps);
        pop(true);
      },
      onDone: () => returnToBook(true),
      onBack: () => returnToBook(false),
    });
  }
  function clearQuestion() { solved = false; missed = ''; hint = false; }
  function act(action, key, keyboard) {
    const focus = keyboard ? '[data-do="'+action+'"]'+(key!==undefined?'[data-key="'+key+'"]':'') : null;

    if (action === 'say') {
      if (!state.sound) { state.sound = true; persist(); render(focus); }
      say(true);
      return;
    }
    voice.stop();
    if (action === 'toggle') {
      state.sound = !state.sound;
      persist(); render(focus);
      if (state.sound) { if (target() && mode !== 'map') say(true); else pop(false); }
      return;
    }
    if (action === 'ru' || action === 'en') {
      state.lang = action;
      if (mode === 'book') page(record().page); else persist();
      pop(false); render(focus); return;
    }
    if (action === 'resume' || action === 'practice') {
      train(action === 'resume' ? recommended(record()) : record().page);
      return;
    }
    if (action === 'map') {
      const last = mode;
      mode = 'map'; round = []; render(keyboard && '[data-do="'+last+'"]'); return;
    }
    if (modes.includes(action) || action === 'again') {
      if (action !== 'again') mode = action;
      step = 0; clearQuestion();
      if (mode === 'book') page(record().page);
      else {
        ({step,round} = startRound(record(),book(),mode));
        persist();
      }
      render(keyboard && (mode==='book' ? '.selected' : '.choices button'));
      say(); return;
    }
    if (mode === 'book') {
      page(action === 'page' ? Number(key) : record().page + (action === 'next' ? 1 : -1));
      render(focus); say(); return;
    }
    if (!question()) return;
    if (action === 'advance' && solved) {
      step++; clearQuestion();
      render(keyboard && (question() ? '.choices button' : '[data-do="again"]'));
      if (question()) say(); else pop(true);
    } else if (action === 'hint') {
      hint = true; render(focus); say();
    } else if (action === 'answer' && !solved) {
      if (key === target()[0]) {
        solved = true; missed = ''; solveQuestion(record(),mode,step); persist();
        pop(true); render(keyboard && '[data-do="advance"]');
      } else {
        hint = hint || Boolean(missed); missed = key; render(focus); say();
      }
    }
  }
  const click = event => {
    const el = event.target.closest('button');
    if (el?.dataset.do && !el.disabled) act(el.dataset.do, el.dataset.key, event.detail === 0);
  };
  const keydown = event => {
    if (mode === 'practice' || event.defaultPrevented || event.altKey || event.metaKey || event.ctrlKey || event.repeat) return;
    if (event.key === 'Escape') {
      if (mode !== 'map') act('map',undefined,true);
      else if (embedded) exit();
    }
    if (mode === 'book' && ['ArrowLeft','ArrowRight'].includes(event.key)) {
      event.preventDefault(); act(event.key==='ArrowLeft'?'prev':'next',undefined,true);
    }
    if (question() && !solved && /^[123]$/.test(event.key))
      act('answer',round[step].choices[Number(event.key)-1],true);
  };
  const pause = () => { if (document.hidden) voice.stop(); };
  root.addEventListener('click',click);
  document.addEventListener('keydown',keydown);
  document.addEventListener('visibilitychange',pause);
  render();
  if (embedded) persist();
  return () => {
    stopLesson();
    void audio?.close().catch(()=>{});
    root.removeEventListener('click',click);
    document.removeEventListener('keydown',keydown);
    document.removeEventListener('visibilitychange',pause);
    root.replaceChildren();
  };
}

connectGame(start, {id:'letter-isles'});
