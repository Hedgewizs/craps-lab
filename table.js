/* Craps Lab — Phase 7A professional single-side felt.
 * Built from public craps rules. No third-party branding or copy.
 * Wires into craps-engine.js via the existing placeBetUI()/renderAll()
 * functions in simulator.html. Engine results, batch pages and locale files
 * are intentionally untouched.
 */
Object.assign(I18N.en, {
  ct_chip:"Chip", ct_custom:"Custom",
  ct_lay:"LAY", ct_place:"PLACE", ct_buy:"BUY",
  ct_hardways:"HARDWAYS", ct_props:"PROPS & HOPS",
  ct_inside:"Inside", ct_outside:"Outside", ct_across:"Across",
  ct_repeat:"Rebet", ct_down:"Clear", ct_undo:"Undo", ct_double:"2×",
  ct_remove:"Remove mode", ct_roll:"ROLL", ct_dist:"Dice distribution",
  ct_rolls:"Roll ticker",
  ct_pass:"PASS LINE", ct_dontpass:"DON'T PASS · BAR 12",
  ct_come:"COME", ct_dontcome:"DON'T COME · BAR 12",
  ct_field:"FIELD", ct_field_sub:"2 · 3 · 4 · 9 · 10 · 11 · 12",
  ct_hard4:"HARD 4", ct_hard6:"HARD 6", ct_hard8:"HARD 8", ct_hard10:"HARD 10",
  ct_anyseven:"ANY 7", ct_anycraps:"ANY CRAPS", ct_horn:"HORN", ct_ce:"C & E", ct_hop:"HOP",
  ct_big6:"BIG 6", ct_big8:"BIG 8",
  ct_puck_on:"ON", ct_puck_off:"OFF",
  ct_sevens:"Sevens", ct_made:"Points made",
  ct_missed:"Points missed", ct_longest:"Longest hand", ct_rolls_unit:"rolls",
  ct_sevenout:"seven-out", ct_pointmade:"point made",
  ct_edge:"edge", ct_vig:"vig", ct_odds:"ODDS",
  ct_add_odds:"Add odds", ct_remove_hint:"Right-click any bet to remove it.",
  ct_no_bet:"No bet there.", ct_removed:"Bet removed.", ct_off:"OFF",
  ct_mode_standard:"Standard 3-4-5×", ct_mode_crapless:"Crapless", ct_mode_bubble:"Bubble",
  ct_rules_standard:"Standard: Pass, Don't Pass Bar 12, Come/DC, Field 2x/3x, separate Place/Buy/Lay on 4,5,6,8,9,10, compact hardways and props. Odds 1×/2×/3-4-5×/10× on eligible active Pass/Come. Place 6/8 in $6 units, 5/9 in $5 units, 4/10 in $5 units. Buy vig 5% upfront; Lay vig 5% on the win. Hardways are off on the come-out unless made working; declared-working Place/Buy/Hardway bets settle on the come-out and off bets stand.",
  ct_rules_crapless:"Crapless: no dark-side bets (no Don't Pass, Don't Come or Lay). Place/Buy include 2,3,4,5,6,8,9,10,11,12. Pass/Come resolve with 2,3,11,12 as points. Field 2x/3x. Odds 1×/2×/3-4-5×/10×; on this modeled preset 3-4-5× means 3× on 4/10 and 5× on 6/8, with 2/3/11/12 treated as 4/10-type points. Declared-working Place/Buy/Hardway bets settle on the come-out; off bets stand.",
  ct_rules_bubble:"Bubble: modeled as a single-player machine with the same standard bet set. No third-party branding. Rules vary by machine; this preset documents what is actually modeled: standard 3-4-5×, Field 2x/3x, Buy/Lay offered, Don't Pass Bar 12, no ATS/Fire/Repeater on the felt. Declared-working Place/Buy/Hardway bets settle on the come-out; off bets stand. Unsupported rule changes are not silently relabeled.",
  ct_working:"Working", ct_off_bet:"Off"
});
Object.assign(I18N.zh, {
  ct_chip:"籌碼", ct_custom:"自訂",
  ct_lay:"放注", ct_place:"置注", ct_buy:"買注",
  ct_hardways:"硬點", ct_props:"中心注與跳注",
  ct_inside:"內圈", ct_outside:"外圈", ct_across:"全押",
  ct_repeat:"重下", ct_down:"清除", ct_undo:"復原", ct_double:"2×",
  ct_remove:"移除模式", ct_roll:"擲骰", ct_dist:"點數分佈",
  ct_rolls:"擲骰跑馬燈",
  ct_pass:"過關線", ct_dontpass:"不過關 · 12 和局",
  ct_come:"來注", ct_dontcome:"不來注 · 12 和局",
  ct_field:"場注", ct_field_sub:"2 · 3 · 4 · 9 · 10 · 11 · 12",
  ct_hard4:"硬 4", ct_hard6:"硬 6", ct_hard8:"硬 8", ct_hard10:"硬 10",
  ct_anyseven:"任意 7", ct_anycraps:"任意 Craps", ct_horn:"號角", ct_ce:"C & E", ct_hop:"跳注",
  ct_big6:"大 6", ct_big8:"大 8",
  ct_puck_on:"開", ct_puck_off:"關",
  ct_sevens:"七點", ct_made:"過關點數",
  ct_missed:"未過點數", ct_longest:"最長手氣", ct_rolls_unit:"次",
  ct_sevenout:"七點出局", ct_pointmade:"點數過關",
  ct_edge:"優勢", ct_vig:"抽水", ct_odds:"賠率",
  ct_add_odds:"加賠率注", ct_remove_hint:"在任何注上按右鍵即可移除。",
  ct_no_bet:"這裡沒有注。", ct_removed:"已移除注碼。", ct_off:"關",
  ct_mode_standard:"標準 3-4-5×", ct_mode_crapless:"無七點", ct_mode_bubble:"泡泡機",
  ct_rules_standard:"標準桌：過關線、不過關 12 和局、來注/不來注、場注 2 倍/3 倍、4/5/6/8/9/10 分開置注/買注/放注、硬點與中心注。過關線/來注可加 1×/2×/3-4-5×/10× 賠率。置注 6/8 以 $6 為單位，5/9 以 $5 為單位，4/10 以 $5 為單位。買注抽水 5% 預付；放注抽水 5% 於贏注時收取。開骰時硬點預設關閉，除非設為 working。",
  ct_rules_crapless:"無七點桌：沒有暗面注（不過關、不來注、放注）。置注/買注包含 2,3,4,5,6,8,9,10,11,12。過關線/來注把 2,3,11,12 視為點數。場注 2 倍/3 倍。賠率 1×/2×/3-4-5×/10×；此模型中的 3-4-5× 代表 4/10 給 3×、6/8 給 5×，2/3/11/12 以 4/10 類型處理。",
  ct_rules_bubble:"泡泡機：以單人機台建模，使用相同標準注種。沒有第三方品牌。各機台規則不同；此預設明確記錄實際建模內容：標準 3-4-5×、場注 2 倍/3 倍、提供買注/放注、不過關 12 和局、桌布不顯示 ATS/Fire/Repeater。不支援的規則變更不會被默默改標。",
  ct_working:"作用中", ct_off_bet:"關閉"
});

