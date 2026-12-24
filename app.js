const TEXTS = {
  en: {
    title: 'CSS practice: move the boxes', language: 'العربية', levels: 'Exercises',
    write: 'Write your CSS', goal: 'Move the red boxes onto the dashed ones.',
    next: 'Next exercise', hint: 'Show the answer', reset: 'Start again',
    solved: 'Correct! The boxes match.', finished: 'You finished all the exercises. Well done!',
    unknown: 'Not used in these exercises: '
  },
  ar: {
    title: 'تدرّب على CSS: حرّك الصناديق', language: 'English', levels: 'التمارين',
    write: 'اكتب CSS هنا', goal: 'انقل الصناديق الحمراء فوق الصناديق المتقطعة.',
    next: 'التمرين التالي', hint: 'أظهر الحل', reset: 'ابدأ من جديد',
    solved: 'صحيح! الصناديق متطابقة.', finished: 'أنهيت كل التمارين. أحسنت!',
    unknown: 'غير مستعملة في هذه التمارين: '
  }
};

// Only layout properties are allowed, so students cannot break the page itself.
const ALLOWED = ['display', 'justify-content', 'align-items', 'align-content', 'flex-direction', 'flex-wrap', 'flex-flow',
  'gap', 'row-gap', 'column-gap', 'grid-template-columns', 'grid-template-rows', 'justify-items', 'place-items', 'place-content'];

const $ = (id) => document.getElementById(id);

function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}
function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch { /* Progress is just not remembered. */ }
}

let language = load('css-practice-language', 'en') === 'ar' ? 'ar' : 'en';
const done = new Set(load('css-practice-done', []));
let level = 0;

// Turn "display: flex; gap: 20px" into style on the board. Returns names that are not allowed.
function applyCss(board, css) {
  board.removeAttribute('style');
  const refused = [];
  for (const line of css.split(';')) {
    const [name, ...rest] = line.split(':');
    const property = name.trim().toLowerCase();
    if (rest.length === 0 || property === '') continue; // Not finished typing yet.
    if (ALLOWED.includes(property)) board.style.setProperty(property, rest.join(':').trim());
    else refused.push(property);
  }
  return refused;
}

// Correct means every box is in the same place as its dashed box. Any CSS that does this is accepted.
function boxesMatch() {
  const goal = [...$('target').children];
  return [...$('board').children].every((box, i) => {
    const a = box.getBoundingClientRect();
    const b = goal[i].getBoundingClientRect();
    return ['left', 'top', 'width', 'height'].every((side) => Math.abs(a[side] - b[side]) < 1.5);
  });
}

function check() {
  const refused = applyCss($('board'), $('code').value);
  const solved = boxesMatch();
  $('board').classList.toggle('solved', solved);
  if (solved && !done.has(level)) {
    done.add(level);
    save('css-practice-done', [...done]);
    showLevels();
  }
  const t = TEXTS[language];
  if (solved) $('message').textContent = done.size === LEVELS.length ? t.finished : t.solved;
  else $('message').textContent = refused.length > 0 ? t.unknown + refused.join(', ') : '';
  $('next').disabled = !solved || level === LEVELS.length - 1;
}

function showLevels() {
  $('levels').setAttribute('aria-label', TEXTS[language].levels);
  $('levels').replaceChildren(...LEVELS.map((_, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = i + 1;
    button.classList.toggle('done', done.has(i));
    if (i === level) button.setAttribute('aria-current', 'step');
    button.addEventListener('click', () => openLevel(i));
    return button;
  }));
}

function showTexts() {
  const t = TEXTS[language];
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.title = t.title;
  document.querySelectorAll('[data-text]').forEach((element) => { element.textContent = t[element.dataset.text]; });
  $('language').textContent = t.language;
  $('language').lang = language === 'ar' ? 'en' : 'ar';
  const [title, task] = LEVELS[level][language];
  $('task-title').textContent = title;
  $('task').innerHTML = task; // Safe: the text comes from levels.js.
}

function fillBoard(board, { boxes, size }) {
  board.classList.toggle('wide', size === 'wide');
  board.classList.toggle('stretch', size === 'stretch');
  board.replaceChildren(...Array.from({ length: boxes }, (_, i) => {
    const box = document.createElement('div');
    box.className = 'box';
    if (board.id === 'board') box.textContent = i + 1;
    return box;
  }));
}

function openLevel(number) {
  level = number;
  const current = LEVELS[level];
  fillBoard($('board'), current);
  fillBoard($('target'), current);
  applyCss($('target'), current.answer);
  $('code').value = current.start;
  showLevels();
  showTexts();
  check();
}

$('code').addEventListener('input', check);
$('next').addEventListener('click', () => { openLevel(level + 1); $('code').focus(); });
$('reset').addEventListener('click', () => { openLevel(level); $('code').focus(); });
$('hint').addEventListener('click', () => {
  $('code').value = LEVELS[level].answer.replaceAll('; ', ';\n');
  check();
});
$('language').addEventListener('click', () => {
  language = language === 'ar' ? 'en' : 'ar';
  save('css-practice-language', language);
  showLevels();
  showTexts();
  check();
});
window.addEventListener('resize', check);

openLevel(0);
