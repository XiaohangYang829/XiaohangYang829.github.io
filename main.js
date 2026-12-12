const theme = document.querySelector('#theme');
function setTheme(dark) {
  document.documentElement.classList.toggle('dark', dark);
  theme.setAttribute('aria-pressed', dark);
}
theme.hidden = false;
try { setTheme(localStorage.getItem('theme') === 'dark'); } catch {}
theme.onclick = () => {
  const dark = !document.documentElement.classList.contains('dark');
  setTheme(dark);
  try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch {}
};

const picker = document.querySelector('.switch');
const buttons = picker.querySelectorAll('button');
function selectPapers(index) {
  buttons.forEach((button, i) => button.setAttribute('aria-pressed', i === index));
  document.querySelectorAll('.extra').forEach(row => row.hidden = index === 0);
}
buttons[1].textContent = 'All (' + document.querySelectorAll('article').length + ')';
buttons.forEach((button, i) => button.onclick = () => selectPapers(i));
picker.hidden = false;
selectPapers(0);

const links = [...document.querySelectorAll('nav a')];
function highlight() {
  const current = window.innerHeight + scrollY >= document.body.scrollHeight - 1
    ? links.at(-1)
    : links.filter(link => document.querySelector(link.hash).getBoundingClientRect().top <= 110).pop();
  for (const link of links) {
    if (link === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
function showDemo() {
  const demo = document.getElementById(location.hash.slice(1));
  if (demo?.matches('#projects details')) {
    demo.open = true;
    demo.scrollIntoView();
  }
}
window.addEventListener('hashchange', showDemo);
window.addEventListener('scroll', highlight, { passive: true });
window.addEventListener('resize', highlight);
showDemo();
highlight();

const viewer = document.querySelector('#viewer');
document.querySelector('main').addEventListener('click', event => {
  const link = event.target.closest('a.figure');
  if (!link || !viewer.showModal || event.metaKey || event.ctrlKey || event.shiftKey) return;
  event.preventDefault();
  const full = viewer.querySelector('img');
  full.alt = link.querySelector('img').alt;
  full.referrerPolicy = 'no-referrer';
  full.src = link.href;
  viewer.showModal();
});
viewer.onclick = () => viewer.close();