/* ---------- table state ---------- */
let ctChip = 10;
let ctHistory = [];          // {d1,d2,total,outcome:'made'|'sevenout'|null}
let ctStats = null;
let ctRemoveMode = false;
let ctLastPlacement = null;
let ctLastBets = [];
let ctUndoLog = [];

function ctLoadChip(){
  try {
    const v = JSON.parse(localStorage.getItem('crapslab_chip'));
    if (v > 0) ctChip = v;
  } catch(e){}
}
function ctSaveChip(){
  try { localStorage.setItem('crapslab_chip', JSON.stringify(ctChip)); } catch(e){}
}
ctLoadChip();

function ctResetStats(){
  ctStats = { sevens:0, made:0, missed:0, hand:0, longest:0, rolls:0 };
  ctHistory = [];
}
ctResetStats();

function ctPlaceNums(){
  return (typeof eng !== 'undefined' && eng && eng.crapless)
    ? [2,3,4,5,6,8,9,10,11,12] : [4,5,6,8,9,10];
}
function ctDarkAllowed(){
  return !(typeof eng !== 'undefined' && eng && eng.crapless);
}
function ctModeLabel(){
  if (typeof eng === 'undefined' || !eng) return t('ct_mode_standard');
  const m = eng.mode || (eng.crapless ? 'crapless' : 'standard');
  if (m === 'crapless') return t('ct_mode_crapless');
  if (m === 'bubble') return t('ct_mode_bubble');
  return t('ct_mode_standard');
}
function ctLog(msg){ if (typeof log === 'function') log(msg); }
function ctMoney(n){ return '$' + (Math.round(n*100)/100).toLocaleString('en-US'); }
function ctEdgePct(v){ return (Math.round(v*10000)/100) + '%'; }
function ctEdgeFor(bet){
  if (typeof betEdge === 'function') return betEdge(bet, (typeof eng !== 'undefined' && eng) ? eng : {});
  return 0;
}
function ctEdgeLabel(bet){
  // Every badge is the actual modeled edge for that bet and amount — never one
  // blanket vig. Buy/Lay include their 5% vig with the $1 minimum.
  return ctEdgePct(ctEdgeFor(bet));
}
function ctZoneKey(bet){
  switch (bet.type) {
    case 'pass': return 'pass';
    case 'dontpass': return 'dontpass';
    case 'come': return bet.number ? 'place-' + bet.number : 'come';
    case 'dontcome': return bet.number ? 'place-' + bet.number : 'dontcome';
    case 'place': return 'place-' + bet.number;
    case 'buy': return 'buy-' + bet.number;
    case 'lay': return 'lay-' + bet.number;
    case 'hardway': return 'hardway-' + bet.number;
    case 'field': return 'field';
    case 'anyseven': return 'anyseven';
    case 'anycraps': return 'anycraps';
    case 'horn': return 'horn';
    case 'ce': return 'ce';
    case 'hop': return 'hop';
    case 'big68': return 'big68-' + bet.number;
    case 'odds': {
      if (typeof eng === 'undefined' || !eng) return null;
      const p = eng.bets.find(x => x.id === bet.parentId);
      return p ? ctZoneKey(p) : null;
    }
    default: return null;
  }
}

