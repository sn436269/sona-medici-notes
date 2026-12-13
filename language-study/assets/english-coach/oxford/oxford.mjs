const norm = text => text.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/’/g,"'");
const speechText = text => text.replace(/\s*\((?:UK|US)\)/g,'').replace(/\s*\/\s*/g,'. ');
const player = document.querySelector('#english-player');
const status = document.querySelector('#audio-status');
const buttons = [...document.querySelectorAll('button[data-audio-text]')];
let manifest, active = null;
function idle() {
  if (active) { active.setAttribute('aria-pressed','false'); active.textContent = active.closest('.paragraph-audio') ? '▷ 英文朗讀' : '▷ 英文'; }
  active = null;
}
function available(text) {
  const entry = manifest?.entries?.[norm(speechText(text))];
  return entry?.provider === 'Lara Translate' && entry.language === 'en-GB' && entry.profile === 'lara-gb-v1' && /^audio\/en-gb-lara-[a-f0-9]{20}\.m4a$/.test(entry.file) ? entry : null;
}
try {
  const response = await fetch('audio.json?v=20261130-audio1');
  if (!response.ok) throw Error('英式英文音檔暫時無法讀取，請重新整理。');
  manifest = await response.json();
  if (manifest.provider !== 'Lara Translate' || manifest.language !== 'en-GB' || manifest.profile !== 'lara-gb-v1') throw Error('英式英文音檔暫時無法讀取，請重新整理。');
  for (const button of buttons) button.disabled = !available(button.dataset.audioText);
} catch (error) { status.textContent = error.message; }
for (const button of buttons) button.addEventListener('click', async () => {
  if (active === button && !player.paused) { player.pause(); idle(); status.textContent = ''; return; }
  const entry = available(button.dataset.audioText);
  if (!entry) return;
  player.pause(); idle();
  active = button;
  button.setAttribute('aria-pressed','true');
  button.textContent = 'Ⅱ 停止';
  status.textContent = '';
  player.src = '../../../' + entry.file;
  try { await player.play(); }
  catch { if (active === button) { idle(); status.textContent = '音檔暫時無法播放，請再試一次。'; } }
});
player.addEventListener('ended', idle);
player.addEventListener('error', () => { idle(); status.textContent = '音檔暫時無法播放，請再試一次。'; });
document.querySelector('#search').addEventListener('input', event => {
  const query = event.target.value.trim().toLowerCase();
  const found = new Set();
  document.querySelectorAll('#spelling .word').forEach(row => {
    row.hidden = ![row.querySelector('strong').textContent,row.querySelector('.translation').textContent].join(' ').toLowerCase().includes(query);
    if (!row.hidden) found.add(row.dataset.wordId);
  });
  document.querySelectorAll('#spelling .day-panel').forEach(day => {
    day.hidden = ![...day.querySelectorAll('.word')].some(row => !row.hidden);
    day.open = Boolean(query) && !day.hidden;
  });
  document.querySelectorAll('#spelling .study-panel').forEach(week => {
    week.hidden = ![...week.querySelectorAll('.day-panel')].some(day => !day.hidden);
    week.open = Boolean(query) && !week.hidden;
  });
  document.querySelector('#results').textContent = found.size + ' 項';
});

const panels = [...document.querySelectorAll('.study-panel')];
function syncWeekCards() {
  document.querySelectorAll('.week-card').forEach(card => card.setAttribute('aria-expanded', String(Boolean(document.querySelector(card.getAttribute('href'))?.open))));
}
function openPanel(panel) {
  for (const other of panels) other.open = other === panel;
  syncWeekCards();
}
for (const panel of panels) panel.addEventListener('toggle', () => {
  if (!panel.open && active && panel.contains(active)) { player.pause(); idle(); }
  if (panel.open && !document.querySelector('#search').value.trim()) for (const other of panels) if (other !== panel) other.open = false;
  syncWeekCards();
});
for (const link of document.querySelectorAll('a[href^="#"]')) link.addEventListener('click', event => {
  const panel = document.querySelector(link.getAttribute('href'));
  if (!panel?.classList.contains('study-panel')) return;
  event.preventDefault();
  const wasOpen = panel.open;
  const search = document.querySelector('#search');
  if (search.value) { search.value = ''; search.dispatchEvent(new Event('input')); }
  if (wasOpen) { panel.open = false; syncWeekCards(); return; }
  openPanel(panel);
  history.replaceState(null, '', link.getAttribute('href'));
  panel.scrollIntoView({block:'start'});
});
if (/^#(?:week-\d+|reading(?:-[a-z0-9-]+)?)$/.test(location.hash)) {
  const initial = document.querySelector(location.hash);
  if (initial) { const root=initial.classList.contains('study-panel')?initial:initial.closest('.study-panel'); if(root)openPanel(root); }
}

for (const day of document.querySelectorAll('.day-panel')) day.addEventListener('toggle', () => {
  if (day.open && !document.querySelector('#search').value.trim()) {
    for (const other of day.parentElement.querySelectorAll('.day-panel')) if (other !== day) other.open = false;
  }
});

for (const panel of document.querySelectorAll('.reading-section')) panel.addEventListener('toggle', () => { if (!panel.open && active && panel.contains(active)) { player.pause(); idle(); } });
for (const input of document.querySelectorAll('[data-reading-search]')) input.addEventListener('input', () => { const q=input.value.trim().toLowerCase(); let count=0; for (const row of document.getElementById(input.dataset.readingSearch).children) { row.hidden=!row.textContent.toLowerCase().includes(q); if(!row.hidden)count++; } document.getElementById('inchworm-results').textContent=count+' 個單字'; });

const articleSelect=document.querySelector('#reading-article-select');
function selectReadingArticle(value,writeHash=true){
  if(!document.getElementById(value)?.classList.contains('reading-article'))return;
  player.pause();idle();
  for(const article of document.querySelectorAll('.reading-article'))article.hidden=article.id!==value;
  articleSelect.value=value;
  if(writeHash)history.replaceState(null,'','#'+value);
}
if(articleSelect){articleSelect.addEventListener('change',()=>selectReadingArticle(articleSelect.value));const target=location.hash.slice(1);selectReadingArticle(document.getElementById(target)?.classList.contains('reading-article')?target:articleSelect.value,false);}
