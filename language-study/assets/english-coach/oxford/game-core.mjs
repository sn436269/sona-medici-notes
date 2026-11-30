export function shuffle(items) { const result=[...items]; for(let i=result.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [result[i],result[j]]=[result[j],result[i]]; } return result; }
export const spelling = text => text.replace(/\s*\((?:UK|US)\)/g, '').trim();
export const audioKey = text => spelling(text).replace(/\s*\/\s*/g, '. ').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/’/g, "'");
export const vowels = text => [...spelling(text)].filter(char => /[aeiou]/i.test(char));
const glosses = text => text.split(/[、，,；;\/（）()]/).map(x => x.trim()).filter(Boolean);
export function optionsFor(target, words, language) {
  const seen = new Set([target[language]]);
  const meanings = glosses(target.zh);
  const other = shuffle(words).filter(word => {
    if (audioKey(word.en) === audioKey(target.en) || glosses(word.zh).some(x => meanings.includes(x)) || seen.has(word[language])) return false;
    seen.add(word[language]); return true;
  }).slice(0, 2);
  return shuffle([target, ...other]);
}