/* ---------- amount rounding ---------- */
function ctUnit(type, n){
  if (type === 'place') {
    if (n === 6 || n === 8) return 6;
    if (n === 2 || n === 12) return 2;
    if (n === 3 || n === 11) return 4;
    return 5;
  }
  if (type === 'buy') {
    if (n === 6 || n === 8) return 5;
    if (n === 5 || n === 9) return 2;
    return 1;
  }
  if (type === 'lay') {
    if (n === 4 || n === 10) return 2;
    if (n === 5 || n === 9) return 3;
    if (n === 6 || n === 8) return 6;
    return 1;
  }
  if (type === 'odds') {
    if (n === 6 || n === 8) return 5;  // 6:5 true odds -> $5 units
    if (n === 5 || n === 9) return 2;
    return 1;
  }
  if (type === 'horn') return 4;
  if (type === 'ce') return 2;
  return 1;
}
function ctRoundAmount(type, n, amount){
  const u = ctUnit(type, n);
  const min = (typeof eng !== 'undefined' && eng && eng.tableMin) ? eng.tableMin : 1;
  let a = Math.max(min, Math.ceil(amount / u) * u);
  return a;
}

/* ---------- build the felt ---------- */
function ctMiniDie(v){
  const p = {1:[50,50],2:[30,30,70,70],3:[30,30,50,50,70,70],4:[32,32,68,32,32,68,68,68],5:[32,32,68,32,50,50,32,68,68,68],6:[32,28,68,28,32,50,68,50,32,72,68,72]}[v];
  if (!p) return '';
  let c = '';
  for (let i=0; i<p.length; i+=2) c += `<circle cx="${p[i]}" cy="${p[i+1]}" r="9" fill="#111"/>`;
  return `<svg viewBox="0 0 100 100" class="ct-minidie" aria-hidden="true">${c}</svg>`;
}
function ctNumLabel(n){
  return n === 6 ? (LANG==='zh'?'六':'SIX') : n === 9 ? (LANG==='zh'?'九':'NINE') : String(n);
}
function ctNumBox(n){
  const placeEdge = ctEdgeFor({type:'place', number:n, amount:ctChip});
  const buyEdge = ctEdgeFor({type:'buy', number:n, amount:ctChip});
  const layEdge = ctEdgeFor({type:'lay', number:n, amount:ctChip});
  const lay = ctDarkAllowed() ? `
      <div class="ct-lay" data-bet="lay" data-number="${n}" role="button" tabindex="0" aria-label="Lay ${n}">
        <span>${t('ct_lay')} ${n}</span><span class="ct-edge">${ctEdgePct(layEdge)}</span>
        <span class="ct-chips" data-chips="lay-${n}"></span>
      </div>` : '';
  return `
    <div class="ct-numbox">
      ${lay}
      <div class="ct-zone ct-num" data-bet="place" data-number="${n}" role="button" tabindex="0" aria-label="Place ${n}">
        <span class="ct-zlabel">${ctNumLabel(n)}</span>
        <span class="ct-puckslot" data-puckslot="${n}"></span>
        <span class="ct-edge">${ctEdgePct(placeEdge)}</span>
        <span class="ct-chips" data-chips="place-${n}"></span>
      </div>
      <div class="ct-pb">
        <span data-bet="place" data-number="${n}" role="button" tabindex="0">${t('ct_place')}<span class="ct-edge">${ctEdgePct(placeEdge)}</span><span class="ct-chips" data-chips="place-${n}"></span></span>
        <span data-bet="buy" data-number="${n}" role="button" tabindex="0">${t('ct_buy')}<span class="ct-edge">${ctEdgePct(buyEdge)}</span><span class="ct-chips" data-chips="buy-${n}"></span></span>
      </div>
    </div>`;
}
function ctHardBox(n){
  const dice = {4:[2,2],6:[3,3],8:[4,4],10:[5,5]}[n];
  const pay = {4:'7 TO 1',6:'9 TO 1',8:'9 TO 1',10:'7 TO 1'}[n];
  return `
    <div class="ct-zone ct-hardbox" data-bet="hardway" data-number="${n}" role="button" tabindex="0" aria-label="Hard ${n}">
      <span class="ct-dicepair">${ctMiniDie(dice[0])}${ctMiniDie(dice[1])}</span>
      <span class="ct-hardlab">${t('ct_hard'+n)} · ${LANG==='zh'?pay.replace(' TO ',' 賠 '):pay}</span>
      <span class="ct-edge">${ctEdgePct(ctEdgeFor({type:'hardway',number:n,amount:ctChip}))}</span>
      <span class="ct-chips" data-chips="hardway-${n}"></span>
    </div>`;
}
function ctHopBox(d1,d2,pay){
  return `
    <div class="ct-zone ct-hopbox" data-bet="hop" data-d1="${d1}" data-d2="${d2}" role="button" tabindex="0" aria-label="Hop ${d1}-${d2}">
      <span class="ct-dicepair">${ctMiniDie(d1)}${ctMiniDie(d2)}</span>
      <span class="ct-hardlab">${LANG==='zh'?pay.replace(' TO ',' 賠 '):pay}</span>
      <span class="ct-edge">${ctEdgePct(ctEdgeFor({type:'hop',amount:ctChip,meta:{hard:d1===d2}}))}</span>
      <span class="ct-chips" data-chips="hop"></span>
    </div>`;
}

