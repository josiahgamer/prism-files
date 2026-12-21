'use strict';
const views = [
  ['Dark.png','Prism Files Home in dark mode with pins, storage use and recent files','Jump to pinned folders, recent files and drive usage from Home.'],
  ['GalleryDark.png','Immersive Gallery with a photo timeline and year navigation','Scroll through photos and screenshots by date in Immersive Gallery.'],
  ['Studio.png','Prism Studio and its six editing and conversion tools','Choose an editor to see only compatible files in a new Prism window.'],
  ['Storage.png','Storage visualizer with colored bubbles sized by folder usage','Drag bubbles to compare folders, click to explore or switch to blocks.'],
  ['Tools.png','Tools including Smart Search, File Shelf and Time Machine','Open Tools to search, collect files across folders or recover saved versions.'],
  ['Light.png','Prism Files Home in light mode','Switch between light and dark modes and choose an accent in Settings.']
];
const buttons = [...document.querySelectorAll('[data-view]')];
const shot = document.querySelector('#shot');
const viewer = document.querySelector('dialog');
const full = document.querySelector('#full');
let index = 0;
function selectView(next) {
  index = (next + views.length) % views.length;
  const [url,alt,caption] = views[index];
  buttons.forEach((b,i) => b.setAttribute('aria-pressed',String(i === index)));
  shot.src = url;
  shot.alt = alt;
  full.src = url;
  full.alt = alt;
  document.querySelector('figcaption').textContent = caption;
  document.querySelector('#current').textContent = buttons[index].textContent + ' · ' + (index+1) + '/' + views.length;
}
buttons.forEach((button,i) => button.addEventListener('click', () => selectView(i)));
document.querySelector('.screen').addEventListener('click', () => {
  selectView(index);
  viewer.showModal();
});
const [closeView,prev,next] = viewer.querySelectorAll('button');
closeView.onclick = () => viewer.close();
prev.onclick = () => selectView(index-1);
next.onclick = () => selectView(index+1);
viewer.addEventListener('click',e => { if (e.target === viewer) viewer.close(); });
document.addEventListener('keydown',e => {
  if (!viewer.open && !buttons.includes(e.target)) return;
  if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
  e.preventDefault();
  selectView(index + (e.key === 'ArrowLeft' ? -1 : 1));
  if (!viewer.open) buttons[index].focus();
});
