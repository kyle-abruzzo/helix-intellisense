import { commentLua, deDash } from "./util.mjs";

const LUA_RESERVED = new Set([
  "and", "break", "do", "else", "elseif", "end", "false", "for", "function",
  "goto", "if", "in", "local", "nil", "not", "or", "repeat", "return", "then",
  "true", "until", "while",
]);

function paramIdent(name, idx) {
  let n = (name || `arg${idx + 1}`).replace(/[^A-Za-z0-9_]/g, "");
  if (!n) n = `arg${idx + 1}`;
  if (LUA_RESERVED.has(n)) n = n + "_";
  return n;
}

function emitFunction(out, owner, sep, fn) {
  for (const c of commentLua(fn.description)) out.push(c);
  const idents = fn.params.map((p, i) => paramIdent(p.name, i));
  fn.params.forEach((p, i) => {
    const opt = p.optional ? "?" : "";
    const desc = p.desc ? ` ${deDash(p.desc)}` : "";
    out.push(`---@param ${idents[i]}${opt} ${p.lua || "any"}${desc}`);
  });
  for (const r of fn.returns) {
    const desc = r.desc ? ` ${deDash(r.desc)}` : "";
    out.push(`---@return ${r.lua || "any"}${desc}`);
  }
  const sig = idents.join(", ");
  if (owner) out.push(`function ${owner}${sep}${fn.name}(${sig}) end`);
  else out.push(`function ${fn.name}(${sig}) end`);
  out.push("");
}

export function emitClasses(classes) {
  const out = ["---@meta", ""];
  for (const cls of classes) {
    for (const c of commentLua(cls.description)) out.push(c);
    const ext = cls.extends ? ` : ${cls.extends}` : "";
    out.push(`---@class ${cls.name}${ext}`);
    out.push(`${cls.name} = {}`);
    out.push("");
    const sep = cls.kind === "static" ? "." : ":";
    for (const fn of cls.functions) emitFunction(out, cls.name, sep, fn);
  }
  return out.join("\n");
}

export function emitGlobals(functions) {
  const out = ["---@meta", ""];
  for (const fn of functions) emitFunction(out, null, "", fn);
  return out.join("\n");
}

export function emitStructs(structs, fieldOverlay) {
  const out = ["---@meta", ""];
  for (const s of structs) {
    for (const c of commentLua(s.description)) out.push(c);
    out.push(`---@class ${s.name}`);
    const fields = fieldOverlay[s.name] || [];
    for (const f of fields) out.push(`---@field ${f.name} ${f.type}`);
    for (const c of s.constants) out.push(`---@field ${c} ${s.name}`);
    if (fields.length) {
      const args = fields.map((f) => `${f.name.toLowerCase()}?: ${f.type}`).join(", ");
      out.push(`---@overload fun(${args}): ${s.name}`);
    } else {
      out.push(`---@overload fun(...): ${s.name}`);
    }
    out.push(`${s.name} = {}`);
    out.push("");
  }
  return out.join("\n");
}

export function emitEnums(enums) {
  const out = ["---@meta", ""];
  for (const e of enums) {
    for (const c of commentLua(e.description)) out.push(c);
    out.push(`---@class ${e.name}`);
    for (const m of e.members) {
      const desc = m.desc ? ` ${deDash(m.desc)}` : "";
      out.push(`---@field ${m.name} integer${desc}`);
    }
    out.push(`${e.name} = {}`);
    out.push("");
  }
  return out.join("\n");
}

export function emitAliasesAndStubs(aliasMap, stubTypes) {
  const out = ["---@meta", ""];
  for (const [from, to] of Object.entries(aliasMap)) {
    out.push(`---@alias ${from} ${to}`);
  }
  out.push("");
  for (const t of stubTypes) {
    out.push(`---@class ${t}`);
    out.push(`${t} = {}`);
    out.push("");
  }
  return out.join("\n");
}
