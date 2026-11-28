(function () {
  function initWebMcp() {
    var mc =
      (typeof document !== "undefined" && document.modelContext) ||
      (typeof navigator !== "undefined" && navigator.modelContext);
    if (!mc || typeof mc.registerTool !== "function") return;
    var tools = [
      {
        name: "search_repositories",
        description: "Search Serhii Kupriienko's 23+ open-source Python & Rust repositories.",
        inputSchema: {
          type: "object",
          properties: { query: { type: "string" } },
          required: ["query"]
        },
        annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true },
        execute: async function (args) {
          var res = await fetch("/search.md?q=" + encodeURIComponent((args && args.query) || ""));
          return { markdown: await res.text() };
        }
      },
      {
        name: "get_engineer_profile",
        description: "Get quantified scale metrics, tech stack, and LinkedIn hiring profile.",
        inputSchema: { type: "object", properties: {} },
        annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true },
        execute: async function () {
          var res = await fetch("/index.md");
          return { markdown: await res.text() };
        }
      }
    ];
    tools.forEach(function (t) {
      try {
        Promise.resolve(mc.registerTool(t)).catch(function () {});
      } catch (e) {}
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initWebMcp);
  }
  initWebMcp();
})();
