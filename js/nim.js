/* Ván Nim chơi thử trên web: lấy 1..k viên, ai lấy viên cuối thì thắng. */
(function (root) {
  "use strict";

  /* số viên nên lấy để thắng; 0 nghĩa là không có nước thắng */
  function best(n, k) { return n % (k + 1); }

  function random(min, max) { return min + Math.floor(Math.random() * (max - min + 1)); }

  function botTake(n, k, hard) {
    return hard ? best(n, k) || 1 : random(1, Math.min(k, n));
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { best: best, botTake: botTake };
    return;
  }

  var rule = "3", hard = true, game, box, lang, timer;

  function newGame() {
    clearTimeout(timer);
    var k = rule === "random" ? random(3, 6) : Number(rule), n;
    /* người đi trước luôn có nước thắng, để mức Khó vẫn thắng được */
    do { n = random(12, 21); } while (!best(n, k));
    game = { n: n, start: n, k: k, mine: true, hint: false, over: false, bot: 0, taken: 0 };
  }

  function t(key, values) {
    var s = root.SITE.ui.nim[key];
    s = typeof s === "object" ? s[lang] : s;
    return s.replace(/\{(\w+)\}/g, function (_, name) { return values[name]; });
  }

  function button(action, value, label) {
    return '<button type="button" class="button" data-nim="' + action + '" data-v="' + value + '">' + label + "</button>";
  }

  function build() {
    box.innerHTML =
      "<h2>" + t("title") + '</h2><p class="note">' + t("note") + "</p>" +
      '<div class="nim hud">' +
      '<p class="actions"><span>' + t("maxTake") + "</span>" +
      ["3", "4", "5", "6"].map(function (v) { return button("rule", v, v); }).join("") + button("rule", "random", t("random")) + "</p>" +
      '<p class="actions"><span>' + t("level") + "</span>" + button("level", "easy", t("easy")) + button("level", "hard", t("hard")) + "</p>" +
      '<div class="stones" aria-hidden="true"></div>' +
      '<p class="nim-status" role="status"></p>' +
      '<p class="actions nim-takes"></p>' +
      '<p class="actions">' + button("hint", "", t("hint")) + button("new", "", t("again")) + "</p>" +
      '<p class="note nim-hint" role="status"></p></div>';
  }

  function update() {
    if (!box || !box.isConnected) return;
    var stones = box.querySelector(".stones");
    if (stones.children.length !== game.start || game.n === game.start) {
      stones.innerHTML = new Array(game.start + 1).join("<i></i>");
    }
    var glow = game.hint && game.mine && !game.over ? best(game.n, game.k) : 0;
    Array.prototype.forEach.call(stones.children, function (stone, i) {
      stone.className = i >= game.n ? "gone" : i >= game.n - glow ? "pick" : "";
      stone.style.animationDelay = (i % 7) * -0.35 + "s";
    });

    box.querySelector(".nim-status").textContent = game.over ? t(game.mine ? "won" : "lost")
      : game.mine ? (game.bot ? t("botTook", { x: game.bot }) + " " : "") + t("yourTurn", { n: game.n, k: game.k })
      : t("thinking", { x: game.taken, n: game.n });

    var takes = box.querySelector(".nim-takes");
    if (takes.children.length !== game.k) {
      takes.innerHTML = "";
      for (var i = 1; i <= game.k; i++) takes.insertAdjacentHTML("beforeend", button("take", i, ""));
    }
    Array.prototype.forEach.call(takes.children, function (b, i) {
      b.textContent = t("take", { x: i + 1 });
      /* aria-disabled thay vì disabled để không mất tiêu điểm khi đến lượt máy */
      b.setAttribute("aria-disabled", !game.mine || game.over || i + 1 > game.n);
    });

    box.querySelectorAll('[data-nim="rule"], [data-nim="level"]').forEach(function (b) {
      var on = b.dataset.nim === "rule" ? b.dataset.v === rule : (b.dataset.v === "hard") === hard;
      b.classList.toggle("primary", on);
      b.setAttribute("aria-pressed", on);
    });

    var move = best(game.n, game.k);
    box.querySelector(".nim-hint").textContent = !game.hint || game.over || !game.mine ? ""
      : move ? t("hintMove", { x: move, m: game.k + 1 }) : t("hintNone", { m: game.k + 1 });
  }

  function take(x) {
    game.n -= x;
    game.hint = false;
    if (game.mine) { game.taken = x; game.bot = 0; } else game.bot = x;
    /* khi hết đá, "mine" giữ nguyên là người vừa lấy viên cuối */
    if (!game.n) game.over = true;
    else game.mine = !game.mine;
    update();
    if (!game.over && !game.mine) timer = setTimeout(function () { take(botTake(game.n, game.k, hard)); }, 900);
  }

  function onClick(event) {
    var b = event.target.closest("[data-nim]");
    if (!b || b.getAttribute("aria-disabled") === "true") return;
    var action = b.dataset.nim, v = b.dataset.v;
    if (action === "take") return take(Number(v));
    if (action === "hint") game.hint = true;
    else {
      if (action === "rule") rule = v;
      if (action === "level") hard = v === "hard";
      newGame();
    }
    update();
  }

  root.Nim = {
    mount: function (element, language) {
      box = element;
      lang = language;
      if (!game) newGame();
      build();
      box.onclick = onClick;
      update();
    }
  };
})(typeof window !== "undefined" ? window : this);
