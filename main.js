const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const root = document.documentElement;
const theme = $('#theme');
const menu = $('#menu-button');
const nav = $('#nav');
const links = $$('nav a');
const projects = $$('.project');
const detail = $('#detail');

function syncTheme() {
  const dark = root.dataset.theme === 'dark';
  theme.setAttribute('aria-label', dark ? '라이트 모드로 전환' : '다크 모드로 전환');
  $('meta[name=theme-color]').content = dark ? '#10191f' : '#ffffff';
}
theme.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch {}
  syncTheme();
});
syncTheme();

function showMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  menu.querySelector('use').setAttribute('href', open ? '#close' : '#menu');
}
menu.addEventListener('click', () => showMenu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target) && nav.classList.contains('open')) showMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    showMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('header') && nav.classList.contains('open')) showMenu(false);
});
matchMedia('(min-width:761px)').addEventListener('change', () => showMenu(false));

const sections = links.map(link => $(link.hash));
function trackSection() {
  if (detail.open) return;
  let active = 0;
  const marker = Math.min(innerHeight * .4, 280);
  sections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= marker) active = index;
  });
  if (scrollY + innerHeight >= root.scrollHeight - 3) {
    active = location.hash === '#skills' && $('#skills').getBoundingClientRect().top >= $('.top').offsetHeight - 1
      ? sections.indexOf($('#skills')) : sections.length - 1;
  }
  links.forEach((link, i) => {
    if (i === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
addEventListener('scroll', trackSection, {passive:true});
addEventListener('resize', trackSection);
addEventListener('load', trackSection);
trackSection();

const filters = $$('.filters button');
function filterBy(button) {
  for (const item of filters) item.setAttribute('aria-pressed', String(item === button));
  const tag = button.dataset.filter;
  for (const project of projects) {
    project.hidden = tag !== 'all' && !project.dataset.tags.split(' ').includes(tag);
  }
  const count = projects.filter(project => !project.hidden).length;
  $('#count').textContent = button.textContent + ' 프로젝트 ' + count + '개';
  trackSection();
}
filters.forEach(button => button.addEventListener('click', () => filterBy(button)));

let lastProject;
function route() {
  const project = projects.find(item => location.hash === '#project/' + item.dataset.id);
  if (!project) {
    if (detail.open) {
      detail.close();
      lastProject?.focus({preventScroll:true});
      trackSection();
    }
    return;
  }
  if (project.hidden) filterBy(filters[0]);
  lastProject = project.querySelector('h3 a');
  $('#detail-title').textContent = lastProject.textContent;
  const body = $('.detail-body');
  body.replaceChildren(project.querySelector('template').content.cloneNode(true));
  const cover = project.querySelector('.cover').cloneNode(true);
  cover.querySelectorAll('img').forEach(img => img.loading = 'eager');
  body.querySelector('.byline').after(cover);
  body.querySelectorAll('a').forEach(link => {
    link.target = '_blank';
    link.rel = 'noopener';
  });
  if (!detail.open) detail.showModal();
  detail.scrollTop = 0;
}
projects.forEach(project => {
  const link = project.querySelector('h3 a');
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    history.pushState({project:true}, '', link.hash);
    route();
  });
});
function dismiss() {
  if (history.state?.project) history.back();
  else {
    history.replaceState(null, '', '#projects');
    route();
    lastProject?.closest('article').scrollIntoView({block:'center',behavior:'instant'});
  }
}
$('#dismiss').addEventListener('click', dismiss);
detail.addEventListener('cancel', event => {event.preventDefault(); dismiss();});
detail.addEventListener('click', event => {
  if (event.target !== detail) return;
  const box = detail.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dismiss();
});
addEventListener('hashchange', () => {route();trackSection();});
route();

let resetCopy;
const copy = $('#copy-button');
copy.addEventListener('click', async () => {
  const address = $('.address a');
  clearTimeout(resetCopy);
  try {
    await navigator.clipboard.writeText(address.textContent);
    $('#copied').textContent = '이메일 주소를 복사했습니다.';
    copy.querySelector('use').setAttribute('href','#check');
  } catch {
    const range = document.createRange();
    range.selectNodeContents(address);
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    $('#copied').textContent = '선택한 주소를 복사해 주세요.';
  }
  resetCopy = setTimeout(() => {
    $('#copied').textContent = '';
    copy.querySelector('use').setAttribute('href','#copy');
  }, 2400);
});

// The two crests echo the horizon in the portrait.
for (let i = 0; i < 19; i++) {
  const wave = document.createElementNS('http://www.w3.org/2000/svg','path');
  wave.setAttribute('d', 'M-80 ' + (405+i*7) + ' C200 ' + (640-i*5) + ' 330 ' + (346+i*9) + ' 660 ' + (485+i*2) + ' S1010 ' + (176+i*16) + ' 1320 ' + (277+i*10) + ' Q1490 ' + (338+i*7.5) + ' 1680 ' + (118+i*11));
  $('#lines').append(wave);
}
