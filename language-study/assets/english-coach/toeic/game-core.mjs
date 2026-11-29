export const normalize = value => value.trim().toLowerCase().replace(/[^a-z0-9]/g, '');
export function shuffle(items, random = Math.random) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
export function distance(a, b) {
  let previous = Array.from({length: b.length + 1}, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const current = [i];
    for (let j = 1; j <= b.length; j++) current[j] = Math.min(current[j - 1] + 1, previous[j] + 1, previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    previous = current;
  }
  return previous[b.length];
}
const meanings = word => word.zh.split(/[、，,；;\/（）()]/).map(x => x.trim()).filter(Boolean);
export function buildRound(target, vocabulary, random = Math.random) {
  const spelling = normalize(target.en), glosses = meanings(target);
  const candidates = shuffle(vocabulary, random).filter(word => word.id !== target.id && normalize(word.en) !== spelling && !meanings(word).some(meaning => glosses.includes(meaning)));
  const scored = candidates.map(word => {
    const other = normalize(word.en);
    let prefix = 0;
    while (prefix < Math.min(spelling.length, other.length) && spelling[prefix] === other[prefix]) prefix++;
    return {word, score: distance(spelling, other) / Math.max(spelling.length, other.length) - Math.min(prefix, 4) * 0.06 - (word.pos === target.pos ? 0.04 : 0)};
  }).sort((a, b) => a.score - b.score);
  const seen = new Set([spelling]), distractors = [];
  for (const {word} of scored) {
    if (seen.has(normalize(word.en))) continue;
    seen.add(normalize(word.en));
    distractors.push(word);
    if (distractors.length === 2) break;
  }
  if (distractors.length !== 2) throw Error('可用的單字選項不足。');
  return {target, options: shuffle([target, ...distractors], random), solved: false, wrong: []};
}
