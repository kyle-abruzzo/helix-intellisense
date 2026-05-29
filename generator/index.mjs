#!/usr/bin/env node
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname, basename } from "node:path";
import { fileURLToPath } from "node:url";
import {
  parseClassFile, parseGlobalsFile, parseStructsFile, parseEnumsFile,
  parseHelixJsFile, linkToFileBase,
} from "./lib/parse.mjs";
import {
  emitClasses, emitGlobals, emitStructs, emitEnums, emitAliasesAndStubs,
} from "./lib/emit-lua.mjs";
import { emitDts } from "./lib/emit-dts.mjs";
import { deDash } from "./lib/util.mjs";
import { STRUCT_FIELDS, UE_ALIASES } from "./overlay/overlay.mjs";
import { RUNTIME_LUA, RUNTIME_DTS } from "./overlay/runtime.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

function arg(flag, def) {
  const i = process.argv.indexOf(flag);
  return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : def;
}

const docsPath = arg("--docs", join(root, "..", "assets", "helix-documentation-development", "docs"));
const apiDir = join(docsPath, "api", "apiImport");
const classesDir = join(apiDir, "classes");
const globalsDir = join(apiDir, "global-variables");
const helixJsDir = join(docsPath, "helixjs", "api");

if (!existsSync(classesDir)) {
  console.error(`[helix-gen] Could not find API docs at: ${classesDir}`);
  console.error(`Pass the docs path with: node generator/index.mjs --docs <path-to>/docs`);
  process.exit(1);
}

const read = (p) => readFileSync(p, "utf8");
const mdFiles = (dir) =>
  existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(".md")) : [];

console.log(`[helix-gen] Reading docs from ${docsPath}`);

const classes = [];
const refs = new Set();
const targets = new Map();
const fileToClass = new Map();

for (const f of mdFiles(classesDir)) {
  const cls = parseClassFile(basename(f, ".md"), read(join(classesDir, f)));
  classes.push(cls);
  fileToClass.set(basename(f, ".md"), cls.name);
  for (const r of cls.refs) refs.add(r);
  for (const [k, v] of cls.targets) targets.set(k, v);
}

let globals = [];
let structs = [];
let enums = [];
if (existsSync(join(globalsDir, "functions.md"))) {
  const g = parseGlobalsFile(read(join(globalsDir, "functions.md")));
  globals = g.functions;
  for (const r of g.refs) refs.add(r);
  for (const [k, v] of g.targets) targets.set(k, v);
}

const utilClasses = [];
for (const f of mdFiles(globalsDir)) {
  if (["functions.md", "structs.md", "enums.md"].includes(f)) continue;
  const cls = parseClassFile(basename(f, ".md"), read(join(globalsDir, f)));
  cls.kind = "static";
  utilClasses.push(cls);
  fileToClass.set(basename(f, ".md"), cls.name);
  for (const r of cls.refs) refs.add(r);
  for (const [k, v] of cls.targets) targets.set(k, v);
}
classes.push(...utilClasses);

if (existsSync(join(globalsDir, "structs.md"))) {
  structs = parseStructsFile(read(join(globalsDir, "structs.md")));
}
if (existsSync(join(globalsDir, "enums.md"))) {
  enums = parseEnumsFile(read(join(globalsDir, "enums.md")));
}

const helix = [];
for (const f of mdFiles(helixJsDir)) {
  if (basename(f) === "index.md") continue;
  const ns = parseHelixJsFile(basename(f, ".md"), read(join(helixJsDir, f)));
  if (ns.methods.length) helix.push(ns);
}

const definedNames = new Set([
  ...classes.map((c) => c.name),
  ...structs.map((s) => s.name),
  ...enums.map((e) => e.name),
]);

const aliasMap = {};
for (const [name, target] of targets) {
  if (definedNames.has(name)) continue;
  const base = linkToFileBase(target || "");
  if (base && fileToClass.has(base)) {
    const to = fileToClass.get(base);
    if (to !== name) aliasMap[name] = to;
  }
}
for (const [from, to] of Object.entries(UE_ALIASES)) {
  if (definedNames.has(from)) continue;
  if (definedNames.has(to)) aliasMap[from] = to;
}

const known = new Set([...definedNames, ...Object.keys(aliasMap)]);
const stubTypes = [...refs].filter((r) => r && !known.has(r)).sort();

for (const c of classes) {
  if (c.extends && !definedNames.has(c.extends) && !aliasMap[c.extends]) {
    if (!known.has(c.extends)) c.extends = null;
  }
}

const model = {
  classes, globals, structs, enums, helix, aliasMap, stubTypes,
  structFields: STRUCT_FIELDS,
  dtsExtra: RUNTIME_DTS,
};

sanitize(model);

function sanitize(node) {
  if (Array.isArray(node)) { node.forEach(sanitize); return; }
  if (node && typeof node === "object") {
    for (const k of Object.keys(node)) {
      if (typeof node[k] === "string") node[k] = deDash(node[k]);
      else sanitize(node[k]);
    }
  }
}

const luaDir = join(root, "definitions", "lua");
const tsDir = join(root, "definitions", "typescript");
mkdirSync(luaDir, { recursive: true });
mkdirSync(tsDir, { recursive: true });

writeFileSync(join(luaDir, "classes.lua"), emitClasses(classes));
writeFileSync(join(luaDir, "globals.lua"), emitGlobals(globals));
writeFileSync(join(luaDir, "structs.lua"), emitStructs(structs, STRUCT_FIELDS));
writeFileSync(join(luaDir, "enums.lua"), emitEnums(enums));
writeFileSync(join(luaDir, "aliases.lua"), emitAliasesAndStubs(aliasMap, stubTypes));
writeFileSync(join(luaDir, "runtime.lua"), RUNTIME_LUA);
writeFileSync(join(tsDir, "helix.d.ts"), emitDts(model));
writeFileSync(join(__dirname, "api-model.json"), JSON.stringify(model, null, 2));

const fnCount = classes.reduce((n, c) => n + c.functions.length, 0) + globals.length;
console.log(`[helix-gen] Done.`);
console.log(`  classes:   ${classes.length}`);
console.log(`  functions: ${fnCount}`);
console.log(`  structs:   ${structs.length}`);
console.log(`  enums:     ${enums.length}`);
console.log(`  helix.ns:  ${helix.length}`);
console.log(`  aliases:   ${Object.keys(aliasMap).length}`);
console.log(`  stubs:     ${stubTypes.length}`);
