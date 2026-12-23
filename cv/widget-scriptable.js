// Faseela · Computer Vision Journey widget for the Scriptable app (iPhone).
// Tap the widget: a menu opens to mark the next lesson done, undo, or open the slides.
// Progress is saved in iCloud Drive > Scriptable > cv-journey.json

const SITE = "https://ghaladev.github.io/cv/";
const STAGES = [
  ["0", "Image foundations", "2026-12-30", 3, [["0.1", "Reading and showing images"], ["0.2", "Basic image manipulation"], ["0.3", "Annotation and enhancement"], ["0.4", "Color spaces and masks"], ["0.5", "Camera and video writing"], ["0.6", "Filters and edge detection"], ["0.7", "Features and the CV tour"], ["0.8", "Project: invisibility cloak"]]],
  ["1", "Deep learning for vision", "2027-01-20", 4, [["1.1", "Image classification"], ["1.2", "Loss and optimization"], ["1.3", "Backprop and neural nets"], ["1.4", "Convolutional networks"], ["1.5", "Training neural networks"], ["1.6", "CNN architectures"], ["1.7", "Project: camera fingerprint"]]],
  ["2", "Detection and tracking", "2027-02-17", 5, [["2.1", "Detection and YOLO"], ["2.2", "Search and rescue data"], ["2.3", "Train and evaluate Mersad"], ["2.4", "Tracking with stable IDs"], ["2.5", "Project: hack your model"]]],
  ["3", "Video understanding", "2027-03-24", 3, [["3.1", "Background subtraction"], ["3.2", "Optical flow"], ["3.3", "Loitering in a zone"], ["3.4", "Abandoned object"], ["3.5", "Project: suspicious behavior"]]],
  ["4", "Image and video forensics", "2027-04-14", 4, [["4.1", "Compression and metadata"], ["4.2", "Copy-move detection"], ["4.3", "AI-generated images"], ["4.4", "Deepfake video"], ["4.5", "Project: Athar forensic lab"]]],
  ["★", "Capstone: Evidence", "2027-05-12", 3, [["5.1", "System design"], ["5.2", "Connecting the modules"], ["5.3", "Report and launch"]]],
];
const DECKS = { "0.1": "0-1", "0.2": "0-1", "0.3": "0-1", "0.4": "0-2", "0.5": "0-2", "0.6": "0-2", "0.7": "0-3", "0.8": "0-3" };

const ORANGE = new Color("#7FB069"), CYAN = new Color("#A8D08D"), AMBER = new Color("#E3B35C"), INK = new Color("#E8EFE6"), GRAY = new Color("#E8EFE6", 0.66), GROUND = new Color("#0A120E"), TRACK = new Color("#E8EFE6", 0.14);
const LEVEL = n => { const f = n / TOTAL; return f >= 0.85 ? "Tree" : f >= 0.5 ? "Sapling" : f >= 0.2 ? "Faseela" : "Seed"; };
const DAY = 86400000;
const dayNum = d => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY);
const dayOfIso = s => Math.floor(Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)) / DAY);
const ALL = STAGES.flatMap(([num, name, from, weeks, ls], s) => ls.map(([id, title], i) => ({ id, title, s, num, name, due: dayOfIso(from) + Math.floor(i * weeks * 7 / ls.length) })));
const TOTAL = ALL.length;

// storage
const fm = (() => { try { return FileManager.iCloud(); } catch (e) { return FileManager.local(); } })();
const PATH = fm.joinPath(fm.documentsDirectory(), "cv-journey.json");
async function load() { try { if (fm.fileExists(PATH)) { if (fm.isFileStoredIniCloud && fm.isFileStoredIniCloud(PATH)) await fm.downloadFileFromiCloud(PATH); return JSON.parse(fm.readString(PATH)); } } catch (e) {} return { n: 0, log: {} }; }
function save(s) { fm.writeString(PATH, JSON.stringify(s)); }

