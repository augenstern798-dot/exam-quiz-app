// Exercise the real worker with a controlled network and isolated CacheStorage.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { Script } = require("node:vm");

const read = file => readFileSync(join(__dirname, "..", file), "utf8");
const scope = "https://local.test/exam-quiz-app/";
const url = path => new URL(path, scope).href;
const worker = new Script(read("sw.js"), { filename: "sw.js" });

function setup() {
  const handlers = {};
  const files = new Map();
  const removed = [];
  const net = { up: true, status: 200, downloads: [] };
  const cache = {
    async addAll(requests) {
      if (!net.up) throw new Error("offline");
      for (const req of requests) {
        net.downloads.push(req.url);
        const file = req.url.slice(scope.length) || "index.html";
        files.set(req.url, new Response(read(file)));
      }
    },
    async match(key) { return files.get(key)?.clone(); },
    async put(key, response) { files.set(key, response); }
  };
  const self = {
    registration: { scope }, navigator: { onLine: true },
    addEventListener(name, handler) { handlers[name] = handler; },
    clients: { claim() {} }, skipWaiting() { net.activated = true; }
  };
  worker.runInNewContext({
    self, URL, Request, Response, AbortController, setTimeout, clearTimeout,
    caches: {
      async open(name) { net.name = name; return cache; },
      async keys() { return ["other-site", "exam-quiz-pwa-v12.1", net.name]; },
      async delete(key) { removed.push(key); }
    },
    async fetch(req) {
      net.downloads.push(req.url);
      if (!net.up) throw new Error("offline");
      return new Response("online version", { status: net.status });
    }
  });
  function dispatch(type, data = {}) {
    let result;
    const save = promise => { result = promise; };
    handlers[type]({ waitUntil: save, respondWith: save, ...data });
    return result;
  }
  return {
    net, files, removed, navigator: self.navigator, dispatch,
    get: path => dispatch("fetch", { request: new Request(url(path)) }),
    async check() {
      let reply;
      await dispatch("message", {
        data: { type: "quiz:check", request: 7 },
        source: { postMessage(message) { reply = message; } }
      });
      assert.equal(reply.type, "quiz:status");
      assert.equal(reply.request, 7);
      return reply.ready;
    }
  };
}

test("Home Screen launch, linked resources, icons and every question bank are cached in the Pages subdirectory", async () => {
  const app = setup();
  await app.dispatch("install");
  assert.equal(app.net.activated, true);
  await app.dispatch("activate");
  assert.deepEqual(app.removed, ["exam-quiz-pwa-v12.1"]);
  const manifest = JSON.parse(read("manifest.json"));
  assert.equal(manifest.display, "standalone");
  assert.equal(url(manifest.scope), scope);
  const resources = [...read("index.html").matchAll(/(?:src|href)="([^"]+)"/g)].map(m => m[1]);
  for (const file of ["./", manifest.start_url, ...manifest.icons.map(i => i.src), ...resources]) {
    assert.ok(app.files.has(url(file.split(/[?#]/)[0])), file);
  }
  assert.equal(await app.check(), true);
});

test("An interrupted install never activates, and retries only download missing data after cache loss", async () => {
  const app = setup();
  app.net.up = false;
  await assert.rejects(app.dispatch("install"), /offline/);
  assert.ok(!app.net.activated);
  app.net.up = true;
  await app.dispatch("install");
  app.files.delete(url("bdg.js"));
  app.net.downloads.length = 0;
  app.net.up = false;
  assert.equal(await app.check(), false);
  app.net.up = true;
  assert.equal(await app.check(), true);
  assert.deepEqual(app.net.downloads, [url("bdg.js")]);
});

test("Offline and failed requests use saved content, successful updates persist and unrelated requests pass through", async () => {
  const app = setup();
  await app.dispatch("install");
  app.net.downloads.length = 0;
  app.navigator.onLine = false;
  assert.equal(await (await app.get("index.html?from=home")).text(), read("index.html"));
  assert.equal(await (await app.get("app.js?v=13")).text(), read("app.js"));
  assert.equal(app.net.downloads.length, 0);
  app.navigator.onLine = true;
  app.net.up = false;
  assert.equal(await (await app.get("courses.js")).text(), read("courses.js"));
  app.net.up = true;
  app.net.status = 503;
  assert.equal(await (await app.get("courses.js")).text(), read("courses.js"));
  app.net.status = 200;
  await app.get("courses.js?v=next");
  app.net.up = false;
  assert.equal(await (await app.get("courses.js")).text(), "online version");
  assert.equal(app.get("../another-app/index.html"), undefined);
  assert.equal(app.get("https://other.test/exam-quiz-app/app.js"), undefined);
  assert.equal(app.dispatch("fetch", { request: new Request(url("app.js"), { method: "POST" }) }), undefined);
});
