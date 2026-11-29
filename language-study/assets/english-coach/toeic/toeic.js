'use strict';
(async () => {
  const $ = selector => document.querySelector(selector);
  const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const norm = text => text.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/’/g,"'");
  const stamp = seconds => Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2,'0');
  let data, manifest;
  try {
    const responses = await Promise.all([fetch('words.json'), fetch('audio.json')]);
    if (responses.some(response => !response.ok)) throw Error('資料讀取失敗，請重新整理。');
    [data, manifest] = await Promise.all(responses.map(response => response.json()));
    if (manifest.provider !== 'Lara Translate' || manifest.language !== 'en-GB' || manifest.profile !== 'lara-gb-v1') {
      throw Error('英式英文音檔資料尚未接通。');
    }
  } catch (error) {
    $('#summary').textContent = error.message;
    return;
  }
  $('#summary').textContent = '已核對 ' + data.entries.length + ' 個單字 · 英文、中文、詞性與英式英文原音';
  function render() {
    const query = norm($('#search').value);
    let rows = data.entries.filter(word => norm([word.en,word.zh,word.pos].join(' ')).includes(query));
    if ($('#sort').value === 'alphabet') rows = [...rows].sort((a,b) => a.en.localeCompare(b.en,'en-GB'));
    $('#result-status').textContent = rows.length + ' 個符合結果';
    $('#words').innerHTML = rows.map(word => {
      const entry = manifest.entries[norm(word.en)];
      const ready = entry?.language === 'en-GB' && /^audio\/en-gb-lara-[a-f0-9]{20}\.m4a$/.test(entry.file);
      return '<div class="toeic-row" role="listitem"><div><strong lang="en-GB">' + esc(word.en) +
        '</strong><small>' + esc(word.pos) + ' · 錄影 ' + stamp(word.sourceSeconds) + '</small></div><div>' + esc(word.zh) +
        '</div><button class="audio-button" data-id="' + esc(word.id) + '"' + (ready ? '' : ' disabled') +
        ' aria-label="播放英式英文 ' + esc(word.en) + '">' + (ready ? '▷ 英文' : '待接通') + '</button></div>';
    }).join('') || '<p>找不到符合的單字。</p>';
  }
  $('#pending summary').textContent = '待確認區段（' + data.pending.length + ' 段）';
  $('#pending-list').innerHTML = data.pending.map(item =>
    '<div class="toeic-pending">錄影 ' + stamp(item.sourceSeconds) +
    ' · <strong>待確認</strong><small class="toeic-meta"> 英文、中文、詞性尚未確認</small></div>').join('');
  $('#search').addEventListener('input', render);
  $('#sort').addEventListener('change', render);
  $('#words').addEventListener('click', async event => {
    const button = event.target.closest('button[data-id]');
    if (!button) return;
    const word = data.entries.find(item => item.id === button.dataset.id);
    const entry = manifest.entries[norm(word.en)];
    if (!entry || entry.language !== 'en-GB' || !/^audio\/en-gb-lara-[a-f0-9]{20}\.m4a$/.test(entry.file)) return;
    const player = $('#player');
    player.pause();
    player.src = '../../../' + entry.file;
    $('#audio-status').textContent = '正在播放 ' + word.en;
    try { await player.play(); }
    catch { $('#audio-status').textContent = '音檔暫時無法播放，請再試一次。'; }
  });
  $('#player').addEventListener('ended', () => { $('#audio-status').textContent = ''; });
  render();
})();