function plan(n) {
  const today = dayNum(new Date());
  if (today < ALL[0].due && n === 0) { const d = new Date(ALL[0].due * DAY); return { word: "Starts " + d.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" }), color: CYAN }; }
  if (n >= TOTAL) return { word: "Journey complete", color: CYAN };
  const gap = ALL.filter(l => l.due <= today).length - n, w = k => k === 1 ? "1 lesson" : k + " lessons";
  if (gap > 0) return { word: w(gap) + " behind", color: AMBER };
  if (gap < 0) return { word: w(-gap) + " ahead", color: CYAN };
  return { word: "On plan", color: CYAN };
}
const pct = n => (n <= 0 ? 0 : n >= TOTAL ? 100 : Math.max(1, Math.min(99, Math.round(n / TOTAL * 100))));

function bar(n, w, h) {
  const c = new DrawContext(); c.size = new Size(w, h); c.opaque = false; c.respectScreenScale = true;
  const p = new Path(); p.addRoundedRect(new Rect(0, 0, w, h), h / 2, h / 2); c.addPath(p); c.setFillColor(TRACK); c.fillPath();
  if (n > 0) { const f = new Path(); f.addRoundedRect(new Rect(0, 0, Math.max(h, w * n / TOTAL), h), h / 2, h / 2); c.addPath(f); c.setFillColor(ORANGE); c.fillPath(); }
  return c.getImage();
}
const txt = (st, s, size, weight, color, lines = 1) => { const t = st.addText(s); t.font = weight === "bold" ? Font.boldSystemFont(size) : weight === "semi" ? Font.semiboldSystemFont(size) : Font.systemFont(size); t.textColor = color; t.lineLimit = lines; t.minimumScaleFactor = 0.8; return t; };

async function widgetFor(family, s) {
  const n = Math.min(s.n || 0, TOTAL), l = ALL[n], cur = l || ALL[TOTAL - 1], p = plan(n), w = new ListWidget();
  w.url = "scriptable:///run/" + encodeURIComponent(Script.name());
  w.refreshAfterDate = new Date(Date.now() + 6 * 3600 * 1000);
  if (family === "accessoryInline") { txt(w, l ? "CV lesson " + l.id + " · " + pct(n) + "%" : "CV journey complete", 12, "semi", Color.white()); return w; }
  if (family === "accessoryCircular") { w.addAccessoryWidgetBackground = true; const st = w.addStack(); st.layoutVertically(); st.centerAlignContent(); txt(st, pct(n) + "%", 16, "bold", Color.white()).centerAlignText(); txt(st, "CV", 10, "semi", Color.white()).centerAlignText(); return w; }
  if (family === "accessoryRectangular") { txt(w, l ? "Next lesson · " + l.id : "CV journey", 13, "semi", Color.white()); txt(w, l ? l.title : "Complete", 13, "", Color.white()); txt(w, pct(n) + "% · " + p.word, 12, "", new Color("#FFFFFF", 0.7)); return w; }
  w.backgroundGradient = (() => { const g = new LinearGradient(); g.colors = [new Color("#13241B"), GROUND]; g.locations = [0, 1]; return g; })(); w.setPadding(16, 16, 16, 16);
  const big = family === "large", wide = family !== "small";
  const head = w.addStack(); head.centerAlignContent();
  txt(head, "🌱 " + (wide ? "Faseela · Stage " + cur.num : "Stage " + cur.num), 13, "semi", GRAY); head.addSpacer(); txt(head, pct(n) + "%", wide ? 22 : 15, "bold", ORANGE);
  w.addSpacer(big ? 12 : 8);
  const img = w.addImage(bar(n, family === "small" ? 130 : 310, 8)); img.imageSize = new Size(family === "small" ? 130 : 310, 8);
  w.addSpacer(big ? 14 : 8);
  txt(w, l ? "NEXT LESSON · " + l.id : "ALL LESSONS DONE", 11, "semi", ORANGE);
  w.addSpacer(3);
  txt(w, l ? l.title : "Evidence is ready to show", big ? 22 : family === "small" ? 15 : 17, "bold", INK, 2);
  w.addSpacer();
  if (big) {
    txt(w, "Up next", 12, "semi", GRAY); w.addSpacer(6);
    ALL.slice(n + 1, n + 4).forEach(x => { const r = w.addStack(); r.centerAlignContent(); txt(r, x.id, 13, "semi", GRAY).font = Font.semiboldMonospacedSystemFont(13); r.addSpacer(10); txt(r, x.title, 14, "", INK); r.addSpacer(); txt(r, new Date(x.due * DAY).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" }), 12, "", GRAY); w.addSpacer(6); });
    w.addSpacer();
  }
  const foot = w.addStack(); foot.centerAlignContent();
  txt(foot, p.word, 12, "semi", p.color); foot.addSpacer(); if (family !== "small") { txt(foot, "Level · " + LEVEL(n), 12, "semi", GRAY); foot.addSpacer(8); }
  if (wide) txt(foot, n + " of " + TOTAL + " lessons", 12, "", GRAY);
  return w;
}

async function menu(s) {
  const n = Math.min(s.n || 0, TOTAL), l = ALL[n], a = new Alert();
  a.title = l ? "Next lesson " + l.id : "Journey complete";
  a.message = l ? l.title + "\n" + pct(n) + "% of the journey · " + plan(n).word : "All 33 lessons are done";
  const acts = [];
  if (l) { a.addAction("✓ Lesson done"); acts.push("done"); }
  if (n > 0) { a.addAction("Undo last lesson"); acts.push("undo"); }
  if (l && DECKS[l.id]) { a.addAction("Open the slides"); acts.push("slides"); }
  a.addAction("Open the roadmap"); acts.push("site");
  a.addCancelAction("Close");
  const i = await a.presentSheet(); if (i < 0) return;
  const act = acts[i], today = String(dayNum(new Date()));
  if (act === "done") { s.n = n + 1; s.log = s.log || {}; s.log[today] = (s.log[today] || 0) + 1; save(s); }
  if (act === "undo") { s.n = n - 1; if (s.log && s.log[today]) s.log[today]--; save(s); }
  if (act === "slides") Safari.open(SITE + "slides/" + DECKS[l.id] + ".html");
  if (act === "site") Safari.open(SITE);
}

const state = await load();
if (config.runsInWidget) {
  Script.setWidget(await widgetFor(config.widgetFamily, state));
} else {
  await menu(state);
  const preview = await widgetFor("medium", state);
  await preview.presentMedium();
}
Script.complete();
