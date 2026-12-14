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
    { t: 'Doroteia', p: 'doroteia', c: 'teatro', src: 'img/teatro/doroteia-cena-1.webp', mini: 'img/teatro/doroteia-cena-1-mini.webp', w: 420, h: 470, alt: 'Três atrizes em cena de Doroteia', leg: 'Doroteia, de Nelson Rodrigues' },
    { t: 'Palhaço Jejê', p: 'jeje', c: 'infantil', src: 'img/aulas/palhaco-jeje.webp', mini: 'img/aulas/palhaco-jeje-mini.webp', w: 420, h: 557, alt: 'Palhaço Jejê com figurino colorido', leg: 'Palhaço Jejê, no Mês das Crianças' },
    { t: 'Dia do Nordestino', p: 'nordestino', c: 'eventos', src: 'img/eventos/dia-nordestino.webp', mini: 'img/eventos/dia-nordestino-mini.webp', w: 420, h: 523, alt: 'Dançarina de saia rodada em arte do Dia do Nordestino', leg: 'Dia do Nordestino, 8 de outubro' },
    { t: 'Doroteia, em cena', p: 'doroteia', c: 'teatro', src: 'img/teatro/doroteia-cena-2.webp', mini: 'img/teatro/doroteia-cena-2-mini.webp', w: 420, h: 472, alt: 'Cena de Doroteia no palco', leg: 'Doroteia, Espaço Cultural Maria Bonita' },
    { t: 'Pagode na Praça', p: 'pagode', c: 'eventos', src: 'img/eventos/pagode-na-praca.webp', mini: 'img/eventos/pagode-na-praca-mini.webp', w: 420, h: 427, alt: 'Cartaz do Pagode na Praça, 2ª edição', leg: 'Pagode na Praça, 2ª edição. Apoio de produção: GM Produções e Serviços. Realização: LIESF.' },
    { t: 'Doroteia, no palco', p: 'doroteia', c: 'teatro', src: 'img/teatro/doroteia-equipe.webp', mini: 'img/teatro/doroteia-equipe-mini.webp', w: 420, h: 316, alt: 'Grupo reunido no palco após Doroteia', leg: 'Doroteia, no palco' },
    { t: 'Dia do Artista de Teatro', p: 'artista-teatro', c: 'eventos', src: 'img/eventos/dia-artista-teatro.webp', mini: 'img/eventos/dia-artista-teatro-mini.webp', w: 420, h: 513, alt: 'Arte do Dia do Artista de Teatro, com dois atores de chapéu de couro', leg: 'Dia do Artista de Teatro, 19 de agosto. A cortina se abre, e a vida vira arte.' },
    { t: 'Doroteia, cena escura', p: 'doroteia', c: 'teatro', src: 'img/teatro/doroteia-cena-3.webp', mini: 'img/teatro/doroteia-cena-3-mini.webp', w: 420, h: 472, alt: 'Cena de Doroteia com luz baixa no palco', leg: 'Doroteia, Espaço Cultural Maria Bonita' },
    { t: 'Doroteia, elenco', p: 'doroteia', c: 'teatro', src: 'img/teatro/doroteia-elenco.webp', mini: 'img/teatro/doroteia-elenco-mini.webp', w: 420, h: 469, alt: 'Elenco de Doroteia lado a lado no palco', leg: 'Doroteia, elenco no palco' },
    { t: 'Flor do Mandacaru', p: 'flor', c: 'cinema', src: 'img/cinema/flor-do-mandacaru.webp', mini: 'img/cinema/flor-do-mandacaru-mini.webp', w: 275, h: 363, alt: 'Cartaz do filme Flor do Mandacaru', leg: 'Flor do Mandacaru, um filme nordestino' },
    { t: 'Doroteia, a noiva', p: 'doroteia', c: 'teatro', src: 'img/teatro/doroteia-noiva.webp', mini: 'img/teatro/doroteia-noiva-mini.webp', w: 420, h: 558, alt: 'Atriz de véu e vestido branco sentada de costas em um banco, sob um foco de luz', leg: 'Doroteia, Espaço Cultural Maria Bonita' },
    { t: 'Dança das lavadeiras', p: 'lavadeiras', c: 'danca', src: 'img/danca/danca-lavadeiras-palco.webp', mini: 'img/danca/danca-lavadeiras-palco-mini.webp', w: 420, h: 279, alt: 'Grupo de dançarinas com bacias na mão em palco aberto, à noite', leg: 'Dança das lavadeiras' },
    { t: 'Dança das lavadeiras, de perto', p: 'lavadeiras', c: 'danca', src: 'img/danca/danca-bacias-perto.webp', mini: 'img/danca/danca-bacias-perto-mini.webp', w: 420, h: 279, alt: 'Dançarinas carregando bacias de alumínio sobre a cabeça', leg: 'Dança das lavadeiras' },
    { t: 'Dança, saia rodada', p: 'lavadeiras', c: 'danca', src: 'img/danca/danca-saia-branca.webp', mini: 'img/danca/danca-saia-branca-mini.webp', w: 420, h: 279, alt: 'Dançarina de saia branca rodada no palco', leg: 'Dança das lavadeiras' },
    { t: 'Dança, renda amarela', p: 'lavadeiras', c: 'danca', src: 'img/danca/danca-renda-amarela.webp', mini: 'img/danca/danca-renda-amarela-mini.webp', w: 420, h: 279, alt: 'Dançarina sentada com uma renda amarela sobre uma bacia', leg: 'Dança das lavadeiras' },
    { t: 'Dança, retrato', p: 'lavadeiras', c: 'danca', src: 'img/danca/danca-retrato.webp', mini: 'img/danca/danca-retrato-mini.webp', w: 420, h: 279, alt: 'Dançarina de lenço florido com renda amarela ao fundo', leg: 'Dança das lavadeiras' },
    { t: 'Dança, bacias no alto', p: 'lavadeiras', c: 'danca', src: 'img/danca/danca-bacias-alto.webp', mini: 'img/danca/danca-bacias-alto-mini.webp', w: 420, h: 279, alt: 'Dançarinas enfileiradas com bacias erguidas no palco', leg: 'Dança das lavadeiras' },
    // Espaços abertos (sem arquivo ainda):
    { t: 'Aulas de teatro', p: 'aulas', c: 'aulas', src: '' }
  ];

  // Trabalhos (cartões da vitrine). id liga com o campo p das fotos.
  // Espetáculo ou evento novo: acrescentar uma linha aqui e dar p: 'id' às fotos dele.
  // capa: opcional (senão usa a primeira foto). Trabalho com 1 foto abre direto a foto.
  var PROJETOS = [
    { id: 'doroteia', t: 'Doroteia', c: 'teatro', sub: 'Espetáculo de teatro, de Nelson Rodrigues', capa: 'img/teatro/doroteia-noiva-mini.webp' },
    { id: 'lavadeiras', t: 'Dança das lavadeiras', c: 'danca', sub: 'Dança', capa: 'img/danca/danca-lavadeiras-palco-mini.webp' },
    { id: 'jeje', t: 'Palhaço Jejê', c: 'infantil', sub: 'Recreação infantil' },
    { id: 'nordestino', t: 'Dia do Nordestino', c: 'eventos', sub: 'Arte de 8 de outubro' },
    { id: 'artista-teatro', t: 'Dia do Artista de Teatro', c: 'eventos', sub: 'Arte de 19 de agosto' },
    { id: 'pagode', t: 'Pagode na Praça', c: 'eventos', sub: 'Apoio de produção, 2ª edição' },
    { id: 'flor', t: 'Flor do Mandacaru', c: 'cinema', sub: 'Um filme nordestino' },
    { id: 'aulas', t: 'Aulas de teatro', c: 'aulas', sub: 'Formação' }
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

  // Eventos. data no formato AAAA-MM-DD, hora HH:MM (horário de Brasília).
  // p: id do trabalho com as fotos do evento (botão "Veja como foi"). Sem p = "fotos em breve".
  // Evento futuro mostra o cronômetro sozinho. Depois da data, vai para "Já aconteceram".
  var EVENTOS = [
    { t: 'Pagode na Praça, 2ª edição', info: 'Praça José Negreiros (Praça do Catumbi), Floriano. Apoio de produção: GM Produções e Serviços. Realização: LIESF.', data: '2026-12-13', hora: '16:00', p: 'pagode' }
  ];

  // Fotos da contagem 3, 2, 1 da abertura (vertical, alta qualidade)
  var ABERTURA_FOTOS = ['img/abertura/ab-1.webp', 'img/abertura/ab-2.webp', 'img/abertura/ab-3.webp'];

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
    if (src) { var nova = foto.cloneNode(); nova.src = src; foto.parentNode.replaceChild(nova, foto); nova.id = 'abFoto'; cont.style.setProperty('--fundo', 'url(' + src + ')'); }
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

  /* ---------- trabalhos: categoria > cartões por trabalho > tira de filme ---------- */
  var filtroAtual = 'todos', projAtual = null, gal = $('#galeria'), fil = $('#filtros'), vit = $('#vitrine'), tiraEl = $('#tira'), topo = $('#projTopo');
  function fotosDe(id) { return FOTOS.filter(function (f) { return f.p === id && f.src; }); }
  function projDe(id) { return PROJETOS.filter(function (p) { return p.id === id; })[0]; }
  function montaFiltros() {
    var cats = ['todos'];
    PROJETOS.forEach(function (p) { if (cats.indexOf(p.c) < 0) cats.push(p.c); });
    fil.innerHTML = '';
    cats.forEach(function (c) {
      var b = el('button', '', c === 'todos' ? 'Todos' : CAT_NOME[c] || c);
      b.type = 'button'; b.dataset.c = c; b.setAttribute('aria-pressed', c === filtroAtual);
      b.addEventListener('click', function () { setFiltro(c); });
      fil.appendChild(b);
    });
  }
  function setFiltro(c) {
    filtroAtual = c; projAtual = null;
    $$('button', fil).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.c === c); });
    mostra();
  }
  function mostra() {
    var naTira = !!projAtual;
    vit.hidden = naTira; topo.hidden = !naTira; tiraEl.hidden = !naTira;
    if (naTira) montaTira(projAtual); else montaVitrine();
  }
  function montaVitrine() {
    vit.innerHTML = '';
    PROJETOS.filter(function (p) { return filtroAtual === 'todos' || p.c === filtroAtual; }).forEach(function (p) {
      var fotos = fotosDe(p.id), b = el('button', 'cartao' + (fotos.length ? '' : ' breve')); b.type = 'button';
      var capa = p.capa || (fotos[0] && (fotos[0].mini || fotos[0].src));
      if (capa) { var im = new Image(); im.src = capa; im.alt = ''; im.loading = 'lazy'; im.decoding = 'async'; b.appendChild(im); } else b.appendChild(el('i', 'ic'));
      b.appendChild(el('span', 'tag', CAT_NOME[p.c] || p.c));
      var rod = el('span', 'cart-txt'); rod.appendChild(el('b', '', p.t)); rod.appendChild(el('small', '', p.sub || ''));
      rod.appendChild(el('em', '', fotos.length ? (fotos.length === 1 ? '1 foto' : fotos.length + ' fotos') : 'em breve'));
      b.appendChild(rod);
      b.setAttribute('aria-label', p.t + (fotos.length ? ', ' + fotos.length + (fotos.length === 1 ? ' foto' : ' fotos') : ', em breve'));
      b.addEventListener('click', function () {
        if (!fotos.length) return;
        if (fotos.length === 1) { abreLista(fotos, 0); return; }
        projAtual = p.id; mostra(); fil.scrollIntoView({ behavior: reduzido ? 'auto' : 'smooth', block: 'start' });
      });
      vit.appendChild(b);
    });
  }
  function montaTira(id) {
    var p = projDe(id), fotos = fotosDe(id);
    $('#projNome').textContent = p.t; $('#projSub').textContent = (p.sub || '') + ' · ' + fotos.length + ' fotos';
    gal.innerHTML = ''; gal.scrollLeft = 0; $('#tiraDica').classList.remove('some');
    fotos.forEach(function (f, n) {
      var b = el('button', 'gi'); b.type = 'button'; b.setAttribute('aria-label', 'Ampliar: ' + f.t);
      b.appendChild(el('span', 'qn', 'QUADRO ' + (n + 1 < 10 ? '0' : '') + (n + 1)));
      var im = new Image(); im.src = f.mini || f.src; im.alt = f.alt || f.t; im.loading = 'lazy'; im.decoding = 'async';
      if (f.w) { im.width = f.w; im.height = f.h; }
      b.insertBefore(im, b.firstChild); if (f.leg) b.appendChild(el('span', 'leg', f.leg));
      b.addEventListener('click', function () { abreLista(fotos, n); });
      gal.appendChild(b);
    });
  }
  $('#projVoltar').addEventListener('click', function () { projAtual = null; mostra(); fil.scrollIntoView({ behavior: reduzido ? 'auto' : 'smooth', block: 'start' }); });
  montaFiltros(); mostra();
  $$('[data-filtro].ver').forEach(function (b) {
    b.addEventListener('click', function () { setFiltro(b.dataset.filtro); $('#filtros').scrollIntoView({ behavior: reduzido ? 'auto' : 'smooth', block: 'center' }); });
  });

  // destaque (Doroteia)
  function doroteiaFotos() { return fotosDe('doroteia'); }
  $('#btnDestFotos').addEventListener('click', function () { abreLista(doroteiaFotos(), 0); });
  $('#btnDestDocs').addEventListener('click', function () { abreLista(DOCS, 0); });
  $('[data-abre=destaque]').addEventListener('click', function () { var l = doroteiaFotos(); abreLista(l, 1 < l.length ? 1 : 0); });

  /* ---------- mosaico do início: fotos fixas, tocar amplia ---------- */
  (function () {
    function abreFoto(img) {
      var comArq = FOTOS.filter(function (f) { return f.src; });
      for (var i = 0; i < comArq.length; i++) if (img.getAttribute('src').indexOf(comArq[i].mini) >= 0) { abreLista(comArq, i); return; }
    }
    $$('.mo').forEach(function (m) {
      m.addEventListener('click', function () { abreFoto(m); });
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

  /* ---------- eventos: próximos (com cronômetro) e já aconteceram (veja como foi) ---------- */
  var agCx = $('#agendaCx'), abasEv = $('#abasEv'), agTimer, abaEv = null;
  var MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function hojeBR() { return new Date(Date.now() - 3 * 3600 * 1000).toISOString().slice(0, 10); }  // data de hoje em Brasília (UTC-3)
  function eventoMs(e) { var d = e.data.split('-'), h = (e.hora || '00:00').split(':'); return Date.UTC(+d[0], +d[1] - 1, +d[2], +h[0] + 3, +h[1]); }
  function diasAte(e) { return Math.round((Date.UTC.apply(null, e.data.split('-').map(function (x, i) { return i === 1 ? +x - 1 : +x; })) - Date.parse(hojeBR() + 'T00:00:00Z')) / 86400000); }
  function dataExtenso(e) {
    var d = e.data.split('-');
    return +d[2] + ' de ' + MESES[+d[1] - 1] + ' de ' + d[0] + (e.hora ? ', às ' + e.hora.replace(':00', 'h').replace(':', 'h') : '');
  }
  function horaCurta(e) { return e.hora ? e.hora.replace(':00', 'h').replace(':', 'h') : ''; }
  // estado: antes (ainda vai acontecer), hoje (é hoje, já começou), depois (já passou)
  function estadoEv(e) {
    var agora = Date.now(), t = eventoMs(e), dias = diasAte(e);
    if (agora < t) return dias <= 0 ? 'hoje-vem' : 'antes';
    return dias === 0 ? 'hoje-foi' : 'depois';
  }
  function cartaoEvento(e, st, timers) {
    var c = el('article', 'ev-card ' + st.split('-')[0]);
    var dias = diasAte(e), rot;
    if (st === 'antes') rot = dias === 1 ? 'É amanhã' + (e.hora ? ', às ' + horaCurta(e) : '') : 'Faltam ' + dias + ' dias';
    else if (st === 'hoje-vem') rot = 'É hoje' + (e.hora ? ', às ' + horaCurta(e) : '') + '!';
    else if (st === 'hoje-foi') rot = 'É hoje! Já começou' + (e.hora ? ' (a partir das ' + horaCurta(e) + ')' : '');
    else rot = 'Já aconteceu';
    c.appendChild(el('span', 'ag-estado ' + (st === 'depois' ? 'depois' : st === 'antes' ? '' : 'hoje'), rot));
    c.appendChild(el('h3', 'ag-tit', e.t));
    c.appendChild(el('p', 'ag-info', dataExtenso(e) + '. ' + (e.info || '')));
    if (st === 'antes' || st === 'hoje-vem') {
      var cont = el('div', 'cont'), n = {}, nomes = st === 'antes' ? ['dias', 'horas', 'min', 'seg'] : ['horas', 'min', 'seg'];
      if (st === 'hoje-vem') cont.classList.add('tres');
      nomes.forEach(function (k) { var d = el('div'); n[k] = el('b', '', '00'); d.appendChild(n[k]); d.appendChild(el('span', '', k)); cont.appendChild(d); });
      c.appendChild(cont);
      timers.push(function () {
        var r = Math.max(0, eventoMs(e) - Date.now()), s = Math.floor(r / 1000);
        if (n.dias) n.dias.textContent = Math.floor(s / 86400);
        n.horas.textContent = pad(st === 'antes' ? Math.floor(s % 86400 / 3600) : Math.floor(s / 3600));
        n.min.textContent = pad(Math.floor(s % 3600 / 60)); n.seg.textContent = pad(s % 60);
        return r > 0;
      });
    }
    if (st === 'depois' || st === 'hoje-foi') {
      var fotos = e.p ? FOTOS.filter(function (f) { return f.p === e.p && f.src; }) : [];
      var b = el('button', 'btn btn-azul ev-como', fotos.length ? 'Veja como foi' : 'Fotos em breve'); b.type = 'button';
      if (fotos.length) b.addEventListener('click', function () { abreLista(fotos, 0); }); else b.disabled = true;
      c.appendChild(b);
    }
    return c;
  }
  function montaEventos() {
    clearInterval(agTimer); agCx.innerHTML = '';
    var prox = [], pass = [];
    EVENTOS.forEach(function (e) { (estadoEv(e) === 'depois' ? pass : prox).push(e); });
    prox.sort(function (a, b) { return eventoMs(a) - eventoMs(b); });
    pass.sort(function (a, b) { return eventoMs(b) - eventoMs(a); });
    if (abaEv === null) abaEv = prox.length ? 'prox' : 'pass';
    abasEv.innerHTML = '';
    [['prox', 'Próximos (' + prox.length + ')'], ['pass', 'Já aconteceram (' + pass.length + ')']].forEach(function (x) {
      var b = el('button', '', x[1]); b.type = 'button'; b.setAttribute('aria-pressed', abaEv === x[0]);
      b.addEventListener('click', function () { abaEv = x[0]; montaEventos(); });
      abasEv.appendChild(b);
    });
    var lista = abaEv === 'prox' ? prox : pass, timers = [];
    if (!lista.length) {
      agCx.appendChild(el('p', 'ag-vazio', abaEv === 'prox'
        ? 'Nenhuma data marcada por enquanto. Quando houver, o evento aparece aqui com a contagem regressiva.'
        : 'Ainda não há eventos passados por aqui.'));
      return;
    }
    lista.forEach(function (e) { agCx.appendChild(cartaoEvento(e, estadoEv(e), timers)); });
    if (timers.length) {
      var tick = function () { var vivo = true; timers.forEach(function (f) { if (!f()) vivo = false; }); if (!vivo) montaEventos(); };
      tick(); agTimer = setInterval(tick, 1000);
    }
  }
  montaEventos();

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
