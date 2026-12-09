/* Daily-limit card for Claude Code chat. The chat only sends a tiny stub (data-* values); everything else lives here.
   Submit copies the answers; a local watcher runs the council and publishes a one-word verdict to v/<code>.txt. */
(function () {
  var R = document.getElementById('lc'); if (!R || R.dataset.ready) return; R.dataset.ready = 1;
  var D = R.dataset, BASE = 'https://cdn.jsdelivr.net/gh/Solomon-69/UI-components@main/limit-card/v/';
  var css = '.lc{font:13px/1.4 var(--font-sans);display:flex;flex-direction:column;gap:16px}.lc *{box-sizing:border-box;margin:0}'
  + '.lc .top{display:flex;gap:14px;align-items:center}.lc svg{width:56px;flex:none}.lc .top b{font-size:15px;font-weight:500}.lc .m{color:var(--text-secondary)}'
  + '.lc .g{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}.lc .g div{padding:10px 12px;border-radius:16px;background:#8881}.lc .g span{display:block;font-size:15px;font-variant-numeric:tabular-nums}'
  + '.lc .q{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.lc label{display:block;color:var(--text-secondary);margin-bottom:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
  + '.lc input{width:100%;height:40px;border-radius:16px;padding:0 14px;outline:none;background:#8881;border:2px solid transparent;box-shadow:none;color:var(--text-primary,inherit);font:inherit;transition:border-color .18s ease-out}'
  + '.lc input:focus{border-color:#8885}.lc input.bad{border-color:#FFB020}.lc input:disabled{opacity:.7}'
  + '.lc .yb{display:grid;grid-template-columns:1fr 1fr;gap:10px}'
  + '.lc .k{height:40px;width:100%;border-radius:16px;cursor:pointer;font:500 13px var(--font-sans);color:var(--text-primary,inherit);border:2px solid #8884;background:transparent;box-shadow:0 4px 0 #8884;transition:transform .1s ease-out,box-shadow .1s ease-out,filter .18s ease-out,background-color .18s ease-out}'
  + '.lc .k:hover{filter:brightness(.92)}.lc .k:active{transform:translateY(4px);box-shadow:0 0 0 transparent}.lc .k:disabled{cursor:default;opacity:.7;filter:none;transform:none}'
  + '.lc .y.on,.lc .ok{background:#58CC02;border-color:#58A700;box-shadow:0 4px 0 #58A700;color:#fff}.lc .no.on,.lc .nok{background:#FF4B4B;border-color:#EA2B2B;box-shadow:0 4px 0 #EA2B2B;color:#fff}'
  + '.lc .pb{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin-top:10px}.lc .pb i{height:6px;border-radius:3px;background:#8883;transition:background-color .25s ease-out}.lc .pb i.on{background:#58CC02}'
  + '.lc #b{margin-top:6px;height:46px;font-size:15px}.lc #b.go{background:#58CC02;border-color:#58A700;box-shadow:0 4px 0 #58A700;color:#fff}.lc #b.wait{background:#8882;border-color:#8883;box-shadow:0 4px 0 #8883;color:var(--text-secondary)}'
  + '.lc #b.ok,.lc #b.nok{opacity:1}.lc .x{display:none}.lc.used .q,.lc.used .pb,.lc.used #b{display:none}.lc.used .x{display:block}'
  + '@media (max-width:560px){.lc .q{grid-template-columns:1fr}.lc .g{grid-template-columns:repeat(2,1fr)}}@media (prefers-reduced-motion:reduce){.lc *{transition:none!important}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var Q = [[1, 'What must you finish today?'], [2, 'Who needs it today, and why?'], [4, 'What will you cut later this week?'], [5, 'Type: I really need this today'], [6, 'Is it for school? Which subject?']];
  R.className = 'lc' + (D.mode === 'used' ? ' used' : '');
  R.innerHTML = '<div class="top"><svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="34" fill="none" stroke="#8882" stroke-width="8"/><circle cx="40" cy="40" r="34" fill="none" stroke="#FF4B4B" stroke-width="8" stroke-linecap="round" stroke-dasharray="214" stroke-dashoffset="' + (214 * (1 - D.pct / 100)).toFixed(1) + '" transform="rotate(-90 40 40)"/><text x="40" y="45" text-anchor="middle" font-size="15" fill="currentColor">' + D.pct + '%</text></svg>'
    + '<div><b>Answer to keep using Claude</b><div class="m">Back at midnight, or answer all 6 and ask the council.</div><div class="m x">Today\'s one council answer is already used.</div></div></div>'
    + '<div class="g"><div><span>' + D.tok + '</span><small class="m">Tokens today</small></div><div><span>' + D.wk + '%</span><small class="m">Week used</small></div><div><span>' + D.five + '%</span><small class="m">5-hour window</small></div><div><span>' + D.day + ' of 7</span><small class="m">Day</small></div></div>'
    + '<div class="q">' + Q.map(function (q) { return '<div><label for="a' + q[0] + '">' + q[1] + '</label><input id="a' + q[0] + '" autocomplete="off"></div>' }).join('')
    + '<div><label>Could it wait until tomorrow?</label><div class="yb" id="a3"><button type="button" class="k y">Yes</button><button type="button" class="k no">No</button></div></div></div>'
    + '<div class="pb" id="pb"><i></i><i></i><i></i><i></i><i></i><i></i></div><button type="button" class="k" id="b" disabled>Ask the council</button>';
  var yn = '', b = R.querySelector('#b'), P = R.querySelectorAll('#pb i'), T = [1, 2, 4, 5, 6], sent = false;
  function el(i) { return R.querySelector('#a' + i) }
  function v(i) { return (el(i).value || '').trim().replace(/\|/g, '/') }
  function word(w) { w = w.toLowerCase(); return /^[a-z']{2,}$/.test(w) && /[aeiouy]/.test(w) && !/(.)\1\1/.test(w) && !/[^aeiouy']{5,}/.test(w) }
  function good(i) { var t = v(i); return i == 5 ? t.toLowerCase().replace(/[.!]+$/, '') == 'i really need this today' : t.split(/[^A-Za-z']+/).some(word) }
  function u() { if (sent) return; var k = 0; T.forEach(function (i) { var ok = good(i); el(i).classList.toggle('bad', !ok && !!v(i)); if (ok) k++ }); if (yn) k++;
    P.forEach(function (p, j) { p.classList.toggle('on', j < k) }); b.disabled = k < 6; b.className = 'k ' + (k < 6 ? 'wait' : 'go') }
  T.forEach(function (i) { ['input', 'keyup', 'change', 'paste'].forEach(function (t) { el(i).addEventListener(t, function () { setTimeout(u, 0) }) }) });
  R.querySelector('#a3').addEventListener('click', function (e) { var t = e.target.closest('button'); if (!t || sent) return; this.querySelectorAll('button').forEach(function (x) { x.classList.remove('on') }); t.classList.add('on'); yn = t.textContent.toLowerCase(); u() });
  function cpy(t) { var ok = false; try { var a = document.createElement('textarea'); a.value = t; a.setAttribute('readonly', ''); a.style.cssText = 'position:fixed;top:-99px;opacity:0'; document.body.appendChild(a); a.select(); ok = document.execCommand('copy'); a.remove() } catch (e) { }
    if (!ok && navigator.clipboard) { navigator.clipboard.writeText(t).then(function () { }, function () { }); ok = true } return ok }
  function show(txt, cls) { b.textContent = txt; b.className = 'k ' + cls; b.disabled = true }
  function poll(n) { if (n > 60) return show('No answer yet: check the Mac banner', 'wait');
    fetch(BASE + D.code + '.txt?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.text() : '' }).then(function (t) {
      t = (t || '').trim(); if (!t) return setTimeout(function () { poll(n + 1) }, 3000);
      show(t, /^approved/i.test(t) ? 'ok' : 'nok') }).catch(function () { setTimeout(function () { poll(n + 1) }, 3000) }) }
  b.addEventListener('click', function () { u(); if (b.disabled) return;
    var msg = 'LIMITCARD:' + D.code + ':' + [v(1), v(2), yn, v(4), v(5), v(6)].join(' | ');
    if (!cpy(msg)) return show('Copy failed: press again', 'nok');
    sent = true; R.querySelectorAll('.q input,.yb button').forEach(function (x) { x.disabled = true });
    show('Council is judging...', 'wait'); setTimeout(function () { poll(0) }, 4000) });
  u();
})();
