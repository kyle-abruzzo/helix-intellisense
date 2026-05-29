import {
  parseFrontmatter, stripComponents, extractAdmonitions, stripHtml, stripMd,
  parseType, linkToFileBase,
} from "./util.mjs";

function collectSections(body) {
  const lines = body.split(/\r?\n/);
  const sections = [];
  let cur = null;
  let inFence = false;
  for (const line of lines) {
    if (/^```/.test(line)) inFence = !inFence;
    const h = inFence ? null : line.match(/^(#{2,4})\s+(.*)$/);
    if (h) {
      if (cur) sections.push(cur);
      cur = { level: h[1].length, heading: h[2].trim(), lines: [] };
    } else if (cur) {
      cur.lines.push(line);
    }
  }
  if (cur) sections.push(cur);
  return sections;
}

function isMethodHeading(heading, lines) {
  const h = stripHtml(heading).trim();
  if (h.startsWith("`")) return true;
  if (/\(.*\)/.test(h)) return true;
  const bare = h.replace(/`/g, "").trim();
  if (/^[A-Za-z_]\w*$/.test(bare)) {
    const hasExample = lines.some((l) => /^```/.test(l));
    const hasBullet = lines.some((l) => /^\s*-\s+/.test(l));
    return hasExample || hasBullet;
  }
  return false;
}

function cleanCategory(text) {
  return stripMd(stripHtml(text)).replace(/[^\x00-\x7F]/g, "").trim();
}

function* iterateBlocks(body) {
  let cat = null;
  for (const sec of collectSections(body)) {
    if (sec.level === 2 || !isMethodHeading(sec.heading, sec.lines)) {
      cat = cleanCategory(sec.heading);
      continue;
    }
    yield { heading: sec.heading, category: cat, lines: sec.lines };
  }
}

function parseHeading(heading) {
  const rawHeading = stripHtml(heading).trim();
  const h = rawHeading.replace(/`/g, "").trim();
  const call = h.match(/^([A-Za-z_][\w.]*)\s*\((.*)\)\s*$/);
  if (call) {
    const full = call[1];
    const name = full.includes(".") ? full.split(".").pop() : full;
    const params = call[2].split(",").map((p) => p.trim()).filter(Boolean)
      .map((p) => ({ name: p.replace(/[^A-Za-z0-9_]/g, "") || "arg", lua: "any", ts: "any", optional: false, desc: "" }));
    return { name, inlineParams: params };
  }
  const name = (h.split(/\s+/)[0] || h).replace(/[^A-Za-z0-9_]/g, "");
  return { name, inlineParams: null };
}

function parseBullet(text, refs, targets) {
  const stripped = stripHtml(text).trim();
  const retm = stripped.match(/^returns?\b\s*:?\s*(.*)$/i);
  if (retm) {
    const t = parseType(retm[1]);
    mergeRefs(refs, targets, t);
    const descM = stripHtml(retm[1]).split(/\s+-\s+/).slice(1).join(" - ").trim();
    return { kind: "return", lua: t.lua, ts: t.ts, desc: descM };
  }
  let body = text.replace(/^\*\*([^*]+)\*\*/, "$1");
  let optional = false;
  if (/\(\s*optional\s*\)/i.test(body)) optional = true;
  if (/\(\s*default[^)]*\)/i.test(body)) optional = true;
  body = body.replace(/\(\s*optional\s*\)/gi, "").replace(/\(\s*default[^)]*\)/gi, "");

  let name = null, rest = body.trim();
  let m = rest.match(/^([A-Za-z_]\w*)\s*:\s*(.*)$/);
  if (m) { name = m[1]; rest = m[2]; }
  else {
    m = rest.match(/^([A-Za-z_]\w*)\s+([`\[].*)$/);
    if (m) { name = m[1]; rest = m[2]; }
  }
  const t = parseType(rest);
  mergeRefs(refs, targets, t);
  const desc = stripHtml(rest).split(/\s+-\s+/).slice(1).join(" - ").trim();
  if (t.optional) optional = true;
  return { kind: "param", name, lua: t.lua, ts: t.ts, optional, desc };
}

