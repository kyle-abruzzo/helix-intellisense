export const RUNTIME_LUA = `---@meta

---Listen for an event on the client side. Fired when the server targets this client.
---@param name string
---@param callback fun(...)
function RegisterClientEvent(name, callback) end

---Listen for an event on the server side. The callback receives the triggering player controller as its first argument.
---@param name string
---@param callback fun(...)
function RegisterServerEvent(name, callback) end

---Send an event from the server to a specific client.
---@param controller APlayerController
---@param name string
---@param ... any
function TriggerClientEvent(controller, name, ...) end

---Send an event to another Lua package on the same client.
---@param name string
---@param ... any
function TriggerLocalClientEvent(name, ...) end

---Send an event from the client to the server.
---@param name string
---@param ... any
function TriggerServerEvent(name, ...) end

---Send an event to another Lua package on the same server.
---@param name string
---@param ... any
function TriggerLocalServerEvent(name, ...) end

---Send an event from the server to all connected clients.
---@param name string
---@param ... any
function BroadcastEvent(name, ...) end

---Trigger a server-side callback and receive the response in the callback function.
---@param name string Callback name, or "package:CallbackName" for cross-package calls.
---@param callback fun(...)
---@param ... any
function TriggerCallback(name, callback, ...) end

---Register a callback that can be called by clients. The first parameter is always the source player.
---@param name string
---@param callback fun(source: APlayerController, ...): any
function RegisterCallback(name, callback) end

---Load a Blueprint or asset class by path. Include the "_C" suffix for Blueprint classes.
---@param path string
---@return any
function LoadClass(path) end

---@class ExportsTable
---@field [string] any
---@overload fun(packageName: string, exportName: string, callback: function)
exports = {}

---@class Events
---@field [string] any
Events = {}

---Subscribe to an event by name.
---@param eventName string
---@param callback fun(...)
function Events.Subscribe(eventName, callback) end

---@class Client
---@field [string] any
Client = {}

---Get the local player controller.
---@return APlayerController
function Client.GetLocalPlayer() end

---@class Server
---@field [string] any
Server = {}

---@class Game
---@field [string] any
Game = {}

---@class Package
---@field [string] any
Package = {}

---@class World
---@field [string] any
World = {}

---@class Console
---@field [string] any
Console = {}

---@class Chat
---@field [string] any
Chat = {}

---@class Render
---@field [string] any
Render = {}
`;

export const RUNTIME_DTS = `  function RegisterClientEvent(name: string, callback: (...args: any[]) => void): void;
  function RegisterServerEvent(name: string, callback: (...args: any[]) => void): void;
  function TriggerClientEvent(controller: APlayerController, name: string, ...args: any[]): void;
  function TriggerLocalClientEvent(name: string, ...args: any[]): void;
  function TriggerServerEvent(name: string, ...args: any[]): void;
  function TriggerLocalServerEvent(name: string, ...args: any[]): void;
  function BroadcastEvent(name: string, ...args: any[]): void;
  function TriggerCallback(name: string, callback: (...args: any[]) => void, ...args: any[]): void;
  function RegisterCallback(name: string, callback: (source: APlayerController, ...args: any[]) => any): void;
  function LoadClass(path: string): any;
  const exports: {
    (packageName: string, exportName: string, callback: (...args: any[]) => any): void;
    [packageName: string]: any;
  };
  const Events: { Subscribe(eventName: string, callback: (...args: any[]) => void): void;[key: string]: any };
  const Client: { GetLocalPlayer(): APlayerController;[key: string]: any };
  const Server: { [key: string]: any };
  const Game: { [key: string]: any };
  const Package: { [key: string]: any };
  const World: { [key: string]: any };
  const Console: { [key: string]: any };
  const Chat: { [key: string]: any };
  const Render: { [key: string]: any };
`;

export const GAME_EVENTS = [
  "PlayerLoggedIn", "PlayerUnloaded", "PlayerReady", "PlayerPossessed",
  "PlayerUnPossessed", "PawnReady", "HealthChanged", "Death",
  "WeaponEquipped", "WeaponUnequipped", "EnteredVehicle", "ExitedVehicle",
  "VoiceStateChanged",
];
