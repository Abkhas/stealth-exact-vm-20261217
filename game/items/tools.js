// Tools of the hands: spool, lint and pick, priced in the footer.
'use strict';
const TOOLS = [
  { id: 'spool', name: 'Spool', price: 25, line: 'Toss it: the clatter draws a warden.' },
  { id: 'lint', name: 'Lint', price: 150, line: 'Scatter it: a lint hush hides you.' },
  { id: 'pick', name: 'Pick', price: 75, line: 'Hold E at a lock: the pick turns.' },
];
function selectTool(id) { G.toolSel = id; }
function updateToolKeys() {
  if (Input.hit('1')) selectTool('spool');
  if (Input.hit('2')) selectTool('lint');
  if (Input.hit('3')) selectTool('pick');
}
function useSelectedTool() {
  if (G.toolSel === 'spool') tossSpool();
  else if (G.toolSel === 'lint') scatterLint();
  else flashMessage('Hold E at a lock to pick it.');
}
