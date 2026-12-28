// Safari tabs and an app launched from the Home Screen can have separate
// storage. Ask this window's own controlling worker to verify its cache.
(() => {
  "use strict";
  const nav = window.navigator;
  if (!nav) return;
  // A restricted browser can expose the property but reject access to it.
  let sw;
  try { sw = nav.serviceWorker; } catch {}
  const apple = /iPhone|iPad|iPod/.test(nav.userAgent) ||
    (nav.platform === "MacIntel" && nav.maxTouchPoints > 1);
  const standalone = nav.standalone === true || window.matchMedia?.("(display-mode: standalone)").matches;
  const native = window.Capacitor?.isNativePlatform?.();
  const mode = native ? null : standalone ? "offline" : apple ? "install" : null;
  const app = window.QuizOffline = { mode, state: sw ? "checking" : "unsupported", retry: start };
  if (!sw) return;

  let request = 0, timeout;
  function setState(state) {
    clearTimeout(timeout);
    app.state = state;
    app.onchange?.();
  }

  function check() {
    if (mode !== "offline") return;
    const id = ++request;
    setState("checking");
    timeout = setTimeout(() => setState("failed"), 25000);
    try {
      sw.controller?.postMessage({ type: "quiz:check", request: id });
    } catch {
      setState("failed");
    }
  }

  async function start() {
    check();
    try {
      const registration = await sw.register("./sw.js", { updateViaCache: "none" });
      const worker = registration.installing;
      worker?.addEventListener("statechange", () => {
        if (!sw.controller && worker.state === "redundant") setState("failed");
      });
    } catch {
      // An offline launch can still have a working, previously installed copy.
      if (!sw.controller) setState("failed");
    }
  }

  if (mode === "offline") {
    sw.addEventListener("controllerchange", check);
    sw.addEventListener("message", event => {
      const message = event.data;
      if (event.source !== sw.controller || message?.type !== "quiz:status" || message.request !== request) return;
      setState(message.ready ? "ready" : "failed");
    });
    window.addEventListener("online", () => { if (app.state === "failed") start(); });
    window.addEventListener("pageshow", e => { if (e.persisted) check(); });
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && sw.controller) check();
    });
  }
  window.addEventListener("load", start, { once: true });
})();
