import * as vscode from "vscode";
import * as path from "path";
import * as fs from "fs";

const LUA_LIB_MARKER = "helix-script-intellisense";
const API_DOCS_URL = "https://docs.helixgame.com/api/";

export function activate(context: vscode.ExtensionContext): void {
  context.subscriptions.push(
    vscode.commands.registerCommand("helix.enable", () => configureWorkspace(context, true)),
    vscode.commands.registerCommand("helix.openApiDocs", () =>
      vscode.env.openExternal(vscode.Uri.parse(API_DOCS_URL))
    ),
    vscode.commands.registerCommand("helix.initProject", () => initProject(context))
  );

  if (vscode.workspace.getConfiguration("helix").get<boolean>("enable", true)) {
    configureWorkspace(context, false).catch((e) =>
      console.error("[helix] auto-configure failed", e)
    );
  }
}

export function deactivate(): void {}

function luaDefsPath(context: vscode.ExtensionContext): string {
  return path.join(context.extensionPath, "definitions", "lua");
}

function tsDefsFile(context: vscode.ExtensionContext): string {
  return path.join(context.extensionPath, "definitions", "typescript", "helix.d.ts");
}

async function looksLikeHelixProject(): Promise<boolean> {
  if (!vscode.workspace.workspaceFolders?.length) return false;
  const scriptDir = await vscode.workspace.findFiles("**/Content/Script/**/*.lua", undefined, 1);
  if (scriptDir.length) return true;
  const anyLua = await vscode.workspace.findFiles("**/*.lua", "**/node_modules/**", 1);
  return anyLua.length > 0;
}

async function configureWorkspace(
  context: vscode.ExtensionContext,
  explicit: boolean
): Promise<void> {
  if (!vscode.workspace.workspaceFolders?.length) {
    if (explicit) vscode.window.showWarningMessage("Helix: open a folder first.");
    return;
  }
  if (!explicit && !(await looksLikeHelixProject())) return;

  const cfg = vscode.workspace.getConfiguration("helix");
  const luaCfg = vscode.workspace.getConfiguration("Lua");

  const defs = luaDefsPath(context);
  const scriptRoots = cfg.get<string[]>("scriptRoots", ["${workspaceFolder}/Content/Script"]);
  const existing = luaCfg.get<string[]>("workspace.library", []) ?? [];
  const cleaned = existing.filter((p) => !p.includes(LUA_LIB_MARKER));
  const merged = Array.from(new Set([defs, ...scriptRoots, ...cleaned]));

  await luaCfg.update("workspace.library", merged, vscode.ConfigurationTarget.Workspace);
  await luaCfg.update(
    "runtime.version",
    cfg.get<string>("luaVersion", "Lua 5.4"),
    vscode.ConfigurationTarget.Workspace
  );
  await luaCfg.update("workspace.checkThirdParty", false, vscode.ConfigurationTarget.Workspace);

  const globals = new Set(luaCfg.get<string[]>("diagnostics.globals", []) ?? []);
  ["require", "import", "Package", "Events", "Server", "Client"].forEach((g) => globals.add(g));
  await luaCfg.update(
    "diagnostics.globals",
    Array.from(globals),
    vscode.ConfigurationTarget.Workspace
  );

  if (cfg.get<boolean>("injectTypeScriptTypes", true)) {
    await injectTsTypes(context);
  }

  if (explicit) {
    vscode.window.showInformationMessage("Helix IntelliSense configured for this workspace.");
  }
}

async function injectTsTypes(context: vscode.ExtensionContext): Promise<void> {
  const folder = vscode.workspace.workspaceFolders?.[0];
  if (!folder) return;
  const src = tsDefsFile(context);
  if (!fs.existsSync(src)) return;

  const destDir = path.join(folder.uri.fsPath, ".helix");
  fs.mkdirSync(destDir, { recursive: true });
  fs.copyFileSync(src, path.join(destDir, "helix.d.ts"));

  const jsconfig = path.join(folder.uri.fsPath, "jsconfig.json");
  const tsconfig = path.join(folder.uri.fsPath, "tsconfig.json");
  if (!fs.existsSync(jsconfig) && !fs.existsSync(tsconfig)) {
    fs.writeFileSync(
      jsconfig,
      JSON.stringify(
        {
          compilerOptions: { checkJs: true, target: "ES2020", module: "ESNext" },
          include: ["**/*.js", "**/*.ts", ".helix/helix.d.ts"],
        },
        null,
        2
      )
    );
  }
}

async function initProject(context: vscode.ExtensionContext): Promise<void> {
  const folder = vscode.workspace.workspaceFolders?.[0];
  if (!folder) {
    vscode.window.showWarningMessage("Helix: open a folder first.");
    return;
  }
  const scriptDir = path.join(folder.uri.fsPath, "Content", "Script");
  fs.mkdirSync(scriptDir, { recursive: true });
  const main = path.join(scriptDir, "main.lua");
  if (!fs.existsSync(main)) {
    fs.writeFileSync(
      main,
      [
        "Timer.SetTimeout(function()",
        '    print("Hello from Helix!")',
        "end, 1000)",
        "",
      ].join("\n")
    );
  }
  await configureWorkspace(context, true);
  const doc = await vscode.workspace.openTextDocument(main);
  vscode.window.showTextDocument(doc);
}
