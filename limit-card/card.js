/* Daily-limit card for Claude Code chat. The chat only sends a tiny stub (data-* values); everything else lives here.
   Submit copies the answers; a local watcher runs the council and publishes a one-word verdict to v/<code>.txt. */
(function () {
  var R = document.getElementById('lc'); if (!R || R.dataset.ready) return; R.dataset.ready = 1;
  var D = R.dataset, BASE = 'https://cdn.jsdelivr.net/gh/Solomon-69/UI-components@main/limit-card/v/';
  var css = '.lc{font:13px/1.4 var(--font-sans)!important;display:flex!important;flex-direction:column!important;gap:16px!important}.lc *{box-sizing:border-box!important;margin:0!important}'
  + '.lc .top{display:flex!important;gap:14px!important;align-items:center!important}.lc svg{width:56px!important;flex:none!important}.lc .top b{font-size:15px!important;font-weight:500!important}.lc .m{color:var(--text-secondary)!important}'
  + '.lc .g{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:10px!important}.lc .g div{padding:10px 12px!important;border-radius:16px!important;background:#8881!important}.lc .g span{display:block!important;font-size:15px!important;font-variant-numeric:tabular-nums!important}'
  + '.lc .q{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:14px!important}.lc label{display:block!important;color:var(--text-secondary)!important;margin-bottom:6px!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}'
  + '.lc input{width:100%!important;height:40px!important;border-radius:16px!important;padding:0 14px!important;outline:none!important;background:#8881!important;border:2px solid transparent!important;box-shadow:none!important;color:var(--text-primary,inherit)!important;font:inherit!important;transition:border-color .18s ease-out}'
  + '.lc input:focus{border-color:#8885!important;outline:none!important;box-shadow:none!important}.lc input.bad{border-color:#FFB020!important}.lc input:disabled{opacity:.7!important}'
  + '.lc .yb{display:grid!important;grid-template-columns:1fr 1fr!important;gap:10px!important}'
  + '.lc .k{height:40px!important;width:100%!important;border-radius:16px!important;cursor:pointer!important;font:500 13px var(--font-sans)!important;color:var(--text-primary,inherit)!important;border:2px solid #8884!important;background:transparent!important;box-shadow:0 4px 0 #8884!important;transition:transform .1s ease-out,box-shadow .1s ease-out,filter .18s ease-out,background-color .18s ease-out}'
  + '.lc .k:hover{filter:brightness(.92)!important}.lc .k:active{transform:translateY(4px)!important;box-shadow:0 0 0 transparent!important}.lc .k:disabled{cursor:default!important;opacity:.7!important;filter:none!important;transform:none!important}'
  + '.lc .y.on,.lc .ok{background:#58CC02!important;border-color:#58A700!important;box-shadow:0 4px 0 #58A700!important;color:#fff!important}.lc .no.on,.lc .nok{background:#FF4B4B!important;border-color:#EA2B2B!important;box-shadow:0 4px 0 #EA2B2B!important;color:#fff!important}'
  + '.lc .pb{display:grid!important;grid-template-columns:repeat(6,1fr)!important;gap:6px!important;margin-top:10px!important}.lc .pb i{height:6px!important;border-radius:3px!important;background:#8883!important;transition:background-color .25s ease-out}.lc .pb i.on{background:#58CC02!important}'
  + '.lc #b{margin-top:6px!important;height:46px!important;font-size:15px!important}.lc #b.go{background:#58CC02!important;border-color:#58A700!important;box-shadow:0 4px 0 #58A700!important;color:#fff!important}.lc #b.wait{background:#8882!important;border-color:#8883!important;box-shadow:0 4px 0 #8883!important;color:var(--text-secondary)!important}'
  + '.lc #b.ok,.lc #b.nok{opacity:1!important}.lc .x{display:none!important}.lc.used .q,.lc.used .pb,.lc.used #b{display:none!important}.lc.used .x{display:block!important}'
  + '@media (max-width:560px){.lc .q{grid-template-columns:1fr!important}.lc .g{grid-template-columns:repeat(2,1fr)!important}}@media (prefers-reduced-motion:reduce){.lc *{transition:none!important}}';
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
