import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the finished TwinBid experience", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  assert.match(html, /TwinBid/);
  assert.match(html, /Media buying/);
  assert.match(html, /signal speed/);
  assert.match(html, /1M\+/);
  assert.match(html, /2B/);
  assert.match(html, /web and in-app traffic/);
  assert.match(html, /CPC/);
  assert.match(html, /CPM/);
  assert.match(html, /Popunder/);
  assert.match(html, /Native/);
  assert.match(html, /Banner/);
  assert.match(html, /In-page Push/);
  assert.match(html, /\?theme=carbon/);
  assert.match(html, /Skip to content/);
  assert.match(html, /application\/ld\+json/);
  assert.doesNotMatch(html, /codex-preview|Building your site|react-loading-skeleton/i);
});

test("ships mobile, motion, and safe-area protections", async () => {
  const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");
  const motion = await readFile(new URL("../app/components/MotionDirector.tsx", import.meta.url), "utf8");
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /env\(safe-area-inset-top\)/);
  assert.match(css, /env\(safe-area-inset-bottom\)/);
  assert.match(css, /100svh/);
  assert.match(css, /@media \(max-width: 22rem\)/);
  assert.match(css, /mask-image/);
  assert.match(css, /data-theme="carbon"/);
  assert.doesNotMatch(css, /data-theme="signal"/);
  assert.match(motion, /ScrollTrigger/);
  assert.match(motion, /prefers-reduced-motion/);
  assert.doesNotMatch(css, /transition:\s*all/);
});
