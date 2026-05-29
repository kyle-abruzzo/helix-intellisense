export function deDash(s) {
  return String(s == null ? "" : s).replace(/[‒–—―]/g, "-");
}

export function stripHtml(s) {
  return s
    .replace(/<\/?(span|mark|code|b|strong|em|i|sup|sub)\b[^>]*>/gi, "")
    .replace(/<br\s*\/?>/gi, " ")
    .trim();
}

export function stripMd(s) {
  return s
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .trim();
}

export function parseFrontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) return { data: {}, body: text };
  const data = {};
  for (const line of m[1].split(/\r?\n/)) {
    const mm = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!mm) continue;
    let v = mm[2].trim();
    if (v.startsWith("[") && v.endsWith("]")) {
      v = v.slice(1, -1).split(",").map((x) => x.trim()).filter(Boolean);
    } else {
      v = v.replace(/^['"]|['"]$/g, "");
    }
    data[mm[1]] = v;
  }
  return { data, body: m[2] };
}

export function stripComponents(body) {
  return body.replace(/<\/?[A-Z][A-Za-z0-9]*Declaration\b[^>]*>/g, "");
}

export function extractAdmonitions(body) {
  const notes = [];
  const cleaned = body.replace(
    /^\/\/\/\s*(\w+)[^\n]*\n([\s\S]*?)^\/\/\/\s*$/gm,
    (_all, kind, content) => {
      notes.push({ kind, text: content.trim() });
      return "";
    }
  );
  return { body: cleaned, notes };
}

const LUA_PRIM = {
  number: "number", integer: "integer", int: "integer", float: "number",
  double: "number", string: "string", boolean: "boolean", bool: "boolean",
  nil: "nil", null: "nil", void: "nil", any: "any", table: "table",
  function: "function", userdata: "userdata", thread: "thread",
};

const TS_PRIM = {
  number: "number", integer: "number", int: "number", float: "number",
  double: "number", string: "string", boolean: "boolean", bool: "boolean",
  nil: "null", null: "null", void: "void", any: "any",
  table: "Record<string, any>", function: "((...args: any[]) => any)",
  userdata: "any", thread: "any",
};

function mapToken(tokenRaw, refs) {
  let token = tokenRaw.trim();
  if (!token) return null;

  const tmap = token.match(/^table\s*<\s*(.+?)\s*,\s*(.+?)\s*>$/i);
  if (tmap) {
    const k = mapToken(tmap[1], refs);
    const v = mapToken(tmap[2], refs);
    return {
      lua: `table<${k.lua}, ${v.lua}>`,
      ts: `Record<${tsKeyType(k.ts)}, ${v.ts}>`,
    };
  }

  const key = token.toLowerCase();
  if (LUA_PRIM[key]) return { lua: LUA_PRIM[key], ts: TS_PRIM[key] };

  if (/\s/.test(token) || /^[0-9.]/.test(token)) return { lua: "any", ts: "any" };

  const clean = token.replace(/[^A-Za-z0-9_]/g, "");
  if (!/^[A-Za-z_]\w*$/.test(clean)) return { lua: "any", ts: "any" };
  if (/^[a-z]/.test(clean)) return { lua: "any", ts: "any" };
  refs.add(clean);
  return { lua: clean, ts: clean };
}

function tsKeyType(t) {
  return t === "string" || t === "number" ? t : "string";
}

export function parseType(rawIn) {
  const refs = new Set();
  const targets = new Map();
  let raw = (rawIn || "").trim();
  if (!raw) return { lua: "any", ts: "any", refs, optional: false, targets };

  raw = raw.replace(/\[([A-Za-z_][A-Za-z0-9_]*(?:\[\])?)\]\(([^)]+)\)/g, (_m, text, target) => {
    const nm = text.replace(/\[\]$/, "");
    if (nm) targets.set(nm, target);
    return text;
  });
  raw = stripHtml(raw).replace(/`/g, "").trim();
  raw = raw.split(/\s+-\s+/)[0].trim();
  if (!raw) return { lua: "any", ts: "any", refs, optional: false, targets };

  let optional = false;
  const luaParts = [];
  const tsParts = [];
  for (let part of raw.split("|")) {
    part = part.trim();
    if (!part) continue;
    let isArray = false;
    if (part.endsWith("[]")) {
      isArray = true;
      part = part.slice(0, -2).trim();
    }
    const mapped = mapToken(part, refs);
    if (!mapped) continue;
    if (mapped.lua === "nil") {
      optional = true;
      luaParts.push("nil");
      tsParts.push("null");
      continue;
    }
    luaParts.push(isArray ? `${mapped.lua}[]` : mapped.lua);
    tsParts.push(isArray ? `${mapped.ts}[]` : mapped.ts);
  }
  return {
    lua: luaParts.length ? luaParts.join("|") : "any",
    ts: tsParts.length ? tsParts.join(" | ") : "any",
    refs,
    optional,
    targets,
  };
}

export function classNameFromFile(file, fallback) {
  return fallback || file;
}

export function linkToFileBase(link) {
  const m = link.match(/([A-Za-z0-9_-]+)(?:\.md)?\/?$/);
  return m ? m[1] : null;
}

export function commentLua(text) {
  if (!text) return [];
  return deDash(text)
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => `---${l}`);
}

export function commentTs(text, indent = "  ") {
  if (!text) return [];
  const lines = deDash(text).split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (!lines.length) return [];
  return [
    `${indent}/**`,
    ...lines.map((l) => `${indent} * ${l.replace(/\*\//g, "* /")}`),
    `${indent} */`,
  ];
}

export function safeIdent(name) {
  return /^[A-Za-z_][A-Za-z0-9_]*$/.test(name) ? name : `["${name}"]`;
}
