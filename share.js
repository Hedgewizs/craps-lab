/* LabShare — shared URL-param + 1200x675 PNG result card helper.
   Used by Craps Lab, Baccarat Lab and Roulette Lab batch tools.
   No dependencies. Works offline / file://. */
(function (global) {
  "use strict";

  function read(keys) {
    var u = new URLSearchParams(location.search), out = {};
    keys.forEach(function (k) {
      if (u.has(k)) out[k] = u.get(k);
    });
    return out;
  }

  function write(values) {
    var u = new URL(location.href);
    u.search = "";
    u.hash = location.pathname.endsWith("batch.html") ? "share-card" : "session-settings";
    var p = u.searchParams;
    Object.keys(values).forEach(function (k) {
      var v = values[k];
      if (v === undefined || v === null || v === "") p.delete(k);
      else p.set(k, String(v));
    });
    return u.toString();
  }

  function isZh() {
    return window.__LAB_LANG === "zh" || document.documentElement.lang === "zh-Hant";
  }

  function copyLink(btn, values, noteEl) {
    var link = write(values);
    var zh = isZh();
    function done(ok) {
      if (noteEl) {
        noteEl.textContent = ok
          ? (zh ? "連結已複製——設定都在網址裡。" : "Link copied — settings are in the URL.")
          : (zh ? "複製失敗。連結：" : "Copy failed. Link: ") + link;
      }
      if (btn) {
        var old = btn.textContent;
        btn.textContent = ok ? (zh ? "已複製 ✓" : "Copied ✓") : (zh ? "複製失敗" : "Copy failed");
        setTimeout(function () { btn.textContent = old; }, 1600);
      }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(link).then(function () { done(true); }, function () { done(false); });
    } else {
      var ta = document.createElement("textarea");
      ta.value = link; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta);
      done(ok);
    }
    return link;
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawHistogram(ctx, values, x, y, w, h, color) {
    if (!values || !values.length) return;
    var min = Math.min.apply(null, values), max = Math.max.apply(null, values);
    if (min === max) { min -= 1; max += 1; }
    var bins = 32, counts = new Array(bins).fill(0), i;
    for (i = 0; i < values.length; i++) {
      var b = Math.floor((values[i] - min) / (max - min) * bins);
      if (b < 0) b = 0; if (b >= bins) b = bins - 1;
      counts[b]++;
    }
    var cmax = Math.max.apply(null, counts) || 1;
    var bw = w / bins;
    ctx.fillStyle = "rgba(212,175,55,0.10)";
    ctx.fillRect(x, y, w, h);
    for (i = 0; i < bins; i++) {
      var bh = Math.max(1, counts[i] / cmax * (h - 4));
      ctx.fillStyle = color || "#d4af37";
      ctx.fillRect(x + i * bw + 1, y + h - bh, Math.max(1, bw - 2), bh);
    }
    ctx.strokeStyle = "rgba(255,255,255,0.16)";
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x + w, y + h); ctx.stroke();
  }

  function downloadPNG(opts) {
    var rows = opts.rows || [];
    if (!rows.length) {
      if (opts.noteEl) opts.noteEl.textContent = isZh() ? "先跑一次模擬，PNG 需要真實結果。" : "Run a simulation first — the PNG needs real results.";
      return false;
    }
    var W = 1200, H = 675;
    var c = document.createElement("canvas");
    c.width = W; c.height = H;
    var x = c.getContext("2d");
    var lang = opts.lang === "zh" ? "zh" : "en";
    var zh = lang === "zh";

    var g = x.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, "#0b1120");
    g.addColorStop(0.55, "#0d1524");
    g.addColorStop(1, "#111a2b");
    x.fillStyle = g; x.fillRect(0, 0, W, H);

    // subtle felt grid
    x.strokeStyle = "rgba(255,255,255,0.035)";
    x.lineWidth = 1;
    for (var gx = 0; gx < W; gx += 60) {
      x.beginPath(); x.moveTo(gx, 0); x.lineTo(gx, H); x.stroke();
    }
    for (var gy = 0; gy < H; gy += 60) {
      x.beginPath(); x.moveTo(0, gy); x.lineTo(W, gy); x.stroke();
    }

    // gold top rule
    x.fillStyle = "#d4af37";
    x.fillRect(0, 0, W, 7);

    // title
    x.fillStyle = "#f4e6b8";
    x.font = "700 42px -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Noto Sans TC',sans-serif";
    x.fillText(opts.title || "Lab result", 64, 92);

    // subtitle
    x.fillStyle = "#9fb0c8";
    x.font = "400 19px -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Noto Sans TC',sans-serif";
    var sub = opts.subtitle || "";
    if (sub) x.fillText(sub, 64, 126);

    // simulation badge
    var badge = zh ? "模擬 — 非真錢" : "SIMULATION — NOT REAL MONEY";
    x.font = "700 15px -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif";
    var bw = x.measureText(badge).width + 30;
    x.fillStyle = "rgba(212,175,55,0.13)";
    roundRect(x, W - 64 - bw, 56, bw, 34, 8); x.fill();
    x.strokeStyle = "rgba(212,175,55,0.55)"; x.lineWidth = 1.5; x.stroke();
    x.fillStyle = "#e7c96b";
    x.fillText(badge, W - 64 - bw + 15, 79);

    // rows: two columns
    var startY = 190, colW = 520, rowH = 44;
    var perCol = Math.ceil(rows.length / 2);
    x.font = "400 17px -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Noto Sans TC',sans-serif";
    for (var i = 0; i < rows.length; i++) {
      var col = i < perCol ? 0 : 1;
      var row = i < perCol ? i : i - perCol;
      var rx = 64 + col * (colW + 40);
      var ry = startY + row * rowH;
      x.fillStyle = "#8ea2bb";
      x.font = "400 16px -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Noto Sans TC',sans-serif";
      x.fillText(String(rows[i][0]), rx, ry);
      x.fillStyle = "#f2f6fb";
      x.font = "700 21px -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Noto Sans TC',sans-serif";
      var val = String(rows[i][1]);
      x.fillText(val, rx + colW - x.measureText(val).width - 6, ry);
      x.strokeStyle = "rgba(255,255,255,0.07)";
      x.beginPath(); x.moveTo(rx, ry + 12); x.lineTo(rx + colW - 6, ry + 12); x.stroke();
    }

    // histogram
    if (opts.histogram && opts.histogram.length) {
      var hy = 190 + perCol * rowH + 22;
      var hh = Math.min(210, H - hy - 86);
      if (hh > 40) {
        drawHistogram(x, opts.histogram, 64, hy, W - 128, hh, "#d4af37");
        x.fillStyle = "#7f93ad";
        x.font = "400 14px -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Noto Sans TC',sans-serif";
        x.fillText(zh ? "結果分布" : "Result distribution", 64, hy - 8);
      }
    }

    // note
    if (opts.note) {
      x.fillStyle = "#93a6bf";
      x.font = "400 15px -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Noto Sans TC',sans-serif";
      var maxW = W - 128, words = String(opts.note).split(" "), line = "", ly = H - 74;
      for (var wi = 0; wi < words.length; wi++) {
        var test = line ? line + " " + words[wi] : words[wi];
        if (x.measureText(test).width > maxW) { x.fillText(line, 64, ly); ly += 21; line = words[wi]; }
        else line = test;
      }
      if (line) x.fillText(line, 64, ly);
    }

    // footer watermark
    x.fillStyle = "#d4af37";
    x.font = "700 18px -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif";
    x.fillText("iamthecasino.com", W - 64 - x.measureText("iamthecasino.com").width, H - 26);
    x.fillStyle = "#6f829a";
    x.font = "400 14px -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Noto Sans TC',sans-serif";
    var lab = (opts.lab || "") + " · " + new Date().toISOString().slice(0, 10);
    x.fillText(lab, 64, H - 26);

    var name = (opts.filename || "lab-result") + "-" + Date.now() + ".png";
    function save(blob) {
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = name;
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
    }
    if (c.toBlob) c.toBlob(save, "image/png");
    else {
      var data = c.toDataURL("image/png");
      var a2 = document.createElement("a"); a2.href = data; a2.download = name;
      document.body.appendChild(a2); a2.click(); document.body.removeChild(a2);
    }
    if (opts.noteEl) opts.noteEl.textContent = isZh() ? "PNG 已下載——1200×675，真實結果。" : "PNG downloaded — 1200×675, actual results.";
    return true;
  }

  global.LabShare = { read: read, write: write, copyLink: copyLink, downloadPNG: downloadPNG };
})(window);
