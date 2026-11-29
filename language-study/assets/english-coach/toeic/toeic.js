'use strict';
(async () => {
  const $ = selector => document.querySelector(selector);
  const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const norm = text => text.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/’/g,"'");
  let data, manifest;
  try {
    const responses = await Promise.all([fetch('words.json?v=20261129-kk1'), fetch('audio.json')]);
    if (responses.some(response => !response.ok)) throw Error('資料讀取失敗，請重新整理。');
    [data, manifest] = await Promise.all(responses.map(response => response.json()));
    if (manifest.provider !== 'Lara Translate' || manifest.language !== 'en-GB' || manifest.profile !== 'lara-gb-v1') {
      throw Error('英式英文音檔資料尚未接通。');
    }
  } catch (error) {
    $('#summary').textContent = error.message;
    return;
  }
  $('#summary').textContent = data.entries.length + ' 個單字 · 英式英文';
  function render() {
    const query = norm($('#search').value);
    let rows = data.entries.filter(word => norm([word.en,word.zh,word.pos].join(' ')).includes(query));
    if ($('#sort').value === 'alphabet') rows = [...rows].sort((a,b) => a.en.localeCompare(b.en,'en-GB'));
    $('#result-status').textContent = rows.length + ' 個符合結果';
    $('#words').innerHTML = rows.map(word => {
      const entry = manifest.entries[norm(word.en)];
      const ready = entry?.language === 'en-GB' && /^audio\/en-gb-lara-[a-f0-9]{20}\.m4a$/.test(entry.file);
      return '<div class="study-row toeic-row" role="listitem"><div class="row-zh">' + esc(word.zh) +
        '</div><span class="row-it" lang="en-GB">' + esc(word.en) + '</span><span class="row-en">' + esc(word.pos) + ' · <span class="kk">KK ' + esc(word.kk) + '</span>' +
        '</span><div class="row-audio"><button class="audio-button" data-id="' + esc(word.id) + '"' + (ready ? '' : ' disabled') +
        ' aria-label="播放英式英文 ' + esc(word.en) + '">' + (ready ? '▷ 英文' : '待接通') + '</button></div></div>';
    }).join('') || '<p>找不到符合的單字。</p>';
  }
  $('#pending-list').innerHTML = data.pending.filter(item => /^pending\/pending-\d{2}\.jpg$/.test(item.image || '')).map((item,index) =>
    '<a href="' + esc(item.image) + '" target="_blank" rel="noopener"><img src="' + esc(item.image) +
    '" alt="待確認單字截圖 ' + (index + 1) + '" loading="lazy" width="512" height="800"></a>').join('');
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
