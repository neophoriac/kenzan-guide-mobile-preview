// The status of one Library row, for a card that opens that row (a ladder route). Saved records
// from before rows were tracked have no `openedRows`, so any opening counts as starting every row.
export function libraryRowStatus(line, record) {
  if (record.done.includes(line.completionId)) return 'played';
  const rows = record.openedRows ?? [];
  const opened = rows.length ? rows.includes(line.rowId) : record.openedAt !== null;
  return opened ? 'started' : 'new';
}
