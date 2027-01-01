import {lessonSteps} from './course.mjs';
import {alphabet, splitWord} from './lessons.mjs';

function shuffle(pool, random) {
  const values = [...pool];
  for (let i = values.length - 1; i > 0; --i) {
    const j = Math.floor(random() * (i + 1));
    [values[i], values[j]] = [values[j], values[i]];
  }
  return values;
}

export const stepCount = lessonSteps;

export function focusTasks(lang, index, random = Math.random) {
  const rows = alphabet[lang], row = rows[index];
  const [ch, word] = row;
  const [prefix, letter, suffix] = splitWord(row);
  const others = rows.filter(r => r !== row);
  const letters = () => {
    const choices = [row, ...shuffle(others, random).slice(0, 2)];
    return shuffle(choices, random).map(r => r[0].toLowerCase());
  };

  // "Contains" works even for ъ, ы, ь. Eliminate all distractors with the
  // target anywhere in the word, not just at its beginning.
  const wrong = shuffle(others.filter(r => !r[1].includes(letter)), random).slice(0, 2);
  const pictures = shuffle([row, ...wrong], random);
  const tiles = shuffle(word, random);
  if (tiles.join('') === word) tiles.push(tiles.shift());
  return [
    {kind:'pair', choices:letters(), answers:[ch.toLowerCase()]},
    {kind:'find', choices:pictures.map(r => r[1]), pictures:pictures.map(r => r[2]), answers:[word]},
    {kind:'gap', choices:letters(), answers:[letter], prefix, suffix},
    {kind:'spell', choices:tiles, answers:[...word]},
  ];
}

// Match the value but consume the slot. Identical tiles are interchangeable,
// and no slot can be counted twice, including after a double tap.
export function tryTile(task, used, slot) {
  if (!Number.isInteger(slot) || slot < 0 || slot >= task.choices.length ||
      used.includes(slot) || used.length >= task.answers.length ||
      task.choices[slot] !== task.answers[used.length]) return used;
  return [...used, slot];
}
