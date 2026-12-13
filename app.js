const $ = selector => document.querySelector(selector);
const games = [
  { id: 'parkour', name: 'Noobik Obbi: Platform Parkour!', genre: 'action', slug: 'noobik-obbi-platform-parkour', yandex: 247696,
    ru: 'Прыгай по платформам и доберись до финиша.', en: 'Jump from platform to platform to reach the finish.' },
  { id: 'bolts', name: 'Bolts and Nuts', genre: 'puzzle', slug: 'bolts-and-nuts', yandex: 263779,
    ru: 'Выкручивай винты по очереди, чтобы снять все планки.', en: 'Remove the screws in the right order to free every plank.' },
  { id: 'picture', name: 'JigPuzzle: Put Puzzle Pieces Together', genre: 'puzzle', slug: 'jigpuzzle-put-puzzle-pieces-together', yandex: 485723,
    ru: 'Собери картинку из фрагментов.', en: 'Fit the pieces together to reveal the picture.' },
  { id: 'money', name: 'Balls Bounce - Merge & Bounce!', genre: 'arcade', slug: 'balls-bounce--merge--bounce', yandex: 356320,
    ru: 'Соединяй шарики и зарабатывай на отскоках.', en: 'Merge balls and earn points with each bounce.' },
  { id: 'obby', name: 'Parkour Obby: Only Up', genre: 'action', slug: 'parkour-obby-only-up',
    ru: 'Поднимись на вершину полосы препятствий.', en: 'Climb to the top of the obstacle course.' },
  { id: 'jelly', name: 'Jelly Cubes', genre: 'puzzle', slug: 'jelly-cubes',
    ru: 'Собирай вместе желейные кубики одного цвета.', en: 'Match the jelly cubes by color.' },
  { id: 'bubble', name: 'Bubble Shooter in 2048!', genre: 'arcade', slug: 'bubble-shooter-in-2048', yandex: 472618,
    ru: 'Прицелься и соедини одинаковые шарики.', en: 'Aim carefully and combine matching bubbles.' },
  { id: 'hotel', name: 'Deconstruct Cube: Create Hotel', genre: 'puzzle', slug: 'deconstruct-cube-create-hotel',
    ru: 'Разбирай кубики и обустраивай отель.', en: 'Take apart cubes and build your hotel.' },
  { id: 'forest', name: '99 Nights in the Scary Forest!', genre: 'action', slug: '99-nights-in-the-scary-forest',
    ru: 'Собирай ресурсы и переживи ночь в лесу.', en: 'Gather supplies and survive the night in the forest.' },
  { id: 'fruits', name: 'Merge Fruits: Watermellon', genre: 'puzzle', slug: 'merge-fruits-watermellon', yandex: 271479,
    ru: 'Соединяй фрукты, пока не получишь арбуз.', en: 'Merge matching fruits until you get a watermelon.' },
  { id: 'bus', name: 'Merge Bus Sort: 2048!', genre: 'puzzle', slug: 'merge-bus-sort-2048',
    ru: 'Расставь автобусы, чтобы пассажиры уехали.', en: 'Sort the buses to get your passengers on board.' },
  { id: 'blast', name: '2048 Block Blast', genre: 'puzzle', slug: '2048-block-blast',
    ru: 'Соединяй блоки с одинаковыми числами.', en: 'Combine blocks with matching numbers.' },
  { id: 'nextbots', name: 'SMod: Sandbox in Backrooms', genre: 'action', slug: 'smod-sandbox-in-backrooms', yandex: 335063,
    ru: 'Исследуй лабиринт и устраивай погони.', en: 'Explore the maze and set up your own chases.' },
  { id: 'wood', name: 'Block Puzzle: Connect Wooden Blocks!', genre: 'puzzle', slug: 'block-puzzle-connect-wooden-blocks', yandex: 301614,
    ru: 'Выкладывай ряды из деревянных фигур.', en: 'Fill rows with wooden pieces.' },
  { id: 'cubes', name: 'Merge Cubes 2048 3D', genre: 'arcade', slug: 'merge-cubes-2048-3d', yandex: 258420,
    ru: 'Сталкивай одинаковые кубики, чтобы удвоить число.', en: 'Collide matching cubes to double their value.' },
  { id: 'toys', name: 'Sort Christmas Toys', genre: 'puzzle', slug: 'sort-christmas-toys',
    ru: 'Разложи ёлочные игрушки по ячейкам.', en: 'Sort the Christmas ornaments into compartments.' },
  { id: 'snow', name: 'Merge Balls: Christmas Puzzles!', genre: 'puzzle', slug: 'merge-balls-christmas-puzzles', yandex: 282262,
    ru: 'Собери пары праздничных шаров.', en: 'Combine matching Christmas balls.' },
  { id: 'cone', name: 'Merge Cone', genre: 'puzzle', yandex: 447180 }
];

