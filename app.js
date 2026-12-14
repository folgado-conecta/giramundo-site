(function () {
  'use strict';

  /* =====================================================================
     CONTEÚDO PRA PREENCHER
     Para atualizar o site, é só completar estas listas.
     Item sem arquivo (src vazio) aparece como "em breve".
     ===================================================================== */

  // Contato. Quando o número do WhatsApp estiver certo, escrever só os dígitos
  // com DDD e país. Exemplo: '5589999999999'. Vazio = botão mostra "em breve".
  var CONTATO = { whatsapp: '', email: '', instagram: 'giramundo_pi' };

  // Fotos e artes da galeria. c = categoria: teatro, danca, cinema, eventos, infantil, aulas
  var FOTOS = [
    { t: 'Doroteia', c: 'teatro', src: 'img/teatro/doroteia-cena-1.webp', mini: 'img/teatro/doroteia-cena-1-mini.webp', w: 420, h: 470, alt: 'Três atrizes em cena de Doroteia', leg: 'Doroteia, de Nelson Rodrigues' },
    { t: 'Palhaço Jejê', c: 'infantil', src: 'img/aulas/palhaco-jeje.webp', mini: 'img/aulas/palhaco-jeje-mini.webp', w: 420, h: 557, alt: 'Palhaço Jejê com figurino colorido', leg: 'Palhaço Jejê, no Mês das Crianças' },
    { t: 'Dia do Nordestino', c: 'eventos', src: 'img/eventos/dia-nordestino.webp', mini: 'img/eventos/dia-nordestino-mini.webp', w: 420, h: 523, alt: 'Dançarina de saia rodada em arte do Dia do Nordestino', leg: 'Dia do Nordestino, 8 de outubro' },
    { t: 'Doroteia, em cena', c: 'teatro', src: 'img/teatro/doroteia-cena-2.webp', mini: 'img/teatro/doroteia-cena-2-mini.webp', w: 420, h: 472, alt: 'Cena de Doroteia no palco', leg: 'Doroteia, Espaço Cultural Maria Bonita' },
    { t: 'Pagode na Praça', c: 'eventos', src: 'img/eventos/pagode-na-praca.webp', mini: 'img/eventos/pagode-na-praca-mini.webp', w: 420, h: 427, alt: 'Cartaz do Pagode na Praça, 2ª edição', leg: 'Pagode na Praça, 2ª edição. Apoio de produção: GM Produções e Serviços. Realização: LIESF.' },
    { t: 'Doroteia, no palco', c: 'teatro', src: 'img/teatro/doroteia-equipe.webp', mini: 'img/teatro/doroteia-equipe-mini.webp', w: 420, h: 316, alt: 'Grupo reunido no palco após Doroteia', leg: 'Doroteia, no palco' },
    { t: 'Dia do Artista de Teatro', c: 'eventos', src: 'img/eventos/dia-artista-teatro.webp', mini: 'img/eventos/dia-artista-teatro-mini.webp', w: 420, h: 513, alt: 'Arte do Dia do Artista de Teatro, com dois atores de chapéu de couro', leg: 'Dia do Artista de Teatro, 19 de agosto. A cortina se abre, e a vida vira arte.' },
    { t: 'Doroteia, cena escura', c: 'teatro', src: 'img/teatro/doroteia-cena-3.webp', mini: 'img/teatro/doroteia-cena-3-mini.webp', w: 420, h: 472, alt: 'Cena de Doroteia com luz baixa no palco', leg: 'Doroteia, Espaço Cultural Maria Bonita' },
    { t: 'Doroteia, elenco', c: 'teatro', src: 'img/teatro/doroteia-elenco.webp', mini: 'img/teatro/doroteia-elenco-mini.webp', w: 420, h: 469, alt: 'Elenco de Doroteia lado a lado no palco', leg: 'Doroteia, elenco no palco' },
    { t: 'Flor do Mandacaru', c: 'cinema', src: 'img/cinema/flor-do-mandacaru.webp', mini: 'img/cinema/flor-do-mandacaru-mini.webp', w: 275, h: 363, alt: 'Cartaz do filme Flor do Mandacaru', leg: 'Flor do Mandacaru, um filme nordestino' },
    { t: 'Doroteia, a noiva', c: 'teatro', src: 'img/teatro/doroteia-noiva.webp', mini: 'img/teatro/doroteia-noiva-mini.webp', w: 420, h: 558, alt: 'Atriz de véu e vestido branco sentada de costas em um banco, sob um foco de luz', leg: 'Doroteia, Espaço Cultural Maria Bonita' },
    { t: 'Dança das lavadeiras', c: 'danca', src: 'img/danca/danca-lavadeiras-palco.webp', mini: 'img/danca/danca-lavadeiras-palco-mini.webp', w: 420, h: 279, alt: 'Grupo de dançarinas com bacias na mão em palco aberto, à noite', leg: 'Dança das lavadeiras' },
    { t: 'Dança das lavadeiras, de perto', c: 'danca', src: 'img/danca/danca-bacias-perto.webp', mini: 'img/danca/danca-bacias-perto-mini.webp', w: 420, h: 279, alt: 'Dançarinas carregando bacias de alumínio sobre a cabeça', leg: 'Dança das lavadeiras' },
    { t: 'Dança, saia rodada', c: 'danca', src: 'img/danca/danca-saia-branca.webp', mini: 'img/danca/danca-saia-branca-mini.webp', w: 420, h: 279, alt: 'Dançarina de saia branca rodada no palco', leg: 'Dança das lavadeiras' },
    { t: 'Dança, renda amarela', c: 'danca', src: 'img/danca/danca-renda-amarela.webp', mini: 'img/danca/danca-renda-amarela-mini.webp', w: 420, h: 279, alt: 'Dançarina sentada com uma renda amarela sobre uma bacia', leg: 'Dança das lavadeiras' },
    { t: 'Dança, retrato', c: 'danca', src: 'img/danca/danca-retrato.webp', mini: 'img/danca/danca-retrato-mini.webp', w: 420, h: 279, alt: 'Dançarina de lenço florido com renda amarela ao fundo', leg: 'Dança das lavadeiras' },
    { t: 'Dança, bacias no alto', c: 'danca', src: 'img/danca/danca-bacias-alto.webp', mini: 'img/danca/danca-bacias-alto-mini.webp', w: 420, h: 279, alt: 'Dançarinas enfileiradas com bacias erguidas no palco', leg: 'Dança das lavadeiras' },
    // Espaços abertos (sem arquivo ainda):
    { t: 'Aulas de teatro', c: 'aulas', src: '' },
    { t: 'Cinema: cenas e bastidores', c: 'cinema', src: '' }
  ];

  // Programas e cartazes (abrem no visualizador)
  var DOCS = [
    { t: 'Cartaz de Doroteia', src: 'img/teatro/doroteia-cartaz.webp', leg: 'Teatro Maria Bonita. Ingressos R$ 30,00 (datas e ano: espaço aberto)' },
    { t: 'Leque-programa de Doroteia', src: 'img/teatro/doroteia-leque.webp', leg: 'Programa impresso em formato de leque' }
  ];

  // Vídeos. Quando houver o link, preencher url. Sem url = "em breve".
  var VIDEOS = [
    { t: 'Aulas de Teatro, Capítulo 1', url: '' },
    { t: 'Doroteia, trechos', url: '' },
    { t: 'Flor do Mandacaru, trailer', url: '' }
  ];

  // Parceiros e apoio (só entra o que a cliente autorizar). Vazio = nada aparece.
  var APOIO = [];

  // Agenda. data no formato AAAA-MM-DD, hora HH:MM (horário de Brasília).
  var EVENTOS = [
    { t: 'Pagode na Praça, 2ª edição', info: 'Praça José Negreiros (Praça do Catumbi), Floriano. Apoio de produção: GM Produções e Serviços. Realização: LIESF.', data: '2026-12-13', hora: '16:00' }
  ];

  // Fotos que passam durante a contagem 3, 2, 1 da abertura (3 imagens, mini)
  var ABERTURA_FOTOS = ['img/teatro/doroteia-noiva-mini.webp', 'img/danca/danca-bacias-perto-mini.webp', 'img/teatro/doroteia-cena-2-mini.webp'];

  // Opções do pedido de orçamento
  var SERVICOS = ['Espetáculo de teatro', 'Aulas de teatro', 'Recreação infantil', 'Produção de evento', 'Cinema e vídeo', 'Outro assunto'];

  /* ===================================================================== */

  var CAT_NOME = { teatro: 'Teatro', danca: 'Dança', cinema: 'Cinema', eventos: 'Eventos e datas', infantil: 'Infantil', aulas: 'Aulas' };
  var CONFETE_CORES = ['#ffc93c', '#ff6b4a', '#3aa9d6', '#ffffff', '#1f78c1'];
  var reduzido = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt) e.textContent = txt; return e; }

  /* ---------- confete (canvas) ---------- */
  var cv = $('#confete'), cx2 = cv.getContext('2d'), pecas = [], rodando = false;
  function ajustaCanvas() { cv.width = innerWidth; cv.height = innerHeight; }
  ajustaCanvas(); addEventListener('resize', ajustaCanvas);
  function solta(x, y, n) {
    if (reduzido) return;
    for (var i = 0; i < n; i++) {
      var a = Math.random() * Math.PI * 2, v = 5 + Math.random() * 9;
      pecas.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 5, r: Math.random() * 6, vr: (Math.random() - .5) * .4,
        s: 8 + Math.random() * 12, f: (Math.random() * 3) | 0, cor: CONFETE_CORES[(Math.random() * CONFETE_CORES.length) | 0], vida: 90 + Math.random() * 60 });
    }
    if (!rodando) { rodando = true; requestAnimationFrame(anima); }
  }
  function anima() {
    cx2.clearRect(0, 0, cv.width, cv.height);
    pecas = pecas.filter(function (p) { return p.vida > 0 && p.y < cv.height + 40; });
    pecas.forEach(function (p) {
      p.x += p.vx; p.y += p.vy; p.vy += .35; p.vx *= .985; p.r += p.vr; p.vida--;
      cx2.save(); cx2.translate(p.x, p.y); cx2.rotate(p.r); cx2.fillStyle = p.cor;
      cx2.globalAlpha = Math.min(1, p.vida / 30);
      cx2.beginPath();
      if (p.f === 0) cx2.rect(-p.s / 2, -p.s / 2, p.s, p.s);
      else if (p.f === 1) cx2.arc(0, 0, p.s / 2, 0, 7);
      else { cx2.moveTo(0, -p.s / 2); cx2.lineTo(p.s / 2, p.s / 2); cx2.lineTo(-p.s / 2, p.s / 2); cx2.closePath(); }
      cx2.fill(); cx2.restore();
    });
    if (pecas.length) requestAnimationFrame(anima); else { rodando = false; cx2.clearRect(0, 0, cv.width, cv.height); }
  }

  /* ---------- abertura: claquete, contagem sobre fotos, logo se montando ---------- */
  var ab = $('#abertura'), abTimers = [], abFim = false;
  function abAgenda(fn, ms) { abTimers.push(setTimeout(fn, ms)); }
  function abFlash() { var f = $('#abFlash'); f.classList.remove('go'); void f.offsetWidth; f.classList.add('go'); }
  function fechaAbertura() {
    if (abFim) return; abFim = true;
    abTimers.forEach(clearTimeout);
    ab.classList.add('fim');
    document.body.style.overflow = '';
    setTimeout(function () { ab.style.display = 'none'; }, 700);
    try { sessionStorage.setItem('gm-abertura', '1'); } catch (e) {}
  }
  function abNumero(n) {
    var cont = $('#abCont'), num = $('#abNum'), foto = $('#abFoto'), varre = $('#abVarre');
    num.textContent = n; num.classList.remove('pop'); void num.offsetWidth; num.classList.add('pop');
    var src = ABERTURA_FOTOS[3 - n];
    if (src) { var nova = foto.cloneNode(); nova.src = src; foto.parentNode.replaceChild(nova, foto); nova.id = 'abFoto'; }
    var t0 = performance.now();
    (function passo(t) { var p = Math.min(1, (t - t0) / 800); varre.style.setProperty('--p', (p * 360) + 'deg'); if (p < 1 && !abFim) requestAnimationFrame(passo); })(t0);
    abFlash();
  }
  function abMonta() {
    var nome = $('#abNome'), txt = 'Giramundo';
    nome.textContent = '';
    for (var i = 0; i < txt.length; i++) { var s = document.createElement('span'); s.textContent = txt.charAt(i); s.style.animationDelay = (1.25 + i * 0.07) + 's'; nome.appendChild(s); }
    $('#abCont').classList.remove('on');
    $('#abFinal').classList.add('on');
    abFlash();
  }
  var jaViu = false;
  try { jaViu = sessionStorage.getItem('gm-abertura') === '1'; } catch (e) {}
  if (reduzido || jaViu) { ab.style.display = 'none'; }
  else {
    document.body.style.overflow = 'hidden';
    ABERTURA_FOTOS.forEach(function (s) { new Image().src = s; });
    $('#abEntrar').addEventListener('click', fechaAbertura);
    $('#abPular').addEventListener('click', fechaAbertura);
    ab.addEventListener('click', function (e) { if (!e.target.closest('button')) abFlash(); });
    var claq = $('#abClaq'), arm = $('#abArm');
    abAgenda(function () { claq.classList.add('vis'); }, 300);
    abAgenda(function () { arm.classList.add('abre'); }, 1000);
    abAgenda(function () { arm.classList.remove('abre'); claq.classList.add('bate'); abFlash(); }, 1800);
    abAgenda(function () { claq.classList.remove('vis'); $('#abCont').classList.add('on'); abNumero(3); }, 2400);
    abAgenda(function () { abNumero(2); }, 3200);
    abAgenda(function () { abNumero(1); }, 4000);
    abAgenda(abMonta, 4800);
    abAgenda(fechaAbertura, 4800 + 8500);
  }

  /* ---------- menu ---------- */
  var burger = $('#burger'), menu = $('#menu');
  function menuAbre(on) {
    menu.classList.toggle('on', on);
    burger.setAttribute('aria-expanded', on); menu.setAttribute('aria-hidden', !on);
    burger.setAttribute('aria-label', on ? 'Fechar menu' : 'Abrir menu');
    document.body.style.overflow = on ? 'hidden' : '';
  }
  burger.addEventListener('click', function () { menuAbre(!menu.classList.contains('on')); });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { menuAbre(false); }); });

  /* ---------- lightbox genérico ---------- */
  var lb = $('#lb'), lbLista = [], lbI = 0, lbFoco = null;
  function abreLista(lista, i) {
    lbLista = lista.filter(function (x) { return x.src; });
    if (!lbLista.length) return;
    lbI = Math.max(0, Math.min(i || 0, lbLista.length - 1));
    lbFoco = document.activeElement;
    lb.hidden = false; document.body.style.overflow = 'hidden';
    lbMostra(); $('#lbX').focus();
  }
  function lbMostra() {
    var it = lbLista[lbI];
    var im = $('#lbImg'); im.src = it.src; im.alt = it.alt || it.t || '';
    $('#lbT').textContent = it.t || ''; $('#lbL').textContent = it.leg || '';
    $('#lbN').textContent = (lbI + 1) + ' de ' + lbLista.length;
    var multi = lbLista.length > 1; $('#lbE').style.display = $('#lbD').style.display = multi ? '' : 'none';
  }
  function lbVai(d) { lbI = (lbI + d + lbLista.length) % lbLista.length; lbMostra(); }
  function lbFecha() { lb.hidden = true; document.body.style.overflow = ''; $('#lbImg').removeAttribute('src'); if (lbFoco && lbFoco.focus) lbFoco.focus(); }
  $('#lbX').addEventListener('click', lbFecha);
  $('#lbE').addEventListener('click', function () { lbVai(-1); });
  $('#lbD').addEventListener('click', function () { lbVai(1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) lbFecha(); });
  addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (!lb.hidden) lbFecha(); else if (menu.classList.contains('on')) menuAbre(false); else if (ab.style.display !== 'none') fechaAbertura(); }
    if (lb.hidden) return;
    if (e.key === 'ArrowLeft') lbVai(-1); if (e.key === 'ArrowRight') lbVai(1);
  });
  var tx = null;
  lb.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (tx === null || lbLista.length < 2) return; var dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 50) lbVai(dx < 0 ? 1 : -1); tx = null;
  });

  /* ---------- galeria e filtros ---------- */
  var filtroAtual = 'todos', gal = $('#galeria'), fil = $('#filtros');
  function montaFiltros() {
    var cats = ['todos'];
    FOTOS.forEach(function (f) { if (cats.indexOf(f.c) < 0) cats.push(f.c); });
    fil.innerHTML = '';
    cats.forEach(function (c) {
      var b = el('button', '', c === 'todos' ? 'Todos' : CAT_NOME[c] || c);
      b.type = 'button'; b.dataset.c = c; b.setAttribute('aria-pressed', c === filtroAtual);
      b.addEventListener('click', function () { setFiltro(c); });
      fil.appendChild(b);
    });
  }
  function setFiltro(c) {
    filtroAtual = c;
    $$('button', fil).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.c === c); });
    montaGaleria();
  }
  function visiveis() { return FOTOS.filter(function (f) { return filtroAtual === 'todos' || f.c === filtroAtual; }); }
  function montaGaleria() {
    gal.innerHTML = ''; gal.scrollLeft = 0;
    var vis = visiveis(), comArq = vis.filter(function (f) { return f.src; });
    vis.forEach(function (f, n) {
      if (!f.src) {
        var v = el('div', 'gi vazio'); v.appendChild(el('i')); v.appendChild(el('span', '', f.t)); v.appendChild(el('span', 'em', 'em breve'));
        gal.appendChild(v); return;
      }
      var b = el('button', 'gi'); b.type = 'button'; b.setAttribute('aria-label', 'Ampliar: ' + f.t);
      b.appendChild(el('span', 'qn', 'QUADRO ' + (n + 1 < 10 ? '0' : '') + (n + 1)));
      var im = new Image(); im.src = f.mini || f.src; im.alt = f.alt || f.t; im.loading = 'lazy'; im.decoding = 'async';
      if (f.w) { im.width = f.w; im.height = f.h; }
      b.insertBefore(im, b.firstChild); if (f.leg) b.appendChild(el('span', 'leg', f.leg));
      b.addEventListener('click', function () { abreLista(comArq, comArq.indexOf(f)); });
      gal.appendChild(b);
    });
  }
  montaFiltros(); montaGaleria();
  $$('[data-filtro].ver').forEach(function (b) {
    b.addEventListener('click', function () { setFiltro(b.dataset.filtro); $('#filtros').scrollIntoView({ behavior: reduzido ? 'auto' : 'smooth', block: 'center' }); });
  });

  // destaque (Doroteia)
  function doroteiaFotos() { return FOTOS.filter(function (f) { return f.c === 'teatro' && f.src; }); }
  $('#btnDestFotos').addEventListener('click', function () { abreLista(doroteiaFotos(), 0); });
  $('#btnDestDocs').addEventListener('click', function () { abreLista(DOCS, 0); });
  $('[data-abre=destaque]').addEventListener('click', function () { var l = doroteiaFotos(); abreLista(l, 1 < l.length ? 1 : 0); });

  /* ---------- mosaico do início: fotos arrastáveis ---------- */
  (function () {
    var hero = $('.hero'), zTop = 10, dica = $('.dica-arrasta');
    function fotoDoMini(src) {
      var comArq = FOTOS.filter(function (f) { return f.src; });
      for (var i = 0; i < comArq.length; i++) if (src.indexOf(comArq[i].mini) >= 0) return [comArq, i];
      return null;
    }
    function abreFoto(img) { var r = fotoDoMini(img.getAttribute('src')); if (r) abreLista(r[0], r[1]); }
    $$('.mo').forEach(function (m) {
      var ox = 0, oy = 0, sx, sy, bx, by, vx = 0, vy = 0, ult, mexeu = false, inercia;
      function aplica() { m.style.translate = ox + 'px ' + oy + 'px'; }
      m.addEventListener('pointerdown', function (e) {
        if (e.button > 0) return;
        cancelAnimationFrame(inercia);
        m.setPointerCapture(e.pointerId); m.classList.add('arrastado', 'pegou'); m.style.zIndex = ++zTop;
        sx = e.clientX; sy = e.clientY; bx = ox; by = oy; mexeu = false; vx = vy = 0; ult = e.timeStamp;
        var r = m.getBoundingClientRect(), h = hero.getBoundingClientRect();
        m._lim = { x0: h.left + 70 - (r.right - ox), x1: h.right - 70 - (r.left - ox), y0: h.top + 70 - (r.bottom - oy), y1: h.bottom - 70 - (r.top - oy) };
      });
      m.addEventListener('pointermove', function (e) {
        if (!m.hasPointerCapture(e.pointerId)) return;
        var dx = e.clientX - sx, dy = e.clientY - sy;
        if (!mexeu && Math.abs(dx) + Math.abs(dy) > 6) { mexeu = true; if (dica) dica.classList.add('some'); }
        if (!mexeu) return;
        var nx = Math.max(m._lim.x0, Math.min(m._lim.x1, bx + dx)), ny = Math.max(m._lim.y0, Math.min(m._lim.y1, by + dy));
        var dt = Math.max(1, e.timeStamp - ult); vx = (nx - ox) / dt * 16; vy = (ny - oy) / dt * 16; ult = e.timeStamp;
        ox = nx; oy = ny; aplica(); m.style.rotate = Math.max(-12, Math.min(12, vx * 0.8)) + 'deg';
      });
      function solta() {
        m.classList.remove('pegou'); m.style.rotate = '0deg';
        if (!mexeu) return;
        (function passo() {
          vx *= 0.92; vy *= 0.92;
          var nx = Math.max(m._lim.x0, Math.min(m._lim.x1, ox + vx)), ny = Math.max(m._lim.y0, Math.min(m._lim.y1, oy + vy));
          if (nx !== ox + vx) vx *= -0.4; if (ny !== oy + vy) vy *= -0.4;
          ox = nx; oy = ny; aplica();
          if (Math.abs(vx) + Math.abs(vy) > 0.4) inercia = requestAnimationFrame(passo);
        })();
      }
      m.addEventListener('pointerup', function (e) { var foi = mexeu; solta(); if (!foi) abreFoto(m); });
      m.addEventListener('pointercancel', solta);
      m.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abreFoto(m); } });
    });
  })();

  /* ---------- tira de filme: arrastar com o mouse e setas ---------- */
  (function () {
    var tira = $('#galeria'), dica = $('#tiraDica'), ini = null, ox = 0, moveu = false;
    function some() { dica.classList.add('some'); }
    tira.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') return; ini = e.clientX; ox = tira.scrollLeft; moveu = false; });
    addEventListener('pointermove', function (e) {
      if (ini === null) return; var dx = e.clientX - ini;
      if (Math.abs(dx) > 5) { moveu = true; tira.classList.add('arrasta'); some(); }
      if (moveu) tira.scrollLeft = ox - dx;
    });
    addEventListener('pointerup', function () { ini = null; setTimeout(function () { tira.classList.remove('arrasta'); }, 0); });
    tira.addEventListener('click', function (e) { if (moveu) { e.stopPropagation(); e.preventDefault(); moveu = false; } }, true);
    tira.addEventListener('scroll', some, { passive: true });
    function anda(d) { tira.scrollBy({ left: d * tira.clientWidth * 0.8, behavior: reduzido ? 'auto' : 'smooth' }); some(); }
    $('#tiraE').addEventListener('click', function () { anda(-1); });
    $('#tiraD').addEventListener('click', function () { anda(1); });
  })();

  /* ---------- linha do tempo das cenas e barra de progresso ---------- */
  (function () {
    var barra = $('#progresso'), links = $$('#linha a');
    function prog() { var h = document.documentElement.scrollHeight - innerHeight; barra.style.width = (h > 0 ? scrollY / h * 100 : 0) + '%'; }
    addEventListener('scroll', prog, { passive: true }); prog();
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (x) { if (x.isIntersecting) links.forEach(function (a) { a.classList.toggle('on', a.dataset.s === x.target.id); }); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (a) { var s = document.getElementById(a.dataset.s); if (s) io.observe(s); });
  })();

  /* ---------- vídeos ---------- */
  var vbox = $('#videos');
  VIDEOS.forEach(function (v) {
    var a = el(v.url ? 'a' : 'div', 'vd');
    if (v.url) { a.href = v.url; a.target = '_blank'; a.rel = 'noopener'; }
    a.appendChild(el('i')); a.appendChild(el('span', '', v.t));
    if (!v.url) a.appendChild(el('span', 'em', 'em breve'));
    vbox.appendChild(a);
  });

  /* ---------- agenda e contagem regressiva (horário de Brasília, UTC-3) ---------- */
  var agCx = $('#agendaCx'), agTimer;
  function brasiliaAgora() { return new Date(Date.now() - 3 * 3600 * 1000); }
  function eventoMs(e) { var d = e.data.split('-'), h = (e.hora || '00:00').split(':'); return Date.UTC(+d[0], +d[1] - 1, +d[2], +h[0] + 3, +h[1]); }
  function dataExtenso(e) {
    var d = e.data.split('-'), m = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
    return +d[2] + ' de ' + m[+d[1] - 1] + ' de ' + d[0] + (e.hora ? ', às ' + e.hora.replace(':00', 'h').replace(':', 'h') : '');
  }
  function estado(e) {
    var hojeStr = brasiliaAgora().toISOString().slice(0, 10), t = eventoMs(e);
    if (Date.now() < t) return e.data === hojeStr ? 'hoje' : 'antes';
    return e.data === hojeStr ? 'hoje' : 'depois';
  }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function montaAgenda() {
    clearInterval(agTimer); agCx.innerHTML = '';
    var lista = EVENTOS.slice().sort(function (a, b) { return eventoMs(a) - eventoMs(b); });
    var prox = lista.filter(function (e) { return estado(e) !== 'depois'; })[0];
    var alvo = prox || lista[lista.length - 1];
    if (!alvo) { agCx.appendChild(el('p', 'ag-vazio', 'Nenhuma data marcada por enquanto. Quando houver, ela aparece aqui com a contagem regressiva.')); return; }
    var st = estado(alvo);
    var rot = { antes: 'Vem aí', hoje: 'É hoje!', depois: 'Já aconteceu' }[st];
    agCx.appendChild(el('span', 'ag-estado ' + st, rot));
    agCx.appendChild(el('h3', 'ag-tit', alvo.t));
    agCx.appendChild(el('p', 'ag-info', dataExtenso(alvo) + '. ' + (alvo.info || '')));
    if (st === 'antes') {
      var c = el('div', 'cont'), n = {};
      ['dias', 'horas', 'min', 'seg'].forEach(function (k) { var d = el('div'); n[k] = el('b', '', '00'); d.appendChild(n[k]); d.appendChild(el('span', '', k)); c.appendChild(d); });
      agCx.appendChild(c);
      var tick = function () {
        var r = Math.max(0, eventoMs(alvo) - Date.now()), s = Math.floor(r / 1000);
        n.dias.textContent = Math.floor(s / 86400); n.horas.textContent = pad(Math.floor(s % 86400 / 3600));
        n.min.textContent = pad(Math.floor(s % 3600 / 60)); n.seg.textContent = pad(s % 60);
        if (r <= 0) montaAgenda();
      };
      tick(); agTimer = setInterval(tick, 1000);
    } else if (st === 'hoje') {
      agCx.appendChild(el('p', 'ag-info', 'Hoje é dia! Venha viver essa com a gente.'));
      setTimeout(montaAgenda, 60000);
    }
    if (st === 'depois') agCx.appendChild(el('p', 'ag-vazio', 'Próxima data: espaço aberto. Assim que for marcada, ela entra aqui com a contagem regressiva.'));
  }
  montaAgenda();

  /* ---------- orçamento (mensagem pronta para o WhatsApp) ---------- */
  var escolhidos = [], opc = $('#opcoes'), btnW = $('#btnWhats');
  SERVICOS.forEach(function (s) {
    var b = el('button', '', s); b.type = 'button'; b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', function () {
      var i = escolhidos.indexOf(s); if (i < 0) escolhidos.push(s); else escolhidos.splice(i, 1);
      b.setAttribute('aria-pressed', i < 0); atualizaMsg();
    });
    opc.appendChild(b);
  });
  function mensagem() {
    var nome = $('#fNome').value.trim(), cid = $('#fCidade').value.trim(), dt = $('#fData').value.trim();
    var m = 'Olá, Giramundo! Gostaria de um orçamento' + (escolhidos.length ? ' de: ' + escolhidos.join(', ') : '') + '.';
    if (nome) m += ' Meu nome é ' + nome + '.';
    if (cid) m += ' Cidade: ' + cid + '.';
    if (dt) m += ' Data aproximada: ' + dt + '.';
    return m;
  }
  function atualizaMsg() {
    var m = mensagem(); $('#previa').textContent = m;
    var num = (CONTATO.whatsapp || '').replace(/\D/g, '');
    if (num) { btnW.href = 'https://wa.me/' + num + '?text=' + encodeURIComponent(m); btnW.removeAttribute('aria-disabled'); $('#notaW').hidden = true; }
    else { btnW.href = '#orcamento'; btnW.setAttribute('aria-disabled', 'true'); btnW.textContent = 'WhatsApp em breve'; $('#notaW').hidden = false; }
  }
  ['#fNome', '#fCidade', '#fData'].forEach(function (s) { $(s).addEventListener('input', atualizaMsg); });
  atualizaMsg();
  // ícones do rodapé: ativam sozinhos quando CONTATO tiver o número e o e-mail
  var numW = (CONTATO.whatsapp || '').replace(/\D/g, '');
  var icW = $('[data-rede=whatsapp]'), icE = $('[data-rede=email]');
  if (numW) { icW.href = 'https://wa.me/' + numW; icW.target = '_blank'; icW.rel = 'noopener'; icW.classList.remove('off'); icW.setAttribute('aria-label', 'WhatsApp da Giramundo'); }
  if (CONTATO.email) { icE.href = 'mailto:' + CONTATO.email; icE.classList.remove('off'); icE.setAttribute('aria-label', 'E-mail da Giramundo'); }
  $('#linkInsta').href = 'https://www.instagram.com/' + CONTATO.instagram + '/';

  /* ---------- confete no logo do topo e revelar ao rolar ---------- */
  $('.marca').addEventListener('click', function (e) { var r = e.currentTarget.getBoundingClientRect(); solta(r.left + 30, r.top + 30, 40); });
  var revs = $$('.rev');
  if ('IntersectionObserver' in window && !reduzido) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('vis'); io.unobserve(x.target); } }); }, { threshold: .12 });
    revs.forEach(function (r) { io.observe(r); });
  } else revs.forEach(function (r) { r.classList.add('vis'); });
})();