function buildTable(){
  const host = document.getElementById('crapstable');
  if (!host) return;
  const nums = ctPlaceNums();
  const dark = ctDarkAllowed();
  const numBoxes = nums.map(ctNumBox).join('');
  const hardBoxes = [4,6,8,10].map(ctHardBox).join('');
  const hopBoxes = ctHopBox(1,1,'30 TO 1') + ctHopBox(6,6,'30 TO 1') + ctHopBox(1,2,'15 TO 1') + ctHopBox(5,6,'15 TO 1');
  const fieldEdge = ctEdgePct(ctEdgeFor({type:'field',amount:ctChip}));

  host.innerHTML = `
  <div class="ct-wrap">
    <div class="ct-tablescroll">
      <div class="ct-felt ct-wide" id="ct-felt">
        <div class="ct-felt-head">
          <div class="ct-brand">${ctModeLabel()} <span class="ct-sep">·</span> <span class="ct-sub">${t('ct_remove_hint')}</span></div>
          <div class="ct-puckline"><span class="ct-pucklabel">PUCK</span> <span id="ct-pucktext">${t('ct_puck_off')}</span></div>
        </div>
        <div class="ct-toprow">
          <div class="ct-place-row">${numBoxes}</div>
          <div class="ct-dccol">
            <div class="ct-puckbox"><span class="ct-puckslot" data-puckslot="off"></span></div>
            ${dark ? `<div class="ct-zone ct-dontcome" data-bet="dontcome" role="button" tabindex="0" aria-label="Don't Come">
              <span class="ct-zlabel ct-vert">${t('ct_dontcome')}</span>
              <span class="ct-edge">${ctEdgePct(ctEdgeFor({type:'dontcome',amount:ctChip}))}</span>
              <span class="ct-chips" data-chips="dontcome"></span>
            </div>` : ''}
          </div>
        </div>
        <div class="ct-botrow">
          <div class="ct-panel">
            <div class="ct-paneltitle">${t('ct_hardways')}</div>
            <div class="ct-hardgrid">${hardBoxes}</div>
            <div class="ct-bigrow">
              <div class="ct-zone ct-big" data-bet="big68" data-number="6" role="button" tabindex="0"><span class="ct-zlabel">${t('ct_big6')}</span><span class="ct-edge">${ctEdgePct(ctEdgeFor({type:'big68',number:6,amount:ctChip}))}</span><span class="ct-chips" data-chips="big68-6"></span></div>
              <div class="ct-zone ct-big" data-bet="big68" data-number="8" role="button" tabindex="0"><span class="ct-zlabel">${t('ct_big8')}</span><span class="ct-edge">${ctEdgePct(ctEdgeFor({type:'big68',number:8,amount:ctChip}))}</span><span class="ct-chips" data-chips="big68-8"></span></div>
            </div>
          </div>
          <div class="ct-panel">
            <div class="ct-paneltitle">${t('ct_props')}</div>
            <div class="ct-zone ct-prop" data-bet="anyseven" role="button" tabindex="0"><span class="ct-zlabel">${t('ct_anyseven')}</span><span class="ct-odds">4 TO 1</span><span class="ct-edge">${ctEdgePct(ctEdgeFor({type:'anyseven',amount:ctChip}))}</span><span class="ct-chips" data-chips="anyseven"></span></div>
            <div class="ct-hopgrid">${hopBoxes}</div>
            <div class="ct-propsrow2">
              <div class="ct-zone ct-prop" data-bet="anycraps" role="button" tabindex="0"><span class="ct-zlabel">${t('ct_anycraps')}</span><span class="ct-odds">7 TO 1</span><span class="ct-edge">${ctEdgePct(ctEdgeFor({type:'anycraps',amount:ctChip}))}</span><span class="ct-chips" data-chips="anycraps"></span></div>
              <div class="ct-zone ct-prop" data-bet="horn" role="button" tabindex="0"><span class="ct-zlabel">${t('ct_horn')}</span><span class="ct-odds">2·3·11·12</span><span class="ct-edge">${ctEdgePct(ctEdgeFor({type:'horn',amount:ctChip}))}</span><span class="ct-chips" data-chips="horn"></span></div>
              <div class="ct-zone ct-prop" data-bet="ce" role="button" tabindex="0"><span class="ct-zlabel">${t('ct_ce')}</span><span class="ct-odds">2:1 + 7:1</span><span class="ct-edge">${ctEdgePct(ctEdgeFor({type:'ce',amount:ctChip}))}</span><span class="ct-chips" data-chips="ce"></span></div>
            </div>
            <div class="ct-zone ct-prop ct-hopzone" role="button" tabindex="0">
              <span class="ct-zlabel">${t('ct_hop')}</span>
              <span class="ct-hopctl">
                <select id="ct-hop-d1" aria-label="Hop die 1">${[1,2,3,4,5,6].map(v=>`<option>${v}</option>`).join('')}</select>
                <select id="ct-hop-d2" aria-label="Hop die 2">${[1,2,3,4,5,6].map(v=>`<option>${v}</option>`).join('')}</select>
                <button class="ct-hopgo" data-bet="hop" type="button">✓</button>
              </span>
              <span class="ct-chips" data-chips="hop"></span>
            </div>
          </div>
          <div class="ct-bands">
            <div class="ct-zone ct-come" data-bet="come" role="button" tabindex="0">
              <span class="ct-zlabel">${t('ct_come')}</span>
              <span class="ct-edge">${ctEdgePct(ctEdgeFor({type:'come',amount:ctChip}))}</span>
              <span class="ct-chips" data-chips="come"></span>
            </div>
            <div class="ct-zone ct-field" data-bet="field" role="button" tabindex="0">
              <span class="ct-fieldnums"><span class="ct-fcirc">2</span><span>3</span><span>4</span><span>9</span><span>10</span><span>11</span><span class="ct-fcirc">12</span></span>
              <span class="ct-zlabel">${t('ct_field')}</span>
              <span class="ct-edge">${fieldEdge}</span>
              <span class="ct-chips" data-chips="field"></span>
            </div>
            ${dark ? `<div class="ct-zone ct-dontpass" data-bet="dontpass" role="button" tabindex="0">
              <span class="ct-zlabel ct-red">${t('ct_dontpass')}</span>
              <span class="ct-edge">${ctEdgePct(ctEdgeFor({type:'dontpass',amount:ctChip}))}</span>
              <span class="ct-chips" data-chips="dontpass"></span>
            </div>` : ''}
            <div class="ct-zone ct-pass" data-bet="pass" role="button" tabindex="0">
              <span class="ct-zlabel">${t('ct_pass')}</span>
              <span class="ct-edge">${ctEdgePct(ctEdgeFor({type:'pass',amount:ctChip}))}</span>
              <span class="ct-chips" data-chips="pass"></span>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="ct-rackbar">
      <span class="ct-chipbar-label">${t('ct_chip')}</span>
      ${[5,10,25,100,500].map(v=>`<button class="ct-chipbtn${v===ctChip?' active':''}" type="button" data-chip="${v}" aria-pressed="${v===ctChip}">$${v}</button>`).join('')}
      <input type="number" id="ct-custom" class="ct-custom" placeholder="${t('ct_custom')}" min="1" inputmode="numeric">
      <span class="ct-racksep"></span>
      <button class="btn small" type="button" onclick="ctQuick('outside')">${t('ct_outside')}</button>
      <button class="btn small" type="button" onclick="ctQuick('inside')">${t('ct_inside')}</button>
      <button class="btn small" type="button" onclick="ctQuick('across')">${t('ct_across')}</button>
      <span class="ct-racksep"></span>
      <button class="btn small ghost" type="button" onclick="ctRebet()">${t('ct_repeat')}</button>
      <button class="btn small ghost" type="button" onclick="ctUndo()">${t('ct_undo')}</button>
      <button class="btn small ghost" type="button" onclick="ctClear()">${t('ct_down')}</button>
      <button class="btn small ghost" type="button" onclick="ctDouble()">${t('ct_double')}</button>
      <button class="btn small ghost" type="button" id="ct-removebtn" aria-pressed="false" onclick="ctToggleRemove()">${t('ct_remove')}</button>
      <button class="btn ct-rollbtn" type="button" onclick="doRoll()">${t('ct_roll')}</button>
    </div>
    <div class="ct-histwrap">
      <div class="ct-histhead">${t('ct_rolls')}</div>
      <div class="ct-ticker" id="ct-ticker"></div>
      <div class="ct-histhead">${t('ct_dist')}</div>
      <div class="ct-dist" id="ct-dist"></div>
      <div class="ct-history" id="ct-history"></div>
      <div class="ct-handstats" id="ct-handstats"></div>
    </div>
  </div>`;

  // chip selector
  host.querySelectorAll('[data-chip]').forEach(b=>{
    b.addEventListener('click', ()=>{
      ctChip = +b.dataset.chip;
      ctSaveChip();
      const custom = document.getElementById('ct-custom');
      if (custom) custom.value = '';
      host.querySelectorAll('[data-chip]').forEach(x=>{
        const on = x === b;
        x.classList.toggle('active', on);
        x.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      // Buy/Lay edge badges depend on the selected chip amount, so refresh them.
      buildTable();
    });
  });
  const custom = document.getElementById('ct-custom');
  if (custom) custom.addEventListener('input', ()=>{
    const v = +custom.value;
    if (v > 0) {
      ctChip = v;
      ctSaveChip();
      host.querySelectorAll('[data-chip]').forEach(x=>{ x.classList.remove('active'); x.setAttribute('aria-pressed','false'); });
    }
  });
  if (custom) custom.addEventListener('change', ()=>{ if (ctChip > 0) buildTable(); });

  // click-to-place and right-click-to-remove
  const felt = document.getElementById('ct-felt');
  felt.addEventListener('click', e=>{
    // Selecting hop dice must not also place a hop bet.
    if (e.target.closest('select')) return;
    const z = e.target.closest('[data-bet]');
    if (!z || typeof eng === 'undefined' || !eng) return;
    if (ctRemoveMode) { ctRemoveAtZone(z); return; }
    ctPlaceFromZone(z);
  });
  felt.addEventListener('contextmenu', e=>{
    const z = e.target.closest('[data-bet]');
    if (!z || typeof eng === 'undefined' || !eng) return;
    e.preventDefault();
    ctRemoveAtZone(z);
  });
  felt.addEventListener('keydown', e=>{
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const z = e.target.closest('[data-bet]');
    if (!z) return;
    e.preventDefault();
    if (ctRemoveMode) ctRemoveAtZone(z); else ctPlaceFromZone(z);
  });

  renderTable();
  renderHistory();
  if (ctRemoveMode) {
    const f = document.getElementById('ct-felt');
    if (f) f.classList.add('ct-remove-on');
    const rb = document.getElementById('ct-removebtn');
    if (rb) { rb.classList.add('active'); rb.setAttribute('aria-pressed','true'); }
  }
}

function ctPlaceFromZone(z){
  const type = z.dataset.bet;
  const n = z.dataset.number ? +z.dataset.number : null;
  let amount = ctChip;
  if (type === 'hop') {
    let d1, d2;
    if (z.dataset.d1) { d1 = +z.dataset.d1; d2 = +z.dataset.d2; }
    else {
      d1 = +(document.getElementById('ct-hop-d1') || {}).value || 1;
      d2 = +(document.getElementById('ct-hop-d2') || {}).value || 1;
    }
    ctPlaceBet('hop', { amount: ctRoundAmount('hop', null, amount), d1, d2, hard: d1===d2 });
    return;
  }
  amount = ctRoundAmount(type, n, amount);
  ctPlaceBet(type, { amount, number: n === null ? undefined : n });
}

function ctPlaceBet(type, params){
  if (typeof placeBetUI !== 'function') return false;
  const before = (typeof eng !== 'undefined' && eng) ? eng.bets.length : 0;
  const res = placeBetUI(type, params);
  const after = (typeof eng !== 'undefined' && eng) ? eng.bets.length : 0;
  if (after > before) {
    ctLastPlacement = { type, params: Object.assign({}, params) };
    ctLastBets = ctSnapshotBets();
  }
  return res;
}

function ctSnapshotBets(){
  if (typeof eng === 'undefined' || !eng) return [];
  return eng.bets.filter(b=>!b.parentId).map(b=>({
    type:b.type, amount:b.amount, number:b.number,
    meta: b.meta ? Object.assign({}, b.meta) : null
  }));
}

function ctRemoveAtZone(z){
  if (typeof eng === 'undefined' || !eng) return;
  const type = z.dataset.bet;
  const n = z.dataset.number ? +z.dataset.number : null;
  const key = type === 'hop' ? 'hop' : (n === null ? type : type + '-' + n);
  const matches = eng.bets.filter(b=>{
    const k = ctZoneKey(b);
    if (key === 'hop') return k === 'hop';
    if (k !== key) return false;
    // A place box also carries traveling Come chips; clicking Place removes a
    // Place bet, not a Come bet that happens to share the same zone key.
    if (type === 'place' || type === 'buy' || type === 'lay' || type === 'hardway') return b.type === type;
    return true;
  });
  if (!matches.length) { ctLog(t('ct_no_bet')); return; }
  const last = matches[matches.length-1];
  eng.removeBet(last.id);
  ctLog(t('ct_removed'));
  renderAll();
}

function ctToggleRemove(){
  ctRemoveMode = !ctRemoveMode;
  const b = document.getElementById('ct-removebtn');
  if (b) { b.setAttribute('aria-pressed', ctRemoveMode ? 'true' : 'false'); b.classList.toggle('active', ctRemoveMode); }
  const f = document.getElementById('ct-felt');
  if (f) f.classList.toggle('ct-remove-on', ctRemoveMode);
}

/* ---------- render chips + puck ---------- */
function renderTable(){
  if (typeof eng === 'undefined' || !eng) return;
  const host = document.getElementById('crapstable');
  if (!host) return;
  const felt = document.getElementById('ct-felt');
  if (!felt) { buildTable(); return; }

  // rebuild if the place-number set changed (standard <-> crapless)
  const nums = ctPlaceNums();
  const firstRow = host.querySelector('.ct-place-row');
  const cur = firstRow ? [...firstRow.querySelectorAll('.ct-num')].map(x=>+x.dataset.number).join(',') : '';
  if (cur !== nums.join(',')) { buildTable(); return; }

  host.querySelectorAll('[data-chips]').forEach(el=>{ el.innerHTML=''; });
  host.querySelectorAll('[data-puckslot]').forEach(el=>{ el.innerHTML=''; });
  host.querySelectorAll('.ct-zone, .ct-lay, .ct-pb span').forEach(el=>el.classList.remove('has-bet','is-off','is-point'));

  const byZone = {};
  eng.bets.forEach(b=>{
    const k = ctZoneKey(b);
    if (!k) return;
    (byZone[k] = byZone[k] || []).push(b);
  });
  Object.keys(byZone).forEach(k=>{
    const els = host.querySelectorAll(`[data-chips="${k}"]`);
    if (!els.length) return;
    const list = byZone[k];
    const total = list.reduce((s,b)=>s+b.amount,0);
    const anyOff = list.some(b=>b.working === false);
    const chips = list.slice(0,4).map((b,i)=>`<span class="ct-chip c${i%4}"></span>`).join('');
    els.forEach(el=>{
      el.innerHTML = chips + `<span class="ct-amt">${ctMoney(total)}</span>`;
      const zone = el.closest('.ct-zone, .ct-lay, .ct-pb span');
      if (zone) {
        zone.classList.add('has-bet');
        if (anyOff) zone.classList.add('is-off');
      }
    });
  });

  if (eng.phase === 'point' && eng.point) {
    host.querySelectorAll(`[data-puckslot="${eng.point}"]`).forEach(slot=>{
      slot.innerHTML = `<span class="ct-puck on">${t('ct_puck_on')}</span>`;
      const z = slot.closest('.ct-zone');
      if (z) z.classList.add('is-point');
    });
    const pt = document.getElementById('ct-pucktext');
    if (pt) pt.textContent = `${t('ct_puck_on')} ${eng.point}`;
  } else {
    const slot = host.querySelector('[data-puckslot="off"]');
    if (slot) slot.innerHTML = `<span class="ct-puck off">${t('ct_puck_off')}</span>`;
    const pt = document.getElementById('ct-pucktext');
    if (pt) pt.textContent = t('ct_puck_off');
  }
}

/* ---------- history / ticker / distribution ---------- */
function ctRecordRoll(ev){
  if (!ev) return;
  const r = ev.find(e=>e.t==='roll');
  if (!r) return;
  const seven = ev.find(e=>e.t==='sevenout');
  const made = ev.find(e=>e.t==='pointmade');
  ctHistory.push({d1:r.d1, d2:r.d2, total:r.total, outcome: seven?'sevenout':(made?'made':null)});
  if (ctHistory.length > 120) ctHistory.shift();
  ctStats.rolls++;
  ctStats.hand++;
  if (r.total === 7) ctStats.sevens++;
  if (seven) { ctStats.missed++; ctStats.longest = Math.max(ctStats.longest, ctStats.hand); ctStats.hand = 0; }
  if (made) { ctStats.made++; ctStats.longest = Math.max(ctStats.longest, ctStats.hand); ctStats.hand = 0; }
  renderHistory();
}

function renderHistory(){
  const ticker = document.getElementById('ct-ticker');
  if (ticker) {
    ticker.innerHTML = ctHistory.slice(-20).map(h=>{
      const cls = h.outcome === 'sevenout' ? ' seven' : (h.outcome === 'made' ? ' made' : '');
      return `<span class="ct-tick${cls}" title="${h.d1}-${h.d2}">${h.total}</span>`;
    }).join('') || '<span class="muted">—</span>';
    ticker.scrollLeft = ticker.scrollWidth;
  }
  const dist = document.getElementById('ct-dist');
  if (dist) {
    const counts = {};
    for (let i=2;i<=12;i++) counts[i]=0;
    ctHistory.forEach(h=>{ counts[h.total] = (counts[h.total]||0)+1; });
    const mx = Math.max(1, ...Object.values(counts));
    dist.innerHTML = Object.keys(counts).map(k=>`
      <div class="ct-distcol">
        <div class="ct-distn">${counts[k]||''}</div>
        <div class="ct-distbar" style="height:${Math.max(3, Math.round(counts[k]/mx*54))}px"></div>
        <div class="ct-distl">${k}</div>
      </div>`).join('');
  }
  const hist = document.getElementById('ct-history');
  if (hist) {
    hist.innerHTML = ctHistory.slice(-40).map(h=>{
      const cls = h.outcome === 'sevenout' ? ' seven' : (h.outcome === 'made' ? ' made' : '');
      return `<div class="ct-roll${cls}" title="${h.d1}-${h.d2}"><span class="ct-roll-dice">${ctMiniDie(h.d1)}${ctMiniDie(h.d2)}</span><span class="ct-roll-total">${h.total}</span></div>`;
    }).join('') || '<span class="muted">—</span>';
    hist.scrollLeft = hist.scrollWidth;
  }
  const stats = document.getElementById('ct-handstats');
  if (stats && ctStats) {
    stats.innerHTML = `<span>🎲 ${t('ct_sevens')}: <b>${ctStats.sevens}</b></span><span class="pos">✅ ${t('ct_made')}: <b>${ctStats.made}</b></span><span class="neg">❌ ${t('ct_missed')}: <b>${ctStats.missed}</b></span><span>🔥 ${t('ct_longest')}: <b>${ctStats.longest}</b> ${t('ct_rolls_unit')}</span>`;
  }
}

/* ---------- quick actions ---------- */
function ctQuick(kind){
  if (typeof eng === 'undefined' || !eng) return;
  const nums = ctPlaceNums();
  const set = kind === 'inside' ? [5,6,8,9] : kind === 'outside' ? [4,5,9,10] : nums;
  set.forEach(n=>{
    if (!nums.includes(n)) return;
    if (eng.bets.some(b=>b.type==='place' && b.number===n)) return;
    ctPlaceBet('place', { amount: ctRoundAmount('place', n, ctChip), number:n });
  });
}
function ctUndo(){
  if (typeof eng === 'undefined' || !eng) return;
  if (ctUndoLog.length){
    const a = ctUndoLog.pop();
    try { eng.setBetAmount(a.id, a.prevAmount); } catch(e){}
    renderAll();
    return;
  }
  if (!eng.bets.length) return;
  const last = eng.bets[eng.bets.length-1];
  eng.removeBet(last.id);
  renderAll();
}
function ctClear(){
  if (typeof eng === 'undefined' || !eng) return;
  ctLastBets = ctSnapshotBets();
  eng.clearBets();
  renderAll();
}
function ctRebet(){
  if (typeof eng === 'undefined' || !eng) return;
  const source = ctLastBets.length ? ctLastBets : (ctLastPlacement ? [ctLastPlacement] : []);
  if (!source.length) { ctLog(t('ct_no_bet')); return; }
  source.forEach(b=>{
    if (b.type === 'odds') return;
    ctPlaceBet(b.type, { amount:b.amount, number:b.number, d1:b.meta&&b.meta.d1, d2:b.meta&&b.meta.d2, hard:b.meta&&b.meta.hard });
  });
}
function ctDouble(){
  if (typeof eng === 'undefined' || !eng) return;
  const targets = eng.bets.filter(b=>b.type==='place' || b.type==='buy' || b.type==='hardway');
  if (!targets.length) { ctLog(t('ct_no_bet')); return; }
  targets.forEach(b=>{
    try {
      const prev = b.amount;
      eng.pressBet(b.id, prev*2);
      ctUndoLog.push({id:b.id, prevAmount:prev});
    } catch(e){ ctLog(e.message); }
  });
  renderAll();
}
function ctRepeat(){ ctRebet(); }
function ctAddOdds(parentId){
  if (typeof eng === 'undefined' || !eng) return;
  const parent = eng.bets.find(b=>b.id===parentId);
  if (!parent) return;
  if (!['pass','come','dontpass','dontcome'].includes(parent.type)) return;
  const num = parent.number || eng.point;
  if (!num) { ctLog(t('ct_no_bet')); return; }
  const max = eng._oddsMax(parent.amount, num);
  const existing = eng.bets.filter(o=>o.type==='odds' && o.parentId===parent.id)
    .reduce((s,o)=>s+o.amount,0);
  const remaining = max - existing;
  const unit = ctUnit('odds', num);
  if (remaining < unit) { ctLog(t('ct_odds')+' max'); return; }
  let amt = ctRoundAmount('odds', num, Math.min(ctChip, remaining));
  if (amt > remaining) amt = Math.floor(remaining / unit) * unit;
  if (amt < (eng.tableMin||1)) { ctLog(t('ct_no_bet')); return; }
  ctPlaceBet('odds', { amount:amt, parentId:parent.id });
}
