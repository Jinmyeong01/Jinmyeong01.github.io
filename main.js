const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const root = document.documentElement;
const theme = $('#theme');
const menu = $('#menu-button');
const nav = $('#nav');
const links = $$(document.body.classList.contains('case-page') ? '.section-links a' : 'nav a');
const projects = $$('.project');
const casePage = document.body.classList.contains('case-page');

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
  if (casePage) {
    let index = 0;
    sections.forEach((section, i) => { if (section.getBoundingClientRect().top < 190) index = i; });
    if (scrollY + innerHeight >= root.scrollHeight - 3) index = sections.length - 1;
    links.forEach((link, i) => {
      if (i === index) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
    return;
  }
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

// Shared links from the earlier modal-based site.
function visitLegacyProject() {
  const pages = new Map([['dasi','dasi-find.html'],['room','room-ar.html'],['boo','boo-birds.html'],['rasengan','rasengan.html']]);
  const target = pages.get(location.hash.split('#project/')[1]);
  if (target) location.replace(target);
  else trackSection();
}
addEventListener('hashchange', visitLegacyProject);
visitLegacyProject();

let resetCopy;
const copy = $('#copy-button');
copy?.addEventListener('click', async () => {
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
for (let i = 0; !casePage && i < 19; i++) {
  const wave = document.createElementNS('http://www.w3.org/2000/svg','path');
  wave.setAttribute('d', 'M-80 ' + (405+i*7) + ' C200 ' + (640-i*5) + ' 330 ' + (346+i*9) + ' 660 ' + (485+i*2) + ' S1010 ' + (176+i*16) + ' 1320 ' + (277+i*10) + ' Q1490 ' + (338+i*7.5) + ' 1680 ' + (118+i*11));
  $('#lines').append(wave);
}


if (casePage) {
  const viewer = $('#viewer');
  const buttons = $$('.shot');
  const picture = viewer.querySelector('img');
  let current = 0;
  function present(index) {
    current = (index + buttons.length) % buttons.length;
    const source = buttons[current].querySelector('img');
    picture.src = source.src;
    picture.alt = source.alt;
    $('#image-caption').textContent = source.alt;
    $('#image-number').textContent = (current + 1) + ' / ' + buttons.length;
    if (!viewer.open) viewer.showModal();
  }
  buttons.forEach((b,i) => b.addEventListener('click', () => present(i)));
  $('#viewer-close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {if(event.target === viewer) viewer.close()});
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') present(current - 1);
    if (event.key === 'ArrowRight') present(current + 1);
  });
  $('#viewer-prev').addEventListener('click', () => present(current - 1));
  $('#viewer-next').addEventListener('click', () => present(current + 1));
}
