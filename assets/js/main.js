(function () {
  'use strict';

  var WHATSAPP = '573013631792';

  // Portadas con varias capas (foto + recorte): se muestran cuando todas cargaron, nunca una después de otra
  Array.prototype.forEach.call(document.querySelectorAll('[data-juntas]'), function (caja) {
    var fotos = Array.prototype.slice.call(caja.querySelectorAll('img'));
    var lista = function () { caja.classList.add('is-lista'); };
    Promise.all(fotos.map(function (f) {
      return new Promise(function (ok) {
        var fin = function () { (f.decode ? f.decode() : Promise.resolve()).then(ok, ok); };
        if (f.complete) { fin(); } else { f.addEventListener('load', fin); f.addEventListener('error', ok); }
      });
    })).then(lista);
  });

  // Navegación flotante: cambia de estilo al dejar el marco oscuro
  var header = document.querySelector('.nav-shell');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // Menú móvil
  var toggle = document.querySelector('.menu-toggle');
  var panel = document.getElementById('menu-movil');
  if (toggle && panel) {
    var setOpen = function (open) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      panel.hidden = !open;
      document.body.classList.toggle('nav-open', open);
      if (open) {
        var first = panel.querySelector('a');
        if (first) first.focus({ preventScroll: true });
      }
    };
    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    panel.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1024 && toggle.getAttribute('aria-expanded') === 'true') setOpen(false);
    });
  }

  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var each = function (sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); };

  // Bloques que suben 32 px y aparecen; los hermanos entran uno tras otro
  var reveals = document.querySelectorAll('.reveal');
  var showAll = function () { Array.prototype.forEach.call(reveals, function (el) { el.classList.add('is-in'); }); };
  if ('IntersectionObserver' in window && !calm) {
    var answered = false;
    // Si el navegador no llega a responder (pestaña sin dibujar), el contenido se muestra igual
    window.setTimeout(function () { if (!answered) showAll(); }, 2500);
    var seen = new IntersectionObserver(function (entries) {
      answered = true;
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var siblings = Array.prototype.filter.call(el.parentNode.children, function (c) { return c.classList.contains('reveal'); });
        el.style.transitionDelay = Math.min(siblings.indexOf(el), 4) * 90 + 'ms';
        el.classList.add('is-in');
        seen.unobserve(el);
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    Array.prototype.forEach.call(reveals, function (el) { seen.observe(el); });
  } else {
    showAll();
  }

  // Manifiesto que se enciende palabra por palabra al bajar
  each('[data-manifesto]', function (el) {
    var text = el.textContent.trim();
    var accentFrom = text.indexOf(el.getAttribute('data-accent') || 'Bienvenido');
    var pos = 0;
    el.innerHTML = text.split(' ').map(function (word) {
      var accent = accentFrom >= 0 && pos >= accentFrom;
      pos += word.length + 1;
      return '<span class="w' + (accent ? ' w--accent' : '') + '">' + word + '</span>';
    }).join(' ').replace(/ (<span class="w[^"]*">[^<]*<\/span>)$/, ' $1');
    var words = el.querySelectorAll('.w');
    var paint = function () {
      var r = el.getBoundingClientRect();
      var vh = window.innerHeight;
      var p = calm ? 1 : Math.min(Math.max((vh * 0.85 - r.top) / (r.height + vh * 0.35), 0), 1);
      var lit = Math.round(p * words.length);
      Array.prototype.forEach.call(words, function (w, i) { w.classList.toggle('on', i < lit); });
    };
    paint();
    window.addEventListener('scroll', function () { window.requestAnimationFrame(paint); }, { passive: true });
  });

  // Preguntas que se abren y se cierran con suavidad; solo una abierta a la vez
  var EASE = 'cubic-bezier(0.2, 0.8, 0.2, 1)';
  var slide = function (d, from, to, done) {
    if (calm || !d.animate) { if (done) done(); return; }
    var a = d.animate({ height: [from + 'px', to + 'px'] }, { duration: 420, easing: EASE });
    a.onfinish = function () { if (done) done(); };
  };
  var closeItem = function (d) {
    var from = d.offsetHeight;
    d.open = false;
    var to = d.offsetHeight;
    d.open = true;
    d.classList.add('is-closing');
    slide(d, from, to, function () { d.open = false; d.classList.remove('is-closing'); });
  };
  var openItem = function (d) {
    var from = d.offsetHeight;
    d.open = true;
    var to = d.offsetHeight;
    slide(d, from, to);
    var body = d.querySelector('.acc__body');
    if (body && body.animate && !calm) body.animate({ opacity: [0, 1], transform: ['translateY(-8px)', 'none'] }, { duration: 420, easing: EASE });
  };
  each('.acc', function (acc) {
    var items = acc.querySelectorAll('details');
    Array.prototype.forEach.call(items, function (d) {
      d.querySelector('summary').addEventListener('click', function (e) {
        e.preventDefault();
        if (d.open && !d.classList.contains('is-closing')) { closeItem(d); return; }
        Array.prototype.forEach.call(items, function (other) { if (other !== d && other.open) closeItem(other); });
        openItem(d);
      });
    });
  });

  // ¿Por qué elegir?: cada punto que se abre cambia la foto de la casita, y los puntos pasan solos: 1, 2, 3, 4 y vuelve al 1
  var why = document.querySelector('#por-que .why');
  var whyItems = why ? Array.prototype.slice.call(why.querySelectorAll('.acc details')) : [];
  if (whyItems.length > 1) {
    var whyPhotos = Array.prototype.slice.call(why.querySelectorAll('.house img'));
    var whyList = why.querySelector('.acc');
    var WHY_TIME = 6000;
    var whyAt = 0, whyTimer = 0, whySeen = false, whyHover = false;
    var whyPhoto = function (i) {
      if (!whyPhotos[i] || whyPhotos[i].classList.contains('is-on')) return;
      whyPhotos.forEach(function (img, k) {
        img.classList.toggle('is-prev', img.classList.contains('is-on'));
        img.classList.toggle('is-on', k === i);
      });
    };
    var whyPlay = function () {
      clearTimeout(whyTimer);
      if (calm || !whySeen || whyHover || document.hidden) return;
      whyTimer = setTimeout(function () {
        // Si alguien va con el teclado, se espera a que salga de la lista
        if (whyList.querySelector('summary:focus-visible')) { whyPlay(); return; }
        var next = (whyAt + 1) % whyItems.length;
        whyItems.forEach(function (d) { if (d.open && !d.classList.contains('is-closing')) closeItem(d); });
        openItem(whyItems[next]);
        whyAt = next;
        whyPhoto(next);
        whyPlay();
      }, WHY_TIME);
    };
    whyItems.forEach(function (d, i) {
      d.querySelector('summary').addEventListener('click', function () {
        if (d.open && !d.classList.contains('is-closing')) { whyAt = i; whyPhoto(i); }
        whyPlay();
      });
    });
    // Todos los textos miden lo mismo: al cambiar de punto, la página no se mueve
    var whyLevel = function () {
      var bodies = whyItems.map(function (d) { return d.querySelector('.acc__body'); });
      var open = whyItems.map(function (d) { return d.open; });
      bodies.forEach(function (b) { b.style.minHeight = ''; });
      whyItems.forEach(function (d) { d.open = true; });
      var max = Math.max.apply(null, bodies.map(function (b) { return b.offsetHeight; }));
      whyItems.forEach(function (d, i) { d.open = open[i]; });
      bodies.forEach(function (b) { b.style.minHeight = max + 'px'; });
    };
    var whyWidth = window.innerWidth;
    whyLevel();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(whyLevel);
    window.addEventListener('resize', function () {
      if (window.innerWidth === whyWidth) return;
      whyWidth = window.innerWidth;
      whyLevel();
    });
    // Se detiene mientras se lee con el cursor encima de la lista, fuera de la pantalla o en otra pestaña
    whyList.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { whyHover = true; whyPlay(); } });
    whyList.addEventListener('pointerleave', function () { whyHover = false; whyPlay(); });
    document.addEventListener('visibilitychange', whyPlay);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        whySeen = entries[entries.length - 1].isIntersecting;
        whyPlay();
      }, { threshold: 0.35 }).observe(why);
    }
  }

  // Carrusel de servicios: pestañas Personas / Empresas y flechas
  var services = document.querySelector('.services');
  if (services) {
    var bar = services.querySelector('.services__bar');
    var tabs = Array.prototype.slice.call(services.querySelectorAll('[role="tab"]'));
    var arrows = services.querySelectorAll('.arrow');
    var current = function () { return document.getElementById(services.querySelector('[aria-selected="true"]').getAttribute('aria-controls')).querySelector('.track'); };
    var updateArrows = function () {
      var t = current();
      arrows[0].disabled = t.scrollLeft < 8;
      arrows[1].disabled = t.scrollLeft + t.clientWidth > t.scrollWidth - 8;
    };
    var select = function (tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
      if (focus) tab.focus();
      current().scrollLeft = 0;
      updateArrows();
    };
    bar.hidden = false;
    document.documentElement.classList.add('has-tabs');
    select(tabs[0]);
    tabs.forEach(function (t) { t.addEventListener('click', function () { select(t); }); });
    bar.querySelector('[role="tablist"]').addEventListener('keydown', function (e) {
      var i = tabs.indexOf(document.activeElement);
      if (i < 0 || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return;
      e.preventDefault();
      select(tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length], true);
    });
    Array.prototype.forEach.call(arrows, function (a) {
      a.addEventListener('click', function () {
        var t = current();
        var card = t.querySelector('li');
        var step = card ? card.offsetWidth + parseFloat(getComputedStyle(t).columnGap || 16) : 300;
        t.scrollBy({ left: Number(a.getAttribute('data-dir')) * step * 2, behavior: calm ? 'auto' : 'smooth' });
      });
    });
    each('.services .track', function (t) { t.addEventListener('scroll', updateArrows, { passive: true }); });
    window.addEventListener('resize', updateArrows);

    // Avance automático y lento: de derecha a izquierda y, al llegar al final, de vuelta.
    // Se pausa con el mouse sobre «Más información» o mientras la persona lo usa, y retoma solo.
    if (!calm) {
      var SPEED = 24; // píxeles por segundo
      var stage = services.querySelector('.services__stage');
      var dir = 1, pos = 0, last = 0, pausedUntil = 0, hovering = false;
      var hold = function (ms) { pausedUntil = performance.now() + ms; services.classList.remove('is-auto'); };
      var tick = function (now) {
        var t = current();
        var dt = last ? Math.min((now - last) / 1000, 0.1) : 0;
        last = now;
        var box = stage.getBoundingClientRect();
        var onScreen = box.bottom > 0 && box.top < window.innerHeight;
        if (onScreen && !hovering && !document.hidden && now > pausedUntil) {
          if (!services.classList.contains('is-auto')) { services.classList.add('is-auto'); pos = t.scrollLeft; }
          var max = t.scrollWidth - t.clientWidth;
          pos += dir * SPEED * dt;
          if (pos >= max) { pos = max; dir = -1; } else if (pos <= 0) { pos = 0; dir = 1; }
          t.scrollLeft = pos;
        }
        window.requestAnimationFrame(tick);
      };
      window.requestAnimationFrame(tick);
      // Solo se detiene cuando la persona lleva el mouse a «Más información». Se miran solo los
      // movimientos reales: si el botón pasa por debajo de un mouse quieto, el carrusel sigue
      // (antes se quedaba parado ahí hasta que se moviera el mouse).
      stage.addEventListener('mousemove', function (e) {
        if (!e.movementX && !e.movementY) return;
        var onCta = !!e.target.closest('.svc__cta');
        if (onCta !== hovering) { hovering = onCta; if (onCta) services.classList.remove('is-auto'); }
      });
      stage.addEventListener('mouseleave', function () { hovering = false; });
      stage.addEventListener('focusin', function () { hold(8000); });
      ['pointerdown', 'touchstart'].forEach(function (ev) {
        stage.addEventListener(ev, function () { hold(6000); }, { passive: true });
      });
      // La rueda solo cuenta si se desliza de lado; bajar por la página encima del carrusel no lo pausa
      stage.addEventListener('wheel', function (e) {
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) hold(6000);
      }, { passive: true });
      tabs.forEach(function (t) { t.addEventListener('click', function () { dir = 1; pos = 0; hold(1200); }); });
    }

    // Los enlaces del menú (Personas, Empresas, Arrendamiento) abren la pestaña correcta
    var openFromHash = function (hash) {
      var target = hash && document.getElementById(hash.slice(1));
      if (!target || !services.contains(target)) return false;
      var panel = target.closest('[role="tabpanel"]');
      select(document.getElementById(panel.getAttribute('aria-labelledby')));
      if (target.tagName === 'LI') {
        var t = panel.querySelector('.track');
        t.scrollLeft = target.offsetLeft - t.offsetLeft - parseFloat(getComputedStyle(t).paddingLeft);
      }
      services.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
      return true;
    };
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href*="#"]');
      if (!a) return;
      var hash = a.getAttribute('href').slice(a.getAttribute('href').indexOf('#'));
      if (openFromHash(hash)) { e.preventDefault(); history.replaceState(null, '', hash); }
    });
    if (location.hash) openFromHash(location.hash);
  }

  // Seguros de la home: tocar cualquier parte de la tarjeta lleva a ese seguro en su página
  each('.track .svc', function (card) {
    var cta = card.querySelector('.svc__cta');
    if (!cta) return;
    card.style.cursor = 'pointer';
    card.addEventListener('click', function (e) {
      if (e.target.closest('a')) return;
      window.location.href = cta.href;
    });
  });

  // Cotizador de SURA: solo se le cambia el aspecto para que sea de la familia de Angopi.
  // Campos, datos y conexión siguen siendo los del proveedor. Si algo falla aquí, el cotizador funciona igual.
  var quoter = document.querySelector('arriendy-quoter');
  if (quoter) {
    var QUOTER_CSS = ":host, .quoter-root, .quoter-root * { font-family: \"Plus Jakarta Sans\", ui-sans-serif, system-ui, sans-serif !important; } .card { background: #fff !important; box-shadow: none !important; border: 0 !important; } .card-title { font-family: \"Plus Jakarta Sans\", sans-serif !important; font-weight: 800 !important; color: #0a0a0c !important; } .card-subtitle, .label-count, .version-text { color: #474a52 !important; } label, .cb-label { color: #0a0a0c !important; } .form-control { color: #0a0a0c !important; border-color: #d6d6dc !important; border-radius: 14px !important; } .form-control:focus { border-color: #418ef2 !important; box-shadow: 0 0 0 4px rgba(65, 142, 242, .15) !important; } .form-control::placeholder { color: #6b6f78 !important; } .btn { border-radius: 999px !important; font-weight: 600 !important; transition: background-color .2s, color .2s, border-color .2s !important; } /* En este cotizador, btn-secondary es la opción elegida y btn-neutral la que no */ .btn-secondary { background: #418ef2 !important; border-color: #418ef2 !important; color: #fff !important; } .btn-neutral { background: #fff !important; border-color: #d6d6dc !important; color: #3a3c42 !important; } .btn-neutral:hover { border-color: #418ef2 !important; color: #418ef2 !important; } .btn-primary { background: #418ef2 !important; border-color: #418ef2 !important; color: #fff !important; } .btn-primary:hover { background: #418ef2 !important; } .circle { background: #d6d6dc !important; color: #fff !important; } .circle.active { background: #418ef2 !important; color: #fff !important; } .line { background: #d6d6dc !important; } .link, a { color: #418ef2 !important; } .cb-box { border-color: #d6d6dc !important; border-radius: 6px !important; } input:checked + .cb-box, .cb-box.checked, .cb-box.active { background: #418ef2 !important; border-color: #418ef2 !important; } .modal-backdrop { background: rgba(10, 10, 12, .45) !important; } .modal-container { max-width: 460px !important; border-radius: 28px !important; } .modal-content { display: block !important; min-height: 0 !important; padding: 32px !important; } .image-section { display: none !important; } .content-section { padding: 0 !important; } .modal-container h2 { font-family: \"Plus Jakarta Sans\", sans-serif !important; font-weight: 800 !important; color: #0a0a0c !important; padding-right: 36px; } .modal-container p { color: #474a52 !important; } .modal-container strong { color: #0a0a0c !important; } .close-button { background: #418ef2 !important; } .spinner { border-top-color: #418ef2 !important; } /* Última fila: el aviso de datos ocupa el espacio libre y el botón va a su lado, sin el hueco del proveedor */ .row.mt-5 { align-items: center !important; row-gap: 16px; } .row.mt-5 > .offset-3 { margin-left: 0 !important; flex: 0 0 auto !important; max-width: none !important; width: auto !important; min-width: 190px; } .cb-label { align-items: center !important; gap: 12px !important; font-size: 14px !important; line-height: 1.5 !important; } .version-text { bottom: 8px !important; }";
    var tries = 0;
    var dress = function () {
      if (quoter.shadowRoot) {
        var style = document.createElement('style');
        style.textContent = QUOTER_CSS;
        quoter.shadowRoot.appendChild(style);
        reveal();
        return;
      }
      if (++tries < 300) window.setTimeout(dress, 50);
    };
    // Se muestra solo cuando ya está pintado y vestido: así no se ve saltar ni cambiar de aspecto
    var box = quoter.closest('.quoter');
    var shown = false;
    var show = function () { if (!shown && box) { shown = true; box.classList.add('is-ready'); window.setTimeout(function () { var wait = box.querySelector('.quoter__wait'); if (wait) wait.remove(); }, 500); } };
    var reveal = function () {
      var waits = 0;
      var check = function () {
        if (quoter.shadowRoot.querySelector('.card') || ++waits > 100) { window.setTimeout(show, 350); return; } // los colores de Angopi terminan de aplicarse debajo de la copia
        window.setTimeout(check, 50);
      };
      check();
    };
    window.setTimeout(show, 8000);
    dress();
  }

  // Nuestra historia: cada punto se enciende al pasar por él
  var steps = document.querySelectorAll('.timeline li');
  if (steps.length) {
    var lightSteps = function () {
      var line = window.innerHeight * 0.72;
      Array.prototype.forEach.call(steps, function (li) {
        li.classList.toggle('is-on', calm || li.getBoundingClientRect().top < line);
      });
    };
    lightSteps();
    window.addEventListener('scroll', lightSteps, { passive: true });
    window.addEventListener('resize', lightSteps);
  }

  // Cifras que cuentan desde cero
  if ('IntersectionObserver' in window && !calm) {
    var counter = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var end = parseInt(el.getAttribute('data-count'), 10);
        var t0 = null;
        var step = function (t) {
          if (!t0) t0 = t;
          var k = Math.min((t - t0) / 1200, 1);
          el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
          if (k < 1) window.requestAnimationFrame(step);
        };
        el.textContent = '0';
        window.requestAnimationFrame(step);
        counter.unobserve(el);
      });
    }, { threshold: 0.6 });
    each('[data-count]', function (el) { counter.observe(el); });
  }

  // Ninguna línea termina con una palabra sola
  var WIDOW = 'p, li, h1, h2, h3, blockquote, cite, summary, figcaption, .list__title, .door__text, .door__title, .svc__title';
  each(WIDOW, function (el) {
    if (el.querySelector(WIDOW) || el.hasAttribute('data-manifesto')) return;
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
    var last = null;
    var node;
    while ((node = walker.nextNode())) if (node.nodeValue.trim()) last = node;
    if (!last) return;
    var text = last.nodeValue.replace(/\s+$/, '');
    var i = text.lastIndexOf(' ');
    if (i > 0) last.nodeValue = text.slice(0, i) + ' ' + last.nodeValue.slice(i + 1);
  });

  // Barra de seguros: el que se elige queda marcado en azul
  var saltos = document.querySelectorAll('.jump-link');
  Array.prototype.forEach.call(saltos, function (a) {
    a.addEventListener('click', function () {
      Array.prototype.forEach.call(saltos, function (b) { b.removeAttribute('aria-current'); });
      a.setAttribute('aria-current', 'true');
    });
  });

  // Medición de clics hacia proveedores, formularios, citas y WhatsApp (solo si Analytics está cargado)
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-tipo]');
    if (!a || typeof window.gtag !== 'function') return;
    var destino = '';
    try { destino = new URL(a.href).hostname; } catch (err) { /* sin destino */ }
    window.gtag('event', 'clic_' + a.getAttribute('data-tipo'), {
      destino: destino, texto: (a.textContent || '').trim().slice(0, 60), pagina: location.pathname,
    });
  });

  // /contacto/?necesidad=hogar|vida|auto|arriendo|empresa|otro deja marcada la opción
  (function () {
    var q = new URLSearchParams(location.search).get('necesidad');
    var mapa = { auto: 'Mi carro o moto', vida: 'Mi vida o mi salud', salud: 'Mi vida o mi salud', hogar: 'Mi hogar', arriendo: 'Un arriendo', empresa: 'Mi empresa', otro: 'Otra cosa' };
    if (!q || !mapa[q]) return;
    var radio = document.querySelector('form[data-whatsapp] input[name="necesidad"][value="' + mapa[q] + '"]');
    if (radio) radio.checked = true;
  })();


  // Cotizadores propios (por pasos): se guardan en la hoja de Angopi y avisan por correo
  Array.prototype.forEach.call(document.querySelectorAll('form[data-cotizador]'), function (form) {
    var hoy = new Date().toISOString().slice(0, 10);
    Array.prototype.forEach.call(form.querySelectorAll('input[data-hasta-hoy]'), function (d) { d.max = hoy; });
    // /cotizar/otros/?seguro=Moto deja elegida esa opción
    new URLSearchParams(location.search).forEach(function (v, k) {
      var el = form.elements[k];
      if (el && el.tagName === 'SELECT') { Array.prototype.forEach.call(el.options, function (o) { if (o.value === v || o.text === v) el.value = o.value; }); }
    });
    var steps = Array.prototype.slice.call(form.querySelectorAll('.cot-step'));
    var total = steps.length;
    var now = 0;
    var btnPrev = form.querySelector('[data-prev]');
    var btnNext = form.querySelector('[data-next]');
    var btnSend = form.querySelector('[data-submit]');
    var status = form.querySelector('[data-status]');
    var count = form.querySelector('[data-cot-count]');
    var bar = form.querySelector('.cot-progress__bar');
    var done = form.parentNode.querySelector('[data-done]');

    function fieldValue(box) {
      var k = box.getAttribute('data-k');
      var checked = box.querySelectorAll('input[type="radio"]:checked, input[type="checkbox"]:checked');
      if (box.querySelector('input[type="radio"], input[type="checkbox"]')) {
        return Array.prototype.map.call(checked, function (c) { return c.value; }).join(', ');
      }
      var el = form.elements[k];
      return el ? String(el.value || '').trim() : '';
    }
    function setErr(k, msg) {
      var h = form.querySelector('[data-error-for="' + k + '"]');
      if (h) h.textContent = msg || '';
      var el = form.elements[k];
      if (el && el.setAttribute && el.type !== 'radio' && el.type !== 'checkbox') el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    }
    function validate(i) {
      var first = null;
      Array.prototype.forEach.call(steps[i].querySelectorAll('[data-k]'), function (box) {
        var k = box.getAttribute('data-k');
        var v = fieldValue(box);
        var msg = '';
        var type = (form.elements[k] && form.elements[k].type) || '';
        if (box.getAttribute('data-req') && !v) msg = 'Este dato es obligatorio.';
        else if (v && type === 'tel' && !/^[+()\d\s-]{7,20}$/.test(v)) msg = 'Escribe un número válido.';
        else if (v && type === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) msg = 'Revisa tu correo, parece que le falta algo.';
        setErr(k, msg);
        if (msg && !first) first = form.elements[k] && form.elements[k].length && form.elements[k][0] ? form.elements[k][0] : form.elements[k];
      });
      if (i === total - 1 && !form.elements.autorizacion.checked) {
        setErr('autorizacion', 'Necesitamos tu autorización para enviar tu solicitud.');
        if (!first) first = form.elements.autorizacion;
      } else if (i === total - 1) setErr('autorizacion', '');
      if (first) { first.focus(); if (status) status.textContent = 'Revisa los campos marcados.'; return false; }
      if (status) status.textContent = '';
      return true;
    }
    function show(i, inicial) {
      steps.forEach(function (st, n) { st.hidden = n !== i; });
      now = i;
      btnPrev.hidden = i === 0;
      btnNext.hidden = i === total - 1;
      btnSend.hidden = i !== total - 1;
      count.textContent = 'Paso ' + (i + 1) + ' de ' + total;
      bar.style.width = (((i + 1) / total) * 100) + '%';
      if (inicial) return;
      var h = steps[i].querySelector('h2');
      if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
      form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    btnNext.addEventListener('click', function () { if (validate(now)) show(now + 1); });
    btnPrev.addEventListener('click', function () { show(now - 1); });
    show(0, true);

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate(now)) return;
      var campos = [];
      Array.prototype.forEach.call(form.querySelectorAll('[data-k]'), function (box) {
        campos.push({ k: box.getAttribute('data-k'), e: box.getAttribute('data-label'), v: fieldValue(box) });
      });
      var sens = form.elements.autorizacion_sensibles;
      var payload = {
        formulario: form.getAttribute('data-formulario'),
        producto: form.getAttribute('data-producto'),
        pagina: location.href,
        autorizacion: 'si',
        sensibles: sens ? (sens.checked ? 'si' : 'no') : '',
        trampa: (form.elements.sitio_web && form.elements.sitio_web.value) || '',
        campos: campos,
      };
      var endpoint = form.getAttribute('data-endpoint');
      if (!endpoint) {
        status.textContent = 'Esta es una vista previa: el envío se activa cuando el sitio se publique.';
        return;
      }
      btnSend.disabled = true;
      status.textContent = 'Enviando…';
      var fallo = function () {
        btnSend.disabled = false;
        status.innerHTML = 'No pudimos enviar tu solicitud. Tus datos siguen aquí: intenta de nuevo o escríbenos por <a href="https://wa.me/' + WHATSAPP + '" target="_blank" rel="noopener">WhatsApp</a>.';
      };
      fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) })
        .then(function (r) { return r.json(); })
        .then(function (r) {
          if (!r || !r.ok) return fallo();
          form.hidden = true;
          done.hidden = false;
          done.focus();
          if (typeof window.gtag === 'function') window.gtag('event', 'solicitud_enviada', { formulario: payload.formulario });
        })
        .catch(fallo);
    });
  });

  // Formularios que arman un mensaje de WhatsApp
  var forms = document.querySelectorAll('form[data-whatsapp]');
  Array.prototype.forEach.call(forms, function (form) {
    var status = form.querySelector('[data-status]');

    function setError(field, message) {
      var input = form.querySelector('[name="' + field + '"]');
      var holder = form.querySelector('[data-error-for="' + field + '"]');
      if (input && input.type !== 'radio' && input.type !== 'checkbox') {
        input.setAttribute('aria-invalid', message ? 'true' : 'false');
      }
      if (holder) holder.textContent = message || '';
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var nombre = (data.get('nombre') || '').toString().trim();
      var telefono = (data.get('telefono') || '').toString().trim();
      var necesidad = (data.get('necesidad') || '').toString().trim();
      var mensaje = (data.get('mensaje') || '').toString().trim();
      var ciudad = (data.get('ciudad') || '').toString().trim();
      var correo = (data.get('correo') || '').toString().trim();
      var acepta = data.get('autorizacion');
      var firstInvalid = null;

      var checks = [
        ['nombre', nombre.length >= 2 ? '' : 'Escribe tu nombre.'],
        ['telefono', /^[+()\d\s-]{7,20}$/.test(telefono) ? '' : 'Escribe un número de contacto válido.'],
        ['correo', !correo || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(correo) ? '' : 'Revisa tu correo, parece que le falta algo.'],
        ['necesidad', necesidad ? '' : 'Cuéntanos qué quieres proteger.'],
        ['autorizacion', acepta ? '' : 'Necesitamos tu autorización para contactarte.'],
      ];
      checks.forEach(function (c) {
        if (!form.querySelector('[name="' + c[0] + '"]')) return;
        setError(c[0], c[1]);
        if (c[1] && !firstInvalid) firstInvalid = form.querySelector('[name="' + c[0] + '"]');
      });

      if (firstInvalid) {
        firstInvalid.focus();
        if (status) status.textContent = 'Revisa los campos marcados.';
        return;
      }

      var lines = ['¡Hola! Les escribo desde la página de contacto.'];
      if (necesidad) lines.push('Quiero proteger: ' + necesidad);
      if (nombre) lines.push('Nombre: ' + nombre);
      if (telefono) lines.push('Teléfono: ' + telefono);
      if (correo) lines.push('Correo: ' + correo);
      if (ciudad) lines.push('Ciudad: ' + ciudad);
      if (mensaje) lines.push('Mensaje: ' + mensaje);

      // Respaldo: copia de la solicitud a la hoja de Angopi (si hay endpoint). Nunca frena WhatsApp.
      var endpoint = form.getAttribute('data-endpoint');
      var trampa = (data.get('sitio_web') || '').toString();
      if (endpoint && !trampa) {
        try {
          var cuerpo = new URLSearchParams({
            necesidad: necesidad, nombre: nombre, telefono: telefono, correo: correo,
            ciudad: ciudad, mensaje: mensaje, autorizacion: 'si', pagina: location.href,
          });
          fetch(endpoint, { method: 'POST', mode: 'no-cors', body: cuerpo, keepalive: true }).catch(function () {});
        } catch (err) { /* sigue a WhatsApp */ }
      }

      var url = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(lines.join('\n'));
      if (status) status.textContent = 'Abriendo WhatsApp con tu mensaje…';
      window.open(url, '_blank', 'noopener');
    });
  });
})();
