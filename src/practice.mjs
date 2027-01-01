import {alphabet} from './lessons.mjs';
import {picture} from './pictures.mjs';
import {icon} from './sea.mjs';
import {focusTasks, stepCount, tryTile} from './focus-tasks.mjs';

export {stepCount};

const instructions = {
  ru: {
    pair:'Найди маленькую букву', find:'В каком слове есть эта буква?',
    gap:'Какая буква пропала?', spell:'Собери слово по буквам',
    back:'К буквам', speak:'Послушать', hint:'Подсказка', retry:'Попробуй ещё!',
    good:'Верно!', next:'Дальше', done:'Готово', learned:'Получилось!',
  },
  en: {
    pair:'Find the lowercase letter', find:'Which word has this letter?',
    gap:'Which letter is missing?', spell:'Build the word',
    back:'Letters', speak:'Listen', hint:'Hint', retry:'Try again!',
    good:'Well done!', next:'Next', done:'Finish', learned:'You did it!',
  },
  zh: {
    pair:'找到对应的小写字母', find:'哪个单词里有这个字母？',
    gap:'缺了哪个字母？', spell:'按顺序拼出单词',
    back:'字母表', speak:'听一听', hint:'提示', retry:'再试试！',
    good:'答对了！', next:'下一步', done:'完成', learned:'你做到了！',
  },
};

function button(action, label, content, cls = '', attrs = '') {
  return `<button type="button" class="${cls}" data-focus="${action}" aria-label="${label}" ${attrs}>${content}</button>`;
}

export function practice({root, lang, ui, index, step, speak, onStep, onDone, onBack, embedded = true}) {
  const t = Object.prototype.hasOwnProperty.call(instructions, ui) ? instructions[ui] : instructions.en;
  const row = alphabet[lang][index], [ch, word, art] = row;
  const tasks = focusTasks(lang, index);
  let current = Number.isInteger(step) && step >= 0 && step < stepCount ? step : 0;
  let used = [], missed = -1, clue = false;
  const task = () => tasks[current];
  const solved = () => used.length === task().answers.length;

  function prompt() {
    const {kind, prefix, suffix, answers} = task();
    const tile = `<div class="focus-image">${picture(art)}</div>`;
    if (kind === 'pair' || kind === 'find') {
      const lower = kind === 'find' || clue || solved() ? ch.toLowerCase() : '?';
      return `${kind === 'pair' ? tile : ''}<div class="focus-pair">${ch}<b>${lower}</b></div>`;
    }
    if (kind === 'gap') {
      return `${tile}<div class="focus-gap">${prefix}<b>${clue || solved() ? answers[0] : '?'}</b>${suffix}</div>`;
    }
    return `${tile}<div class="focus-slots">${answers.map((value, i) => {
      const state = i < used.length ? 'filled' : i === used.length ? 'pending' : 'waiting';
      return `<span class="focus-${state}">${value}</span>`;
    }).join('')}</div>`;
  }

  function options() {
    const {answers, choices, pictures, kind} = task();
    const next = answers[used.length];
    return choices.map((value, i) => {
      const picked = used.includes(i);
      const show = clue && next === value;
      const cls = picked ? 'focus-hit' : show ? 'focus-clue' : missed === i ? 'focus-miss' : '';
      const image = pictures ? picture(pictures[i]) : '';
      const label = kind === 'find' ? `<span>${value}</span>` : value;
      return button('choice', value, image + label, cls,
        `data-key="${value}" data-slot="${i}" ${picked || solved() ? 'disabled' : ''}`);
    }).join('');
  }

  function render(focus) {
    const {kind} = task();
    const done = solved(), final = done && current === stepCount - 1;
    const total = current + Number(done);
    const stars = tasks.map((_, i) => `<span class="${i < total ? 'focus-gold' : ''}">${icon('star', 25)}</span>`).join('');
    const reward = final ? t.learned : t.good;
    const action = final ? t.done : t.next;
    const feedback = done
      ? `<strong>${icon('check')}${reward}</strong>` + button(final ? 'done' : 'next', action, action + icon('next',20), 'pill primary')
      : `<span>${missed >= 0 ? t.retry : ''}</span>` + button('hint', t.hint, icon('hint',20) + t.hint, 'pill focus-hint');
    root.innerHTML = `<section class="focus-school" data-step="${current}" data-task="${kind}">
      <header class="${embedded ? 'embedded' : ''}">
        ${button('back', t.back, icon('back', 19) + t.back, 'pill')}
        <div class="focus-stars" role="progressbar" aria-label="${ch} · ${total} / ${stepCount}" aria-valuenow="${total}" aria-valuemin="0" aria-valuemax="${stepCount}">${stars}</div>
        ${button('speak', t.speak, icon('volume', 23), 'circle play')}
      </header>
      <div class="focus-body"><div class="focus-card">
        <h2>${t[kind]}</h2>
        <div class="focus-prompt" lang="${lang}">${prompt()}</div>
        <div class="focus-options" lang="${lang}">${options()}</div>
        <div class="focus-feedback" role="status">${feedback}</div>
        <span class="voice-notice" role="status"></span>
      </div></div>
    </section>`;
    if (focus) root.querySelector(focus)?.focus({preventScroll:true});
  }

  function pick(slot, keyboard) {
    if (solved() || used.includes(slot) || slot >= task().choices.length) return;
    const result = tryTile(task(), used, slot);
    if (result === used) {
      clue ||= missed >= 0;
      missed = slot;
    } else {
      used = result;
      clue = false;
      missed = -1;
      if (solved()) onStep(current + 1);
    }
    const selector = solved() ? '.focus-feedback button' :
      missed >= 0 ? `[data-slot="${slot}"]` : '[data-slot]:enabled';
    render(keyboard && selector);
  }

  function click(event) {
    const el = event.target.closest('button[data-focus]');
    if (!el || el.disabled) return;
    event.stopPropagation();
    const keyboard = event.detail === 0;
    switch (el.dataset.focus) {
      case 'back': return onBack();
      case 'speak': return speak(row);
      case 'choice': return pick(Number(el.dataset.slot), keyboard);
      case 'hint':
        clue = true;
        missed = -1;
        render(keyboard && '.focus-clue');
        return;
      case 'done': return onDone();
      case 'next':
        current++;
        used = [];
        missed = -1;
        clue = false;
        render(keyboard && '[data-slot]');
    }
  }

  function keydown(event) {
    if (event.altKey || event.metaKey || event.ctrlKey || event.repeat || event.defaultPrevented) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      onBack();
    } else if (task().kind !== 'spell' && /^[123]$/.test(event.key)) {
      pick(Number(event.key) - 1, true);
    } else if (task().kind === 'spell') {
      const slot = task().choices.findIndex((value, i) => value === event.key.toLowerCase() && !used.includes(i));
      if (slot >= 0) pick(slot, true);
    }
  }

  render();
  root.addEventListener('click', click);
  document.addEventListener('keydown', keydown);
  return () => {
    root.removeEventListener('click', click);
    document.removeEventListener('keydown', keydown);
  };
}
