(function () {
  "use strict";
  var S = window.SITE, UI = S.ui, P = S.profile;
  var main = document.getElementById("screen");

  /* ---------- cài đặt ---------- */
  function load(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function save(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* file:// có thể chặn */ } }

  var queryLang = new URLSearchParams(location.search).get("lang");
  var lang = queryLang === "en" || queryLang === "vi" ? queryLang : (load("lang") === "en" ? "en" : "vi");
  var sound = load("sound") === "on";

  /* ---------- tiện ích ---------- */
  function t(v) { return v && typeof v === "object" ? v[lang] : v; }
  function esc(v) {
    return String(t(v)).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function map(list, fn) { return list.map(fn).join(""); }
  function projectById(id) { return S.projects.filter(function (p) { return p.id === id; })[0]; }
  function external(url) { return 'href="' + esc(url) + '" target="_blank" rel="noopener"'; }

  /* ---------- âm thanh ---------- */
  var audio;
  function blip(freq, length) {
    if (!sound) return;
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      if (audio.state === "suspended") audio.resume();
      var osc = audio.createOscillator(), gain = audio.createGain(), now = audio.currentTime;
      osc.type = "square";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + length);
      osc.connect(gain).connect(audio.destination);
      osc.start(now);
      osc.stop(now + length);
    } catch (e) { /* trình duyệt không có Web Audio */ }
  }

  /* ---------- hình biểu trưng khi dự án chưa có ảnh ---------- */
  var EMBLEMS = {
    graph:
      '<path class="e-line" d="M20 92 58 74 96 88 132 66 172 80M58 74 70 42 112 50 132 66M70 42 104 20 148 30 172 80M112 50 148 30"/>' +
      '<path class="e-hot" d="M20 92 58 74 70 42 112 50 148 30"/>' +
      '<g class="e-node"><circle cx="20" cy="92" r="4"/><circle cx="58" cy="74" r="4"/><circle cx="96" cy="88" r="4"/><circle cx="132" cy="66" r="4"/><circle cx="172" cy="80" r="4"/><circle cx="70" cy="42" r="4"/><circle cx="112" cy="50" r="4"/><circle cx="104" cy="20" r="4"/><circle cx="148" cy="30" r="4"/></g>',
    stones:
      '<ellipse class="e-line" cx="96" cy="64" rx="84" ry="40"/>' +
      '<g class="e-node"><path d="m38 62 12-9 12 9-12 9z"/><path d="m68 48 12-9 12 9-12 9z"/><path d="m70 80 12-9 12 9-12 9z"/><path d="m100 62 12-9 12 9-12 9z"/></g>' +
      '<g class="e-hot-fill"><path d="m128 48 12-9 12 9-12 9z"/><path d="m130 78 12-9 12 9-12 9z"/></g>',
    loop:
      '<path class="e-line" d="M46 30h100v52H46z"/>' +
      '<g class="e-node"><rect x="34" y="18" width="24" height="24"/><rect x="84" y="18" width="24" height="24"/><rect x="134" y="18" width="24" height="24"/><rect x="134" y="70" width="24" height="24"/><rect x="34" y="70" width="24" height="24"/></g>' +
      '<g class="e-hot-fill"><rect x="84" y="70" width="24" height="24"/></g>'
  };
  function emblem(name) {
    return '<svg class="emblem" viewBox="0 0 192 112" aria-hidden="true">' + EMBLEMS[name] + "</svg>";
  }

  /* ---------- các màn ---------- */
  var MENU = [
    { href: "#/stats", label: UI.stats, sub: "Character Stats" },
    { href: "#/quests", label: UI.quests, sub: "Quest Log" },
    { href: "#/coop", label: UI.coop, sub: "Co-op" },
    { href: "#/settings", label: UI.settings, sub: "Settings" }
  ];

  /* tên dễ hiểu làm tiêu đề, tên kiểu game đứng phụ */
  function head(game, plain, intro) {
    return '<header class="screen-head"><h1 tabindex="-1">' + esc(plain) + "</h1><p>" +
      (t(plain) === game ? "" : '<span class="game-name">' + esc(game) + "</span> ") +
      (intro ? esc(intro) : "") + "</p></header>";
  }

  function viewHome() {
    return '<div class="home">' +
      '<h1 tabindex="-1">' + esc(P.name) + "</h1>" +
      '<p class="nickname">' + esc(P.nickname) + "</p>" +
      '<p class="role">' + esc(P.role) + "</p>" +
      '<p class="summary">' + esc(P.summary) + "</p>" +
      '<p class="available">' + esc(P.availability) + "</p>" +
      '<ul class="highlights" aria-label="' + esc(UI.highlightsFrom) + '">' + map(P.highlights, function (h) {
        return "<li><strong>" + esc(h.value) + "</strong> <span>" + esc(h.label) + "</span></li>";
      }) + "</ul>" +
      '<p class="highlights-from">' + esc(UI.highlightsFrom) + "</p>" +
      "<div data-menu>" +
      '<p class="actions cta">' +
      '<a class="button primary" href="#/levels" data-item>' + esc(UI.viewProjects) + "</a>" +
      '<a class="button" href="' + esc(P.cv[lang]) + '" download data-item>' + esc(UI.cvButton) + "</a>" +
      '<a class="button" href="#/levels/nim" data-item>' + esc(UI.playNim) + "</a></p>" +
      '<p class="home-mail"><a href="mailto:' + esc(P.email) + '">' + esc(P.email) + "</a></p>" +
      '<nav class="menu" aria-label="' + esc(UI.menu) + '">' +
      map(MENU, function (m) {
        return '<a class="menu-item" href="' + m.href + '" data-item>' +
          '<span class="menu-label">' + esc(m.label) + "</span>" +
          (t(m.sub) === t(m.label) ? "" : '<span class="menu-sub">' + esc(m.sub) + "</span>") + "</a>";
      }) +
      "</nav></div>" +
      '<p class="route-info" id="route-info" role="status"></p>' +
      "</div>";
  }

  function viewLevels() {
    return head("Level Select", UI.levels, UI.levelsIntro) +
      '<div class="levels" data-menu>' +
      map(S.projects, function (p) {
        var art = p.images.length
          ? '<img class="emblem" src="' + esc(p.images[0].src) + '" alt="">'
          : emblem(p.emblem);
        return '<a class="level hud" href="#/levels/' + p.id + '" data-item>' + art +
          '<span class="level-text"><span class="level-title">' + esc(p.title) + "</span>" +
          '<span class="level-kind">' + esc(p.kind) + "</span>" +
          '<span class="level-pitch">' + esc(p.pitch) + "</span>" +
          '<span class="level-meta"><span>' + esc(p.context) + "</span><span>" + esc(p.period) + "</span></span></span></a>";
      }) +
      "</div>";
  }

  function viewProject(p) {
    var next = S.projects[(S.projects.indexOf(p) + 1) % S.projects.length];
    var html = '<article class="project">' +
      '<a class="crumb" href="#/levels">' + esc(UI.allLevels) + "</a>" +
      '<header class="screen-head"><h1 tabindex="-1">' + esc(p.title) + "</h1>" +
      '<p class="level-kind">' + esc(p.kind) + "</p>" +
      '<p class="level-meta"><span>' + esc(p.context) + "</span><span>" + esc(p.role) + "</span><span>" + esc(p.period) + "</span></p></header>" +
      '<p class="lead">' + esc(p.pitch) + "</p>" +
      '<ul class="chips" aria-label="' + esc(UI.tech) + '">' + map(p.tech, function (x) { return "<li>" + esc(x) + "</li>"; }) + "</ul>";

    if (p.links.length || p.sourceNote) {
      html += '<p class="actions">' +
        map(p.links, function (l) { return '<a class="button" ' + external(l.url) + ">" + esc(l.label) + "</a>"; }) +
        (p.sourceNote ? '<span class="note">' + esc(p.sourceNote) + "</span>" : "") + "</p>";
    }

    if (p.images.length) {
      html += '<div class="shots">' + map(p.images, function (img) {
        return '<figure><img src="' + esc(img.src) + '" alt="' + esc(img.alt || "") + '" loading="lazy">' +
          (img.alt ? "<figcaption>" + esc(img.alt) + "</figcaption>" : "") + "</figure>";
      }) + "</div>";
    }

    if (p.id === "nim") html += '<section id="nim"></section>';

    html += "<h2>" + esc(UI.challenges) + '</h2><ul class="solved">' + map(p.challenges, function (c) {
      return '<li><p class="problem">' + esc(c.problem) + "</p><p>" + esc(c.solution) + "</p></li>";
    }) + "</ul>";

    html += "<h2>" + esc(UI.built) + '</h2><dl class="built">' + map(p.built, function (b) {
      return "<div><dt>" + esc(b.title) + "</dt><dd>" + esc(b.text) + "</dd></div>";
    }) + "</dl>";

    if (p.metrics.length) {
      html += "<h2>" + esc(UI.metrics) + '</h2><table class="metrics"><tbody>' + map(p.metrics, function (m) {
        return '<tr><th scope="row">' + esc(m.label) + "</th><td>" + esc(m.value) + "</td></tr>";
      }) + "</tbody></table>";
    }

    if (p.devlog.length) {
      html += "<h2>" + esc(UI.devlog) + '</h2><ul class="devlog">' + map(p.devlog, function (d) {
        return "<li><time>" + esc(d.date) + "</time><p>" + esc(d.text) + "</p></li>";
      }) + "</ul>";
    }

    return html + '<a class="next hud" href="#/levels/' + next.id + '"><span>' + esc(UI.nextLevel) + "</span><strong>" + esc(next.title) + "</strong></a></article>";
  }

  function viewStats() {
    return head("Character Stats", UI.stats, UI.statsIntro) +
      '<p class="character-name">' + esc(P.name) + ' <span class="nickname">' + esc(P.nickname) + "</span></p>" +
      '<div class="skills">' + map(S.skills, function (g) {
        return "<section><h2>" + esc(g.group) + "</h2><ul>" + map(g.items, function (s) {
          return '<li><span class="skill">' + esc(s.name) + '</span><span class="used">' + map(s.used, function (id) {
            return '<a href="#/levels/' + id + '">' + esc(projectById(id).title) + "</a>";
          }) + "</span></li>";
        }) + "</ul></section>";
      }) + "</div>" +
      "<h2>" + esc(UI.languages) + '</h2><ul class="plain">' + map(S.languages, function (l) { return "<li>" + esc(l) + "</li>"; }) + "</ul>" +
      "<h2>" + esc(UI.interests) + '</h2><p class="lead">' + esc(S.interests) + "</p>";
  }

  function viewQuests() {
    var now = new Date();
    return head("Quest Log", UI.quests) +
      '<ol class="quests">' + map(S.quests, function (q) {
        var ahead = new Date(q.from) > now;
        return '<li class="' + (ahead ? "ahead" : "done") + '"><p class="when">' + esc(q.when) +
          (ahead ? '<span class="tag">' + esc(UI.upcoming) + "</span>" : "") + "</p>" +
          "<h2>" + (q.project ? '<a href="#/levels/' + q.project + '">' + esc(q.title) + "</a>" : esc(q.title)) + "</h2>" +
          "<p>" + esc(q.text) + "</p></li>";
      }) + "</ol>";
  }

  function viewCoop() {
    var other = lang === "vi" ? "en" : "vi";
    return head("Co-op", UI.coop, UI.coopIntro) +
      '<div class="contact hud">' +
      '<p class="email">' + esc(P.email) + "</p>" +
      '<p class="actions"><a class="button primary" href="mailto:' + esc(P.email) + '">' + esc(UI.sendEmail) + "</a>" +
      '<button type="button" class="button" data-action="copy">' + esc(UI.copyEmail) + "</button></p>" +
      '<p class="note" role="status" id="copy-status"></p>' +
      '<p><a ' + external(P.github) + ">" + esc(P.github.replace("https://", "")) + "</a></p>" +
      '<p class="actions"><a class="button" href="' + esc(P.cv[lang]) + '" download>' + esc(UI.downloadCv) + "</a>" +
      '<a class="button" href="' + esc(P.cv[other]) + '" download>' + esc(UI.downloadCvOther) + "</a></p>" +
      '<p class="available">' + esc(P.availability) + "</p></div>";
  }

  function viewSettings() {
    function choice(action, value, label, on) {
      return '<button type="button" class="button' + (on ? " primary" : "") + '" data-item data-action="' + action +
        '" data-value="' + value + '" aria-pressed="' + on + '">' + esc(label) + "</button>";
    }
    return head("Settings", UI.settings) +
      '<div class="contact hud" data-menu>' +
      "<h2>" + esc(UI.language) + '</h2><p class="actions">' +
      choice("lang", "vi", "Tiếng Việt", lang === "vi") + choice("lang", "en", "English", lang === "en") + "</p>" +
      "<h2>" + esc(UI.sound) + '</h2><p class="actions">' +
      choice("sound", "on", UI.on, sound) + choice("sound", "off", UI.off, !sound) + "</p>" +
      '<p class="hint keys">' + esc(UI.keys) + "</p></div>";
  }

  /* ---------- điều hướng ---------- */
  function route() {
    var parts = location.hash.replace(/^#\/?/, "").split("/");
    var screen = parts[0];
    if (screen === "levels" && parts[1] && projectById(parts[1])) return { name: "project", project: projectById(parts[1]) };
    if (["levels", "stats", "quests", "coop", "settings"].indexOf(screen) >= 0) return { name: screen };
    return { name: "home" };
  }

  function render(moveFocus, previousHash) {
    var r = route();
    var views = { home: viewHome, levels: viewLevels, stats: viewStats, quests: viewQuests, coop: viewCoop, settings: viewSettings };
    main.innerHTML = r.name === "project" ? viewProject(r.project) : views[r.name]();

    var nimBox = document.getElementById("nim");
    if (nimBox) window.Nim.mount(nimBox, lang);

    document.documentElement.lang = lang;
    document.body.dataset.screen = r.name;
    var pageName = r.name === "project" ? r.project.title : r.name === "home" ? t(P.role) : t(UI[r.name]);
    document.title = t(P.name) + " | " + pageName;

    var back = document.getElementById("back");
    back.textContent = t(UI.menu);
    back.hidden = r.name === "home";
    var langButton = document.getElementById("lang");
    langButton.textContent = lang === "vi" ? "English" : "Tiếng Việt";
    langButton.lang = lang === "vi" ? "en" : "vi";

    if (!moveFocus) return;
    window.scrollTo(0, 0);
    var target = null;
    if (r.name === "home" || r.name === "levels") {
      /* quay lại menu thì con trỏ đứng ở mục vừa rời */
      target = (previousHash && main.querySelector('[data-item][href="' + previousHash + '"]')) || main.querySelector("[data-item]");
    }
    (target || main.querySelector("h1")).focus({ preventScroll: true });
    /* menu chính giữ nguyên đầu trang để luôn thấy tên */
    if (r.name === "levels" && previousHash) target.scrollIntoView({ block: "nearest" });
  }

  var currentHash = location.hash;
  window.addEventListener("hashchange", function () {
    var previous = currentHash;
    currentHash = location.hash;
    blip(660, 0.09);
    render(true, /^#\/[\w/]*$/.test(previous) ? previous : null);
  });

  function setLang(value) {
    lang = value;
    save("lang", value);
    /* bỏ ?lang= để lựa chọn mới không bị ghi đè khi tải lại */
    if (location.search && history.replaceState) {
      try { history.replaceState(null, "", location.pathname + location.hash); } catch (e) { /* file:// */ }
    }
  }

  document.addEventListener("click", function (event) {
    var el = event.target.closest("[data-action]");
    if (!el) return;
    var action = el.dataset.action, value = el.dataset.value;

    if (action === "toggle-lang") {
      setLang(lang === "vi" ? "en" : "vi");
      blip(520, 0.07);
      render(false);
    } else if (action === "lang" || action === "sound") {
      if (action === "lang") setLang(value);
      else { sound = value === "on"; save("sound", value); }
      render(false);
      blip(520, 0.07);
      var again = main.querySelector('[data-action="' + action + '"][data-value="' + value + '"]');
      if (again) again.focus();
    } else if (action === "copy") {
      var status = document.getElementById("copy-status");
      var done = function (ok) { status.textContent = t(ok ? UI.copied : UI.copyFail); };
      if (navigator.clipboard) navigator.clipboard.writeText(P.email).then(function () { done(true); }, function () { done(false); });
      else done(false);
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
    if (event.key === "Escape") {
      var name = route().name;
      if (name !== "home") location.hash = name === "project" ? "#/levels" : "#/";
      return;
    }
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
    var items = Array.prototype.slice.call(main.querySelectorAll("[data-menu] [data-item]"));
    if (!items.length) return;
    event.preventDefault();
    var i = items.indexOf(document.activeElement), step = event.key === "ArrowDown" ? 1 : -1;
    var next = i < 0 ? (step > 0 ? 0 : items.length - 1) : (i + step + items.length) % items.length;
    items[next].focus();
    items[next].scrollIntoView({ block: "nearest" });
    blip(440, 0.05);
  });

  /* rê chuột cũng chuyển con trỏ menu, như trong game */
  main.addEventListener("pointerover", function (event) {
    var item = event.target.closest("[data-menu] a[data-item]");
    if (item && event.pointerType === "mouse" && item !== document.activeElement) {
      item.focus({ preventScroll: true });
      blip(440, 0.05);
    }
  });

  window.addEventListener("graph:route", function (event) {
    var info = document.getElementById("route-info");
    if (!info) return;
    var d = event.detail;
    info.textContent = d ? t(UI.routeInfo).replace("{edges}", d.edges).replace("{explored}", d.explored) : "";
    if (d) blip(780, 0.08);
  });

  render(true);
})();
