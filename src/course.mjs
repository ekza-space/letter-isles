// A card view earns a book star. Only solving all the tasks finishes its lesson.
export const lessonSteps = 4;
export function restoreCourse(saved, size) {
  const path = Array.from({length:size}, (_,i) => {
    const n = saved?.path?.[i];
    return Number.isInteger(n) && n >= 0 && n <= lessonSteps ? n : 0;
  });
  const resume = Number.isInteger(saved?.resume) && path[saved.resume] < lessonSteps
    ? saved.resume : null;
  return {path, resume};
}

export function recommended(record) {
  const {path, page, resume} = record;
  if (resume !== null && path[resume] < lessonSteps) return resume;
  for (let i=0; i<path.length; i++) {
    const index = (i + page) % path.length;
    if (path[index] < lessonSteps) return index;
  }
  return page;
}

export function markStep(record, step) {
  const {page, path} = record;
  if (!Number.isInteger(step) || step < 1 || step > lessonSteps || step > path[page] + 1) return;
  path[page] = Math.max(path[page],step);
  if (path[page] === lessonSteps) {
    record.resume = path.findIndex(n => n > 0 && n < lessonSteps);
    if (record.resume < 0) record.resume = null;
  } else record.resume = page;
}
