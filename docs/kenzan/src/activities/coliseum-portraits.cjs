const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { nativeSize, portraits } = require('../../data/activities/coliseum-portraits.json');

const fighters = new Map(portraits.map(({ fighterId, name }) => [fighterId, name]));
assert.equal(fighters.size, 50, 'Expected 50 distinct Coliseum fighter portraits');

function withColiseumPortraits(html) {
  const section = /(<details\b[^>]*\bid="coliseum-fighters"[^>]*>)([\s\S]*?)(<\/details>)/;
  const seen = new Set();
  const output = html.replace(section, (_, start, body, end) =>
    start + body.replace(/<tr>\s*<th scope="row">([^<]+)<\/th>[\s\S]*?<\/tr>/g, (row, name) => {
      const fighterId = Number(row.match(/\bdata-coliseum-done="fighter-(\d+)"/)?.[1]);
      assert.equal(fighters.get(fighterId), name, `Unexpected Coliseum fighter in row ${fighterId}`);
      assert(!seen.has(fighterId), `Duplicate Coliseum fighter ${fighterId}`);
      seen.add(fighterId);
      const source = `assets/coliseum-fighters/fighter-${fighterId}.webp`;
      assert(fs.existsSync(path.join(__dirname, '../..', source)), `Missing Coliseum portrait ${source}`);
      const portrait = `<img src="${source}" width="${nativeSize}" height="${nativeSize}" alt="" loading="lazy" decoding="async">`;
      const identity = `<span class="coliseum-fighter-identity">${portrait}<span>${name}</span></span>`;
      return row.replace(`<th scope="row">${name}</th>`, `<th scope="row">${identity}</th>`);
    }) + end);
  assert.equal(seen.size, fighters.size, 'Missing Coliseum fighter rows');
  return output;
}

module.exports = { withColiseumPortraits };
