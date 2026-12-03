const assert = require("node:assert/strict");
const { test } = require("node:test");
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const { render, contextPercent } = require("../statusline.js");

const fx = (n) => JSON.parse(fs.readFileSync(`${__dirname}/fixtures/${n}.json`, "utf8"));

test("low context is green, shows model, folder, cost", () => {
  const out = render(fx("low"), { branch: "main" });
  assert.match(out, /Opus/); assert.match(out, /my-app/); assert.match(out, /⎇ main/);
  assert.ok(out.includes("\x1b[32mctx 12%")); assert.match(out, /\$0\.42/);
});
test("medium context is yellow", () => { assert.ok(render(fx("mid"), { branch: "" }).includes("\x1b[33mctx 62%")); });
test("high context is red with a warning", () => {
  const out = render(fx("high"), { branch: "" });
  assert.ok(out.includes("\x1b[31mctx 91% ⚠ consider /compact"));
});
test("percent computed from token usage when used_percentage is absent", () => {
  assert.equal(Math.round(contextPercent(fx("tokens"))), 45);
});
test("works as a stdin command and survives junk input", () => {
  const out = execFileSync("node", [`${__dirname}/../statusline.js`], { input: "not json" }).toString();
  assert.match(out, /\?/);
});
