/* Phase 7A deterministic tests — no browser, no network.
 * Run: node tests/phase7a.test.js
 */
'use strict';
const assert = require('assert');
const E = require('../craps-engine.js');

let passed = 0;
function test(name, fn){
  try { fn(); passed++; console.log('ok  ' + name); }
  catch (err) { console.error('FAIL ' + name); console.error(err && err.stack || err); process.exitCode = 1; }
}
function near(actual, expected, tol, label){
  assert.ok(Math.abs(actual - expected) <= tol,
    (label || 'value') + ' expected ' + expected + ' ±' + tol + ', got ' + actual);
}

/* ---------------- dice: two independent d6, never uniform 2-12 ---------------- */
test('dice distribution matches two independent d6 over 60,000 rolls', () => {
  const rng = E.mulberry32(12345);
  const counts = {}; for (let i = 2; i <= 12; i++) counts[i] = 0;
  const combos = {}; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) combos[a + ',' + b] = 0;
  for (let i = 0; i < 60000; i++){
    const r = E.rollDice(rng);
    counts[r.total]++;
    combos[r.d1 + ',' + r.d2]++;
  }
  const ways = {2:1,3:2,4:3,5:4,6:5,7:6,8:5,9:4,10:3,11:2,12:1};
  for (const total of Object.keys(ways)){
    const expected = 60000 * ways[total] / 36;
    near(counts[total], expected, expected * 0.05, 'sum ' + total);
  }
  // Every ordered pair must appear; a uniform 2-12 generator would leave gaps.
  for (const k of Object.keys(combos)) assert.ok(combos[k] > 0, 'missing ordered pair ' + k);
  // 7 must be the most frequent sum, 2/12 the least.
  const totals = Object.keys(counts).map(Number);
  const max = totals.reduce((a,b)=>counts[a] >= counts[b] ? a : b);
  const min = totals.reduce((a,b)=>counts[a] <= counts[b] ? a : b);
  assert.strictEqual(max, 7);
  assert.ok(min === 2 || min === 12);
});

/* ---------------- per-bet edge badges: game-specific, amount-aware ---------------- */
test('edge badges are per-bet and amount-aware, not one blanket vig', () => {
  const eng = {buyVig:'upfront', layVig:'onwin', fieldPay:'2x'};
  near(E.betEdge({type:'pass', amount:10}, eng), 0.0141, 1e-9);
  near(E.betEdge({type:'dontpass', amount:10}, eng), 0.0136, 1e-9);
  near(E.betEdge({type:'place', amount:6, number:6}, eng), 0.0152, 1e-9);
  near(E.betEdge({type:'place', amount:5, number:5}, eng), 0.04, 1e-9);
  near(E.betEdge({type:'hardway', amount:5, number:4}, eng), 0.1111, 1e-9);
  near(E.betEdge({type:'hardway', amount:5, number:6}, eng), 0.0909, 1e-9);
  near(E.betEdge({type:'field', amount:5}, eng), 0.0556, 1e-9);
  near(E.betEdge({type:'field', amount:5}, {fieldPay:'3x'}), 0.0278, 1e-9);
  near(E.betEdge({type:'odds', amount:5}, eng), 0, 1e-12);
  // Buy 4: $1 vig minimum bites much harder at $10 than at $20.
  near(E.betEdge({type:'buy', amount:10, number:4}, eng), 1/11, 1e-12);
  near(E.betEdge({type:'buy', amount:20, number:4}, eng), 1/21, 1e-12);
  // Lay 4: 5% vig on the win, amount-aware.
  near(E.betEdge({type:'lay', amount:10, number:4}, eng), 1/15, 1e-12);
  near(E.betEdge({type:'lay', amount:40, number:4}, eng), 1/60, 1e-12);
  // Lay 6 has a different edge than Lay 4 at the same stake.
  near(E.betEdge({type:'lay', amount:40, number:6}, eng), 0.02727272727272727, 1e-12);
  // Crapless pass line carries a different house edge.
  near(E.betEdge({type:'pass', amount:10}, {crapless:true}), 0.0538, 1e-9);
});

