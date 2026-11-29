import {buildRound} from './game-core.mjs?v=20261130-1';
const $ = selector => document.querySelector(selector);
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm = text => text.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/’/g, "'");
const key = 'sona-toeic-game-v1';
const state = {version:1,correct:0,attempts:0,missed:[],seen:[]};
let words = [], manifest, round, roundNumber = 0, mode = 'all', reviewSeen = [], ignoreClickUntil = 0;
function save() {
  try { localStorage.setItem(key, JSON.stringify(state)); }
  catch { $('#storage-note').textContent = '這個瀏覽器暫時無法儲存進度，仍可繼續練習。'; }
}
function loadProgress() {
  try {
    const data = JSON.parse(localStorage.getItem(key) || 'null');
    if (!data || data.version !== 1) return;
    const ids = new Set(words.map(word => word.id));
    for (const field of ['missed','seen']) if (Array.isArray(data[field])) state[field] = [...new Set(data[field].filter(id => ids.has(id)))];
    for (const field of ['correct','attempts']) if (Number.isSafeInteger(data[field]) && data[field] >= 0) state[field] = data[field];
    state.correct = Math.min(state.correct, state.attempts);
  } catch { /* A damaged or unavailable game record must not block practice. */ }
}
function updateModes() {
  for (const [id, value] of [['all-mode','all'],['review-mode','review']]) {
    $( '#' + id).classList.toggle('active', mode === value);
    $( '#' + id).setAttribute('aria-pressed', String(mode === value));
  }
  $('#review-count').textContent = state.missed.length;
}
function next() {
  $('#player').pause();
  const pool = mode === 'review' ? words.filter(word => state.missed.includes(word.id)) : words;
  if (!pool.length) {
    round = null;
    $('#game').innerHTML = '<div class="empty"><p>目前沒有待複習的錯字。</p><button class="button dark" id="return-all">練習全部單字</button></div>';
    $('#return-all').addEventListener('click', () => setMode('all'));
    updateModes();
    return;
  }
  let seen = mode === 'review' ? reviewSeen : state.seen;
  let available = pool.filter(word => !seen.includes(word.id));
  if (!available.length) {
    if (mode === 'review') reviewSeen = []; else state.seen = [];
    available = pool.filter(word => word.id !== round?.target.id);
    if (!available.length) available = pool;
  }
  const target = available[Math.floor(Math.random() * available.length)];
  if (mode === 'review') reviewSeen.push(target.id); else state.seen.push(target.id);
  round = buildRound(target, words);
  roundNumber++;
  save();
  render();
}
function setMode(value) { mode = value; reviewSeen = []; next(); }
function render() {
  updateModes();
  const g = round;
  $('#game').innerHTML = '<section class="game-panel"><div class="game-top"><span>第 ' + roundNumber + ' 個字</span><span>答對 ' + state.correct + ' / ' + state.attempts + ' 次</span></div>' +
    '<p class="game-prompt">這個中文，英文是哪一個？</p><div id="drop-zone" class="drop-zone ' + (g.solved ? 'correct' : '') + '" aria-label="中文：' + esc(g.target.zh) + '；把正確英文拖到這裡"><span class="chinese">' + esc(g.target.zh) + '</span><small>' +
    (g.solved ? '✓ ' + esc(g.target.en) + ' · ' + esc(g.target.pos) + ' · KK ' + esc(g.target.kk) : '將正確方塊拖到這裡') + '</small></div>' +
    '<div class="choices" aria-label="三個英文選項">' + g.options.map((word, index) => '<button type="button" class="choice ' + (g.wrong.includes(index) ? 'wrong' : '') + (g.solved && word.id === g.target.id ? ' correct' : '') + '" data-choice="' + index + '" lang="en-GB"' + (g.solved || g.wrong.includes(index) ? ' disabled' : '') + '>' + esc(word.en) + '</button>').join('') + '</div>' +
    '<p class="game-feedback" id="feedback" role="status" aria-live="polite">' + (g.solved ? '答對了！' + esc(g.target.en) + ' 是「' + esc(g.target.zh) + '」。' : g.wrong.length ? '「' + esc(g.options[g.wrong.at(-1)].en) + '」是「' + esc(g.options[g.wrong.at(-1)].zh) + '」，再試一次。' : '留意相似的拼字。') + '</p>' +
    '<div class="game-bottom"><small>錯字會保留在「錯字複習」，下次一次答對就能移出。</small><div class="actions">' + (g.solved ? '<button class="button small" id="replay">▷ 英文</button>' : '') + '<button class="button ' + (g.solved ? 'dark' : '') + '" id="next-word">' + (g.solved ? '下一個字 →' : '換一個字') + '</button></div></div></section>';
  $('#next-word').addEventListener('click', next);
  $('#replay')?.addEventListener('click', play);
  bindChoices();
}
async function play() {
  const entry = manifest?.entries?.[norm(round.target.en)];
  if (manifest?.provider !== 'Lara Translate' || manifest.language !== 'en-GB' || manifest.profile !== 'lara-gb-v1' || entry?.language !== 'en-GB' || !/^audio\/en-gb-lara-[a-f0-9]{20}\.m4a$/.test(entry.file)) {
    $('#feedback').textContent = '英式英文音檔暫時無法播放。';
    return;
  }
  const player = $('#player');
  player.pause();
  player.src = '../../../' + entry.file;
  try { await player.play(); } catch { if (round.solved) $('#feedback').textContent = '答對了！音檔暫時無法播放，可再按英文按鈕。'; }
}
function answer(index) {
  const g = round;
  if (!g || g.solved || g.wrong.includes(index) || !g.options[index]) return;
  state.attempts++;
  if (g.options[index].id === g.target.id) {
    g.solved = true;
    state.correct++;
    if (!g.wrong.length) state.missed = state.missed.filter(id => id !== g.target.id);
  } else {
    g.wrong.push(index);
    if (!state.missed.includes(g.target.id)) state.missed.push(g.target.id);
  }
  save();
  render();
  if (g.solved) { play(); $('#next-word').focus({preventScroll:true}); }
}
function bindChoices() {
  let drag = null;
  const inside = event => { const r = $('#drop-zone').getBoundingClientRect(); return event.clientX >= r.left && event.clientX <= r.right && event.clientY >= r.top && event.clientY <= r.bottom; };
  for (const button of document.querySelectorAll('.choice')) {
    button.addEventListener('pointerdown', event => {
      if (round.solved || event.button !== 0 || button.disabled) return;
      drag = {index:Number(button.dataset.choice),x:event.clientX,y:event.clientY,button,moved:false,ghost:null};
      button.setPointerCapture(event.pointerId);
    });
    button.addEventListener('pointermove', event => {
      if (!drag || drag.button !== button) return;
      if (!drag.moved && Math.hypot(event.clientX - drag.x, event.clientY - drag.y) > 7) {
        drag.moved = true;
        drag.ghost = document.createElement('div');
        drag.ghost.className = 'drag-ghost';
        drag.ghost.textContent = button.textContent;
        document.body.append(drag.ghost);
        button.classList.add('drag-source');
      }
      if (drag.moved) {
        event.preventDefault();
        drag.ghost.style.left = event.clientX + 'px';
        drag.ghost.style.top = event.clientY + 'px';
        $('#drop-zone').classList.toggle('over', inside(event));
      }
    });
    button.addEventListener('pointerup', event => {
      if (!drag || drag.button !== button) return;
      const current = drag;
      drag = null;
      current.ghost?.remove();
      button.classList.remove('drag-source');
      $('#drop-zone').classList.remove('over');
      if (current.moved) { ignoreClickUntil = Date.now() + 400; if (inside(event)) answer(current.index); }
    });
    button.addEventListener('pointercancel', () => { drag?.ghost?.remove(); drag = null; button.classList.remove('drag-source'); $('#drop-zone')?.classList.remove('over'); });
    button.addEventListener('click', () => { if (Date.now() > ignoreClickUntil) answer(Number(button.dataset.choice)); });
    button.addEventListener('dragstart', event => event.preventDefault());
  }
}
try {
  const responses = await Promise.all([fetch('words.json?v=20261130-game1'), fetch('audio.json')]);
  if (responses.some(response => !response.ok)) throw Error('無法讀取單字，請重新整理。');
  const [data, audio] = await Promise.all(responses.map(response => response.json()));
  words = data.entries.filter(word => word.id && word.en && word.zh && word.kk);
  if (words.length < 3) throw Error('可用的單字不足。');
  manifest = audio;
  loadProgress();
  $('#all-mode').addEventListener('click', () => setMode('all'));
  $('#review-mode').addEventListener('click', () => setMode('review'));
  next();
} catch (error) { $('#game').innerHTML = '<p class="empty" role="alert">' + esc(error.message) + '</p>'; }