function mergeRefs(refs, targets, t) {
  for (const r of t.refs) refs.add(r);
  for (const [k, v] of t.targets) targets.set(k, v);
}

function parseFunctionBlock(block, refs, targets) {
  const { name, inlineParams } = parseHeading(block.heading);
  if (!name) return null;
  const descLines = [];
  const params = [];
  const returns = [];
  let inCode = false;
  let example = null;
  let exampleBuf = null;
  let sawBullet = false;

  for (const raw of block.lines) {
    const line = raw.replace(/\s+$/, "");
    if (/^```/.test(line)) {
      if (!inCode) { inCode = true; exampleBuf = exampleBuf ?? []; }
      else {
        inCode = false;
        if (exampleBuf && example == null) example = exampleBuf.join("\n");
        exampleBuf = null;
      }
      continue;
    }
    if (inCode) { if (exampleBuf) exampleBuf.push(line); continue; }

    const bullet = line.match(/^(\s*)-\s+(.*)$/);
    if (bullet) {
      if (bullet[1].length >= 4) continue;
      sawBullet = true;
      const parsed = parseBullet(bullet[2], refs, targets);
      if (parsed.kind === "return") returns.push(parsed);
      else params.push(parsed);
      continue;
    }
    if (/^\s*(-{3,}|\*{3,}|_{3,})\s*$/.test(line)) continue;
    if (!sawBullet && line.trim() && !/^#{1,6}\s/.test(line)) {
      descLines.push(line.trim());
    }
  }

  const finalParams = inlineParams && params.length === 0 ? inlineParams : params;
  let i = 0;
  for (const p of finalParams) if (!p.name) p.name = `arg${++i}`;

  if (example) {
    const callRe = new RegExp(`\\b${name}\\s*\\(\\s*(function\\b|\\([^)]*\\)\\s*=>|async\\b)`);
    const hasFn = finalParams.some((p) => /function|fun\s*\(/.test(p.lua || ""));
    if (callRe.test(example) && !hasFn) {
      finalParams.unshift({
        name: "callback",
        lua: "fun(...)",
        ts: "((...args: any[]) => any)",
        optional: false,
        desc: "Callback function.",
      });
    }
  }

  return {
    name,
    category: block.category || null,
    description: descLines.join(" ").trim(),
    params: finalParams,
    returns,
    example,
  };
}

export function parseClassFile(file, text) {
  const { data, body: rawBody } = parseFrontmatter(text);
  const noComp = stripComponents(rawBody);
  const { body, notes } = extractAdmonitions(noComp);

  const tags = Array.isArray(data.tags) ? data.tags : [];
  const isStatic = tags.some((t) => /static|utility/.test(t)) || /is_static/.test(rawBody);
  const name = (data.title || file).replace(/[^A-Za-z0-9_]/g, "");

  const refs = new Set();
  const targets = new Map();

  let ext = null;
  const inheritText = notes.map((n) => n.text).join("\n") + "\n" + body.slice(0, 600);
  const im = inheritText.match(/(?:inherits[\s\S]{0,40}?from|extends|is an?)\s+`?([A-Za-z_]\w*)`?/i);
  if (im && im[1].toLowerCase() !== name.toLowerCase()) {
    const link = inheritText.match(/\[([A-Za-z_]\w*)\]\(([^)]+)\)/);
    if (link) ext = link[1];
    else ext = im[1];
  }

  const functions = [];
  let hasConstructor = false;
  for (const block of iterateBlocks(body)) {
    if (/^constructor$/i.test(block.category || "") || /constructor/i.test(block.heading)) {
      hasConstructor = true;
    }
    const fn = parseFunctionBlock(block, refs, targets);
    if (fn && fn.name) functions.push(fn);
  }

  return {
    kind: isStatic ? "static" : "instance",
    name,
    file,
    extends: ext,
    description: stripHtml(stripMd(firstParagraph(body))),
    functions,
    hasConstructor,
    refs,
    targets,
  };
}

export function parseGlobalsFile(text) {
  const { body: rawBody } = parseFrontmatter(text);
  const noComp = stripComponents(rawBody);
  const { body } = extractAdmonitions(noComp);
  const refs = new Set();
  const targets = new Map();
  const functions = [];
  for (const block of iterateBlocks(body)) {
    const fn = parseFunctionBlock(block, refs, targets);
    if (fn && fn.name) { fn.global = true; functions.push(fn); }
  }
  return { functions, refs, targets };
}

export function parseStructsFile(text) {
  const { body: rawBody } = parseFrontmatter(text);
  const body = stripComponents(rawBody);
  const structs = [];
  const sections = splitH2(body);
  for (const s of sections) {
    const constants = [];
    const re = /\|\s*`[^`]*`\s*\|\s*\*\*`([A-Za-z_]\w*)\.([A-Za-z_]\w*)`\*\*\s*\|/g;
    let mm;
    while ((mm = re.exec(s.body))) constants.push(mm[2]);
    structs.push({
      name: s.title.replace(/[^A-Za-z0-9_]/g, ""),
      description: stripHtml(stripMd(firstParagraph(s.body))),
      constants,
    });
  }
  return structs;
}

export function parseEnumsFile(text) {
  const { body: rawBody } = parseFrontmatter(text);
  const body = stripComponents(rawBody);
  const enums = [];
  for (const s of splitH2(body)) {
    const members = [];
    const re = /\|\s*`([A-Za-z_]\w*)\.([A-Za-z_]\w*)`\s*\|\s*([^|]*)\|/g;
    let mm;
    while ((mm = re.exec(s.body))) {
      members.push({ name: mm[2], desc: stripHtml(mm[3]).trim() });
    }
    if (members.length) {
      enums.push({
        name: s.title.replace(/[^A-Za-z0-9_]/g, ""),
        description: stripHtml(stripMd(firstParagraph(s.body))),
        members,
      });
    }
  }
  return enums;
}

export function parseHelixJsFile(file, text) {
  const { data, body: rawBody } = parseFrontmatter(text);
  const body = stripComponents(rawBody);
  const title = (data.title || file).replace(/^Helix\./, "");
  const ns = title.replace(/[^A-Za-z0-9_]/g, "");
  const methods = [];
  for (const block of iterateBlocks(body)) {
    const h = stripHtml(block.heading).replace(/`/g, "").trim();
    const m = h.match(/^([A-Za-z_]\w*)\s*\(([^)]*)\)/);
    if (!m) continue;
    const params = m[2].split(",").map((p) => p.trim()).filter(Boolean)
      .map((p) => p.replace(/[^A-Za-z0-9_]/g, "")).filter(Boolean);
    const descLines = [];
    for (const line of block.lines) {
      if (/^```/.test(line)) break;
      if (line.trim()) descLines.push(line.trim());
    }
    methods.push({ name: m[1], params, description: descLines.join(" ").trim() });
  }
  return { namespace: ns, description: stripHtml(stripMd(firstParagraph(body))), methods };
}

function splitH2(body) {
  const out = [];
  const lines = body.split(/\r?\n/);
  let cur = null;
  for (const line of lines) {
    const h2 = line.match(/^##\s+(.*)$/);
    if (h2) {
      if (cur) out.push(cur);
      cur = { title: stripHtml(stripMd(h2[1])).trim(), body: "" };
    } else if (cur) cur.body += line + "\n";
  }
  if (cur) out.push(cur);
  return out;
}

function firstParagraph(body) {
  const lines = body.split(/\r?\n/);
  const out = [];
  for (const l of lines) {
    if (/^#{1,6}\s/.test(l)) { if (out.length) break; else continue; }
    if (/^```/.test(l)) { if (out.length) break; else continue; }
    if (/^\s*[-|]/.test(l)) { if (out.length) break; else continue; }
    if (!l.trim()) { if (out.length) break; else continue; }
    out.push(l.trim());
  }
  return out.join(" ");
}

export { linkToFileBase };
