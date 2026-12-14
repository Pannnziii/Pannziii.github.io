/* Nền: A* chạy trên đồ thị 3 tầng (76 node, 105 cạnh). Chỉ để minh họa, không phải bản đồ trong game. */
(function () {
  "use strict";
  var canvas = document.getElementById("graph");
  var ctx = canvas && canvas.getContext("2d");
  if (!ctx) return;

  var seed = 7;
  function rand() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }

  var nodes = [], edges = [], adj = [];
  var COLS = 6, ROWS = 5, PER_FLOOR = [26, 25, 25];

  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rand() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function build() {
    var spare = [];
    var floors = PER_FLOOR.map(function (count, z) {
      var cells = [];
      for (var c = 0; c < COLS; c++) for (var r = 0; r < ROWS; r++) cells.push([c, r]);
      /* bỏ bớt vài ô để mỗi tầng có hình khác nhau */
      shuffle(cells).length = count;
      var ids = cells.map(function (p) {
        nodes.push({
          x: p[0] / (COLS - 1) + (rand() - 0.5) * 0.07,
          y: p[1] / (ROWS - 1) + (rand() - 0.5) * 0.08,
          z: z
        });
        return nodes.length - 1;
      });
      /* cây khung (Kruskal) để tầng luôn liên thông, phần còn lại để dành */
      var candidates = [];
      ids.forEach(function (a) {
        ids.forEach(function (b) {
          if (a >= b) return;
          var d = Math.hypot(nodes[a].x - nodes[b].x, nodes[a].y - nodes[b].y);
          candidates.push([a, b, d]);
        });
      });
      candidates.sort(function (p, q) { return p[2] - q[2]; });
      var parent = {};
      function find(i) { while (parent[i] !== undefined) i = parent[i]; return i; }
      candidates.forEach(function (e) {
        var ra = find(e[0]), rb = find(e[1]);
        if (ra !== rb) { parent[ra] = rb; edges.push([e[0], e[1]]); }
        else if (e[2] < 0.36) spare.push([e[0], e[1]]);
      });
      return ids;
    });

    /* 2 cầu thang giữa mỗi cặp tầng */
    for (var z = 0; z < 2; z++) {
      var used = {};
      [[0.15, 0.2], [0.85, 0.8]].forEach(function (spot) {
        function nearest(ids) {
          var best = null, bd = 9;
          ids.forEach(function (i) {
            var d = Math.hypot(nodes[i].x - spot[0], nodes[i].y - spot[1]);
            if (!used[i] && d < bd) { bd = d; best = i; }
          });
          used[best] = true;
          return best;
        }
        edges.push([nearest(floors[z]), nearest(floors[z + 1])]);
      });
    }

    shuffle(spare);
    while (edges.length < 105 && spare.length) edges.push(spare.pop());

    nodes.forEach(function () { adj.push([]); });
    edges.forEach(function (e) { adj[e[0]].push(e[1]); adj[e[1]].push(e[0]); });
  }

  function dist(a, b) {
    var p = nodes[a], q = nodes[b];
    return Math.hypot(p.x - q.x, p.y - q.y, (p.z - q.z) * 0.6);
  }

  function astar(start, goal) {
    var open = [start], came = {}, g = {}, f = {}, closed = {};
    g[start] = 0; f[start] = dist(start, goal);
    while (open.length) {
      open.sort(function (a, b) { return f[a] - f[b]; });
      var cur = open.shift();
      if (cur === goal) {
        explored = Object.keys(closed).length + 1;
        var path = [cur];
        while (came[cur] !== undefined) { cur = came[cur]; path.unshift(cur); }
        return path;
      }
      closed[cur] = true;
      adj[cur].forEach(function (n) {
        if (closed[n]) return;
        var cost = g[cur] + dist(cur, n);
        if (g[n] === undefined || cost < g[n]) {
          came[n] = cur; g[n] = cost; f[n] = cost + dist(n, goal);
          if (open.indexOf(n) < 0) open.push(n);
        }
      });
    }
    return [start];
  }

  build();

  var W = 0, H = 0, pos = [], path = [], startedAt = 0, frame = 0;
  var explored = 0, hover = -1, hold = 2200;
  var still = window.matchMedia("(prefers-reduced-motion: reduce)");

  function project(n) {
    var wide = W > 900;
    var size = Math.min(wide ? W * 0.34 : W * 0.72, H * 0.5);
    var cx = wide ? W * 0.71 : W * 0.5;
    var cy = H * 0.5 + size * 0.42;
    var u = n.x - 0.5, v = n.y - 0.5;
    return [cx + (u - v) * size * 0.82, cy + (u + v) * size * 0.36 - n.z * size * 0.5];
  }

  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    pos = nodes.map(project);
    draw(performance.now());
  }

  function newPath() {
    var from = path.length ? path[path.length - 1] : 0, to = from, tries = 0;
    while (tries++ < 30) {
      to = Math.floor(rand() * nodes.length);
      if (nodes[to].z !== nodes[from].z) break;
    }
    path = astar(from, to);
    startedAt = performance.now();
    hold = 2200;
    announce(null);
  }

  function announce(detail) {
    window.dispatchEvent(new CustomEvent("graph:route", { detail: detail }));
  }

  /* node gần con trỏ, chỉ ở menu chính và khi không đè lên nút hay liên kết */
  function pick(event) {
    if (document.body.dataset.screen !== "home" || !(event.target instanceof Element) || event.target.closest("a, button")) return -1;
    var best = -1, limit = event.pointerType === "mouse" ? 16 : 24;
    pos.forEach(function (p, i) {
      var d = Math.hypot(p[0] - event.clientX, p[1] - event.clientY);
      if (d < limit) { limit = d; best = i; }
    });
    return best;
  }

  window.addEventListener("pointermove", function (event) {
    var next = pick(event);
    if (next === hover) return;
    hover = next;
    document.body.style.cursor = hover < 0 ? "" : "pointer";
    if (still.matches) draw(performance.now());
  });

  window.addEventListener("click", function (event) {
    var goal = pick(event);
    if (goal < 0) return;
    /* đi tiếp từ chỗ chấm sáng đang đứng */
    var step = still.matches ? path.length - 1 : Math.round((performance.now() - startedAt) / 300);
    var from = path[Math.max(0, Math.min(path.length - 1, step))];
    if (from === goal) return;
    path = astar(from, goal);
    startedAt = performance.now();
    hold = 6000;
    announce({ edges: path.length - 1, explored: explored });
    if (still.matches) draw(startedAt);
  });

  function line(a, b) { ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); }

  function draw(now) {
    ctx.clearRect(0, 0, W, H);

    /* mặt sàn từng tầng */
    for (var z = 0; z < 3; z++) {
      var corners = [[-0.08, -0.1], [1.08, -0.1], [1.08, 1.1], [-0.08, 1.1]].map(function (c) { return project({ x: c[0], y: c[1], z: z }); });
      ctx.beginPath();
      corners.forEach(function (c, i) { if (i) ctx.lineTo(c[0], c[1]); else ctx.moveTo(c[0], c[1]); });
      ctx.closePath();
      ctx.fillStyle = "rgba(69,217,232,0.028)";
      ctx.strokeStyle = "rgba(69,217,232,0.14)";
      ctx.lineWidth = 1;
      ctx.fill(); ctx.stroke();
    }

    ctx.beginPath();
    edges.forEach(function (e) { line(pos[e[0]], pos[e[1]]); });
    ctx.strokeStyle = "rgba(69,217,232,0.22)";
    ctx.stroke();

    ctx.fillStyle = "rgba(69,217,232,0.6)";
    pos.forEach(function (p) { ctx.fillRect(p[0] - 2, p[1] - 2, 4, 4); });

    if (hover >= 0 && document.body.dataset.screen === "home") {
      ctx.strokeStyle = "#e6eef8";
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(pos[hover][0], pos[hover][1], 9, 0, Math.PI * 2); ctx.stroke();
    }

    if (path.length < 2) return;
    var steps = path.length - 1;
    var t = still.matches ? steps : Math.min(steps, (now - startedAt) / 300);

    ctx.beginPath();
    var head = pos[path[0]];
    ctx.moveTo(head[0], head[1]);
    for (var i = 1; i <= steps && i - 1 < t; i++) {
      var k = Math.min(1, t - (i - 1)), a = pos[path[i - 1]], b = pos[path[i]];
      head = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
      ctx.lineTo(head[0], head[1]);
    }
    ctx.strokeStyle = "#ffb547";
    ctx.lineWidth = 2.5;
    ctx.lineJoin = "round";
    ctx.stroke();

    var goal = pos[path[steps]];
    ctx.lineWidth = 1.5;
    ctx.strokeRect(goal[0] - 7, goal[1] - 7, 14, 14);
    ctx.fillStyle = "#ffb547";
    ctx.beginPath(); ctx.arc(head[0], head[1], 5, 0, Math.PI * 2); ctx.fill();
  }

  function tick(now) {
    if (now - startedAt > (path.length - 1) * 300 + hold) newPath();
    draw(now);
    frame = requestAnimationFrame(tick);
  }

  function run() {
    cancelAnimationFrame(frame);
    if (still.matches) draw(performance.now());
    else frame = requestAnimationFrame(tick);
  }

  newPath();
  resize();
  run();
  window.addEventListener("resize", resize);
  if (still.addEventListener) still.addEventListener("change", run);
})();
