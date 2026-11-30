/* 방문·플레이 단계 집계 (GoatCounter · 웹 버전 전용 · 쿠키·개인정보 없음)
   단계마다 한 사람당 한 번만 보낸다 (이 기기 localStorage 'dj_gc' 에 보낸 단계 기록) */
(function () {
  var STEPS = [
    ['01-cup', '첫 찻잔 빚기', function (g) { return (g.glazeList || []).length || (g.kilnList || []).length || Q(g).min; }],
    ['02-kiln', '가마에 넣기(민 씨 방문)', function (g) { return Q(g).min; }],
    ['03-deliver', '민 씨에게 납품', function (g) { return Q(g).minDone; }],
    ['04-sale', '첫 손님 판매', function (g) { return !!g.soldDay; }],
    ['05-gather', '첫 채집', function (g) { return Object.keys(((g.gather || {}).best) || {}).length > 0; }],
    ['06-research', '첫 연구', function (g) { return Object.keys(g.res || {}).length > 0; }],
    ['07-display', '전시대 첫 전시', function (g) { return Object.keys(g.disp || {}).length > 0; }],
    ['08-contest', '첫 품평회 참가', function (g) { var c = (g.contest || {}).cur; return !!(c && c.entry); }],
    ['09-remodel', '리모델링 완료', function (g) { return !!g.remod; }]
  ];
  function Q(g) { return g.quests || {}; }
  function sent() { try { return JSON.parse(localStorage.getItem('dj_gc') || '{}') || {}; } catch (e) { return {}; } }
  function mark(s) { try { localStorage.setItem('dj_gc', JSON.stringify(s)); } catch (e) {} }
  function tick() {
    var gc = window.goatcounter; if (!gc || !gc.count) { return; }
    var g; try { g = JSON.parse(localStorage.getItem('pottery-proto-v1') || 'null'); } catch (e) { g = null; } if (!g) { return; }
    var s = sent(), ch = false;
    if (g.qaAll) { if (!s.qa) { gc.count({ path: 'step/qa-unlock', title: '테스트용 모든 기능 해금', event: true }); s.qa = 1; ch = true; } if (ch) { mark(s); } return; } /* 테스트 해금 뒤로는 단계 집계 안 함 */
    STEPS.forEach(function (st) { var ok = false; try { ok = !!st[2](g); } catch (e) {} if (ok && !s[st[0]]) { gc.count({ path: 'step/' + st[0], title: st[1], event: true }); s[st[0]] = 1; ch = true; } });
    if (ch) { mark(s); }
  }
  setInterval(tick, 4000); setTimeout(tick, 2500);
})();
