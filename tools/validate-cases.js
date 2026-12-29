// Checks every case file has the shape the game needs.
const fs = require("fs"); global.window = {};
eval(fs.readFileSync(process.argv[2], "utf8"));
const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
let bad = 0; const ids = new Set();
window.YC_CASES.forEach((c, n) => {
  const err = (m) => { bad++; console.log("Day " + (n + 1) + " " + (c && c.id) + ": " + m); };
  if (!c) return err("missing");
  if (ids.has(c.id)) err("duplicate id"); ids.add(c.id);
  ["id", "codename", "brief", "story", "ending"].forEach((k) => { if (!c[k]) err("no " + k); });
  if (!c.stake || !c.stake.start || !c.stake.headline.includes("{v}")) err("bad stake");
  if (!c.steps || c.steps.length !== 5) err("needs 5 steps");
  let real = 0;
  (c.steps || []).forEach((s, i) => {
    if (!s.when || !s.setup || !s.truth) err("step " + (i + 1) + " missing text");
    const o = s.opts || []; if (o.length !== 3 || o.map((x) => x.id).join("") !== "abc") err("step " + (i + 1) + " options must be a,b,c");
    o.forEach((x) => { if (!x.t || !x.s || !x.r || typeof x.cost !== "number" || x.cost < 0) err("step " + (i + 1) + " option " + x.id + " incomplete"); });
    real += (o[0] || {}).cost || 0;
  });
  if (real > c.stake.start) err("history's losses exceed the stake");
  if (!c.identify || c.identify.options.length !== 4 || c.identify.clues.length !== 2) err("identify needs 4 options + 2 clues");
  if (!c.bonus || !c.bonus.answer || !c.bonus.accept.map(norm).includes(norm(c.bonus.answer))) err("bonus answer must be in accept list");
  console.log("Day " + (n + 1) + ": " + c.id + " · history ends at " + (c.stake.start - real) + "/" + c.stake.start + " " + c.stake.unit);
});
console.log(bad ? bad + " problem(s)" : "All " + window.YC_CASES.length + " cases valid");
process.exit(bad ? 1 : 0);