const labels = {
  ru: {
    light: 'Включить светлую тему', dark: 'Включить тёмную тему',
    random: 'Случайная игра', genre: 'Жанры игр', all: 'Все', action: 'Экшен', puzzle: 'Головоломки',
    arcade: 'Аркады', play: 'Играть', menu: 'Меню', close: 'Закрыть',
    more: 'Показать все игры', less: 'Свернуть каталог', ads: 'Перед игрой Playgama может показать рекламу.',
    full: 'На весь экран', exitFull: 'Выйти из полноэкранного режима', open: 'Открыть в новой вкладке',
    yandex: 'Яндекс Игры'
  },
  en: {
    light: 'Switch to light mode', dark: 'Switch to dark mode',
    title: 'SoManyGames — Game Studio',
    description: 'Meet SoManyGames and play our arcade games, puzzles and adventures in your browser.',
    home: 'Home', games: 'Games', about: 'Our studio', random: 'Random game', headline: 'We make games',
    accent: 'with heart!', intro: 'We’re SoManyGames, a studio making arcade games, puzzles and adventures you can play right here.',
    choose: 'Pick a game', ourGames: 'Our games', genre: 'Game genres', all: 'All', action: 'Action',
    puzzle: 'Puzzles', arcade: 'Arcade', play: 'Play', aboutTitle: 'We’re SoManyGames',
    more: 'Show all games', less: 'Show fewer games', ads: 'Playgama may show an ad before the game.',
    story: 'We make browser games. We love it when the first move takes a single tap and the next one makes you think.',
    process: 'In Bolts and Nuts, we think about how a plank will fall when you remove a single screw. In Parkour Obby: Only Up, we tune the gaps between platforms so that landing a tricky jump makes you want to try another.',
    video: 'Studio video', up: 'Back to top', loading: 'Loading game…',
    menu: 'Menu', close: 'Close', full: 'Full screen', exitFull: 'Exit full screen', open: 'Open in new tab', yandex: 'Yandex Games'
  }
};

const copy = document.querySelectorAll('[data-text]');
const meta = $('meta[name="description"]');
labels.ru.title = document.title;
labels.ru.description = meta.content;
copy.forEach(el => { labels.ru[el.dataset.text] = el.textContent; });
const storageKey = 'somanygames-lang';
let lang = navigator.language.startsWith('ru') ? 'ru' : 'en';
try {
  const saved = localStorage.getItem(storageKey);
  if (saved === 'en' || saved === 'ru') lang = saved;
} catch { /* Storage can be disabled. */ }

let filter = 'all';
const filters = $('#filters');
const catalog = $('#catalog');
const more = $('#more');
const previewCount = 8;
// Playgama rejects iframe requests from file:// origins.
const embedded = location.protocol === 'https:' || location.protocol === 'http:';
const publicUrl = game => game.slug
  ? 'https://playgama.com/game/' + game.slug
  : 'https://yandex.ru/games/app/' + game.yandex;
let expanded = false;
const player = $('#player');
const screenArea = $('#screen');
const fullscreen = $('#fullscreen');

function updatePreview() {
  const limited = filter === 'all' && catalog.children.length > previewCount;
  more.hidden = !limited;
  more.setAttribute('aria-expanded', expanded);
  more.querySelector('span').textContent = expanded ? labels[lang].less : labels[lang].more + ' (' + games.length + ')';
  [...catalog.children].forEach((card, index) => {
    card.hidden = limited && !expanded && index >= previewCount;
  });
}

more.addEventListener('click', () => {
  expanded = !expanded;
  updatePreview();
  if (expanded) catalog.children[previewCount].focus({ preventScroll: true });
  else $('#games').scrollIntoView();
});

function renderGames() {
  for (const button of filters.children) {
    button.setAttribute('aria-pressed', button.dataset.genre === filter);
  }
  const dict = labels[lang];
  catalog.replaceChildren();
  for (const game of games) {
    if (filter !== 'all' && game.genre !== filter) continue;
    const inline = embedded && game.slug;
    const platform = game.slug ? 'Playgama' : dict.yandex;
    const card = document.createElement(inline ? 'button' : 'a');
    card.className = 'card';
    card.setAttribute('aria-label', dict.play + ' — ' + game.name + (inline ? '' : ' · ' + platform));
    card.innerHTML = `
      <span class="cover"><img src="assets/${game.id}.webp" width="640" height="424" alt="" loading="lazy"></span>
      <span class="details">
        <span class="title">${game.name}</span>
        <span class="genre">${game.slug ? dict[game.genre] : dict.yandex}</span>
        <span class="launch"><svg class="icon"><use href="${inline ? '#play' : '#external'}"/></svg></span>
      </span>`;
    if (inline) {
      card.addEventListener('click', () => play(game));
    } else {
      card.href = publicUrl(game);
      card.title = platform + ' · ' + dict.open;
      card.target = '_blank';
      card.rel = 'noopener noreferrer';
    }
    catalog.append(card);
  }
  updatePreview();
}

