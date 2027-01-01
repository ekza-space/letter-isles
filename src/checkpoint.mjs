import {alphabet, modes, restore} from './lessons.mjs';
import {lessonSteps} from './course.mjs';

const labels = {
  ru: ch => 'Буква ' + ch + ' · продолжить',
  en: ch => 'Continue with ' + ch,
  zh: ch => '继续学习字母 ' + ch,
};

export function summary(state, ui) {
  let completed = 0, total = 0, active = false;
  for (const lang of Object.keys(alphabet)) {
    const record = state[lang];
    total += record.path.length;
    completed += record.path.filter(n => n === lessonSteps).length;
    // The host offers import for older card-only saves, even with no finished lesson.
    if (record.resume !== null || record.path.some(n => n > 0 && n < lessonSteps) ||
        record.matchRound || record.listenRound ||
        (!record.path.includes(lessonSteps) && modes.some(key => record[key].length))) active = true;
  }
  const {lang} = state;
  const index = state[lang].resume;
  const resume = index === null ? '' : labels[ui](alphabet[lang][index][0]);
  return {completed, total, active, resume};
}

// Snapshot and summary describe durable progress. An attempt is a one-time event
// emitted only from the final correct answer, never inferred from restored stars.
export function checkpoint(state, ui, finished = false) {
  const activity = {progress:summary(state,ui)};
  if (finished) {
    const {lang} = state;
    const {page} = state[lang];
    const lesson = lang === 'ru' ? 'ru-' + String(page + 1).padStart(2,'0')
      : 'en-' + alphabet.en[page][0].toLowerCase();
    activity.practice = {attemptId:crypto.randomUUID(), lesson, correct:lessonSteps};
  }
  // A consistent order for stars avoids a redundant cloud revision on re-entry.
  return [restore(state, ui),activity];
}