/* ---------------- explicit modes and documented presets ---------------- */
test('standard / crapless / bubble modes are explicit and stable', () => {
  const std = new E.CrapsEngine({mode:'standard', seed:1});
  assert.strictEqual(std.mode, 'standard');
  assert.strictEqual(std.crapless, false);
  assert.strictEqual(std.bubble, false);
  assert.strictEqual(std.oddsMax, '3-4-5x');

  const cl = new E.CrapsEngine({mode:'crapless', seed:1});
  assert.strictEqual(cl.mode, 'crapless');
  assert.strictEqual(cl.crapless, true);
  assert.strictEqual(cl.oddsMax, '2x');
  assert.throws(() => cl.placeBet('dontpass', {amount:5}), /dark-side/i);
  assert.throws(() => cl.placeBet('dontcome', {amount:5}), /dark-side/i);
  assert.throws(() => cl.placeBet('lay', {amount:10, number:4}), /dark-side/i);
  // Crapless place/buy numbers include 2,3,11,12.
  cl.placeBet('place', {amount:6, number:2});
  cl.placeBet('place', {amount:8, number:11});
  assert.ok(cl.bets.some(b => b.type === 'place' && b.number === 2));
  assert.ok(cl.bets.some(b => b.type === 'place' && b.number === 11));

  const bub = new E.CrapsEngine({mode:'bubble', seed:1});
  assert.strictEqual(bub.mode, 'bubble');
  assert.strictEqual(bub.bubble, true);
  assert.strictEqual(bub.crapless, false);
  assert.strictEqual(bub.oddsMax, '3-4-5x');
  // Bubble is modeled as a standard-bet machine; dark side remains legal.
  bub.placeBet('dontpass', {amount:5});
  assert.ok(bub.bets.some(b => b.type === 'dontpass'));

  // Historical callers that only pass crapless:true keep the old 3-4-5x default.
  const legacy = new E.CrapsEngine({crapless:true, seed:1});
  assert.strictEqual(legacy.mode, 'crapless');
  assert.strictEqual(legacy.oddsMax, '3-4-5x');
});

test('max odds honor 1x / 2x / 3-4-5x / 10x and crapless mappings', () => {
  const mk = (oddsMax, mode) => new E.CrapsEngine({mode:mode || 'standard', oddsMax, seed:1});
  const std = mk('1x');
  assert.strictEqual(std._oddsMax(10, 4), 10);
  assert.strictEqual(std._oddsMax(10, 5), 10);
  assert.strictEqual(std._oddsMax(10, 6), 10);
  const two = mk('2x');
  assert.strictEqual(two._oddsMax(10, 4), 20);
  assert.strictEqual(two._oddsMax(10, 6), 20);
  const ten = mk('10');
  assert.strictEqual(ten._oddsMax(10, 4), 100);
  assert.strictEqual(ten._oddsMax(10, 6), 100);
  const three = mk('3-4-5x');
  assert.strictEqual(three._oddsMax(10, 4), 30);
  assert.strictEqual(three._oddsMax(10, 10), 30);
  assert.strictEqual(three._oddsMax(10, 5), 40);
  assert.strictEqual(three._oddsMax(10, 9), 40);
  assert.strictEqual(three._oddsMax(10, 6), 50);
  assert.strictEqual(three._oddsMax(10, 8), 50);
  const cl = mk('3-4-5x', 'crapless');
  assert.strictEqual(cl._oddsMax(10, 2), 30);
  assert.strictEqual(cl._oddsMax(10, 3), 30);
  assert.strictEqual(cl._oddsMax(10, 11), 30);
  assert.strictEqual(cl._oddsMax(10, 12), 30);
  assert.strictEqual(cl._oddsMax(10, 6), 50);
});

/* ---------------- working/off settlement ---------------- */
function forceNextRoll(eng, d1, d2){
  const vals = [(d1 - 1 + 0.5) / 6, (d2 - 1 + 0.5) / 6];
  let i = 0;
  eng.rng = () => vals[i++ % 2];
}
test('working place bet loses on a seven-out; off place bet is returned', () => {
  const on = new E.CrapsEngine({mode:'standard', seed:1, bankroll:500});
  on.phase = 'point'; on.point = 6;
  on.placeBet('place', {amount:6, number:6});
  assert.strictEqual(on.bankroll, 494);
  forceNextRoll(on, 3, 4); // 7
  on.roll();
  assert.strictEqual(on.bankroll, 494, 'working place 6 must lose its $6');
  assert.strictEqual(on.bets.length, 0);

  const off = new E.CrapsEngine({mode:'standard', seed:1, bankroll:500});
  off.phase = 'point'; off.point = 6;
  const b = off.placeBet('place', {amount:6, number:6});
  off.setWorking(b.id, false);
  assert.strictEqual(off.bankroll, 494);
  forceNextRoll(off, 3, 4); // 7
  off.roll();
  assert.strictEqual(off.bankroll, 500, 'off place 6 must be returned on seven-out');
  assert.strictEqual(off.bets.length, 0);
});

