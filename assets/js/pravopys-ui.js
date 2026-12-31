/* Онлайн Правопис-2026 — Client-Side UI Controller (Zero External Calls, Zero Unsafe Sinks) */
(function () {
  "use strict";

  if (window.top !== window.self) {
    document.documentElement.dataset.framed = "true";
  }

  var THEME_KEY = "skupriienko_theme";
  var MAX_EDITOR_CHARS = 100000;
  var MAX_FILE_BYTES = 1048576;
  var MAX_UNDO_DEPTH = 50;
  var MAX_VISIBLE_CARDS = 200;
  var ISSUES_CHOOSE_URL = "https://github.com/skupriienko/pravopys/issues/new/choose";

  var PROFILE_DEFAULT_VARIANT = {
    general: "preserve",
    academic: "academic-main",
    "strict-2026": "consistent-per-doc",
    encyclopedic: "academic-main",
  };

  var CATEGORY_META = {
    ortho: { label: "Орфографія", badge: "pv-badge-ortho", cls: "pv-cat-ortho" },
    typo: { label: "Типографіка й безпека", badge: "pv-badge-typo", cls: "pv-cat-typo" },
    euphony: { label: "Милозвучність і кальки", badge: "pv-badge-euphony", cls: "pv-cat-euphony" },
    variant: { label: "Варіантність", badge: "pv-badge-variant", cls: "pv-cat-variant" },
    encyclopedic: { label: "Енциклопедичний стиль", badge: "pv-badge-encyclopedic", cls: "pv-cat-encyclopedic" },
  };

  var SAFETY_META = {
    safe: { label: "Безпечне", badge: "pv-badge-safe" },
    unsafe: { label: "Стилістичне", badge: "pv-badge-unsafe" },
    "display-only": { label: "Лише підказка", badge: "pv-badge-info" },
  };

  var PRESETS = {
    ortho:
      "У 2026 році новий законопроект про веб-сайт та комп'ютерну мережу охопив пів-Києва і пан-європейський освітній простір.\n" +
      "Контр-адмірал відзначив: \"Траекторія розвитку в фойє конференції узгоджена - екран 15\" працює без збоїв\".\n" +
      "Експерти працювали біля Києва на березі Кримського півострова, щоб грати ключову роль у реформі й не опинитися за гратами застарілих норм, як у колишній екс-Югославії.",
    euphony:
      "Давайте перевіримо, як система працює в файлі з студентами та в воді на протязі року.\n" +
      "На даний момент цей інструмент являється корисним для редакторів, і яблука в саду вже дозріли.\n" +
      "Команда планує приймати участь у семінарі, адже тема може відноситися до стандартів сучасної української мови.",
    markup:
      "# Огляд веб-сервісу\n\n" +
      "Оновлений проект описано на сторінці https://example.org/проект та в статті [[Проект (значення)|проект]], тоді як посилання [[Проект]] і шаблон {{Цитування|назва=\"Словник\"}} лишаються недоторканими [1].\n\n" +
      "Вбудований ідентифікатор `web-site` і формула $a' + b$ не змінюються.<ref>Примітка \"без змін\"</ref>\n\n" +
      "```python\n" +
      "# Код усередині блоку ігнорується лінтером\n" +
      "project_name = \"веб-сайт 'проект'\"\n" +
      "```\n\n" +
      "Звичайний абзац із \"лапками\", комп'ютером та пів-України перевіряється за нормами 2026 року.",
    encyclopedic:
      "Український правопис — видатний і легендарний проект, для якого на сьогоднішній день головний пріоритет — це спільна співпраця дослідників.\n" +
      "Останнім часом опубліковано \"оновлений каталог\" (К. : Наукова думка, 2024), де описано комп'ютерну систему аналізу історичних джерел.",
  };

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      var keys = Object.keys(attrs);
      for (var i = 0; i < keys.length; i++) {
        var key = keys[i];
        var val = attrs[key];
        if (val === null || val === undefined || val === false) {
          continue;
        }
        if (key === "className") {
          node.className = String(val);
        } else if (key === "textContent") {
          node.textContent = String(val);
        } else if (key === "dataset" && typeof val === "object") {
          var dKeys = Object.keys(val);
          for (var d = 0; d < dKeys.length; d++) {
            node.dataset[dKeys[d]] = String(val[dKeys[d]]);
          }
        } else {
          node.setAttribute(key, String(val));
        }
      }
    }
    if (children !== undefined && children !== null) {
      var list = Array.isArray(children) ? children : [children];
      for (var c = 0; c < list.length; c++) {
        var child = list[c];
        if (child === null || child === undefined) {
          continue;
        }
        if (typeof child === "string") {
          node.appendChild(document.createTextNode(child));
        } else {
          node.appendChild(child);
        }
      }
    }
    return node;
  }

  function safeIssueUrl(rawUrl) {
    if (typeof rawUrl !== "string") {
      return ISSUES_CHOOSE_URL;
    }
    var trimmed = rawUrl.trim();
    if (trimmed.indexOf("https://github.com/skupriienko/pravopys/issues/") === 0 && trimmed.indexOf("?") === -1) {
      return trimmed;
    }
    return ISSUES_CHOOSE_URL;
  }

  function formatTodayUk() {
    var now = new Date();
    var dd = String(now.getDate()).padStart(2, "0");
    var mm = String(now.getMonth() + 1).padStart(2, "0");
    var yyyy = String(now.getFullYear());
    return dd + "." + mm + "." + yyyy;
  }

  function buildDstuBibliography() {
    var today = formatTodayUk();
    return [
      "1. Український правопис : стандарт державної мови / Нац. комісія зі стандартів держ. мови. Київ, 2026. 426 с. URL: https://mova.gov.ua/storage/app/sites/19/2026/rishennja-komisiji/01-03/sdm-ukrayinskii-pravopis-vidannia.pdf (дата звернення: " +
        today +
        ").",
      "2. Про схвалення Українського правопису як стандарту державної мови : рішення Нац. комісії зі стандартів держ. мови від 01.03.2026 № 47. URL: https://mova.gov.ua/rozyasnennya/rishennia-2026/berezen-2026/rishennia-47-vid-1-bereznia (дата звернення: " +
        today +
        ").",
      "3. Про визнання такою, що втратила чинність, постанови Кабінету Міністрів України від 22 травня 2019 р. № 437 : постанова Кабінету Міністрів України від 27.03.2026 № 398. URL: https://zakon.rada.gov.ua/laws/show/398-2026-%D0%BF (дата звернення: " +
        today +
        ").",
      "4. Український правопис / НАН України, Ін-т мовознавства ім. О. О. Потебні, Ін-т укр. мови, МОН України. Київ : Наукова думка, 2019. 392 с. ISBN 978-966-00-1728-3.",
    ].join("\n");
  }

  function showToast(message) {
    var region = document.getElementById("pv-toast-region");
    if (!region) {
      return;
    }
    var item = el("div", { className: "pv-toast-msg", textContent: message });
    region.appendChild(item);
    window.setTimeout(function () {
      item.remove();
    }, 2600);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard
        .writeText(text)
        .then(function () {
          showToast(successMsg);
        })
        .catch(function () {
          fallbackCopy(text, successMsg);
        });
      return;
    }
    fallbackCopy(text, successMsg);
  }

  function fallbackCopy(text, successMsg) {
    try {
      var area = el("textarea", { className: "sr-only", textContent: text });
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
      showToast(successMsg);
    } catch (_err) {
      showToast("Не вдалося скопіювати — виділіть текст вручну");
    }
  }

  function readStoredTheme() {
    try {
      var saved = window.localStorage.getItem(THEME_KEY);
      return saved === "dark" || saved === "light" ? saved : "light";
    } catch (_err) {
      return "light";
    }
  }

  function applyTheme(theme) {
    var resolved = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", resolved);
    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", resolved === "light" ? "#F6F4EF" : "#151412");
    }
    var btn = document.getElementById("pv-theme-toggle");
    if (btn) {
      btn.setAttribute(
        "aria-label",
        resolved === "light" ? "Увімкнути темну тему" : "Увімкнути світлу тему"
      );
      var icon = document.getElementById("pv-theme-icon");
      if (icon) {
        icon.textContent = resolved === "light" ? "☾" : "☀";
      }
    }
    return resolved;
  }

  function countWords(text) {
    var trimmed = text.trim();
    if (!trimmed) {
      return 0;
    }
    var matches = trimmed.match(/[^\s]+/g);
    return matches ? matches.length : 0;
  }

  function makeSpanKey(diag) {
    return String(diag.code) + ":" + String(diag.start) + ":" + String(diag.end);
  }

  function formatSectionLabel(sec) {
    var s = String(sec || "").trim();
    if (!s) {
      return "СДМ-2026";
    }
    if (/^\d/.test(s)) {
      return "§ " + s;
    }
    return s;
  }

  function fallbackFeedbackCard(diag, meta) {
    var snippet = String(diag.snippet || "").slice(0, 64);
    var lines = [
      "Повідомлення про хибне спрацювання — Онлайн Правопис-2026",
      "Правило: " + String(diag.code || "—") + " (§ " + String(diag.section || "—") + ")",
      "Фрагмент: «" + snippet + "»",
      "Пропозиція: " + (diag.replacement ? "«" + String(diag.replacement).slice(0, 64) + "»" : "немає"),
      "Профіль: " + String(meta.profile || "general") + " | Варіантність: " + String(meta.variantPolicy || "preserve"),
      "Версія рушія: v" + String(meta.version || "1.1.0") + " (skupriienko/pravopys)",
    ];
    return {
      clipboardText: lines.join("\n"),
      githubIssueUrl: ISSUES_CHOOSE_URL,
    };
  }

  function init() {
    var api = window.Pravopys2026 || null;

    var state = {
      theme: applyTheme(readStoredTheme()),
      profile: "general",
      variantPolicy: "preserve",
      checkEncyclopedic: false,
      nbsp: false,
      activeTab: "highlight",
      activeCategory: "all",
      activeDrawerTab: "sections",
      autoFixPause: false,
      monoFont: false,
      diagnostics: [],
      cleanText: "",
      lastBeforeFix: null,
      lastElapsedMs: 0,
      lastFsm: null,
      selectedDiagId: null,
      visibleCardLimit: MAX_VISIBLE_CARDS,
      ignoredCodes: new Set(),
      ignoredSpanKeys: new Set(),
      undoStack: [],
      redoStack: [],
      evalTimer: null,
      pauseTimer: null,
      activeFpCard: null,
    };

    var editor = document.getElementById("pv-editor");
    var statsEl = document.getElementById("pv-stats");
    var highlightTabBtn = document.getElementById("pv-tab-highlight");
    var highlightCanvas = document.getElementById("pv-highlight-canvas");
    var cleanCanvas = document.getElementById("pv-clean-canvas");
    var diffBanner = document.getElementById("pv-diff-banner");
    var diffCanvas = document.getElementById("pv-diff-canvas");
    var popoverEl = document.getElementById("pv-mark-popover");
    var diagListEl = document.getElementById("pv-diag-list");
    var resetIgnoredBtn = document.getElementById("pv-reset-ignored");
    var variantSelect = document.getElementById("pv-variant-policy");
    var nbspToggle = document.getElementById("pv-nbsp-toggle");
    var autofixCheckbox = document.getElementById("pv-autofix-pause");
    var undoBtn = document.getElementById("pv-undo");
    var redoBtn = document.getElementById("pv-redo");
    var secInput = document.getElementById("pv-sec-q");
    var secCountEl = document.getElementById("pv-sec-count");
    var secListEl = document.getElementById("pv-sec-list");
    var lexInput = document.getElementById("pv-lex-q");
    var lexCountEl = document.getElementById("pv-lex-count");
    var lexListEl = document.getElementById("pv-lex-list");
    var fsmStatusEl = document.getElementById("pv-fsm-status");
    var fsmLawsEl = document.getElementById("pv-fsm-laws");
    var fsmReceiptEl = document.getElementById("pv-fsm-receipt");
    var fpDialog = document.getElementById("pv-fp-dialog");
    var fpPreview = document.getElementById("pv-fp-preview");
    var fpCopyBtn = document.getElementById("pv-fp-copy");
    var fpIssueLink = document.getElementById("pv-fp-issue-link");
    var fpCloseBtn = document.getElementById("pv-fp-close");

    if (!editor) {
      return;
    }

    // Stamp today's access date into static DSTU 8302:2015 citations
    var todayStr = formatTodayUk();
    var dateSpans = document.querySelectorAll(".pv-access-date");
    for (var ds = 0; ds < dateSpans.length; ds++) {
      dateSpans[ds].textContent = todayStr;
    }

    function currentOptions() {
      return {
        profile: state.profile,
        variantPolicy: state.variantPolicy,
        checkEncyclopedic: state.checkEncyclopedic,
        nbsp: state.nbsp ? "unicode" : "preserve",
        ignoredCodes: Array.from(state.ignoredCodes),
        ignoredSpanKeys: Array.from(state.ignoredSpanKeys),
      };
    }

    function updateHistoryButtons() {
      if (undoBtn) {
        undoBtn.disabled = state.undoStack.length === 0;
      }
      if (redoBtn) {
        redoBtn.disabled = state.redoStack.length === 0;
      }
    }

    function pushUndo(prevText) {
      if (state.undoStack.length > 0 && state.undoStack[state.undoStack.length - 1] === prevText) {
        return;
      }
      state.undoStack.push(prevText);
      if (state.undoStack.length > MAX_UNDO_DEPTH) {
        state.undoStack.shift();
      }
      state.redoStack = [];
      updateHistoryButtons();
    }

    function openFalsePositiveDialog(diag) {
      if (!fpDialog || !fpPreview) {
        return;
      }
      var meta = {
        profile: state.profile,
        variantPolicy: state.variantPolicy,
        surface: "standalone",
        version: api && api.version ? api.version : "1.1.0",
      };
      var card =
        api && typeof api.buildFeedbackCard === "function"
          ? api.buildFeedbackCard(diag, meta)
          : fallbackFeedbackCard(diag, meta);
      state.activeFpCard = card;
      fpPreview.textContent = card.clipboardText || "";
      if (fpIssueLink) {
        fpIssueLink.setAttribute("href", safeIssueUrl(card.githubIssueUrl));
      }
      if (typeof fpDialog.showModal === "function") {
        fpDialog.showModal();
      } else {
        fpDialog.setAttribute("open", "open");
      }
    }

    function closePopover(restoreFocus) {
      var prevId = state.selectedDiagId;
      state.selectedDiagId = null;
      if (popoverEl) {
        popoverEl.hidden = true;
      }
      var marks = highlightCanvas ? highlightCanvas.querySelectorAll(".pv-mark.is-selected") : [];
      for (var i = 0; i < marks.length; i++) {
        marks[i].classList.remove("is-selected");
        marks[i].setAttribute("aria-expanded", "false");
        if (restoreFocus && prevId && marks[i].dataset.diagId === prevId) {
          marks[i].focus();
        }
      }
    }

    function applySingleDiagnostic(diag) {
      if (
        !diag ||
        diag.replacement === null ||
        diag.replacement === undefined ||
        diag.safety === "display-only"
      ) {
        return;
      }
      var text = editor.value;
      var start = Number(diag.start);
      var end = Number(diag.end);
      if (start < 0 || end < start || end > text.length) {
        return;
      }
      var currentSlice = text.slice(start, end);
      if (diag.snippet && currentSlice !== diag.snippet) {
        evaluateNow();
        return;
      }
      pushUndo(text);
      state.lastBeforeFix = text;
      var nextText = text.slice(0, start) + String(diag.replacement) + text.slice(end);
      editor.value = nextText;
      closePopover(false);
      evaluateNow();
      showToast("Замінено: «" + currentSlice + "» → «" + String(diag.replacement) + "»");
    }

    function ignoreSingleDiagnostic(diag) {
      if (!diag) {
        return;
      }
      state.ignoredSpanKeys.add(makeSpanKey(diag));
      closePopover(false);
      evaluateNow();
      showToast("Фрагмент приховано для поточного сеансу");
    }

    function showPopoverFor(diag, markEl) {
      if (!popoverEl || !diag) {
        return;
      }
      var allMarks = highlightCanvas ? highlightCanvas.querySelectorAll(".pv-mark") : [];
      for (var i = 0; i < allMarks.length; i++) {
        var active = allMarks[i] === markEl;
        allMarks[i].classList.toggle("is-selected", active);
        allMarks[i].setAttribute("aria-expanded", active ? "true" : "false");
      }
      state.selectedDiagId = diag.id;

      var catInfo = CATEGORY_META[diag.category] || CATEGORY_META.ortho;
      var safetyInfo = SAFETY_META[diag.safety] || SAFETY_META.safe;

      var metaRow = el("div", { className: "pv-popover-meta" }, [
        el("span", { className: "pv-badge " + catInfo.badge, textContent: diag.code }),
        el("span", { className: "pv-badge", textContent: formatSectionLabel(diag.section) }),
        el("span", { className: "pv-badge " + safetyInfo.badge, textContent: safetyInfo.label }),
        el("span", {
          className: "pv-diag-loc",
          textContent: "Рядок " + String(diag.line || 1) + ", поз. " + String(diag.column || 1),
        }),
      ]);

      var closeBtn = el("button", {
        type: "button",
        className: "pv-btn-mini",
        "aria-label": "Закрити картку правила",
        textContent: "✕",
      });
      closeBtn.addEventListener("click", function () {
        closePopover(true);
      });

      var head = el("div", { className: "pv-popover-head" }, [metaRow, closeBtn]);
      var nodes = [head, el("p", { className: "pv-popover-msg", textContent: diag.message || diag.ruleName || "" })];

      if (diag.rationale) {
        nodes.push(el("p", { className: "pv-popover-rationale", textContent: diag.rationale }));
      }

      var diffChildren = [el("span", { className: "pv-diff-del", textContent: diag.snippet || "" })];
      if (diag.replacement !== null && diag.replacement !== undefined && diag.replacement !== "") {
        diffChildren.push(el("span", { textContent: "→" }));
        diffChildren.push(el("span", { className: "pv-diff-ins", textContent: String(diag.replacement) }));
      }
      nodes.push(el("div", { className: "pv-popover-diff" }, diffChildren));

      var actionBtns = [];
      if (diag.replacement !== null && diag.replacement !== undefined && diag.safety !== "display-only") {
        var fixBtn = el("button", {
          type: "button",
          className: "pv-btn-primary",
          textContent: "Виправити",
        });
        fixBtn.addEventListener("click", function () {
          applySingleDiagnostic(diag);
        });
        actionBtns.push(fixBtn);
      }

      var ignoreBtn = el("button", {
        type: "button",
        className: "pv-btn-mini",
        textContent: "Ігнорувати",
      });
      ignoreBtn.addEventListener("click", function () {
        ignoreSingleDiagnostic(diag);
      });
      actionBtns.push(ignoreBtn);

      var fpBtn = el("button", {
        type: "button",
        className: "pv-btn-mini",
        textContent: "⚑ Хибне спрацювання?",
      });
      fpBtn.addEventListener("click", function () {
        openFalsePositiveDialog(diag);
      });
      actionBtns.push(fpBtn);

      nodes.push(el("div", { className: "pv-popover-actions" }, actionBtns));
      popoverEl.replaceChildren.apply(popoverEl, nodes);
      popoverEl.hidden = false;
    }

    function renderHighlightPane(text, diags) {
      if (!highlightCanvas) {
        return;
      }
      closePopover(false);
      if (!text) {
        var quickBtns = [
          { key: "ortho", label: "Орфографія-2026" },
          { key: "euphony", label: "Милозвучність і кальки" },
          { key: "markup", label: "Markdown / Код / Вікі" },
          { key: "encyclopedic", label: "Енциклопедичний стиль" },
        ].map(function (item) {
          var b = el("button", { type: "button", className: "pv-tool-btn", textContent: item.label });
          b.addEventListener("click", function () {
            loadPreset(item.key);
          });
          return b;
        });
        highlightCanvas.replaceChildren(
          el("div", { className: "pv-empty-state" }, [
            el("p", { className: "pv-empty-title", textContent: "Миттєва перевірка тексту без надсилання на сервер" }),
            el("p", {
              className: "pv-empty-copy",
              textContent:
                "Уведіть або вставте текст у ліве поле чи оберіть готовий приклад — підсвічені фрагменти можна відкрити кліком або клавішею Enter.",
            }),
            el("div", { className: "pv-empty-presets" }, quickBtns),
          ])
        );
        return;
      }

      if (diags.length === 0) {
        var proseClean = el("div", {
          className: state.monoFont ? "pv-surface-prose is-mono" : "pv-surface-prose",
          textContent: text,
        });
        highlightCanvas.replaceChildren(
          el("div", {
            className: "pv-clean-banner",
            textContent: "✓ Порушень за обраним профілем не виявлено.",
          }),
          proseClean
        );
        return;
      }

      var sorted = diags.slice().sort(function (a, b) {
        return a.start - b.start || (b.end - b.start) - (a.end - a.start);
      });

      var frag = document.createDocumentFragment();
      var cursor = 0;
      for (var i = 0; i < sorted.length; i++) {
        var d = sorted[i];
        var s = Math.max(0, Math.min(text.length, Number(d.start)));
        var e = Math.max(s, Math.min(text.length, Number(d.end)));
        if (s < cursor || e <= s) {
          continue;
        }
        if (s > cursor) {
          frag.appendChild(document.createTextNode(text.slice(cursor, s)));
        }
        var catInfo = CATEGORY_META[d.category] || CATEGORY_META.ortho;
        var mark = el("mark", {
          className: "pv-mark " + catInfo.cls,
          tabindex: "0",
          role: "button",
          "aria-expanded": "false",
          "aria-label": String(d.code) + " (" + formatSectionLabel(d.section) + "): " + String(d.snippet || ""),
          dataset: { diagId: String(d.id) },
          textContent: text.slice(s, e),
        });
        (function (diagRef, markRef) {
          markRef.addEventListener("click", function () {
            showPopoverFor(diagRef, markRef);
          });
          markRef.addEventListener("keydown", function (ev) {
            if (ev.key === "Enter" || ev.key === " ") {
              ev.preventDefault();
              showPopoverFor(diagRef, markRef);
            } else if (ev.key === "Escape") {
              ev.preventDefault();
              closePopover(true);
            }
          });
        })(d, mark);
        frag.appendChild(mark);
        cursor = e;
      }
      if (cursor < text.length) {
        frag.appendChild(document.createTextNode(text.slice(cursor)));
      }

      var container = el("div", {
        className: state.monoFont ? "pv-surface-prose is-mono" : "pv-surface-prose",
      });
      container.appendChild(frag);
      highlightCanvas.replaceChildren(container);
    }

    function renderCleanPane(cleanText) {
      if (!cleanCanvas) {
        return;
      }
      if (!cleanText) {
        cleanCanvas.replaceChildren(
          el("div", { className: "pv-empty-state" }, [
            el("p", {
              className: "pv-empty-copy",
              textContent: "Тут з’явиться готовий нормалізований текст, який можна скопіювати одним кліком.",
            }),
          ])
        );
        return;
      }
      cleanCanvas.replaceChildren(
        el("div", {
          className: state.monoFont ? "pv-surface-prose is-mono" : "pv-surface-prose",
          textContent: cleanText,
        })
      );
    }

    function renderDiffPane(rawText, cleanText) {
      if (!diffCanvas) {
        return;
      }
      if (!rawText) {
        if (diffBanner) {
          diffBanner.textContent = "Порівняння (До → Після)";
        }
        diffCanvas.replaceChildren(
          el("div", { className: "pv-empty-state" }, [
            el("p", {
              className: "pv-empty-copy",
              textContent: "Введіть текст, щоб побачити покрокові зміни До → Після.",
            }),
          ])
        );
        return;
      }

      var before = rawText;
      var after = cleanText;
      var modeLabel = "Попередній перегляд безпечних виправлень (До → Після)";
      if (state.lastBeforeFix !== null && state.lastBeforeFix !== rawText) {
        before = state.lastBeforeFix;
        after = rawText;
        modeLabel = "Застосовані зміни (До → Після)";
      }
      if (diffBanner) {
        diffBanner.textContent = modeLabel;
      }

      var ops =
        api && typeof api.computeDiff === "function"
          ? api.computeDiff(before, after)
          : [{ op: "equal", text: after }];

      var hasChanges = false;
      var frag = document.createDocumentFragment();
      for (var i = 0; i < ops.length; i++) {
        var chunk = ops[i];
        if (!chunk || !chunk.text) {
          continue;
        }
        if (chunk.op === "delete") {
          hasChanges = true;
          frag.appendChild(el("del", { className: "pv-diff-del", textContent: chunk.text }));
        } else if (chunk.op === "insert") {
          hasChanges = true;
          frag.appendChild(el("ins", { className: "pv-diff-ins", textContent: chunk.text }));
        } else {
          frag.appendChild(document.createTextNode(chunk.text));
        }
      }

      var box = el("div", {
        className: state.monoFont ? "pv-surface-prose is-mono" : "pv-surface-prose",
      });
      box.appendChild(frag);
      if (!hasChanges) {
        diffCanvas.replaceChildren(
          el("div", {
            className: "pv-clean-banner",
            textContent: "✓ Змін не потрібно — текст відповідає безпечним нормам профілю.",
          }),
          box
        );
      } else {
        diffCanvas.replaceChildren(box);
      }
    }

    function renderCategoryChips(diags) {
      var counts = {
        all: diags.length,
        ortho: 0,
        typo: 0,
        euphony: 0,
        variant: 0,
        encyclopedic: 0,
      };
      for (var i = 0; i < diags.length; i++) {
        var c = diags[i].category;
        if (Object.prototype.hasOwnProperty.call(counts, c)) {
          counts[c] += 1;
        }
      }
      var chipBtns = document.querySelectorAll("[data-cat]");
      for (var j = 0; j < chipBtns.length; j++) {
        var btn = chipBtns[j];
        var cat = btn.getAttribute("data-cat") || "all";
        var isActive = cat === state.activeCategory;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-pressed", isActive ? "true" : "false");
        var countSpan = btn.querySelector(".pv-chip-count");
        if (countSpan) {
          countSpan.textContent = "(" + String(counts[cat] || 0) + ")";
        }
      }
    }

    function renderDiagnosticCards(diags) {
      if (!diagListEl) {
        return;
      }
      var hiddenCount = state.ignoredCodes.size + state.ignoredSpanKeys.size;
      if (resetIgnoredBtn) {
        resetIgnoredBtn.hidden = hiddenCount === 0;
        resetIgnoredBtn.textContent = "Повернути приховані (" + String(hiddenCount) + ")";
      }

      var filtered =
        state.activeCategory === "all"
          ? diags
          : diags.filter(function (d) {
              return d.category === state.activeCategory;
            });

      if (filtered.length === 0) {
        var emptyText = editor.value.trim()
          ? "У вибраній категорії зауважень немає."
          : "Список діагностик з’явиться після введення тексту.";
        diagListEl.replaceChildren(el("p", { className: "pv-diag-empty", textContent: emptyText }));
        return;
      }

      var visible = filtered.slice(0, state.visibleCardLimit);
      var frag = document.createDocumentFragment();
      for (var i = 0; i < visible.length; i++) {
        var d = visible[i];
        var catInfo = CATEGORY_META[d.category] || CATEGORY_META.ortho;
        var safetyInfo = SAFETY_META[d.safety] || SAFETY_META.safe;

        var actions = [];
        if (d.replacement !== null && d.replacement !== undefined && d.safety !== "display-only") {
          var fixBtn = el("button", {
            type: "button",
            className: "pv-btn-mini pv-btn-accent",
            textContent: "Виправити",
          });
          (function (diagRef) {
            fixBtn.addEventListener("click", function () {
              applySingleDiagnostic(diagRef);
            });
          })(d);
          actions.push(fixBtn);
        }

        var ignBtn = el("button", {
          type: "button",
          className: "pv-btn-mini",
          textContent: "Ігнорувати",
        });
        (function (diagRef) {
          ignBtn.addEventListener("click", function () {
            ignoreSingleDiagnostic(diagRef);
          });
        })(d);
        actions.push(ignBtn);

        var fpBtn = el("button", {
          type: "button",
          className: "pv-btn-mini",
          textContent: "⚑ Хибне спрацювання?",
        });
        (function (diagRef) {
          fpBtn.addEventListener("click", function () {
            openFalsePositiveDialog(diagRef);
          });
        })(d);
        actions.push(fpBtn);

        var snippetChildren = [el("span", { className: "pv-diff-del", textContent: d.snippet || "" })];
        if (d.replacement !== null && d.replacement !== undefined && d.replacement !== "") {
          snippetChildren.push(el("span", { textContent: "→" }));
          snippetChildren.push(el("span", { className: "pv-diff-ins", textContent: String(d.replacement) }));
        }

        var cardChildren = [
          el("div", { className: "pv-diag-head" }, [
            el("div", { className: "pv-diag-meta" }, [
              el("span", { className: "pv-badge " + catInfo.badge, textContent: d.code }),
              el("span", { className: "pv-badge", textContent: formatSectionLabel(d.section) }),
              el("span", { className: "pv-badge " + safetyInfo.badge, textContent: safetyInfo.label }),
            ]),
            el("span", {
              className: "pv-diag-loc",
              textContent: "Рядок " + String(d.line || 1) + ":" + String(d.column || 1),
            }),
          ]),
          el("p", { className: "pv-diag-msg", textContent: d.message || d.ruleName || "" }),
          el("div", { className: "pv-diag-snippet" }, snippetChildren),
        ];

        if (d.rationale) {
          cardChildren.push(el("p", { className: "pv-diag-rationale", textContent: d.rationale }));
        }
        cardChildren.push(el("div", { className: "pv-diag-actions" }, actions));

        frag.appendChild(
          el(
            "article",
            {
              className: "pv-diag-card " + catInfo.cls,
              dataset: { diagId: String(d.id) },
            },
            cardChildren
          )
        );
      }

      if (filtered.length > visible.length) {
        var moreBtn = el("button", {
          type: "button",
          className: "pv-btn-secondary",
          textContent: "Показати ще (" + String(filtered.length - visible.length) + ")",
        });
        moreBtn.addEventListener("click", function () {
          state.visibleCardLimit += MAX_VISIBLE_CARDS;
          renderDiagnosticCards(state.diagnostics);
        });
        frag.appendChild(moreBtn);
      }

      diagListEl.replaceChildren(frag);
    }

    function renderFsmReceipt(rawText, cleanText) {
      if (!fsmStatusEl || !fsmLawsEl || !fsmReceiptEl) {
        return;
      }
      if (!api || typeof api.auditFsm !== "function") {
        fsmStatusEl.textContent = "Очікує ініціалізації рушія";
        fsmReceiptEl.textContent = "SHA-256: —";
        return;
      }
      var fsm = api.auditFsm(rawText, cleanText);
      state.lastFsm = fsm;
      var passedCount = 0;
      var laws = Array.isArray(fsm.laws) ? fsm.laws : [];
      var lawNodes = laws.map(function (law) {
        if (law.passed) {
          passedCount += 1;
        }
        return el("li", { className: "pv-fsm-law " + (law.passed ? "is-pass" : "is-fail") }, [
          el("span", {
            className: "pv-fsm-law-id",
            textContent: (law.passed ? "✓ " : "✕ ") + String(law.id || "LAW"),
          }),
          el("span", { className: "pv-fsm-law-detail", textContent: String(law.detail || "") }),
        ]);
      });

      if (!rawText || !rawText.trim()) {
        fsmStatusEl.className = "pv-badge pv-badge-info";
        fsmStatusEl.textContent = "Очікує тексту (0 символів)";
      } else if (fsm.bypassed) {
        fsmStatusEl.className = "pv-badge pv-badge-info";
        fsmStatusEl.textContent = "7-Law FSM: Машинний формат (без змін)";
      } else if (fsm.passed) {
        fsmStatusEl.className = "pv-badge pv-badge-safe";
        fsmStatusEl.textContent =
          "7-Law FSM: " + String(passedCount) + "/" + String(laws.length) + " · Оцінка " + String(fsm.score);
      } else {
        fsmStatusEl.className = "pv-badge pv-badge-unsafe";
        fsmStatusEl.textContent =
          "7-Law FSM: " + String(passedCount) + "/" + String(laws.length) + " · Потребує уваги";
      }
      fsmLawsEl.replaceChildren.apply(fsmLawsEl, lawNodes);
      fsmReceiptEl.textContent = "SHA-256: " + String(fsm.receiptSha256 || "—");
    }

    function evaluateNow() {
      var text = editor.value || "";
      var t0 = typeof performance !== "undefined" ? performance.now() : Date.now();
      var opts = currentOptions();
      var diags = [];
      var clean = text;

      if (api && typeof api.evaluate === "function") {
        diags = api.evaluate(text, opts) || [];
      }
      if (api && typeof api.applyFixes === "function" && text) {
        var fixPreview = api.applyFixes(text, {
          profile: opts.profile,
          variantPolicy: opts.variantPolicy,
          checkEncyclopedic: opts.checkEncyclopedic,
          nbsp: opts.nbsp,
          ignoredCodes: opts.ignoredCodes,
          ignoredSpanKeys: opts.ignoredSpanKeys,
          includeUnsafe: false,
          formatTypography: true,
        });
        clean = fixPreview && typeof fixPreview.text === "string" ? fixPreview.text : text;
      }

      var t1 = typeof performance !== "undefined" ? performance.now() : Date.now();
      state.lastElapsedMs = Math.max(0, t1 - t0);
      state.diagnostics = diags;
      state.cleanText = clean;

      if (highlightTabBtn) {
        highlightTabBtn.textContent = "Підсвітка (" + String(diags.length) + ")";
      }
      if (statsEl) {
        var msLabel = state.lastElapsedMs.toFixed(1).replace(".", ",");
        statsEl.textContent =
          String(text.length) +
          " символів · " +
          String(countWords(text)) +
          " слів · " +
          msLabel +
          " мс";
      }

      renderHighlightPane(text, diags);
      renderCleanPane(clean);
      renderDiffPane(text, clean);
      renderCategoryChips(diags);
      renderDiagnosticCards(diags);
      renderFsmReceipt(text, clean);
    }

    function scheduleEvaluation() {
      if (state.evalTimer !== null) {
        window.clearTimeout(state.evalTimer);
      }
      var delay = editor.value.length > 8000 ? 120 : 40;
      state.evalTimer = window.setTimeout(function () {
        state.evalTimer = null;
        evaluateNow();
      }, delay);
    }

    function runPauseAutoFix() {
      state.pauseTimer = null;
      if (!state.autoFixPause || !api || typeof api.applyFixes !== "function") {
        return;
      }
      var raw = editor.value || "";
      if (!raw || editor.selectionStart !== editor.selectionEnd) {
        return;
      }
      var opts = currentOptions();
      var res = api.applyFixes(raw, {
        profile: opts.profile,
        variantPolicy: opts.variantPolicy,
        checkEncyclopedic: opts.checkEncyclopedic,
        nbsp: opts.nbsp,
        ignoredCodes: opts.ignoredCodes,
        ignoredSpanKeys: opts.ignoredSpanKeys,
        includeUnsafe: false,
        formatTypography: true,
        cursorOffset: editor.selectionStart,
        protectActiveTokenAtCursor: true,
      });
      if (res && res.appliedCount > 0 && res.text !== raw) {
        pushUndo(raw);
        state.lastBeforeFix = raw;
        editor.value = res.text;
        var nextPos = Math.max(0, Math.min(res.text.length, Number(res.newCursorOffset || 0)));
        try {
          editor.setSelectionRange(nextPos, nextPos);
        } catch (_err) {
          // Ignore selection restore when unfocused
        }
        evaluateNow();
        showToast("Автовиправлено під час паузи: " + String(res.appliedCount));
      }
    }

    function schedulePauseAutoFix() {
      if (state.pauseTimer !== null) {
        window.clearTimeout(state.pauseTimer);
        state.pauseTimer = null;
      }
      if (state.autoFixPause) {
        state.pauseTimer = window.setTimeout(runPauseAutoFix, 900);
      }
    }

    function applyBulkFix(includeUnsafe) {
      var raw = editor.value || "";
      if (!raw) {
        showToast("Введіть текст для виправлення");
        return;
      }
      if (!api || typeof api.applyFixes !== "function") {
        showToast("Рушій перевірки не ініціалізовано");
        return;
      }
      var opts = currentOptions();
      var res = api.applyFixes(raw, {
        profile: opts.profile,
        variantPolicy: opts.variantPolicy,
        checkEncyclopedic: opts.checkEncyclopedic,
        nbsp: opts.nbsp,
        ignoredCodes: opts.ignoredCodes,
        ignoredSpanKeys: opts.ignoredSpanKeys,
        includeUnsafe: Boolean(includeUnsafe),
        formatTypography: true,
      });
      if (!res || res.text === raw) {
        showToast("Немає автоматичних виправлень для застосування");
        return;
      }
      pushUndo(raw);
      state.lastBeforeFix = raw;
      editor.value = res.text;
      evaluateNow();
      showToast(
        includeUnsafe
          ? "Виправлено (з милозвучністю й кальками): " + String(res.appliedCount || 0)
          : "Виправлено правопис і типографіку: " + String(res.appliedCount || 0)
      );
    }

    function setProfile(nextProfile) {
      state.profile = nextProfile;
      state.checkEncyclopedic = nextProfile === "encyclopedic";
      state.variantPolicy = PROFILE_DEFAULT_VARIANT[nextProfile] || "preserve";
      if (variantSelect) {
        variantSelect.value = state.variantPolicy;
      }
      var profileBtns = document.querySelectorAll("[data-profile]");
      for (var i = 0; i < profileBtns.length; i++) {
        var active = profileBtns[i].getAttribute("data-profile") === nextProfile;
        profileBtns[i].classList.toggle("is-active", active);
        profileBtns[i].setAttribute("aria-checked", active ? "true" : "false");
      }
      evaluateNow();
    }

    function loadPreset(presetKey) {
      var sample = PRESETS[presetKey];
      if (!sample) {
        return;
      }
      if (editor.value) {
        pushUndo(editor.value);
      }
      state.lastBeforeFix = null;
      state.ignoredCodes.clear();
      state.ignoredSpanKeys.clear();
      state.visibleCardLimit = MAX_VISIBLE_CARDS;
      editor.value = sample;
      var menu = document.getElementById("pv-preset-menu");
      if (menu) {
        menu.open = false;
      }
      if (presetKey === "encyclopedic") {
        setProfile("encyclopedic");
      } else {
        evaluateNow();
      }
    }

    function setResultTab(tabName) {
      state.activeTab = tabName;
      var map = {
        highlight: { btn: "pv-tab-highlight", panel: "pv-panel-highlight" },
        clean: { btn: "pv-tab-clean", panel: "pv-panel-clean" },
        diff: { btn: "pv-tab-diff", panel: "pv-panel-diff" },
      };
      var keys = Object.keys(map);
      for (var i = 0; i < keys.length; i++) {
        var k = keys[i];
        var active = k === tabName;
        var b = document.getElementById(map[k].btn);
        var p = document.getElementById(map[k].panel);
        if (b) {
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        }
        if (p) {
          p.hidden = !active;
        }
      }
    }

    function setDrawerTab(tabName) {
      state.activeDrawerTab = tabName;
      var map = {
        sections: { btn: "pv-dtab-sections", panel: "pv-dpanel-sections" },
        lexicon: { btn: "pv-dtab-lexicon", panel: "pv-dpanel-lexicon" },
        sources: { btn: "pv-dtab-sources", panel: "pv-dpanel-sources" },
      };
      var keys = Object.keys(map);
      for (var i = 0; i < keys.length; i++) {
        var k = keys[i];
        var active = k === tabName;
        var b = document.getElementById(map[k].btn);
        var p = document.getElementById(map[k].panel);
        if (b) {
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        }
        if (p) {
          p.hidden = !active;
        }
      }
    }

    function renderSections(query) {
      if (!secListEl) {
        return;
      }
      if (!api || typeof api.searchSections !== "function") {
        secListEl.replaceChildren(
          el("p", { className: "pv-diag-empty", textContent: "Довідник параграфів очікує завантаження рушія." })
        );
        return;
      }
      var items = api.searchSections(query || "") || [];
      if (secCountEl) {
        secCountEl.textContent = "Знайдено: " + String(items.length);
      }
      if (items.length === 0) {
        secListEl.replaceChildren(
          el("p", { className: "pv-diag-empty", textContent: "За цим запитом параграфів не знайдено." })
        );
        return;
      }
      var frag = document.createDocumentFragment();
      var limit = Math.min(items.length, 180);
      for (var i = 0; i < limit; i++) {
        var s = items[i];
        var secStr = s.section !== undefined && s.section !== null ? String(s.section) : "";
        var secBadge = secStr
          ? secStr.indexOf(".") !== -1
            ? "Розд. " + secStr
            : "§ " + secStr
          : "Розд. " + String(s.part || "");
        frag.appendChild(
          el("article", { className: "pv-ref-card" }, [
            el("div", { className: "pv-ref-card-head" }, [
              el("span", { className: "pv-badge pv-badge-ortho", textContent: secBadge }),
              el("span", {
                className: "pv-diag-loc",
                textContent:
                  "Розд. " +
                  String(s.part || "—") +
                  (Number(s.notes_count || 0) > 0 ? " · приміток: " + String(s.notes_count) : ""),
              }),
            ]),
            el("h4", { className: "pv-ref-title", textContent: String(s.title || "") }),
            el("p", { className: "pv-ref-summary", textContent: String(s.summary || "") }),
          ])
        );
      }
      secListEl.replaceChildren(frag);
    }

    function renderLexicon(query) {
      if (!lexListEl) {
        return;
      }
      var trimmed = String(query || "").trim();
      if (!trimmed) {
        if (lexCountEl) {
          lexCountEl.textContent = "Уведіть слово або виберіть приклад";
        }
        var sampleWords = ["Київ", "проєкт", "контрадмірал", "пів Києва", "індик", "автомобіль", "півострів"];
        var chips = sampleWords.map(function (w) {
          var b = el("button", { type: "button", className: "pv-tool-btn", textContent: w });
          b.addEventListener("click", function () {
            if (lexInput) {
              lexInput.value = w;
            }
            renderLexicon(w);
          });
          return b;
        });
        lexListEl.replaceChildren(
          el("div", { className: "pv-empty-presets" }, chips)
        );
        return;
      }
      if (!api || typeof api.searchLexicon !== "function") {
        lexListEl.replaceChildren(
          el("p", { className: "pv-diag-empty", textContent: "Словник-покажчик очікує завантаження рушія." })
        );
        return;
      }
      var items = api.searchLexicon(trimmed, 60) || [];
      if (lexCountEl) {
        lexCountEl.textContent = "Знайдено: " + String(items.length);
      }
      if (items.length === 0) {
        lexListEl.replaceChildren(
          el("p", { className: "pv-diag-empty", textContent: "У Словнику-покажчику збігів не знайдено." })
        );
        return;
      }
      var frag = document.createDocumentFragment();
      for (var i = 0; i < items.length; i++) {
        var entry = items[i];
        frag.appendChild(
          el("div", { className: "pv-lex-item" }, [
            el("span", { className: "pv-lex-head", textContent: String(entry.head || entry.plain || "") }),
            el("span", { className: "pv-lex-ref", textContent: String(entry.ref || "") }),
          ])
        );
      }
      lexListEl.replaceChildren(frag);
    }

    function exportTxtReport() {
      var raw = editor.value || "";
      var lines = [
        "ЗВІТ ПЕРЕВІРКИ — ОНЛАЙН ПРАВОПИС-2026 (СДМ-2026, §§ 1–168)",
        "Дата: " + formatTodayUk(),
        "Профіль: " + state.profile + " | Варіантність: " + state.variantPolicy,
        "Символів: " + String(raw.length) + " | Слів: " + String(countWords(raw)),
        "Виявлено зауважень: " + String(state.diagnostics.length),
      ];
      if (state.lastFsm) {
        lines.push(
          "7-Law FSM: " +
            (state.lastFsm.passed ? "ПРОЙДЕНО" : "ПОТРЕБУЄ УВАГИ") +
            " | SHA-256: " +
            String(state.lastFsm.receiptSha256 || "—")
        );
      }
      lines.push("------------------------------------------------------------");
      if (state.diagnostics.length === 0) {
        lines.push("Порушень за обраним профілем не виявлено.");
      } else {
        for (var i = 0; i < state.diagnostics.length; i++) {
          var d = state.diagnostics[i];
          var sug =
            d.replacement !== null && d.replacement !== undefined && d.replacement !== ""
              ? " -> «" + String(d.replacement) + "»"
              : "";
          lines.push(
            String(i + 1) +
              ". [" +
              String(d.code) +
              " | " +
              formatSectionLabel(d.section) +
              " | рядок " +
              String(d.line || 1) +
              ":" +
              String(d.column || 1) +
              "] «" +
              String(d.snippet || "") +
              "»" +
              sug +
              " — " +
              String(d.message || "")
          );
        }
      }
      var blob = new Blob([lines.join("\n") + "\n"], { type: "text/plain;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.setAttribute("href", url);
      a.setAttribute("download", "pravopys-2026-zvit.txt");
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(function () {
        URL.revokeObjectURL(url);
      }, 1000);
      showToast("Звіт збережено (pravopys-2026-zvit.txt)");
    }

    // Bind Header & Workspace Controls
    var themeBtn = document.getElementById("pv-theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        state.theme = applyTheme(state.theme === "light" ? "dark" : "light");
        try {
          window.localStorage.setItem(THEME_KEY, state.theme);
        } catch (_err) {
          // Ignore storage restrictions
        }
      });
    }

    var profileButtons = document.querySelectorAll("[data-profile]");
    for (var p = 0; p < profileButtons.length; p++) {
      profileButtons[p].addEventListener("click", function () {
        var next = this.getAttribute("data-profile") || "general";
        setProfile(next);
      });
    }

    var presetButtons = document.querySelectorAll("[data-preset]");
    for (var pr = 0; pr < presetButtons.length; pr++) {
      presetButtons[pr].addEventListener("click", function () {
        loadPreset(this.getAttribute("data-preset") || "ortho");
      });
    }

    var fileInput = document.getElementById("pv-file-input");
    if (fileInput) {
      fileInput.addEventListener("change", function () {
        var file = fileInput.files && fileInput.files[0];
        fileInput.value = "";
        if (!file) {
          return;
        }
        var lower = String(file.name || "").toLowerCase();
        if (!lower.endsWith(".txt") && !lower.endsWith(".md")) {
          showToast("Підтримуються лише файли .txt та .md");
          return;
        }
        if (file.size > MAX_FILE_BYTES) {
          showToast("Файл перевищує обмеження 1 МБ");
          return;
        }
        var reader = new FileReader();
        reader.onload = function () {
          var content = typeof reader.result === "string" ? reader.result : "";
          var truncated = content.length > MAX_EDITOR_CHARS;
          var nextVal = truncated ? content.slice(0, MAX_EDITOR_CHARS) : content;
          if (editor.value) {
            pushUndo(editor.value);
          }
          state.lastBeforeFix = null;
          editor.value = nextVal;
          evaluateNow();
          showToast(
            truncated
              ? "Файл завантажено локально (обрізано до 100 000 символів)"
              : "Файл завантажено локально в пам’ять браузера"
          );
        };
        reader.onerror = function () {
          showToast("Помилка читання локального файлу");
        };
        reader.readAsText(file, "utf-8");
      });
    }

    var monoBtn = document.getElementById("pv-mono-toggle");
    if (monoBtn) {
      monoBtn.addEventListener("click", function () {
        state.monoFont = !state.monoFont;
        monoBtn.classList.toggle("is-active", state.monoFont);
        monoBtn.setAttribute("aria-pressed", state.monoFont ? "true" : "false");
        editor.classList.toggle("is-mono", state.monoFont);
        evaluateNow();
      });
    }

    var clearBtn = document.getElementById("pv-clear-btn");
    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        if (editor.value) {
          pushUndo(editor.value);
        }
        state.lastBeforeFix = null;
        state.ignoredCodes.clear();
        state.ignoredSpanKeys.clear();
        editor.value = "";
        evaluateNow();
        editor.focus();
      });
    }

    editor.addEventListener("input", function () {
      if (editor.value.length > MAX_EDITOR_CHARS) {
        editor.value = editor.value.slice(0, MAX_EDITOR_CHARS);
      }
      scheduleEvaluation();
      schedulePauseAutoFix();
    });

    if (autofixCheckbox) {
      autofixCheckbox.addEventListener("change", function () {
        state.autoFixPause = Boolean(autofixCheckbox.checked);
        if (!state.autoFixPause && state.pauseTimer !== null) {
          window.clearTimeout(state.pauseTimer);
          state.pauseTimer = null;
        }
      });
    }

    var rTabBtns = [
      { id: "pv-tab-highlight", key: "highlight" },
      { id: "pv-tab-clean", key: "clean" },
      { id: "pv-tab-diff", key: "diff" },
    ];
    for (var rt = 0; rt < rTabBtns.length; rt++) {
      (function (item) {
        var btn = document.getElementById(item.id);
        if (btn) {
          btn.addEventListener("click", function () {
            setResultTab(item.key);
          });
        }
      })(rTabBtns[rt]);
    }

    var fixSafeBtn = document.getElementById("pv-fix-safe");
    if (fixSafeBtn) {
      fixSafeBtn.addEventListener("click", function () {
        applyBulkFix(false);
      });
    }

    var fixAllBtn = document.getElementById("pv-fix-all");
    if (fixAllBtn) {
      fixAllBtn.addEventListener("click", function () {
        applyBulkFix(true);
      });
    }

    if (undoBtn) {
      undoBtn.addEventListener("click", function () {
        if (state.undoStack.length === 0) {
          return;
        }
        state.redoStack.push(editor.value);
        editor.value = state.undoStack.pop();
        updateHistoryButtons();
        evaluateNow();
      });
    }

    if (redoBtn) {
      redoBtn.addEventListener("click", function () {
        if (state.redoStack.length === 0) {
          return;
        }
        state.undoStack.push(editor.value);
        editor.value = state.redoStack.pop();
        updateHistoryButtons();
        evaluateNow();
      });
    }

    var copyBtn = document.getElementById("pv-copy");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var target = state.activeTab === "clean" ? state.cleanText : editor.value;
        if (!target) {
          showToast("Немає тексту для копіювання");
          return;
        }
        copyText(
          target,
          state.activeTab === "clean" ? "Чистий текст скопійовано" : "Текст редактора скопійовано"
        );
      });
    }

    var exportBtn = document.getElementById("pv-export-txt");
    if (exportBtn) {
      exportBtn.addEventListener("click", exportTxtReport);
    }

    var catChips = document.querySelectorAll("[data-cat]");
    for (var cc = 0; cc < catChips.length; cc++) {
      catChips[cc].addEventListener("click", function () {
        state.activeCategory = this.getAttribute("data-cat") || "all";
        state.visibleCardLimit = MAX_VISIBLE_CARDS;
        renderCategoryChips(state.diagnostics);
        renderDiagnosticCards(state.diagnostics);
      });
    }

    if (variantSelect) {
      variantSelect.addEventListener("change", function () {
        state.variantPolicy = variantSelect.value || "preserve";
        evaluateNow();
      });
    }

    if (nbspToggle) {
      nbspToggle.addEventListener("change", function () {
        state.nbsp = Boolean(nbspToggle.checked);
        evaluateNow();
      });
    }

    if (resetIgnoredBtn) {
      resetIgnoredBtn.addEventListener("click", function () {
        state.ignoredCodes.clear();
        state.ignoredSpanKeys.clear();
        evaluateNow();
        showToast("Приховані зауваження повернуто");
      });
    }

    var dTabBtns = [
      { id: "pv-dtab-sections", key: "sections" },
      { id: "pv-dtab-lexicon", key: "lexicon" },
      { id: "pv-dtab-sources", key: "sources" },
    ];
    for (var dt = 0; dt < dTabBtns.length; dt++) {
      (function (item) {
        var btn = document.getElementById(item.id);
        if (btn) {
          btn.addEventListener("click", function () {
            setDrawerTab(item.key);
          });
        }
      })(dTabBtns[dt]);
    }

    if (secInput) {
      secInput.addEventListener("input", function () {
        renderSections(secInput.value);
      });
    }

    if (lexInput) {
      lexInput.addEventListener("input", function () {
        renderLexicon(lexInput.value);
      });
    }

    var copyBibBtn = document.getElementById("pv-copy-bib");
    if (copyBibBtn) {
      copyBibBtn.addEventListener("click", function () {
        copyText(buildDstuBibliography(), "Бібліографію (ДСТУ 8302:2015) скопійовано");
      });
    }

    var copyReceiptBtn = document.getElementById("pv-copy-receipt");
    if (copyReceiptBtn) {
      copyReceiptBtn.addEventListener("click", function () {
        var hash = state.lastFsm && state.lastFsm.receiptSha256 ? state.lastFsm.receiptSha256 : "";
        if (!hash) {
          showToast("Квитанція ще не сформована");
          return;
        }
        copyText(hash, "SHA-256 квитанцію скопійовано");
      });
    }

    if (fpCopyBtn) {
      fpCopyBtn.addEventListener("click", function () {
        var txt = state.activeFpCard ? state.activeFpCard.clipboardText : "";
        if (txt) {
          copyText(txt, "Картку хибного спрацювання скопійовано");
        }
      });
    }

    if (fpCloseBtn && fpDialog) {
      fpCloseBtn.addEventListener("click", function () {
        if (typeof fpDialog.close === "function") {
          fpDialog.close();
        } else {
          fpDialog.removeAttribute("open");
        }
      });
    }

    if (fpDialog) {
      fpDialog.addEventListener("click", function (ev) {
        if (ev.target === fpDialog && typeof fpDialog.close === "function") {
          fpDialog.close();
        }
      });
    }

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && popoverEl && !popoverEl.hidden) {
        closePopover(true);
      }
    });

    // Passive WebMCP registration if browser exposes modelContext
    var mc =
      (typeof document !== "undefined" && document.modelContext) ||
      (typeof navigator !== "undefined" && navigator.modelContext);
    if (mc && typeof mc.registerTool === "function" && api && typeof api.evaluate === "function") {
      try {
        Promise.resolve(
          mc.registerTool({
            name: "check_ukrainian_pravopys",
            description: "Deterministic Ukrainian Orthography 2026 (SDM-2026, §§ 1–168) check.",
            inputSchema: {
              type: "object",
              properties: {
                text: { type: "string" },
                profile: { type: "string", enum: ["general", "academic", "strict-2026", "encyclopedic"] },
              },
              required: ["text"],
            },
            annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true },
            execute: function (params) {
              var inputTxt = String((params && params.text) || "").slice(0, MAX_EDITOR_CHARS);
              var prof = String((params && params.profile) || "general");
              var res = api.evaluate(inputTxt, {
                profile: prof,
                checkEncyclopedic: prof === "encyclopedic",
              });
              return { engine: "pravopys", version: api.version || "1.1.0", count: res.length, diagnostics: res.slice(0, 50) };
            },
          })
        ).catch(function () {});
      } catch (_err) {
        // Ignore on unsupported browsers
      }
    }

    // Initial render
    updateHistoryButtons();
    renderSections("");
    renderLexicon("");
    evaluateNow();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
