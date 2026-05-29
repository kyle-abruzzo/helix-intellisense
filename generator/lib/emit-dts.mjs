import { commentTs, deDash } from "./util.mjs";

const TS_RESERVED = new Set([
  "function", "default", "var", "let", "const", "class", "new", "delete",
  "in", "instanceof", "typeof", "void", "this", "super", "return", "import",
  "export", "extends", "implements", "interface", "enum", "package",
]);

function tsParam(name, idx) {
  let n = (name || `arg${idx + 1}`).replace(/[^A-Za-z0-9_]/g, "");
  if (!n) n = `arg${idx + 1}`;
  if (TS_RESERVED.has(n)) n = n + "_";
  return n;
}

function returnType(fn) {
  if (!fn.returns.length) return "void";
  return fn.returns.map((r) => r.ts || "any").join(" | ");
}

function emitMethod(out, fn, indent) {
  for (const c of commentTs(fn.description, indent)) out.push(c);
  let optionalSeen = false;
  const parts = fn.params.map((p, i) => {
    if (p.optional) optionalSeen = true;
    const opt = optionalSeen ? "?" : "";
    return `${tsParam(p.name, i)}${opt}: ${p.ts || "any"}`;
  });
  out.push(`${indent}${fn.name}(${parts.join(", ")}): ${returnType(fn)};`);
}

export function emitDts(model) {
  const out = [];
  out.push("export {};");
  out.push("");
  out.push("declare global {");

  for (const s of model.structs) {
    const fields = model.structFields[s.name] || [];
    for (const c of commentTs(s.description, "  ")) out.push(c);
    out.push(`  interface ${s.name} {`);
    for (const f of fields) out.push(`    ${f.name}: ${f.type};`);
    for (const c of s.constants) out.push(`    readonly ${c}: ${s.name};`);
    out.push(`  }`);
    const args = fields.length
      ? fields.map((f) => `${f.name.toLowerCase()}?: ${f.type}`).join(", ")
      : "...args: any[]";
    out.push(`  const ${s.name}: {`);
    out.push(`    (${args}): ${s.name};`);
    for (const c of s.constants) out.push(`    readonly ${c}: ${s.name};`);
    out.push(`  };`);
    out.push("");
  }

  for (const e of model.enums) {
    for (const c of commentTs(e.description, "  ")) out.push(c);
    out.push(`  const enum ${e.name} {`);
    e.members.forEach((m) => {
      if (m.desc) out.push(`    /** ${deDash(m.desc)} */`);
      out.push(`    ${m.name},`);
    });
    out.push(`  }`);
    out.push("");
  }

  for (const cls of model.classes) {
    for (const c of commentTs(cls.description, "  ")) out.push(c);
    const ext = cls.extends ? ` extends ${cls.extends}` : "";
    out.push(`  interface ${cls.name}${ext} {`);
    for (const fn of cls.functions) emitMethod(out, fn, "    ");
    out.push(`  }`);
    if (cls.kind === "static") {
      out.push(`  const ${cls.name}: ${cls.name};`);
    }
    out.push("");
  }

  for (const t of model.stubTypes) {
    out.push(`  interface ${t} {}`);
  }
  if (model.stubTypes.length) out.push("");

  for (const [from, to] of Object.entries(model.aliasMap)) {
    out.push(`  type ${from} = ${to};`);
  }
  if (Object.keys(model.aliasMap).length) out.push("");

  for (const fn of model.globals) {
    for (const c of commentTs(fn.description, "  ")) out.push(c);
    let optionalSeen = false;
    const parts = fn.params.map((p, i) => {
      if (p.optional) optionalSeen = true;
      const opt = optionalSeen ? "?" : "";
      return `${tsParam(p.name, i)}${opt}: ${p.ts || "any"}`;
    });
    out.push(`  function ${fn.name}(${parts.join(", ")}): ${returnType(fn)};`);
  }
  out.push("");

  if (model.dtsExtra) {
    out.push(model.dtsExtra.replace(/\n$/, ""));
    out.push("");
  }

  if (model.helix.length) {
    out.push("  namespace Helix {");
    for (const ns of model.helix) {
      for (const c of commentTs(ns.description, "    ")) out.push(c);
      out.push(`    namespace ${ns.namespace} {`);
      for (const m of ns.methods) {
        for (const c of commentTs(m.description, "      ")) out.push(c);
        const parts = m.params.map((p, i) => `${tsParam(p, i)}: any`);
        out.push(`      function ${m.name}(${parts.join(", ")}): any;`);
      }
      out.push(`    }`);
    }
    out.push("  }");
    out.push("");
  }

  out.push("}");
  out.push("");
  return out.join("\n");
}