test('come-out working settlement: place/hardway/lay resolve on the come-out', () => {
  // Working place 6 wins when the come-out is 6.
  const p = new E.CrapsEngine({mode:'standard', seed:1, bankroll:500, comeoutWorking:true});
  p.placeBet('place', {amount:6, number:6});
  forceNextRoll(p, 3, 3); // 6 hard
  p.roll();
  // 6 pays 7:6 on $6 = $7 profit, stake stays up.
  assert.strictEqual(p.bankroll, 501);
  assert.strictEqual(p.phase, 'point');
  assert.strictEqual(p.point, 6);
  assert.ok(p.bets.some(b => b.type === 'place' && b.number === 6));

  // Working place 6 loses on a come-out 7.
  const q = new E.CrapsEngine({mode:'standard', seed:1, bankroll:500, comeoutWorking:true});
  q.placeBet('place', {amount:6, number:6});
  forceNextRoll(q, 3, 4); // 7
  q.roll();
  assert.strictEqual(q.bankroll, 494);

  // Working hardway 6 wins on 3-3 and loses on easy 6.
  const h = new E.CrapsEngine({mode:'standard', seed:1, bankroll:500, comeoutWorking:true});
  const hb = h.placeBet('hardway', {amount:5, number:6});
  h.setWorking(hb.id, true); // hardways are off on the come-out by default
  forceNextRoll(h, 3, 3);
  h.roll();
  assert.strictEqual(h.bankroll, 540); // 9:1 on $5 = $45 profit, stake stays up
  const he = new E.CrapsEngine({mode:'standard', seed:1, bankroll:500, comeoutWorking:true});
  const heb = he.placeBet('hardway', {amount:5, number:6});
  he.setWorking(heb.id, true);
  forceNextRoll(he, 2, 4); // easy 6
  he.roll();
  assert.strictEqual(he.bankroll, 495, 'easy 6 must take down hard 6');

  // Lay 6 is always working and wins on a come-out 7.
  const l = new E.CrapsEngine({mode:'standard', seed:1, bankroll:500, comeoutWorking:true, layVig:'onwin'});
  l.placeBet('lay', {amount:60, number:6});
  assert.strictEqual(l.bankroll, 440);
  forceNextRoll(l, 3, 4); // 7
  l.roll();
  // $60 lay 6 wins 5:6 = $50, less 5% vig ($2.50 -> $3) = $47 profit, stake returned.
  assert.strictEqual(l.bankroll, 547);
});

/* ---------------- press / 2x ergonomics ---------------- */
test('pressBet raises an existing stack without duplicating it', () => {
  const e = new E.CrapsEngine({mode:'standard', seed:1, bankroll:500});
  const b = e.placeBet('place', {amount:30, number:6});
  e.pressBet(b.id, 60);
  assert.strictEqual(e.bets.filter(x=>x.type==='place' && x.number===6).length, 1, 'one stack');
  assert.strictEqual(b.amount, 60);
  assert.strictEqual(e.bankroll, 440, 'only the $30 increment is debited');
  // Undo via setBetAmount credits the difference back.
  e.setBetAmount(b.id, 30);
  assert.strictEqual(b.amount, 30);
  assert.strictEqual(e.bankroll, 470);
  // Unit rules still apply on the pressed total.
  assert.throws(() => e.pressBet(b.id, 61), /\$6 units/);
  // Buy press charges vig only on the increment.
  const e2 = new E.CrapsEngine({mode:'standard', seed:1, bankroll:500, buyVig:'upfront'});
  const bu = e2.placeBet('buy', {amount:20, number:4});
  const vig1 = bu.meta.vigPaid;
  e2.pressBet(bu.id, 40);
  assert.strictEqual(bu.amount, 40);
  assert.ok(bu.meta.vigPaid > vig1, 'additional vig on the increment');
});

/* ---------------- deterministic session results ---------------- */
test('seeded sessions are deterministic and historical defaults are unchanged', () => {
  const cases = [
    ['flat10', {seed:12345, tableMin:5, oddsMax:'3-4-5x', bankroll:500}, {maxRolls:300, maxShooters:40}],
    ['molly', {seed:12345, tableMin:5, oddsMax:'3-4-5x', bankroll:500}, {maxRolls:300, maxShooters:40}],
    ['dpLayHedge', {seed:77, tableMin:5, oddsMax:'2x', bankroll:500}, {maxRolls:300, maxShooters:40}],
    ['flat10', {seed:12345, tableMin:5, oddsMax:'3-4-5x', bankroll:500, crapless:true}, {maxRolls:300, maxShooters:40}]
  ];
  for (const [strat, opts, sess] of cases){
    const a = E.runSession(opts, strat, sess);
    const b = E.runSession(opts, strat, sess);
    assert.deepStrictEqual(a, b, 'same seed must reproduce ' + strat);
  }
  // Frozen historical result for the default flat-bet run.
  const r = E.runSession({seed:12345, tableMin:5, oddsMax:'3-4-5x', bankroll:500}, 'flat10', {maxRolls:300, maxShooters:40});
  assert.deepStrictEqual(r, {
    profit:-30, rolls:300, shooters:37, ruin:false, hitGoal:false, stopped:null,
    endBankroll:470, maxDrawdown:-30, action:900, theoretical:12.69, decisions:69
  });
});

console.log('\n' + passed + ' tests passed');
