/* Sopsorteraren – app.js */
(function () {
  'use strict';

  var P = { papper:'#FBF7EF', papper2:'#F4EDDF', bläck:'#2E2A26', accent:'#1F6FB2',
            guld:'#F2B01E', grön:'#3E8E5A', röd:'#C4453C', kotte:'#A9693C', kotteMörk:'#7E4B27' };

  var S = { niva: 1, idx: 0, stjarnor: 0, fel: 0, ljud: true, lage: 'start', lista: [],
            magnet: false, vatten: false };

  var duk = document.getElementById('duk');
  var ctx = duk.getContext('2d');
  var fragText = document.getElementById('fragText');
  var svarText = document.getElementById('svarText');
  var valBox = document.getElementById('val');
  var hud = document.getElementById('hud');
  var spel = document.getElementById('spel');
  var startskarm = document.getElementById('startskarm');
  var ruta = document.getElementById('ruta');
  var rutaText = document.getElementById('rutaText');
  var rutaSiffra = document.getElementById('rutaSiffra');
  var prickar = document.getElementById('prickar');
  var stjarnText = document.getElementById('stjarnText');
  var nivaKnapp = document.getElementById('nivaKnapp');
  var testBox = document.getElementById('test');
  var testMagnet = document.getElementById('testMagnet');
  var testVatten = document.getElementById('testVatten');

  function spår(ev, data) {
    try { if (window.skolappar && window.skolappar.event) window.skolappar.event(ev, data); } catch (e) {}
  }

  /* ---------------- ljud ---------------- */
  var ac = null;
  function blip(frekvens, längd, typ) {
    if (!S.ljud) return;
    try {
      if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
      var o = ac.createOscillator(), g = ac.createGain();
      o.type = typ || 'sine';
      o.frequency.value = frekvens;
      g.gain.setValueAtTime(0.0001, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.16, ac.currentTime + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + (längd || 0.18));
      o.connect(g); g.connect(ac.destination);
      o.start(); o.stop(ac.currentTime + (längd || 0.18) + 0.02);
    } catch (e) {}
  }

  function tala(text) {
    if (!S.ljud || !text) return;
    try { if (window.__rost && window.__rost(text)) return; } catch (e) {}
    try {
      if ('speechSynthesis' in window) {
        var u = new SpeechSynthesisUtterance(text);
        u.lang = 'sv-SE'; u.rate = 0.95; u.pitch = 1.05;
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(u);
      }
    } catch (e) {}
  }

  /* ---------------- Kotten (SVG) ---------------- */
  function kottenSVG(mood) {
    var ögaV, ögaH, mun, armar;
    if (mood === 'glad') {
      ögaV = '<circle cx="52" cy="52" r="7.5" fill="#fff"/><circle cx="53.5" cy="53" r="3.6" fill="#2E2A26"/>';
      ögaH = '<circle cx="70" cy="52" r="7.5" fill="#fff"/><circle cx="68.5" cy="53" r="3.6" fill="#2E2A26"/>';
      mun = '<path d="M54 63 q8 9 16 0" stroke="#2E2A26" stroke-width="3" fill="none" stroke-linecap="round"/>';
      armar = '<path d="M32 88 q-12 -8 -14 -18" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>' +
              '<path d="M88 88 q12 -8 14 -18" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>';
    } else if (mood === 'orolig') {
      ögaV = '<circle cx="52" cy="53" r="7" fill="#fff"/><circle cx="54" cy="54" r="3.4" fill="#2E2A26"/>';
      ögaH = '<circle cx="70" cy="53" r="7" fill="#fff"/><circle cx="68" cy="54" r="3.4" fill="#2E2A26"/>';
      mun = '<ellipse cx="61" cy="66" rx="4.5" ry="5" fill="#2E2A26" opacity=".8"/>';
      armar = '<path d="M34 92 q-10 4 -12 12" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>' +
              '<path d="M86 92 q10 4 12 12" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>';
    } else if (mood === 'firar') {
      ögaV = '<path d="M45 53 q7 -8 14 0" stroke="#2E2A26" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
      ögaH = '<path d="M63 53 q7 -8 14 0" stroke="#2E2A26" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
      mun = '<path d="M52 62 q9 12 18 0" stroke="#2E2A26" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
      armar = '<path d="M30 82 q-14 -14 -10 -26" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>' +
              '<path d="M90 82 q14 -14 10 -26" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>';
    } else if (mood === 'tanker') {
      ögaV = '<circle cx="52" cy="52" r="7" fill="#fff"/><circle cx="55" cy="50" r="3.4" fill="#2E2A26"/>';
      ögaH = '<circle cx="70" cy="52" r="7" fill="#fff"/><circle cx="73" cy="50" r="3.4" fill="#2E2A26"/>';
      mun = '<path d="M55 65 h11" stroke="#2E2A26" stroke-width="3" stroke-linecap="round"/>';
      armar = '<path d="M34 92 q-8 6 -6 14" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>' +
              '<path d="M86 92 q10 -2 12 -10" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>';
    } else {
      ögaV = '<circle cx="52" cy="52" r="7.5" fill="#fff"/><circle cx="53" cy="53" r="3.6" fill="#2E2A26"/>';
      ögaH = '<circle cx="70" cy="52" r="7.5" fill="#fff"/><circle cx="69" cy="53" r="3.6" fill="#2E2A26"/>';
      mun = '<path d="M55 64 q6 6 12 0" stroke="#2E2A26" stroke-width="3" fill="none" stroke-linecap="round"/>';
      armar = '<path d="M33 92 q-9 4 -10 11" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>' +
              '<path d="M87 92 q9 4 10 11" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>';
    }
    return '<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<ellipse cx="60" cy="104" rx="31" ry="33" fill="' + P.kotte + '"/>' +
      '<path d="M33 96 q27 12 54 0 M31 108 q29 13 58 0 M35 120 q25 11 50 0" stroke="' + P.kotteMörk + '" stroke-width="2.4" fill="none" opacity=".55" stroke-linecap="round"/>' +
      armar +
      '<circle cx="60" cy="52" r="26" fill="' + P.kotte + '"/>' +
      '<path d="M40 34 q20 -12 40 0" stroke="' + P.kotteMörk + '" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>' +
      ögaV + ögaH + mun +
      '<path d="M52 78 q8 6 16 0" stroke="' + P.kotteMörk + '" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".7"/>' +
      '</svg>';
  }

  document.getElementById('startkotte').innerHTML = kottenSVG('glad');
  document.getElementById('rutaKotte').innerHTML = kottenSVG('firar');

  /* ---------------- ritteknik ---------------- */
  function rr(c, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }
  function poly(c, punkter) {
    c.beginPath();
    punkter.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); });
    c.closePath();
  }

  /* ---------------- sakerna, ritade i en 200x200-ruta ---------------- */
  function ritaSak(c, id) {
    c.save();
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (id === 'tidning') {
      c.save(); c.rotate(-0.12);
      c.fillStyle = '#F7F4EC'; c.strokeStyle = '#D8D2C4'; c.lineWidth = 2;
      rr(c, -62, -46, 124, 92, 6); c.fill(); c.stroke();
      c.fillStyle = '#9A9488';
      for (var i = 0; i < 6; i++) { rr(c, -50, -32 + i * 13, i === 0 ? 100 : 88 - (i % 3) * 10, 5, 2); c.fill(); }
      c.fillStyle = '#C4453C'; rr(c, -50, -38, 44, 9, 2); c.fill();
      c.restore();
    } else if (id === 'mjolk') {
      c.fillStyle = '#FFFFFF'; c.strokeStyle = '#D9D3C5'; c.lineWidth = 2;
      poly(c, [[-40, 44], [40, 44], [40, -34], [0, -64], [-40, -34]]); c.fill(); c.stroke();
      c.fillStyle = '#DCE9F2';
      poly(c, [[-40, -34], [0, -64], [0, -18], [-40, 6]]); c.fill();
      c.fillStyle = '#1F6FB2'; c.fillRect(-40, 6, 80, 16);
      c.fillStyle = '#F2B01E'; c.beginPath(); c.arc(0, 32, 9, 0, 7); c.fill();
    } else if (id === 'tval') {
      c.fillStyle = '#D9E8F4'; c.strokeStyle = '#B9CEDD'; c.lineWidth = 2;
      rr(c, -34, -18, 68, 66, 14); c.fill(); c.stroke();
      c.fillStyle = '#9FD8F5'; rr(c, -26, 22, 52, 20, 6); c.fill();
      c.fillStyle = '#B9CEDD'; rr(c, -10, -40, 20, 24, 4); c.fill();
      c.fillStyle = '#2E2A26'; rr(c, -26, -52, 52, 14, 7); c.fill();
      c.fillStyle = '#8A8378'; c.fillRect(-24, -50, 12, 10);
    } else if (id === 'mugg') {
      c.fillStyle = '#EAF3F9'; c.strokeStyle = '#9FB8C7'; c.lineWidth = 3;
      poly(c, [[-44, -46], [44, -46], [30, 52], [-30, 52]]); c.fill(); c.stroke();
      c.strokeStyle = '#C4453C'; c.lineWidth = 6;
      c.beginPath(); c.moveTo(-40, -20); c.lineTo(40, -20); c.stroke();
      c.fillStyle = '#FFFFFF'; c.strokeStyle = '#9FB8C7'; c.lineWidth = 3;
      c.beginPath(); c.ellipse(0, -46, 44, 9, 0, 0, 7); c.fill(); c.stroke();
    } else if (id === 'lock') {
      c.fillStyle = '#C9CFD3'; c.beginPath(); c.arc(0, 0, 60, 0, 7); c.fill();
      c.fillStyle = '#8B979E'; c.beginPath(); c.arc(0, 0, 60, 0, 7); c.lineWidth = 8; c.strokeStyle = '#8B979E'; c.stroke();
      c.fillStyle = '#E4E8EA'; c.beginPath(); c.arc(0, 0, 44, 0, 7); c.fill();
      c.strokeStyle = '#B4BCC1'; c.lineWidth = 3;
      c.beginPath(); c.arc(0, 0, 30, 0, 7); c.stroke();
      c.fillStyle = '#7E8A90'; c.beginPath(); c.arc(-6, -6, 4, 0, 7); c.fill();
    } else if (id === 'syltglas') {
      c.fillStyle = '#F4E7E0'; c.strokeStyle = '#C9B9AE'; c.lineWidth = 3;
      rr(c, -42, -22, 84, 70, 12); c.fill(); c.stroke();
      c.fillStyle = '#A8324A'; rr(c, -36, -8, 72, 52, 8); c.fill();
      c.fillStyle = '#C9B9AE'; rr(c, -46, -40, 92, 22, 6); c.fill();
      c.fillStyle = '#FFFFFF'; c.globalAlpha = .45; rr(c, -32, -16, 12, 44, 6); c.fill();
      c.globalAlpha = 1;
    } else if (id === 'banan') {
      c.strokeStyle = '#E8C13A'; c.lineWidth = 16;
      c.beginPath(); c.moveTo(-10, -46); c.quadraticCurveTo(-58, 10, -20, 46); c.stroke();
      c.beginPath(); c.moveTo(-10, -46); c.quadraticCurveTo(28, 16, 6, 50); c.stroke();
      c.beginPath(); c.moveTo(-10, -46); c.quadraticCurveTo(52, -4, 44, 38); c.stroke();
      c.fillStyle = '#8A6A2A'; c.beginPath(); c.arc(-10, -48, 7, 0, 7); c.fill();
      c.fillStyle = '#F6E8B0'; c.beginPath(); c.ellipse(-2, 30, 12, 18, 0.2, 0, 7); c.fill();
    } else if (id === 'batteri') {
      c.fillStyle = '#3A3A38'; rr(c, -30, -44, 60, 88, 8); c.fill();
      c.fillStyle = '#C9A227'; rr(c, -30, 6, 60, 24, 2); c.fill();
      c.fillStyle = '#8B979E'; rr(c, -10, -54, 20, 12, 3); c.fill();
      c.fillStyle = '#E8E4DA'; c.font = 'bold 30px system-ui,sans-serif'; c.textAlign = 'center';
      c.fillText('+', 0, -14);
      c.fillStyle = '#C4453C'; c.beginPath(); c.arc(0, 40, 4, 0, 7); c.fill();
    } else if (id === 'farg') {
      c.fillStyle = '#E9E4DA'; c.strokeStyle = '#B9B2A4'; c.lineWidth = 3;
      rr(c, -46, -18, 92, 64, 8); c.fill(); c.stroke();
      c.fillStyle = '#8B979E'; rr(c, -50, -34, 100, 18, 6); c.fill();
      c.fillStyle = '#3E8E5A'; c.beginPath(); c.moveTo(-16, -34); c.quadraticCurveTo(0, -14, 14, -34); c.closePath(); c.fill();
      c.strokeStyle = '#7E4B27'; c.lineWidth = 7;
      c.beginPath(); c.moveTo(30, -30); c.lineTo(52, -66); c.stroke();
      c.fillStyle = '#3E8E5A'; c.beginPath(); c.ellipse(54, -72, 10, 15, 0.4, 0, 7); c.fill();
      c.fillStyle = '#FFFFFF'; rr(c, -32, 4, 64, 20, 4); c.fill();
      c.fillStyle = '#3E8E5A'; c.fillRect(-26, 10, 26, 6);
    } else if (id === 'sump') {
      c.fillStyle = '#F4EFE4'; c.strokeStyle = '#D8D2C4'; c.lineWidth = 2;
      poly(c, [[-50, -40], [50, -40], [26, 44], [-26, 44]]); c.fill(); c.stroke();
      c.fillStyle = '#6B4A2A';
      poly(c, [[-44, -26], [44, -26], [24, 38], [-24, 38]]); c.fill();
      c.fillStyle = '#4E341C';
      for (var j = 0; j < 22; j++) {
        c.beginPath(); c.arc(-34 + (j * 37) % 68, -18 + (j * 23) % 50, 3, 0, 7); c.fill();
      }
    } else if (id === 'kartong') {
      c.fillStyle = '#C89A5B'; c.strokeStyle = '#9C7440'; c.lineWidth = 3;
      rr(c, -58, -22, 116, 66, 4); c.fill(); c.stroke();
      c.fillStyle = '#D9AF74';
      poly(c, [[-58, -22], [-30, -52], [-6, -22]]); c.fill();
      poly(c, [[58, -22], [30, -52], [6, -22]]); c.fill();
      c.fillStyle = '#B98A4C'; rr(c, -58, -26, 116, 8, 2); c.fill();
      c.strokeStyle = '#9C7440'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(0, -20); c.lineTo(0, 44); c.stroke();
      c.fillStyle = '#F2E9D6'; rr(c, -18, 8, 36, 18, 3); c.fill();
    } else if (id === 'pase') {
      c.fillStyle = '#EAF3F9'; c.strokeStyle = '#A9C4D4'; c.lineWidth = 3;
      poly(c, [[-42, -18], [42, -18], [50, 54], [-50, 54]]); c.fill(); c.stroke();
      c.strokeStyle = '#A9C4D4'; c.lineWidth = 5;
      c.beginPath(); c.moveTo(-26, -18); c.quadraticCurveTo(-20, -56, -4, -18); c.stroke();
      c.beginPath(); c.moveTo(26, -18); c.quadraticCurveTo(20, -56, 4, -18); c.stroke();
      c.fillStyle = '#FFFFFF'; c.globalAlpha = .6; rr(c, -34, -8, 10, 48, 5); c.fill();
      c.globalAlpha = 1;
    } else if (id === 'folie') {
      c.fillStyle = '#C9CFD3';
      poly(c, [[-48, -30], [-8, -52], [34, -40], [52, -4], [40, 38], [2, 54], [-36, 42], [-56, 8]]); c.fill();
      c.fillStyle = '#E4E8EA';
      poly(c, [[-30, -26], [-4, -42], [20, -30], [6, -6], [-24, 2]]); c.fill();
      poly(c, [[10, 4], [38, -2], [42, 24], [16, 40], [-2, 20]]); c.fill();
      c.fillStyle = '#8B979E';
      poly(c, [[-36, 16], [-10, 12], [-16, 40], [-38, 34]]); c.fill();
      c.strokeStyle = '#9AA6AC'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(-48, -30); c.lineTo(34, -40); c.moveTo(-56, 8); c.lineTo(40, 38); c.stroke();
    } else if (id === 'flaska') {
      c.fillStyle = '#4E8B5C'; c.strokeStyle = '#33613E'; c.lineWidth = 3;
      poly(c, [[-26, -10], [26, -10], [30, 54], [-30, 54]]); c.fill(); c.stroke();
      rr(c, -12, -58, 24, 50, 4); c.fill(); c.stroke();
      c.fillStyle = '#C9A227'; rr(c, -14, -70, 28, 16, 4); c.fill();
      c.fillStyle = '#EAF3E9'; c.globalAlpha = .5; rr(c, -40, 8, 12, 40, 6); c.fill();
      c.globalAlpha = 1;
      c.fillStyle = '#F4EFE4'; rr(c, -22, 10, 44, 26, 3); c.fill();
    } else if (id === 'burk') {
      c.fillStyle = '#C9CFD3'; c.strokeStyle = '#8B979E'; c.lineWidth = 3;
      rr(c, -34, -40, 68, 82, 6); c.fill(); c.stroke();
      c.fillStyle = '#E4E8EA'; c.beginPath(); c.ellipse(0, -40, 34, 10, 0, 0, 7); c.fill();
      c.strokeStyle = '#8B979E'; c.lineWidth = 2;
      c.beginPath(); c.ellipse(0, -40, 34, 10, 0, 0, 7); c.stroke();
      c.fillStyle = '#C4453C'; rr(c, -34, -12, 68, 34, 2); c.fill();
      c.fillStyle = '#F4EFE4'; rr(c, -22, -2, 44, 12, 2); c.fill();
      c.strokeStyle = '#AEB8BD'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(-34, 26); c.lineTo(34, 26); c.moveTo(-34, 34); c.lineTo(34, 34); c.stroke();
    }
    c.restore();
  }

  /* lådorna som knappar */
  function ritaLada(c, typ, w, h) {
    var färg = window.SOPOR.BINS[typ].farg;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, w, h);
    c.save();
    c.translate(w / 2, h / 2);
    var s = Math.min(w / 130, h / 130);
    c.scale(s, s);
    c.fillStyle = färg;
    poly(c, [[-46, -34], [46, -34], [40, 52], [-40, 52]]); c.fill();
    c.fillStyle = 'rgba(255,255,255,.18)';
    poly(c, [[-46, -34], [-16, -34], [-12, 52], [-40, 52]]); c.fill();
    c.fillStyle = färg;
    rr(c, -54, -50, 108, 18, 5); c.fill();
    c.fillStyle = 'rgba(0,0,0,.18)'; rr(c, -54, -36, 108, 4, 2); c.fill();
    c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(-10, -50); c.lineTo(-10, -60); c.lineTo(10, -60); c.lineTo(10, -50); c.stroke();
    // symbol på locket
    c.fillStyle = '#FFFFFF';
    if (typ === 'papper') {
      rr(c, -16, -20, 32, 40, 3); c.fill();
      c.fillStyle = färg;
      for (var i = 0; i < 4; i++) c.fillRect(-10, -12 + i * 9, 20 - (i % 2) * 7, 3);
    } else if (typ === 'plast') {
      rr(c, -9, -24, 18, 14, 4); c.fill();
      poly(c, [[-13, -10], [13, -10], [15, 26], [-15, 26]]); c.fill();
      c.fillStyle = färg; rr(c, -6, -6, 12, 4, 2); c.fill();
    } else if (typ === 'metall') {
      rr(c, -17, -20, 34, 42, 5); c.fill();
      c.fillStyle = färg; c.beginPath(); c.ellipse(0, -20, 17, 5, 0, 0, 7); c.fill();
      c.fillStyle = '#FFFFFF'; rr(c, -17, 0, 34, 8, 2); c.fill();
    } else if (typ === 'glas') {
      rr(c, -11, -22, 22, 16, 4); c.fill();
      poly(c, [[-15, -6], [15, -6], [17, 28], [-17, 28]]); c.fill();
      c.fillStyle = färg; rr(c, -15, 4, 30, 6, 2); c.fill();
    } else if (typ === 'mat') {
      c.beginPath(); c.arc(0, 6, 20, 0, 7); c.fill();
      c.fillStyle = färg; c.beginPath(); c.arc(0, 6, 12, 0, 7); c.fill();
      c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(-3, 2, 4, 0, 7); c.fill();
      c.fillStyle = färg; c.beginPath(); c.arc(-3, 2, 2, 0, 7); c.fill();
    } else if (typ === 'farligt') {
      poly(c, [[0, -24], [22, 20], [-22, 20]]); c.fill();
      c.fillStyle = färg; c.fillRect(-2.5, -10, 5, 18);
      c.beginPath(); c.arc(0, 15, 3, 0, 7); c.fill();
    }
    c.restore();
  }

  /* ---------------- spel ---------------- */
  function nivaLista(n) {
    return window.SOPOR.UPPGIFTER.filter(function (u) { return u.niva === n; });
  }

  function rita() {
    var box = document.getElementById('scen');
    var r = box.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = Math.max(320, Math.round(r.width));
    var h = Math.max(140, Math.round(r.height));
    duk.width = Math.round(w * dpr);
    duk.height = Math.round(h * dpr);
    duk.style.width = w + 'px';
    duk.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    // pappersbakgrund med en mjuk skugga under saken
    ctx.fillStyle = '#F4EDDF';
    rr(ctx, 0, 0, w, h, 18); ctx.fill();

    var item = S.lista[S.idx];
    if (!item) return;
    var s = Math.min(w / 240, h / 210);
    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.scale(s, s);
    ctx.fillStyle = 'rgba(60,48,32,.13)';
    ctx.beginPath(); ctx.ellipse(0, 78, 70, 12, 0, 0, 7); ctx.fill();
    ritaSak(ctx, item.sak);
    ctx.restore();
  }

  function ritaPrickar() {
    prickar.innerHTML = '';
    S.lista.forEach(function (_, i) {
      var el = document.createElement('i');
      if (i < S.idx) el.className = 'klar';
      else if (i === S.idx) el.className = 'nu';
      prickar.appendChild(el);
    });
  }

  function visaUppgift() {
    var item = S.lista[S.idx];
    if (!item) return;
    S.fel = 0; S.magnet = false; S.vatten = false;
    S.lage = 'spel';
    fragText.textContent = item.fraga;
    svarText.textContent = '';
    svarText.className = '';
    stjarnText.textContent = S.stjarnor;
    nivaKnapp.textContent = 'Nivå ' + S.niva;
    valBox.innerHTML = '';

    var bins = window.SOPOR.NIVA_BINS[S.niva];
    bins.forEach(function (b) {
      var knapp = document.createElement('button');
      knapp.type = 'button';
      knapp.className = 'valknapp';
      knapp.setAttribute('aria-label', window.SOPOR.BINS[b].namn);
      knapp.dataset.bin = b;
      var cv = document.createElement('canvas');
      cv.width = 260; cv.height = 260;
      ritaLada(cv.getContext('2d'), b, 260, 260);
      var sp = document.createElement('span');
      sp.textContent = window.SOPOR.BINS[b].namn;
      knapp.appendChild(cv);
      knapp.appendChild(sp);
      knapp.addEventListener('click', function () { svara(knapp, b); });
      valBox.appendChild(knapp);
    });

    // testverktygen hör till nivå 3
    testBox.hidden = S.niva !== 3;
    testMagnet.classList.remove('klar');
    testVatten.classList.remove('klar');
    testMagnet.disabled = false;
    testVatten.disabled = false;

    ritaPrickar();
    rita();
    tala(item.tal || item.fraga);
    spår('level', S.niva);
  }

  function svara(knapp, bin) {
    if (S.lage !== 'spel') return;
    var item = S.lista[S.idx];
    if (bin === item.ratt) {
      S.lage = 'svar';
      knapp.classList.add('ratt');
      S.stjarnor++;
      stjarnText.textContent = S.stjarnor;
      blip(880, 0.16, 'sine');
      setTimeout(function () { blip(1180, 0.2, 'sine'); }, 110);
      svarText.className = '';
      svarText.textContent = item.forklaring;
      tala(item.forklaring);
      setTimeout(nästa, 2600);
    } else {
      S.fel++;
      knapp.classList.add('fel', 'skaka');
      setTimeout(function () { knapp.classList.remove('skaka'); }, 400);
      svarText.className = 'fel';
      svarText.textContent = item.tips;
      tala(item.tips);
      blip(220, 0.22, 'triangle');
      spår('hint');
      if (S.fel >= 2) {
        Array.prototype.forEach.call(valBox.children, function (b) {
          if (b.dataset.bin === item.ratt) b.classList.add('puls');
        });
      }
    }
  }

  function testa(vad) {
    if (S.lage !== 'spel' || S.niva !== 3) return;
    var item = S.lista[S.idx];
    var text;
    if (vad === 'magnet') {
      if (S.magnet) return;
      S.magnet = true;
      testMagnet.classList.add('klar');
      testMagnet.disabled = true;
      text = item.magnet ? 'Magneten fastnar. Det är järn i saken.' : 'Magneten fastnar inte. Då är det inte järn.';
      blip(520, 0.12, 'triangle');
    } else {
      if (S.vatten) return;
      S.vatten = true;
      testVatten.classList.add('klar');
      testVatten.disabled = true;
      text = item.flyter ? 'Saken flyter i vattnet.' : 'Saken sjunker i vattnet.';
      blip(700, 0.12, 'triangle');
    }
    svarText.className = 'info';
    svarText.textContent = text;
    tala(text);
    spår('hint');
  }

  function nästa() {
    S.idx++;
    if (S.idx >= S.lista.length) { klarNiva(); return; }
    visaUppgift();
  }

  function klarNiva() {
    S.lage = 'ruta';
    var sista = S.niva >= 3;
    rutaText.textContent = sista ? 'Allt skräp sorterat!' : 'Nivå ' + S.niva + ' klar!';
    rutaSiffra.textContent = '★ ' + S.stjarnor;
    ruta.hidden = false;
    blip(660, 0.14); setTimeout(function () { blip(880, 0.14); }, 140);
    setTimeout(function () { blip(1100, 0.24); }, 290);
    tala(sista ? 'Allt skräp sorterat! Nu kan du återvinna.' : 'Nivå ' + S.niva + ' klar. ' + S.stjarnor + (S.stjarnor === 1 ? ' stjärna!' : ' stjärnor!'));
    spår('round_done', Math.round((S.stjarnor / S.lista.length) * 100));
    spår('level', S.niva);
    if (!sista) document.getElementById('rutaKnapp').dataset.nästa = '1';
    else delete document.getElementById('rutaKnapp').dataset.nästa;
  }

  function startaNiva(n) {
    S.niva = n;
    S.idx = 0;
    S.stjarnor = 0;
    S.lista = nivaLista(n);
    ruta.hidden = true;
    visaUppgift();
    setTimeout(function () { if (S.niva === n) tala(window.SOPOR.NIVA_TAL[n]); }, 900);
    // lådparaden: varje låda lyser i tur och ordning medan nivåraden säger namnen
    setTimeout(function () {
      if (S.niva !== n || S.lage !== 'spel') return;
      Array.prototype.forEach.call(valBox.children, function (b, i) {
        setTimeout(function () {
          if (S.lage !== 'spel') return;
          b.classList.add('puls');
          setTimeout(function () { b.classList.remove('puls'); }, 540);
        }, i * 620);
      });
    }, 1050);
  }

  /* ---------------- start ---------------- */
  function starta() {
    startskarm.hidden = true;
    hud.hidden = false;
    spel.hidden = false;
    requestAnimationFrame(function () { startaNiva(1); });
    spår('round_start');
  }

  document.getElementById('spela').addEventListener('click', starta);
  document.getElementById('rutaKnapp').addEventListener('click', function () {
    if (this.dataset.nästa) startaNiva(S.niva + 1);
    else startaNiva(1);
  });
  nivaKnapp.addEventListener('click', function () {
    startaNiva(S.niva >= 3 ? 1 : S.niva + 1);
  });
  testMagnet.addEventListener('click', function () { testa('magnet'); });
  testVatten.addEventListener('click', function () { testa('vatten'); });
  document.getElementById('ljud').addEventListener('click', function () {
    S.ljud = !S.ljud;
    this.textContent = S.ljud ? '🔊' : '🔇';
    this.setAttribute('aria-pressed', String(S.ljud));
    this.setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) {
      try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) {}
      try { window.__rostStopp && window.__rostStopp(); } catch (e) {}
      spår('sound_off');
    }
  });

  window.addEventListener('resize', function () { if (S.lista.length) rita(); });
  window.addEventListener('orientationchange', function () { setTimeout(function () { if (S.lista.length) rita(); }, 250); });

  // dev/test-hake
  window.__game = { S: S, starta: starta, startaNiva: startaNiva, svara: svara, testa: testa, nästa: nästa, rita: rita, visaUppgift: visaUppgift };
})();