const themeButton = $('#theme');
const nextTheme = () => document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';

function updateThemeLabel() {
  themeButton.title = labels[lang][nextTheme()];
  themeButton.setAttribute('aria-label', themeButton.title);
}

themeButton.addEventListener('click', () => {
  themeChoice = nextTheme();
  try { localStorage.setItem(themeKey, themeChoice); } catch { /* Session only. */ }
  applyTheme();
  updateThemeLabel();
});
systemDark.addEventListener('change', () => {
  if (themeChoice) return;
  applyTheme();
  updateThemeLabel();
});

function applyLanguage() {
  const dict = labels[lang];
  updateThemeLabel();
  document.documentElement.lang = lang;
  document.title = dict.title;
  meta.content = dict.description;
  $('#language').value = lang;
  $('#language-name').textContent = lang.toUpperCase();
  copy.forEach(el => { el.textContent = dict[el.dataset.text]; });
  document.querySelectorAll('[data-label]').forEach(el => {
    el.title = dict[el.dataset.label];
    el.setAttribute('aria-label', el.title);
  });
  filters.replaceChildren();
  for (const key of ['all', 'arcade', 'puzzle', 'action']) {
    const button = document.createElement('button');
    button.dataset.genre = key;
    button.textContent = dict[key];
    button.addEventListener('click', () => {
      filter = key;
      expanded = false;
      renderGames();
    });
    filters.append(button);
  }
  renderGames();
}

$('#language').addEventListener('change', e => {
  lang = e.target.value;
  try { localStorage.setItem(storageKey, lang); } catch { /* Session only. */ }
  applyLanguage();
});

function play(game) {
  const frame = document.createElement('iframe');
  frame.title = game.name;
  frame.allow = 'autoplay; fullscreen; gamepad';
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  frame.src = 'https://playgama.com/export/game/' + game.slug;
  $('#game-name').textContent = game.name;
  $('#description').textContent = game[lang] + ' ' + labels[lang].ads;
  $('#open').href = publicUrl(game);
  const alternative = $('#alternative');
  alternative.href = game.yandex ? 'https://yandex.ru/games/app/' + game.yandex : $('#open').href;
  alternative.textContent = game.yandex ? labels[lang].yandex : 'Playgama';
  frame.addEventListener('load', () => {
    if (!frame.isConnected) return;
    frame.classList.add('loaded');
    if (document.activeElement === $('#exit')) frame.focus();
  });
  player.showModal();
  screenArea.append(frame);
}

$('#random').addEventListener('click', () => {
  const selection = games.filter(game => game.slug);
  const game = selection[Math.floor(Math.random() * selection.length)];
  if (embedded) play(game);
  else window.open(publicUrl(game), '_blank', 'noopener,noreferrer');
});
$('#exit').addEventListener('click', () => player.close());
player.addEventListener('click', event => {
  if (event.target === player) player.close();
});
player.addEventListener('close', () => {
  screenArea.querySelector('iframe')?.remove();
  player.classList.remove('maximized');
  if (document.fullscreenElement === $('#panel')) document.exitFullscreen();
  updateFullButton();
});

function updateFullButton() {
  const active = Boolean(document.fullscreenElement) || player.classList.contains('maximized');
  fullscreen.title = active ? labels[lang].exitFull : labels[lang].full;
  fullscreen.setAttribute('aria-label', fullscreen.title);
  fullscreen.querySelector('use').setAttribute('href', active ? '#shrink' : '#expand');
}
fullscreen.addEventListener('click', async () => {
  if (document.fullscreenElement) {
    await document.exitFullscreen();
  } else if (player.classList.contains('maximized')) {
    player.classList.remove('maximized');
  } else {
    try { await $('#panel').requestFullscreen(); }
    catch { player.classList.add('maximized'); }
  }
  updateFullButton();
});
document.addEventListener('fullscreenchange', updateFullButton);

const toggle = $('#toggle');
function showMenu(open) {
  toggle.setAttribute('aria-expanded', open);
  toggle.querySelector('use').setAttribute('href', open ? '#close' : '#menu');
  $('#nav').classList.toggle('visible', open);
}
toggle.addEventListener('click', () => showMenu(toggle.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) showMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    showMenu(false);
    toggle.focus();
  }
});

const links = [...document.querySelectorAll('#nav a')];
function highlightSection() {
  const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const current = bottom ? links.at(-1) : links.filter(link => $(link.hash).getBoundingClientRect().top <= 130).at(-1);
  for (const link of links) {
    if (link === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', highlightSection, { passive: true });
applyLanguage();
highlightSection();
