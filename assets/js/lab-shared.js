/*
 * Shared CSP-safe runtime for standalone browser workbenches (/lab/, /pravopys/, /lab/<slug>/).
 * Strict CSP compatible: script-src 'self'; connect-src 'none'; trusted-types 'none'.
 * Zero innerHTML, outerHTML, document.write, eval, Function, or inline event handlers.
 */
(function (global) {
  "use strict";

  var THEME_KEY = "skupriienko_theme";
  var LANG_KEY = "skupriienko_lang";

  var STANDALONE_APPS = Object.freeze([
    { label: "AI Lab Hub — Interactive Workbenches", href: "/lab/", meta: "Hub" },
    { label: "Онлайн Правопис-2026 — Ukrainian Orthography Linter", href: "/pravopys/", meta: "NLP" },
    { label: "pause-effect — Prosodic Pause & 8k Context Skeletonizer", href: "/lab/pause-effect/", meta: "Rhetoric" },
    { label: "qloom — 6-Plane Agent State & Bernstein Wave DAG", href: "/lab/qloom/", meta: "Protocol" },
    { label: "quipu — Typed @table Ledger & Double-Entry Math", href: "/lab/quipu/", meta: "Protocol" },
    { label: "git-cortex — Cognitive Memory & Focus Router", href: "/lab/git-cortex/", meta: "Memory" },
    { label: "eloquence-engine — Classical Rhetoric & Anti-Slop", href: "/lab/eloquence-engine/", meta: "Rhetoric" },
    { label: "rationale-engine — 5-Layer Proposal Rationale", href: "/lab/rationale-engine/", meta: "Epistemic" },
    { label: "mcp-spendguard — L7 MCP Proxy & OWASP MCP03", href: "/lab/mcp-spendguard/", meta: "AppSec" },
    { label: "semver-gate — Python AST Breaking-Change Gate", href: "/lab/semver-gate/", meta: "CI Gate" },
    { label: "roster-engine — Multi-Agent Governance Runtime", href: "/lab/roster-engine/", meta: "Protocol" },
    { label: "pulse-spine — Hybrid SQLite WAL Event Broker", href: "/lab/pulse-spine/", meta: "Protocol" },
    { label: "skill-chaining — Multi-Skill DAG & StateFuzz FSM", href: "/lab/skill-chaining/", meta: "Protocol" },
    { label: "qualitas — ISO 9001, SPC Cp/Cpk & DORA Flow", href: "/lab/qualitas/", meta: "Quality" },
    { label: "undo-fix-gate — Revert-to-HEAD TDD Witness", href: "/lab/undo-fix-gate/", meta: "CI Gate" },
    { label: "ooxml-scrub — Hidden Metadata & Track-Changes Scrub", href: "/lab/ooxml-scrub/", meta: "AppSec" },
    { label: "meter-guard — Stripe Usage Decimal Quantizer", href: "/lab/meter-guard/", meta: "FinOps" },
    { label: "otel-breaker — OTel Cardinality HLL++ Breaker", href: "/lab/otel-breaker/", meta: "FinOps" },
    { label: "specdrift — OpenAPI / llms.txt / MCP AST Drift", href: "/lab/specdrift/", meta: "CI Gate" },
    { label: "code-probatio — Verification Epistemology Prover", href: "/lab/code-probatio/", meta: "CI Gate" },
    { label: "custody-taint — Evidentiary Provenance & Taint", href: "/lab/custody-taint/", meta: "AppSec" },
    { label: "fault-trairupya — Belnap-Dunn Flaky-CI Prover", href: "/lab/fault-trairupya/", meta: "CI Gate" },
    { label: "pkg-probatio — Polyglot Package Galois MUS Prover", href: "/lab/pkg-probatio/", meta: "CI Gate" },
    { label: "savi-evalue — Anytime-Valid E-Value & TOST", href: "/lab/savi-evalue/", meta: "Epistemic" },
    { label: "stemma-evid — Textual Provenance & Sparse Merkle", href: "/lab/stemma-evid/", meta: "Epistemic" },
    { label: "Diamonds Workbench — 100+ Focused Gate Demos", href: "/lab/diamonds-workbench/", meta: "Suite" }
  ]);

  function sanitizeHref(raw) {
    if (typeof raw !== "string") return "#";
    var s = raw.trim();
    if (!s || /[\u0000-\u001f\u007f]/.test(s)) return "#";
    if (s.indexOf("//") === 0 || s.indexOf("/\\") === 0 || s.indexOf("\\") === 0) return "#";
    if (s.charAt(0) === "#" || s.charAt(0) === "/") return s;
    if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(s)) return s;
    try {
      var u = new URL(s);
      if (u.protocol === "https:" || u.protocol === "http:") return u.toString();
    } catch (_e) {
      return "#";
    }
    return "#";
  }

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs && typeof attrs === "object") {
      var keys = Object.keys(attrs);
      for (var i = 0; i < keys.length; i++) {
        var k = keys[i];
        var v = attrs[k];
        if (v === null || v === undefined || v === false) continue;
        if (k === "className") {
          node.className = String(v);
        } else if (k === "textContent") {
          node.textContent = String(v);
        } else if (k === "href") {
          node.setAttribute("href", sanitizeHref(String(v)));
        } else if (k === "dataset" && typeof v === "object") {
          var dKeys = Object.keys(v);
          for (var d = 0; d < dKeys.length; d++) {
            node.dataset[dKeys[d]] = String(v[dKeys[d]]);
          }
        } else if (k.indexOf("on") === 0 && typeof v === "function") {
          node.addEventListener(k.slice(2).toLowerCase(), v);
        } else if (v === true) {
          node.setAttribute(k, "");
        } else {
          node.setAttribute(k, String(v));
        }
      }
    }
    if (children !== null && children !== undefined) {
      var list = Array.isArray(children) ? children : [children];
      for (var c = 0; c < list.length; c++) {
        var ch = list[c];
        if (ch === null || ch === undefined || ch === false) continue;
        if (typeof ch === "string" || typeof ch === "number") {
          node.appendChild(document.createTextNode(String(ch)));
        } else {
          node.appendChild(ch);
        }
      }
    }
    return node;
  }

  function ensureToastRegion() {
    var region = document.getElementById("toast-region");
    if (!region && document.body) {
      region = el("div", {
        id: "toast-region",
        className: "toast-region",
        role: "status",
        "aria-live": "polite"
      });
      document.body.appendChild(region);
    }
    return region;
  }

  function showToast(msg) {
    var region = ensureToastRegion();
    if (!region) return;
    var item = el("div", { className: "toast-msg", textContent: String(msg || "") });
    region.appendChild(item);
    global.setTimeout(function () {
      if (item.parentNode) item.parentNode.removeChild(item);
    }, 2600);
  }

  function fallbackCopy(text) {
    var area = el("textarea", { className: "sr-only", readonly: true, textContent: text });
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (_e) {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  }

  function copyToClipboard(text, btn, toastMsg) {
    var payload = String(text === null || text === undefined ? "" : text);
    var label = toastMsg || "Copied to clipboard";
    var markCopied = function (ok) {
      if (btn && ok) {
        var prev = btn.textContent;
        btn.dataset.copied = "true";
        btn.textContent = "Copied";
        global.setTimeout(function () {
          delete btn.dataset.copied;
          btn.textContent = prev;
        }, 1400);
      }
      showToast(ok ? label : "Copy failed — select manually");
    };

    if (global.navigator && global.navigator.clipboard && global.isSecureContext) {
      return global.navigator.clipboard.writeText(payload).then(
        function () {
          markCopied(true);
          return true;
        },
        function () {
          var ok = fallbackCopy(payload);
          markCopied(ok);
          return ok;
        }
      );
    }
    var ok = fallbackCopy(payload);
    markCopied(ok);
    return Promise.resolve(ok);
  }

  function getStored(key, fallback) {
    try {
      var v = global.localStorage ? global.localStorage.getItem(key) : null;
      return v || fallback;
    } catch (_e) {
      return fallback;
    }
  }

  function setStored(key, value) {
    try {
      if (global.localStorage) global.localStorage.setItem(key, value);
    } catch (_e) {
      // ignore storage errors
    }
  }

  function applyTheme(theme) {
    var resolved = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", resolved);
    setStored(THEME_KEY, resolved);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", resolved === "light" ? "#F6F4EF" : "#151412");
    }
    var btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.setAttribute("aria-pressed", resolved === "dark" ? "true" : "false");
    }
  }

  function applyLang(lang) {
    var resolved = lang === "uk" ? "uk" : "en";
    document.documentElement.setAttribute("lang", resolved);
    document.documentElement.dataset.lang = resolved;
    setStored(LANG_KEY, resolved);
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      var ukVal = node.getAttribute("data-i18n-uk");
      var enVal = node.getAttribute("data-i18n-en");
      if (!enVal) {
        enVal = node.textContent;
        node.setAttribute("data-i18n-en", enVal);
      }
      if (resolved === "uk" && ukVal) {
        node.textContent = ukVal;
      } else if (enVal) {
        node.textContent = enVal;
      }
    }
    var btn = document.getElementById("lang-toggle");
    if (btn) {
      btn.textContent = resolved === "uk" ? "EN" : "UK";
      btn.setAttribute("aria-pressed", resolved === "uk" ? "true" : "false");
    }
  }

  function initThemeAndLang() {
    applyTheme(getStored(THEME_KEY, "light"));
    applyLang(getStored(LANG_KEY, "en"));

    var themeBtn = document.getElementById("theme-toggle");
    if (themeBtn && !themeBtn.dataset.labBound) {
      themeBtn.dataset.labBound = "1";
      themeBtn.addEventListener("click", function () {
        var cur = document.documentElement.getAttribute("data-theme") || "light";
        applyTheme(cur === "dark" ? "light" : "dark");
      });
    }

    var langBtn = document.getElementById("lang-toggle");
    if (langBtn && !langBtn.dataset.labBound) {
      langBtn.dataset.labBound = "1";
      langBtn.addEventListener("click", function () {
        var cur = document.documentElement.dataset.lang || "en";
        applyLang(cur === "uk" ? "en" : "uk");
      });
    }
  }

  var fileDropsBlocked = false;
  function blockFileDrops() {
    if (fileDropsBlocked) return;
    fileDropsBlocked = true;
    var hasFiles = function (ev) {
      if (!ev || !ev.dataTransfer || !ev.dataTransfer.types) return false;
      var types = ev.dataTransfer.types;
      if (typeof types.contains === "function") return types.contains("Files");
      for (var i = 0; i < types.length; i++) {
        if (types[i] === "Files") return true;
      }
      return false;
    };
    document.addEventListener("dragover", function (ev) {
      if (hasFiles(ev)) {
        ev.preventDefault();
        ev.dataTransfer.dropEffect = "none";
      }
    });
    document.addEventListener("drop", function (ev) {
      if (hasFiles(ev)) {
        ev.preventDefault();
        showToast("File drops are disabled in offline mode.");
      }
    });
  }

  /* Pure-JS UTF-8 SHA-256 (FIPS 180-4) for synchronous / non-secure-context receipts */
  var SHA256_K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ];

  function utf8Bytes(str) {
    if (typeof TextEncoder === "function") {
      return new TextEncoder().encode(str);
    }
    var bytes = [];
    for (var i = 0; i < str.length; i++) {
      var code = str.charCodeAt(i);
      if (code < 0x80) {
        bytes.push(code);
      } else if (code < 0x800) {
        bytes.push(0xc0 | (code >> 6), 0x80 | (code & 0x3f));
      } else if (code >= 0xd800 && code <= 0xdbff && i + 1 < str.length) {
        var next = str.charCodeAt(++i);
        var cp = 0x10000 + (((code & 0x3ff) << 10) | (next & 0x3ff));
        bytes.push(
          0xf0 | (cp >> 18),
          0x80 | ((cp >> 12) & 0x3f),
          0x80 | ((cp >> 6) & 0x3f),
          0x80 | (cp & 0x3f)
        );
      } else {
        bytes.push(0xe0 | (code >> 12), 0x80 | ((code >> 6) & 0x3f), 0x80 | (code & 0x3f));
      }
    }
    return new Uint8Array(bytes);
  }

  function rotr(x, n) {
    return (x >>> n) | (x << (32 - n));
  }

  function sha256HexSync(input) {
    var bytes = utf8Bytes(String(input === null || input === undefined ? "" : input));
    var bitLen = bytes.length * 8;
    var paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
    var padded = new Uint8Array(paddedLen);
    padded.set(bytes);
    padded[bytes.length] = 0x80;

    var highBits = Math.floor(bitLen / 0x100000000);
    var lowBits = bitLen >>> 0;
    padded[paddedLen - 8] = (highBits >>> 24) & 0xff;
    padded[paddedLen - 7] = (highBits >>> 16) & 0xff;
    padded[paddedLen - 6] = (highBits >>> 8) & 0xff;
    padded[paddedLen - 5] = highBits & 0xff;
    padded[paddedLen - 4] = (lowBits >>> 24) & 0xff;
    padded[paddedLen - 3] = (lowBits >>> 16) & 0xff;
    padded[paddedLen - 2] = (lowBits >>> 8) & 0xff;
    padded[paddedLen - 1] = lowBits & 0xff;

    var h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a;
    var h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;
    var w = new Int32Array(64);

    for (var offset = 0; offset < paddedLen; offset += 64) {
      for (var t = 0; t < 16; t++) {
        var idx = offset + t * 4;
        w[t] = (padded[idx] << 24) | (padded[idx + 1] << 16) | (padded[idx + 2] << 8) | padded[idx + 3];
      }
      for (var t2 = 16; t2 < 64; t2++) {
        var s0 = rotr(w[t2 - 15], 7) ^ rotr(w[t2 - 15], 18) ^ (w[t2 - 15] >>> 3);
        var s1 = rotr(w[t2 - 2], 17) ^ rotr(w[t2 - 2], 19) ^ (w[t2 - 2] >>> 10);
        w[t2] = (w[t2 - 16] + s0 + w[t2 - 7] + s1) | 0;
      }

      var a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
      for (var j = 0; j < 64; j++) {
        var S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        var ch = (e & f) ^ (~e & g);
        var temp1 = (h + S1 + ch + SHA256_K[j] + w[j]) | 0;
        var S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        var maj = (a & b) ^ (a & c) ^ (b & c);
        var temp2 = (S0 + maj) | 0;

        h = g; g = f; f = e; e = (d + temp1) | 0;
        d = c; c = b; b = a; a = (temp1 + temp2) | 0;
      }

      h0 = (h0 + a) | 0; h1 = (h1 + b) | 0; h2 = (h2 + c) | 0; h3 = (h3 + d) | 0;
      h4 = (h4 + e) | 0; h5 = (h5 + f) | 0; h6 = (h6 + g) | 0; h7 = (h7 + h) | 0;
    }

    var words = [h0, h1, h2, h3, h4, h5, h6, h7];
    var hex = "";
    for (var m = 0; m < words.length; m++) {
      hex += (words[m] >>> 0).toString(16).padStart(8, "0");
    }
    return hex;
  }

  function sha256Hex(str) {
    var payload = String(str === null || str === undefined ? "" : str);
    if (global.crypto && global.crypto.subtle && typeof global.crypto.subtle.digest === "function") {
      try {
        return global.crypto.subtle.digest("SHA-256", utf8Bytes(payload)).then(
          function (buf) {
            var arr = new Uint8Array(buf);
            var out = "";
            for (var i = 0; i < arr.length; i++) {
              out += arr[i].toString(16).padStart(2, "0");
            }
            return out;
          },
          function () {
            return sha256HexSync(payload);
          }
        );
      } catch (_e) {
        return Promise.resolve(sha256HexSync(payload));
      }
    }
    return Promise.resolve(sha256HexSync(payload));
  }

  function renderReceipt(containerEl, meta) {
    if (!containerEl) return null;
    var info = meta || {};
    var canonical = JSON.stringify({
      engine: info.engine || "lab",
      version: info.version || "1.0.0",
      mode: info.mode || "deterministic",
      input: info.input !== undefined ? info.input : "",
      output: info.output !== undefined ? info.output : ""
    });
    var digest = info.digest || sha256HexSync(canonical);
    var receiptObj = {
      engine: info.engine || "lab",
      version: info.version || "1.0.0",
      mode: info.mode || "deterministic",
      sha256: digest,
      deterministic: true
    };
    var copyBtn = el("button", {
      type: "button",
      className: "btn-mini",
      textContent: "Copy Receipt"
    });
    copyBtn.addEventListener("click", function () {
      copyToClipboard(JSON.stringify(receiptObj, null, 2), copyBtn, "SHA-256 receipt copied");
    });

    var card = el("div", { className: "lab-receipt" }, [
      el("div", { className: "lab-receipt-head" }, [
        el("span", { className: "mono-stat", textContent: receiptObj.engine + " · " + receiptObj.version }),
        copyBtn
      ]),
      el("code", { className: "mono-stat lab-receipt-hash", textContent: "sha256:" + digest })
    ]);
    containerEl.replaceChildren(card);
    return receiptObj;
  }

  function buildMcpConfigJson(repoName, mcpArgs) {
    var name = String(repoName || "tool");
    var args = Array.isArray(mcpArgs) && mcpArgs.length ? mcpArgs : [name + "-mcp"];
    var cfg = {
      jsonrpc: "2.0",
      mcpServers: {}
    };
    cfg.mcpServers[name] = {
      command: "uvx",
      args: ["--from", "git+https://github.com/skupriienko/" + name + ".git"].concat(args)
    };
    return JSON.stringify(cfg, null, 2);
  }

  function registerWebMcp(toolSpec) {
    if (!toolSpec || !toolSpec.name) return false;
    // Declarative <form toolname="..."> binding (always preventDefault to avoid GET reload)
    var forms = document.querySelectorAll('form[toolname="' + toolSpec.name + '"]');
    for (var i = 0; i < forms.length; i++) {
      (function (form) {
        if (form.dataset.webmcpBound) return;
        form.dataset.webmcpBound = "1";
        form.addEventListener("submit", function (ev) {
          ev.preventDefault();
          if (typeof toolSpec.execute === "function") {
            var fd = new FormData(form);
            var params = {};
            fd.forEach(function (val, key) {
              params[key] = typeof val === "string" ? val : String(val);
            });
            Promise.resolve(toolSpec.execute(params));
          }
        });
      })(forms[i]);
    }
    // Imperative WebMCP registration
    var mc =
      (document && document.modelContext) ||
      (global.navigator && global.navigator.modelContext);
    if (mc && typeof mc.registerTool === "function") {
      try {
        mc.registerTool({
          name: toolSpec.name,
          description: toolSpec.description || "",
          inputSchema: toolSpec.inputSchema || { type: "object", properties: {} },
          annotations: toolSpec.annotations || { readOnlyHint: true, destructiveHint: false, idempotentHint: true },
          execute: toolSpec.execute
        });
        return true;
      } catch (_e) {
        return false;
      }
    }
    return forms.length > 0;
  }

  function initPresetHashSync(buttons, onSelect) {
    var list = buttons ? Array.prototype.slice.call(buttons) : [];
    if (!list.length) return;

    var activate = function (id, pushHash) {
      if (!id) return;
      var matched = null;
      for (var i = 0; i < list.length; i++) {
        var btn = list[i];
        var pid = btn.getAttribute("data-preset") || btn.id;
        var active = pid === id;
        btn.setAttribute("aria-pressed", active ? "true" : "false");
        btn.classList.toggle("is-active", active);
        if (active) matched = btn;
      }
      if (matched) {
        if (pushHash && global.history && typeof global.history.replaceState === "function") {
          global.history.replaceState(null, "", "#preset=" + encodeURIComponent(id));
        }
        if (typeof onSelect === "function") onSelect(id, matched);
      }
    };

    for (var j = 0; j < list.length; j++) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var pid = btn.getAttribute("data-preset") || btn.id;
          activate(pid, true);
        });
      })(list[j]);
    }

    var applyFromHash = function () {
      var hash = global.location ? global.location.hash : "";
      var m = /preset=([^&]+)/.exec(hash);
      if (m && m[1]) {
        activate(decodeURIComponent(m[1]), false);
      }
    };
    applyFromHash();
    global.addEventListener("hashchange", applyFromHash);
  }

  var paletteInitialized = false;
  function initCommandPalette() {
    if (paletteInitialized || !document.body) return;
    paletteInitialized = true;

    var dialog = document.getElementById("cmdk-dialog");
    var input;
    var results;
    var closeBtn;

    if (!dialog) {
      input = el("input", {
        id: "cmdk-input",
        type: "search",
        className: "cmdk-input",
        placeholder: "Jump to any workbench (24+ apps)...",
        "aria-label": "Search standalone workbenches"
      });
      results = el("ul", { id: "cmdk-results", className: "cmdk-results" });
      closeBtn = el("button", {
        id: "cmdk-close",
        type: "button",
        className: "btn-mini",
        textContent: "Esc"
      });
      dialog = el("dialog", { id: "cmdk-dialog", className: "cmdk-dialog", "aria-label": "Quick jump" }, [
        el("div", { className: "cmdk-head" }, [input, closeBtn]),
        results
      ]);
      document.body.appendChild(dialog);
    } else {
      input = document.getElementById("cmdk-input");
      results = document.getElementById("cmdk-results");
      closeBtn = document.getElementById("cmdk-close");
    }

    if (!input || !results) return;

    var render = function (query) {
      var q = String(query || "").trim().toLowerCase();
      var items = [];
      for (var i = 0; i < STANDALONE_APPS.length; i++) {
        var app = STANDALONE_APPS[i];
        if (!q || app.label.toLowerCase().indexOf(q) !== -1 || app.meta.toLowerCase().indexOf(q) !== -1) {
          var link = el("a", { className: "cmdk-item", href: app.href }, [
            el("span", { textContent: app.label }),
            el("span", { className: "mono-stat", textContent: app.meta })
          ]);
          link.addEventListener("click", function () {
            if (dialog.open) dialog.close();
          });
          items.push(el("li", null, link));
        }
      }
      if (!items.length) {
        results.replaceChildren(el("li", { className: "cmdk-item", textContent: "No matching workbench." }));
      } else {
        results.replaceChildren.apply(results, items);
      }
    };

    var openPalette = function () {
      input.value = "";
      render("");
      if (typeof dialog.showModal === "function") dialog.showModal();
      input.focus();
    };

    var trigger = document.getElementById("cmdk-trigger");
    if (trigger) trigger.addEventListener("click", openPalette);
    if (closeBtn) closeBtn.addEventListener("click", function () { if (dialog.open) dialog.close(); });
    input.addEventListener("input", function () { render(input.value); });
    dialog.addEventListener("click", function (ev) {
      if (ev.target === dialog && dialog.open) dialog.close();
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && dialog.open) {
        ev.preventDefault();
        dialog.close();
        return;
      }
      if ((ev.ctrlKey || ev.metaKey) && ev.key && ev.key.toLowerCase() === "k") {
        ev.preventDefault();
        if (dialog.open) dialog.close();
        else openPalette();
      }
    });
  }

  function wireCopyButtons() {
    var btns = document.querySelectorAll("[data-copy]");
    for (var i = 0; i < btns.length; i++) {
      (function (btn) {
        if (btn.dataset.copyBound) return;
        btn.dataset.copyBound = "1";
        btn.addEventListener("click", function () {
          copyToClipboard(btn.getAttribute("data-copy") || "", btn, "Command copied");
        });
      })(btns[i]);
    }
  }

  function wireDeclarativeForms() {
    var forms = document.querySelectorAll("form[toolname]");
    for (var i = 0; i < forms.length; i++) {
      (function (form) {
        if (form.dataset.declarativeBound) return;
        form.dataset.declarativeBound = "1";
        form.addEventListener("submit", function (ev) {
          ev.preventDefault();
        });
      })(forms[i]);
    }
  }

  function initLabChrome() {
    initThemeAndLang();
    blockFileDrops();
    wireCopyButtons();
    wireDeclarativeForms();
    initCommandPalette();
  }

  global.LabShared = {
    STANDALONE_APPS: STANDALONE_APPS,
    el: el,
    copyToClipboard: copyToClipboard,
    showToast: showToast,
    initThemeAndLang: initThemeAndLang,
    blockFileDrops: blockFileDrops,
    sha256Hex: sha256Hex,
    sha256HexSync: sha256HexSync,
    renderReceipt: renderReceipt,
    buildMcpConfigJson: buildMcpConfigJson,
    registerWebMcp: registerWebMcp,
    initPresetHashSync: initPresetHashSync,
    initCommandPalette: initCommandPalette,
    initLabChrome: initLabChrome
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initLabChrome);
  } else {
    initLabChrome();
  }
})(typeof window !== "undefined" ? window : globalThis);
