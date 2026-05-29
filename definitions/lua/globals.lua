---@meta

---Sets the visibility of each HUD aspect.
---@param Aspects table<string, boolean> String indexed table of HUD aspects, and their values to update.
---@return nil
function SetHUDVisibility(Aspects) end

---Get all player controllers currently in the world.
---@return APlayerController[] A table of all player controllers
function GetAllPlayers() end

---Get the pawn controlled by a player controller. If no player is specified, returns the local player's pawn.
---@param Player? APlayerController The player controller to get the pawn for
---@return APawn The pawn controlled by the player, or nil if none exists
function GetPlayerPawn(Player) end

---Get the local player controller.
---@return APlayerController The local player controller
function GetLocalPlayer() end

---Get all players within a specified radius of the given coordinates.
---@param Coords Vector The center point to search from
---@param Radius? number The radius to search within
---@return APlayerController[] A table of player controllers within the area
function GetPlayersInArea(Coords, Radius) end

---Find the nearest player to the specified coordinates, optionally within a maximum radius.
---@param Coords Vector The center point to search from
---@param Radius? number The maximum radius to search within
---@return any The closest player controller and the distance to them, or nil if none found
function GetClosestPlayer(Coords, Radius) end

---Get all character pawns currently in the world.
---@return table An array of all character pawns
function GetAllPawns() end

---Get all pawns within a specified radius of the given coordinates.
---@param Coords Vector The center point to search from
---@param Radius? number The radius to search within
---@return table An array of pawns within the area
function GetPawnsInArea(Coords, Radius) end

---Find the nearest pawn to the specified coordinates, optionally within a maximum radius.
---@param Coords Vector The center point to search from
---@param Radius? number The maximum radius to search within
---@return APawn|any|nil The closest pawn and the distance to them, or nil, nil if none found
function GetClosestPawn(Coords, Radius) end

---Check if a pawn is currently inside a vehicle.
---@param Pawn APawn The pawn to check
---@return boolean True if the pawn is in a vehicle, false otherwise
function IsPedInAnyVehicle(Pawn) end

---Get the vehicle that a pawn is currently inside.
---@param Pawn APawn The pawn to check
---@return AVehicle|nil The vehicle the pawn is in, or nil if not in a vehicle
function GetVehiclePedIsIn(Pawn) end

---Get all vehicles currently in the world.
---@return HVehicle[] An array of all vehicles
function GetAllVehicles() end

---Get all vehicles within a specified radius of the given coordinates.
---@param Coords Vector The center point to search from
---@param Radius? number The radius to search within
---@return HVehicle[] An array of vehicles within the area
function GetVehiclesInArea(Coords, Radius) end

---Find the nearest vehicle to the specified coordinates, optionally within a maximum radius.
---@param Coords Vector The center point to search from
---@param Radius? number The maximum radius to search within
---@return HVehicle|any|nil The closest vehicle and the distance to it, or nil, nil if none found
function GetClosestVehicle(Coords, Radius) end

---Destroy all vehicles within a specified radius of the given coordinates.
---@param Coords Vector The center point of the area to clear
---@param Radius? number The radius of the area to clear
function ClearAreaOfVehicles(Coords, Radius) end

---Check if an area has no vehicles within a specified radius of the given coordinates.
---@param Coords Vector The center point of the area to check
---@param Radius? number The radius of the area to check
---@return boolean True if no vehicles are in the area, false otherwise
function IsAreaClearOfVehicles(Coords, Radius) end

---Destroy a specific vehicle, removing it from the world.
---@param Vehicle HVehicle The vehicle to destroy
---@return boolean True if the vehicle was successfully destroyed, false otherwise
function DeleteVehicle(Vehicle) end

---Get the world location of an entity.
---@param Entity AActor The entity to get the location of
---@return Vector The world location of the entity
function GetEntityCoords(Entity) end

---Get the world rotation of an entity.
---@param Entity AActor The entity to get the rotation of
---@return Rotator The world rotation of the entity
function GetEntityRotation(Entity) end

---Get the yaw rotation (heading) of an entity.
---@param Entity AActor The entity to get the heading of
---@return number The yaw rotation in degrees
function GetEntityHeading(Entity) end

---Teleport an entity to the specified world location.
---@param Entity AActor The entity to teleport
---@param Coords Vector The world location to teleport to
function SetEntityCoords(Entity, Coords) end

---Set the world rotation of an entity.
---@param Entity AActor The entity to rotate
---@param Rotation Rotator The world rotation to set
function SetEntityRotation(Entity, Rotation) end

---Set the yaw rotation (heading) of an entity.
---@param Entity AActor The entity to rotate
---@param Heading number The yaw rotation in degrees to set
function SetEntityHeading(Entity, Heading) end

---Destroy an entity, removing it from the world.
---@param Entity AActor The entity to destroy
function DeleteEntity(Entity) end

---Check if an entity is valid and exists in the world.
---@param Entity AActor The entity to check
---@return boolean True if the entity exists and is valid, false otherwise
function DoesEntityExist(Entity) end

---Attaches the RootComponent of this Actor to the supplied actor, optionally at a named socket.
---@param Actor AActor The Actor to attach
---@param TargetActor AActor The Actor to attach to, becoming the parent Actor
---@param Location? Vector The relative location to use after attachment. ](./structs.md#vector))
---@param Rotation? Rotator The relative rotation to use after attachment. ](./structs.md#rotator))
---@param Socket? string The socket/bone name to attach to.
---@param AttachmentRules? table<string, AttachmentRule> A table of attachment behaviour for each rule type. )
---@param bDisableCollision? any
---@return boolean
function AttachActorToActor(Actor, TargetActor, Location, Rotation, Socket, AttachmentRules, bDisableCollision) end

---Attaches the RootComponent of this Actor to the supplied component, optionally at a named socket.
---@param Actor AActor The Actor to attach
---@param TargetComponent USceneComponent The component to attach to
---@param Location? Vector The relative location to use after attachment. ](./structs.md#vector))
---@param Rotation? Rotator The relative rotation to use after attachment. ](./structs.md#rotator))
---@param Socket? string The socket/bone name to attach to on the target component.
---@param AttachmentRules? table<string, AttachmentRule> A table of attachment behaviour for each rule type. )
---@param bDisableCollision? any
---@return boolean
function AttachActorToComponent(Actor, TargetComponent, Location, Rotation, Socket, AttachmentRules, bDisableCollision) end

---Detaches the RootComponent of this Actor from any SceneComponent it is currently attached to.
---@param Actor AActor The Actor to detach
---@param DetachmentRules? table<string, DetachmentRule> A table of detachment behaviour for each rule type. )
function DetachActor(Actor, DetachmentRules) end

---Calculate the distance between two world positions.
---@param Coords1 Vector The first position
---@param Coords2 Vector The second position
---@return number The distance between the two positions
function GetDistanceBetweenCoords(Coords1, Coords2) end

---Calculate the distance between two actors.
---@param Actor1 AActor The first actor
---@param Actor2 AActor The second actor
---@return number|nil The distance between the two actors, or nil if either actor is invalid
function GetDistanceBetweenActors(Actor1, Actor2) end
