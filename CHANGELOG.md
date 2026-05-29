# Changelog

## [0.1.0] - 2026-05-29

Initial release.

- Lua Language Server (`---@meta`) definitions for the Helix scripting API:
  36 classes, 443 functions, 10 structs, 19 enums.
- TypeScript / JavaScript ambient definitions (`helix.d.ts`), including the
  `Helix.*` HelixJS namespace.
- Automatic workspace configuration of the Lua language server (library,
  runtime version, globals) when a Helix project is detected.
- Automatic injection of TypeScript/JavaScript types into the workspace.
- Commands: enable IntelliSense, open API docs, initialize a script project.
- Snippets for common Helix patterns (timers, player iteration, spawning).
- A documentation-driven generator (`generator/`) so definitions can be
  regenerated as the Helix API evolves.
