/**
 * Text from a net can never become PLC code.
 *
 * Names and descriptions come from the assistant or from a .json file someone
 * shared. In the Studio 5000 output they used to land in `//` comments as-is,
 * so a description with a line break turned whatever followed into live
 * statements of the routine (`Motor_Run := 1;` ahead of the scan logic).
 * Here every kind of line break, and comment terminators, go in every free-text
 * field, and the generated code must be exactly the code of the same net with
 * those breaks flattened to spaces.
 *
 *   npx tsx tests/petri/codegen-injection.test.ts   (part of npm run test:petri)
 */
import assert from 'node:assert/strict';
import { DIALECTS, generateCode } from '../../src/petri/codegen';
import { analyze } from '../../src/petri/model/analyze';
import { compile, normalizeNet } from '../../src/petri/model/net';

const BREAKS = ['\n', '\r\n', '\r', '\u2028', '\u2029', '\u0085', '\u000b', '\u000c'];
const payload = (i: number) => `${BREAKS[i % BREAKS.length]}INJECTED_${i} := 1; *) INJECTED_${i} := 1; (* `;

const raw = (p: (i: number) => string) => ({
  name: `Conveyor${p(0)}`,
  description: `Line 3${p(1)}`,
  inputs: [{ name: 'start', description: `Start button${p(2)}`, kind: 'button' }],
  outputs: [{ name: 'Motor_Run', description: `Motor contactor${p(3)}` }],
  places: [
    { id: 'P1', name: `Idle${p(4)}`, description: `waiting${p(5)}`, tokens: 1 },
    { id: 'P2', name: 'Running', description: `motor on${p(6)}`, tokens: 0, actions: ['Motor_Run'] },
  ],
  transitions: [
    { id: 'T1', name: `go${p(7)}`, guard: 'start', delayMs: 1500 },
    { id: 'T2', name: 'back', guard: 'NOT start' },
  ],
  arcs: [
    { from: 'P1', to: 'T1' },
    { from: 'T1', to: 'P2' },
    { from: 'P2', to: 'T2' },
    { from: 'T2', to: 'P1' },
  ],
});

const flat = (s: string) => s.replace(/[\r\n\u000b\u000c\u0085\u2028\u2029]+/g, ' ');
const code = (net: unknown) => {
  const c = compile(normalizeNet(net).net);
  return generateCode(c, analyze(c), DIALECTS, { fbName: 'FB_Test', date: '2026-12-05' });
};

const evil = code(raw(payload));
const twin = code(raw((i) => flat(payload(i))));
const stBody = (xml: string) => xml.slice(xml.indexOf('<ST>'), xml.indexOf('</ST>'));

/**
 * The code a PLC would compile: block comments out (the IEC kind and the C kind),
 * and `//` comments out up to any line break an IDE might honor (the strictest reading).
 */
function codeOnly(src: string): string {
  let out = '';
  for (let i = 0; i < src.length; ) {
    if (src.startsWith('(*', i)) i = src.includes('*)', i + 2) ? src.indexOf('*)', i + 2) + 2 : src.length;
    else if (src.startsWith('/*', i)) i = src.includes('*/', i + 2) ? src.indexOf('*/', i + 2) + 2 : src.length;
    else if (src.startsWith('//', i)) while (i < src.length && !BREAKS.some((b) => src.startsWith(b, i))) i++;
    else out += src[i++];
  }
  return out;
}
const xmlText = (s: string) => s.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');

for (const [i, f] of evil.entries()) {
  // PLCopen keeps line breaks inside <documentation>, which is text, not code: compare its ST body.
  const [a, b] = f.dialect === 'plcopen' ? [stBody(f.content), stBody(twin[i].content)] : [f.content, twin[i].content];
  assert.equal(a, b, `${f.dialect}: a line break in a name or description changed the generated code`);

  const program = codeOnly(f.dialect === 'plcopen' ? xmlText(stBody(f.content)) : f.content);
  // The payload's statement as a token of its own (a place name may still end up inside an identifier, sanitized).
  const leak = program.split('\n').find((l) => /(?<![A-Za-z0-9_])INJECTED_\d+ := 1/.test(l));
  assert.equal(leak, undefined, `${f.dialect}: text from the net compiled as code: ${leak}`);
}

console.log(`codegen injection: ok (${DIALECTS.join(', ')}; ${BREAKS.length} kinds of line break)`);
