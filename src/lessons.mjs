import {restoreCourse} from './course.mjs';
export const modes = ['book', 'match', 'listen'];
export const alphabet = {
  ru: [
    ['А','арбуз','watermelon','а'], ['Б','бабочка','butterfly','бэ'],
    ['В','вишня','cherries','вэ'], ['Г','гриб','mushroom','гэ'],
    ['Д','дом','house','дэ'], ['Е','енот','raccoon','е'], ['Ё','ёж','hedgehog','ё'],
    ['Ж','жук','beetle','жэ'], ['З','зонт','umbrella','зэ'], ['И','иглу','igloo','и'],
    ['Й','йогурт','yogurt','и краткое'], ['К','кот','cat','ка'], ['Л','луна','moon','эль'],
    ['М','мяч','ball','эм'], ['Н','нос','nose','эн'], ['О','облако','cloud','о'],
    ['П','панда','panda','пэ'], ['Р','рыба','fish','эр'], ['С','солнце','sun','эс'],
    ['Т','тигр','tiger','тэ'], ['У','утка','duck','у'], ['Ф','флаг','flag','эф'],
    ['Х','хлеб','bread','ха'], ['Ц','цветок','flower','цэ'], ['Ч','часы','clock','че'],
    ['Ш','шар','balloon','ша'], ['Щ','щётка','brush','ща'], ['Ъ','съёмка','camera','твёрдый знак'],
    ['Ы','сыр','cheese','ы'], ['Ь','конь','horse','мягкий знак'], ['Э','эскимо','icepop','э'],
    ['Ю','юла','top','ю'], ['Я','яблоко','apple','я'],
  ],
  en: [
    ['A','apple','apple','ay'], ['B','ball','ball','bee'], ['C','cat','cat','see'],
    ['D','duck','duck','dee'], ['E','egg','egg','ee'], ['F','fish','fish','eff'],
    ['G','grapes','grapes','gee'], ['H','house','house','aitch'], ['I','igloo','igloo','eye'],
    ['J','jellyfish','jellyfish','jay'], ['K','kite','kite','kay'], ['L','lemon','lemon','ell'],
    ['M','moon','moon','em'], ['N','nose','nose','en'], ['O','orange','orange','oh'],
    ['P','panda','panda','pee'], ['Q','queen','queen','cue'], ['R','rainbow','rainbow','ar'],
    ['S','sun','sun','ess'], ['T','tiger','tiger','tee'], ['U','umbrella','umbrella','you'],
    ['V','violin','violin','vee'], ['W','watermelon','watermelon','double you'],
    ['X','xylophone','xylophone','ex'], ['Y','yogurt','yogurt','why'], ['Z','zebra','zebra','zee'],
  ],
};

export const roundSize = 5;
export function restore(saved, language) {
  const valid = saved?.version === 1;
  const state = {
    version: 1, sound: !valid || saved.sound !== false,
    lang: (valid && alphabetHas(saved.lang)) ? saved.lang : (language === 'ru' ? 'ru' : 'en'),
  };
  for (const [lang, letters] of Object.entries(alphabet)) {
    const current = valid && saved[lang];
    const record = state[lang] = { ...restoreCourse(current, letters.length), page: letters[current?.page] && Number.isInteger(current.page) ? current.page : 0 };
    for (const key of ['matchRound','listenRound']) {
      const round = current?.[key];
      if (validRound(round,letters)) record[key] = {step:round.step, questions:[...round.questions]};
    }
    for (const key of modes) {
      record[key] = letters.map(([ch]) => ch)
        .filter(ch => typeof current?.[key] === 'string' && current[key].includes(ch)).join('');
    }
  }
  return state;
}
function alphabetHas(lang) { return lang === 'ru' || lang === 'en'; }

function shuffled(items, random) {
  const a = items.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Prefer unseen letters. A round never repeats a target, even at the end of a set.
export function makeRound(letters, mastered, random = Math.random) {
  const pool = shuffled(letters, random);
  const known = row => mastered.includes(row[0]);
  return [...pool.filter(row => !known(row)), ...pool.filter(known)]
    .slice(0, roundSize).map(row => {
      const wrong = shuffled(letters.filter(x => x !== row), random).slice(0, 2);
      return {row, choices: shuffled([row, ...wrong].map(x => x[0]), random)};
    });
}

// Save only alphabet characters. A quiz row comes from the bundled lesson
// material even when loading a snapshot written by a different version.
function validRound(round, letters) {
  const questions = round?.questions;
  if (!Number.isInteger(round?.step) || round.step < 0 || round.step >= roundSize ||
      !Array.isArray(questions) || questions.length !== roundSize) return false;
  const valid = new Set(letters.map(row => row[0]));
  const targets = new Set();
  for (const q of questions) {
    if (typeof q !== 'string' || q.length !== 4 || ![...q].every(ch => valid.has(ch)) ||
        new Set(q.slice(1)).size !== 3 || !q.slice(1).includes(q[0])) return false;
    targets.add(q[0]);
  }
  return targets.size === roundSize;
}

export function startRound(record, letters, mode) {
  const key = mode + 'Round';
  if (!record[key]) {
    const questions = makeRound(letters, record[mode]).map(q => q.row[0] + q.choices.join(''));
    record[key] = {step:0,questions};
  }
  const {step,questions} = record[key];
  const round = questions.map(q => ({
    row:letters.find(row => row[0] === q[0]), choices:[...q.slice(1)],
  }));
  return {step,round};
}

export function solveQuestion(record, mode, step) {
  const key = mode + 'Round';
  const round = record[key];
  if (!round || step !== round.step) return;
  award(record,mode,round.questions[step][0]);
  if (++round.step === roundSize) delete record[key];
}

export function award(record, mode, ch) {
  if (!record[mode].includes(ch)) record[mode] += ch;
}
export function splitWord([ch, word]) {
  const i = word.toUpperCase().indexOf(ch);
  return [word.slice(0, i), word[i], word.slice(i + 1)];
}
