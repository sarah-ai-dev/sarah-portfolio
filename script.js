/* =============================================================================
   Sarah Khaled — Portfolio  (script.js)
   Renders every section from data/portfolio-data.js, and handles:
   language (EN/AR + RTL), theme (light/dark), project modals (with deep links
   like #project=kidsmooddetection), project filters, scroll reveal and nav.
   You normally do not need to edit this file — edit the data file instead.
   ============================================================================= */
(function () {
  'use strict';

  var D = window.PORTFOLIO_DATA;
  if (!D) {
    console.error('PORTFOLIO_DATA is missing. Check that data/portfolio-data.js loads before script.js.');
    return;
  }

  var cfg = D.config || {};
  var root = document.documentElement;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------- helpers */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage unavailable */ } }
  };

  var state = {
    lang: root.getAttribute('lang') === 'ar' ? 'ar' : 'en',
    filter: 'all',
    openId: null,
    lastFocus: null
  };

  // Pick the right language from { en, ar } objects. Strings and arrays pass through.
  function t(v) {
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      return v[state.lang] != null ? v[state.lang] : (v.en != null ? v.en : '');
    }
    return v == null ? '' : v;
  }
  function ui(key) {
    var table = D.ui[state.lang] || {};
    return table[key] != null ? table[key] : ((D.ui.en || {})[key] || key);
  }

  // Tiny DOM builder: h('div', {class:'x', onclick: fn}, child, [children], 'text')
  function h(tag, attrs) {
    var el = document.createElement(tag);
    var a = attrs || {};
    Object.keys(a).forEach(function (k) {
      var v = a[k];
      if (v == null || v === false) return;
      if (k === 'class') el.className = v;
      else if (k === 'text') el.textContent = v;
      else if (k.indexOf('on') === 0 && typeof v === 'function') el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    });
    for (var i = 2; i < arguments.length; i++) append(el, arguments[i]);
    return el;
  }
  function append(el, child) {
    if (child == null || child === false) return;
    if (Array.isArray(child)) { child.forEach(function (c) { append(el, c); }); return; }
    el.appendChild(child.nodeType ? child : document.createTextNode(String(child)));
  }
  function clear(el) { while (el.firstChild) el.removeChild(el.firstChild); }

  function safeUrl(u) {
    return typeof u === 'string' && /^(https?:\/\/|mailto:|assets\/|\.\/)/i.test(u) ? u : '';
  }

  var ICONS = {
    external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6"/><path d="M10 14L21 3"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18"/>',
    github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.48 12.89L17 22l-5-3-5 3 1.52-9.11"/>',
    school: '<path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/>',
    code: '<path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/>',
    arrow: '<path d="M5 12h14M12 5l7 7-7 7"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/>'
  };
  function icon(name, cls) {
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 24 24');
    s.setAttribute('class', 'icon' + (cls ? ' ' + cls : ''));
    s.setAttribute('aria-hidden', 'true');
    s.setAttribute('fill', 'none');
    s.setAttribute('stroke', 'currentColor');
    s.setAttribute('stroke-width', '2');
    s.setAttribute('stroke-linecap', 'round');
    s.setAttribute('stroke-linejoin', 'round');
    s.innerHTML = ICONS[name] || '';
    return s;
  }

  function extLink(href, cls, children) {
    return h('a', { href: href, class: cls, target: '_blank', rel: 'noopener noreferrer' }, children);
  }

  // The placeholder is split on purpose so the set-username script never rewrites this line.
  var PLACEHOLDER = 'GITHUB_' + 'USERNAME';
  var githubUser = (cfg.githubUsername && cfg.githubUsername !== PLACEHOLDER) ? cfg.githubUsername : '';

  function techName(x) { return t(x); }

  /* -------------------------------------------------------------- reveal */
  var revealObserver = null;
  function observeReveals() {
    var els = $$('.reveal:not(.is-visible)');
    if (!('IntersectionObserver' in window) || reduceMotion) {
      els.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            revealObserver.unobserve(e.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    }
    els.forEach(function (el) { revealObserver.observe(el); });
  }

  /* --------------------------------------------------------- static i18n */
  function applyStaticText() {
    $$('[data-i18n]').forEach(function (el) { el.textContent = ui(el.getAttribute('data-i18n')); });
    $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', ui(el.getAttribute('data-i18n-aria'))); });
    $('#lang-label').textContent = ui('lang_switch');
    $('#brand-name').textContent = t(D.profile.name);
    $('#footer-year').textContent = '© ' + new Date().getFullYear();
    document.title = t(D.profile.name) + ' — ' + ui('doc_title');
  }

  /* ---------------------------------------------------------------- hero */
  function renderHero() {
    var p = D.profile;
    $('#hero-name').textContent = t(p.name);
    $('#hero-title').textContent = t(p.headline);
    $('#hero-tagline').textContent = t(p.tagline);

    var ul = $('#hero-stats');
    clear(ul);
    (p.stats || []).forEach(function (s) {
      ul.appendChild(h('li', {}, h('strong', { text: t(s.value), dir: 'ltr' }), h('span', { text: t(s.label) })));
    });

    var cv = $('#cv-btn');
    var cvHref = safeUrl(cfg.cvFile);
    if (cvHref) { cv.hidden = false; cv.setAttribute('href', cvHref); } else { cv.hidden = true; }
  }

  /* --------------------------------------------------------------- about */
  function fact(label, value) {
    return h('div', {}, h('dt', { text: label }), h('dd', { text: value }));
  }
  function renderAbout() {
    var p = D.profile, e = D.education;
    var box = $('#about-content');
    clear(box);

    var langs = (p.languages || []).map(function (l) { return t(l.name) + ' — ' + t(l.level); }).join(' · ');

    box.appendChild(h('div', { class: 'about-text reveal' },
      (t(p.bio) || []).map(function (par) { return h('p', { text: par }); }),
      h('h3', { class: 'mini-title', text: ui('interests') }),
      h('ul', { class: 'chips' }, (t(p.interests) || []).map(function (i) { return h('li', { class: 'chip', text: i }); }))
    ));

    box.appendChild(h('aside', { class: 'card about-card reveal' },
      h('dl', { class: 'facts' },
        fact(ui('f_fullname'), t(p.fullName)),
        fact(ui('f_location'), t(p.location)),
        fact(ui('f_degree'), t(e.degree)),
        fact(ui('f_university'), t(e.university)),
        fact(ui('f_gpa'), e.gpa),
        fact(ui('f_languages'), langs)
      )
    ));
  }

  /* -------------------------------------------------------------- skills */
  function renderSkills() {
    var grid = $('#skills-grid');
    clear(grid);
    (D.skills || []).forEach(function (g) {
      grid.appendChild(h('article', { class: 'card skill-card reveal' },
        h('h3', { text: t(g.title) }),
        h('ul', { class: 'chips' }, (g.items || []).map(function (it) {
          var isObj = it && typeof it === 'object' && it.name != null;
          var name = isObj ? t(it.name) : t(it);
          var level = isObj && it.level ? t(it.level) : '';
          return h('li', { class: 'chip' }, name, level ? h('em', { class: 'chip-level', text: level }) : null);
        }))
      ));
    });
  }

  /* ------------------------------------------------------------ projects */
  function thumb(p) {
    var img = safeUrl(p.image);
    if (img) {
      return h('div', { class: 'thumb' }, h('img', { src: img, alt: t(p.title), loading: 'lazy' }));
    }
    return h('div', { class: 'thumb thumb-placeholder', 'aria-hidden': 'true' },
      icon('image'),
      h('span', { text: ui('preview_soon') })
    );
  }

  function projectCard(p) {
    var tech = p.tech || [];
    var shown = tech.slice(0, 4);
    var extra = tech.length - shown.length;
    return h('article', { class: 'card project-card reveal', 'data-id': p.id },
      thumb(p),
      h('div', { class: 'project-card-body' },
        h('div', { class: 'tags' },
          h('span', { class: 'tag', text: t(p.category) }),
          p.type ? h('span', { class: 'tag tag-soft', text: t(p.type) }) : null
        ),
        h('h3', { text: t(p.title) }),
        h('p', { class: 'summary', text: t(p.summary) }),
        shown.length ? h('ul', { class: 'chips chips-sm' },
          shown.map(function (x) { return h('li', { class: 'chip', text: techName(x) }); }),
          extra > 0 ? h('li', { class: 'chip chip-more', text: '+' + extra + ' ' + ui('more') }) : null
        ) : null,
        h('button', { class: 'card-btn', type: 'button', onclick: function () { openProject(p.id, true); } },
          h('span', { text: ui('view_project') }), icon('arrow', 'arrow'))
      )
    );
  }

  var FILTERS = [['all', 'filter_all'], ['ai', 'filter_ai'], ['software', 'filter_software']];

  function renderFilters(focusActive) {
    var box = $('#project-filters');
    clear(box);
    FILTERS.forEach(function (f) {
      var active = state.filter === f[0];
      box.appendChild(h('button', {
        class: 'filter' + (active ? ' is-active' : ''),
        type: 'button',
        'aria-pressed': String(active),
        onclick: function () {
          state.filter = f[0];
          renderFilters(true);
          renderProjects();
        }
      }, ui(f[1])));
    });
    if (focusActive) { var a = $('.filter.is-active', box); if (a) a.focus(); }
  }

  function renderProjects() {
    var grid = $('#project-grid');
    clear(grid);
    var list = (D.projects || []).filter(function (p) {
      return p.kind === 'technical' && (state.filter === 'all' || p.group === state.filter);
    });
    if (!list.length) grid.appendChild(h('p', { class: 'empty', text: ui('no_projects') }));
    list.forEach(function (p) { grid.appendChild(projectCard(p)); });

    var cgrid = $('#creative-grid');
    clear(cgrid);
    (D.projects || []).filter(function (p) { return p.kind === 'creative'; })
      .forEach(function (p) { cgrid.appendChild(projectCard(p)); });

    observeReveals();
  }

  /* ----------------------------------------------------------- education */
  function renderEducation() {
    var e = D.education, tr = D.training;
    var box = $('#education-content');
    clear(box);

    box.appendChild(h('article', { class: 'card edu-card reveal' },
      h('span', { class: 'edu-icon' }, icon('school')),
      h('h3', { text: t(e.degree) }),
      h('p', { class: 'muted', text: t(e.university) }),
      h('dl', { class: 'facts facts-inline' },
        fact(ui('f_graduation'), t(e.graduation)),
        fact(ui('f_gpa'), e.gpa),
        fact(ui('f_honors'), t(e.honors))
      ),
      h('h4', { class: 'mini-title', text: ui('achievements') }),
      h('ul', { class: 'list' }, (t(e.achievements) || []).map(function (x) { return h('li', { text: x }); }))
    ));

    box.appendChild(h('article', { class: 'card edu-card reveal' },
      h('span', { class: 'edu-icon' }, icon('briefcase')),
      h('h3', { text: t(tr.title) }),
      h('p', { class: 'muted', text: t(tr.organization) }),
      h('p', {}, h('span', { class: 'tag tag-soft', text: t(tr.note) })),
      h('h4', { class: 'mini-title', text: ui('activities') }),
      h('ul', { class: 'list' }, (t(tr.activities) || []).map(function (x) { return h('li', { text: x }); }))
    ));
  }

  /* ------------------------------------------------------ certifications */
  function renderCerts() {
    var box = $('#cert-groups');
    clear(box);
    (D.certifications || []).forEach(function (g) {
      var grid = h('div', { class: 'cert-grid' });
      (g.items || []).forEach(function (c) {
        var url = safeUrl(c.url);
        grid.appendChild(h('article', { class: 'card cert-card reveal' },
          h('span', { class: 'cert-icon' }, icon('award')),
          h('div', {},
            h('h4', { text: t(c.title) }),
            c.date ? h('p', { class: 'muted small', text: t(c.date) }) : null,
            url ? extLink(url, 'text-link', [ui('view_credential'), icon('external')]) : null
          )
        ));
      });
      box.appendChild(h('div', { class: 'cert-group' },
        h('h3', { class: 'cert-group-title reveal', text: t(g.title) }),
        grid
      ));
    });
  }

  /* ------------------------------------------------------------- contact */
  function contactLinks() {
    var list = [];
    if (safeUrl(cfg.linkedin)) {
      var seg = cfg.linkedin.replace(/\/+$/, '').split('/').pop();
      list.push({ icon: 'linkedin', label: ui('c_linkedin'), value: seg, href: cfg.linkedin });
    }
    if (githubUser) list.push({ icon: 'github', label: ui('c_github'), value: '@' + githubUser, href: 'https://github.com/' + githubUser });
    if (safeUrl(cfg.previousPortfolio)) {
      var host = cfg.previousPortfolio;
      try { host = new URL(cfg.previousPortfolio).hostname; } catch (e) { /* keep raw */ }
      list.push({ icon: 'globe', label: ui('c_prev'), value: host, href: cfg.previousPortfolio });
    }
    if (cfg.email) list.push({ icon: 'mail', label: ui('c_email'), value: cfg.email, href: 'mailto:' + cfg.email, plain: true });
    return list;
  }

  function renderContact() {
    var grid = $('#contact-grid');
    clear(grid);
    contactLinks().forEach(function (c) {
      var attrs = { href: c.href, class: 'card contact-card reveal' };
      if (!c.plain) { attrs.target = '_blank'; attrs.rel = 'noopener noreferrer'; }
      grid.appendChild(h('a', attrs,
        h('span', { class: 'contact-icon' }, icon(c.icon)),
        h('span', { class: 'contact-meta' },
          h('strong', { text: c.label }),
          h('span', { text: c.value, dir: 'ltr' })
        ),
        icon(c.plain ? 'mail' : 'external', 'contact-ext')
      ));
    });
  }

  /* --------------------------------------------------------------- modal */
  var modal = $('#modal');
  var modalBody = $('#modal-body');
  var modalDialog = $('.modal-dialog', modal);
  var closeTimer = null;

  function findProject(id) {
    var list = D.projects || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function renderModal(p) {
    clear(modalBody);
    var img = safeUrl(p.image);
    modalBody.appendChild(
      img ? h('div', { class: 'preview' }, h('img', { src: img, alt: t(p.title) }))
          : h('div', { class: 'preview preview-placeholder', 'aria-hidden': 'true' }, icon('image'), h('span', { text: ui('preview_soon') }))
    );

    var main = h('div', { class: 'modal-main' },
      h('div', { class: 'tags' },
        h('span', { class: 'tag', text: t(p.category) }),
        p.type ? h('span', { class: 'tag tag-soft', text: t(p.type) }) : null
      ),
      h('h3', { id: 'modal-title', text: t(p.title) }),
      h('p', { class: 'lead', text: t(p.summary) }),
      (t(p.details) || []).map(function (par) { return h('p', { text: par }); })
    );

    if (p.highlights) {
      main.appendChild(h('h4', { class: 'mini-title', text: t(p.highlights.title) }));
      main.appendChild(h('ul', { class: 'list' }, (t(p.highlights.items) || []).map(function (x) { return h('li', { text: x }); })));
    }

    if (p.results && p.results.length) {
      main.appendChild(h('h4', { class: 'mini-title', text: ui('results') }));
      main.appendChild(h('div', { class: 'results' }, p.results.map(function (r) {
        return h('div', { class: 'result' },
          h('span', { class: 'result-label', text: t(r.label) }),
          h('strong', { class: 'result-value', text: r.value, dir: 'ltr' }),
          h('span', { class: 'result-note', text: t(r.note) })
        );
      })));
    }

    if (p.facts && p.facts.length) {
      main.appendChild(h('dl', { class: 'facts facts-stack' }, p.facts.map(function (f) { return fact(t(f.label), t(f.value)); })));
    }

    if (p.contribution) {
      main.appendChild(h('h4', { class: 'mini-title', text: ui('contribution') }));
      main.appendChild(h('ul', { class: 'list' }, (t(p.contribution) || []).map(function (x) { return h('li', { text: x }); })));
    }

    if (p.tech && p.tech.length) {
      main.appendChild(h('h4', { class: 'mini-title', text: ui('technologies') }));
      main.appendChild(h('ul', { class: 'chips' }, p.tech.map(function (x) { return h('li', { class: 'chip', text: techName(x) }); })));
    }

    var actions = [];
    var repo = safeUrl(p.repo);
    if (repo) actions.push(extLink(repo, 'btn btn-primary', [icon('code'), h('span', { text: ui('view_code') })]));
    (p.links || []).forEach(function (l) {
      var u = safeUrl(l.url);
      if (u) actions.push(extLink(u, 'btn btn-ghost', [h('span', { text: t(l.label) }), icon('external')]));
    });
    if (actions.length) main.appendChild(h('div', { class: 'modal-actions' }, actions));

    modalBody.appendChild(main);
  }

  function setHash(value) {
    try { history.replaceState(null, '', value); } catch (e) { /* e.g. some file:// contexts */ }
  }

  function openProject(id, updateHash) {
    var p = findProject(id);
    if (!p) return;
    clearTimeout(closeTimer);
    if (!state.openId) state.lastFocus = document.activeElement;
    state.openId = id;
    renderModal(p);
    modal.hidden = false;
    document.body.classList.add('modal-open');
    modalDialog.scrollTop = 0;
    requestAnimationFrame(function () {
      modal.classList.add('open');
      $('#modal-close').focus();
    });
    if (updateHash) setHash('#project=' + id);
  }

  function closeModal(updateHash) {
    if (!state.openId) return;
    state.openId = null;
    modal.classList.remove('open');
    document.body.classList.remove('modal-open');
    closeTimer = setTimeout(function () { modal.hidden = true; }, reduceMotion ? 0 : 220);
    if (updateHash !== false) setHash(location.pathname + location.search);
    if (state.lastFocus && state.lastFocus.focus) { try { state.lastFocus.focus(); } catch (e) { /* ignore */ } }
  }

  function parseHash() {
    var m = /^#project=([\w-]+)$/.exec(location.hash);
    return m ? m[1] : null;
  }

  modal.addEventListener('click', function (e) {
    if (e.target.hasAttribute && e.target.hasAttribute('data-close')) closeModal(true);
  });
  $('#modal-close').addEventListener('click', function () { closeModal(true); });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (state.openId) { closeModal(true); return; }
      closeMenu();
      return;
    }
    if (e.key === 'Tab' && state.openId) {
      var f = $$('a[href], button:not([disabled])', modalDialog).filter(function (el) { return el.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      else if (!modalDialog.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
    }
  });

  window.addEventListener('hashchange', function () {
    var id = parseHash();
    if (id) openProject(id, false);
    else if (state.openId) closeModal(false);
  });

  /* ----------------------------------------------------- language / theme */
  function renderAll() {
    applyStaticText();
    renderHero();
    renderAbout();
    renderSkills();
    renderFilters(false);
    renderProjects();
    renderEducation();
    renderCerts();
    renderContact();
    observeReveals();
    if (state.openId) { var p = findProject(state.openId); if (p) renderModal(p); }
  }

  function applyLang(lang) {
    state.lang = lang === 'ar' ? 'ar' : 'en';
    store.set('lang', state.lang);
    root.setAttribute('lang', state.lang);
    root.setAttribute('dir', state.lang === 'ar' ? 'rtl' : 'ltr');
    renderAll();
  }

  $('#lang-toggle').addEventListener('click', function () {
    applyLang(state.lang === 'en' ? 'ar' : 'en');
  });

  $('#theme-toggle').addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    store.set('theme', next);
  });

  /* ------------------------------------------------------------ nav menu */
  var header = $('.site-header');
  var menuBtn = $('#menu-toggle');
  function closeMenu() {
    header.classList.remove('nav-open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }
  menuBtn.addEventListener('click', function () {
    var open = header.classList.toggle('nav-open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  $$('#nav-links a').forEach(function (a) { a.addEventListener('click', closeMenu); });

  function onScroll() { header.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Highlight the nav link of the section currently in view.
  if ('IntersectionObserver' in window) {
    var links = {};
    $$('#nav-links a').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && links[en.target.id]) {
          Object.keys(links).forEach(function (k) { links[k].classList.remove('is-active'); });
          links[en.target.id].classList.add('is-active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(links).forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
  }

  /* ---------------------------------------------------------------- init */
  renderAll();
  var initial = parseHash();
  if (initial) openProject(initial, false);
})();
