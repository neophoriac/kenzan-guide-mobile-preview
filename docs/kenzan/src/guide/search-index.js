// Static reference search: the index owns normalized copies and posting lists,
// never guide visibility, progress, DOM nodes or the caller's authored records.
function createGuideSearchIndex(source, relevance) {
  const { createSearchDocument, createSearchQuery, scoreSearchDocument, compareSearchScores, searchMatchOffset } =
    relevance ?? require('../../atlas/search-relevance.js');
  const records = source.map(record => {
    const searchDocument = createSearchDocument(record.title, record.text);
    return { ...record, name: searchDocument.title, search: searchDocument.text, searchDocument };
  });
  const grams = new Map();
  const questIds = new Map();
  const all = records.map((_, index) => index);
  for (const [index, record] of records.entries()) {
    const quest = /^quest-(\d+)$/.exec(record.id);
    if (quest) questIds.set(quest[1], index);
    const unique = new Set();
    for (let at = 0; at <= record.search.length - 3; at++) unique.add(record.search.slice(at, at + 3));
    for (const gram of unique) {
      if (!grams.has(gram)) grams.set(gram, new Set());
      grams.get(gram).add(index);
    }
  }

  function snippet(record, query) {
    const text = String(record.text);
    const normalized = record.searchDocument.body;
    const at = searchMatchOffset(normalized, query);
    // Locate the folded match in the original text without keeping a second
    // per-character index for every record. Whitespace and accents can change
    // normalized length, so its offset cannot directly slice native text.
    let length = 0, originalAt = 0, pendingSpace = false;
    for (const segment of text.matchAll(/\P{M}\p{M}*|\p{M}+/gu)) {
      const part = segment[0].normalize('NFKD').replace(/\p{M}/gu, '').replace(/[‘’]/g, "'").toLowerCase();
      if (/^\s+$/.test(part)) { if (length) pendingSpace = true; continue; }
      if (!part) continue;
      if (pendingSpace) { length++; pendingSpace = false; }
      if (length + part.length > at) { originalAt = segment.index; break; }
      length += part.length;
    }
    const start = Math.max(0, originalAt - 32), end = Math.min(text.length, start + 150);
    return (start ? '…' : '') + text.slice(start, end).trim() + (end < text.length ? '…' : '');
  }

  function query(value, limit = 30, offset = 0) {
    const relevanceQuery = createSearchQuery(value);
    const query = relevanceQuery.text;
    if (!query) return { total: 0, items: [] };
    const terms = relevanceQuery.terms;
    const exactQuest = /^#(\d+)$/.exec(query);
    let candidates;
    if (exactQuest) {
      const index = questIds.get(exactQuest[1]);
      candidates = index === undefined ? [] : [index];
    } else {
      const sets = [];
      for (const term of terms) for (let at = 0; at <= term.length - 3; at++) {
        const posting = grams.get(term.slice(at, at + 3));
        if (!posting) return { total: 0, items: [] };
        sets.push(posting);
      }
      sets.sort((a, b) => a.size - b.size);
      candidates = sets.length ? [...sets[0]].filter(index => sets.every(set => set.has(index))) : all;
      candidates = candidates.filter(index => terms.every(term => records[index].search.includes(term)));
    }
    const scores = new Map(candidates.map(index => [index, scoreSearchDocument(records[index].searchDocument, relevanceQuery)]));
    const kindRank = record => ['Guide', 'Weapon checklist'].includes(record.kind) ? 1 : 0;
    candidates.sort((left, right) => compareSearchScores(scores.get(left), scores.get(right))
      || kindRank(records[left]) - kindRank(records[right])
      || records[left].title.localeCompare(records[right].title, 'en', { numeric: true }));
    const start = Number.isSafeInteger(offset) && offset > 0 ? offset : 0;
    return { total: candidates.length, items: candidates.slice(start, start + Math.max(1, Math.min(records.length, limit))).map(index => {
      const record = records[index];
      return { id: record.id, title: record.title, kind: record.kind, href: record.href,
        weaponId: record.weaponId, snippet: snippet(record, relevanceQuery) };
    }) };
  }
  return { query, size: records.length };
}

if (typeof module === 'object' && module.exports) module.exports = { createGuideSearchIndex };
