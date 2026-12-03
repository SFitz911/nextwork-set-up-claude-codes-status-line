#!/usr/bin/env node
// Claude Code status line: reads the session JSON Claude Code pipes to stdin and prints one line.
// Shows: model | folder | git branch | context used (color-coded) | session cost.
const { execSync } = require("node:child_process");
const path = require("node:path");

const C = { reset: "\x1b[0m", dim: "\x1b[2m", green: "\x1b[32m", yellow: "\x1b[33m", red: "\x1b[31m", cyan: "\x1b[36m" };

function contextPercent(d) {
  const cw = d.context_window || {};
  if (typeof cw.used_percentage === "number") return cw.used_percentage;
  const u = cw.current_usage;
  if (u && cw.context_window_size) {
    const used = (u.input_tokens || 0) + (u.cache_creation_input_tokens || 0) + (u.cache_read_input_tokens || 0);
    return (100 * used) / cw.context_window_size;
  }
  return null;
}

// Secret mission: color-coded context warnings.
function colorFor(pct) { return pct >= 80 ? C.red : pct >= 50 ? C.yellow : C.green; }

function render(d, opts = {}) {
  const color = opts.color !== false;
  const paint = (c, s) => (color ? c + s + C.reset : s);
  const parts = [];
  parts.push(paint(C.cyan, (d.model && d.model.display_name) || "?"));
  const dir = (d.workspace && d.workspace.current_dir) || d.cwd || process.cwd();
  parts.push(path.basename(dir));
  if (opts.branch !== undefined) { if (opts.branch) parts.push(`⎇ ${opts.branch}`); }
  else {
    try { const b = execSync("git branch --show-current", { cwd: dir, stdio: ["ignore", "pipe", "ignore"] }).toString().trim(); if (b) parts.push(`⎇ ${b}`); } catch {}
  }
  const pct = contextPercent(d);
  if (pct !== null) parts.push(paint(colorFor(pct), `ctx ${Math.round(pct)}%${pct >= 80 ? " ⚠ consider /compact" : ""}`));
  const cost = d.cost && d.cost.total_cost_usd;
  if (typeof cost === "number") parts.push(paint(C.dim, `$${cost.toFixed(2)}`));
  return parts.join(" │ ");
}

module.exports = { render, contextPercent, colorFor };
if (require.main === module) {
  let raw = "";
  process.stdin.on("data", (c) => (raw += c));
  process.stdin.on("end", () => { let d = {}; try { d = JSON.parse(raw || "{}"); } catch {} process.stdout.write(render(d) + "\n"); });
}
