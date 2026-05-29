---@meta

---Actor is the base class for all objects that can be placed or spawned in a level. All lights, pawns, and gameplay entities inherit from this class. It provides functionality for replication, ticking, input handling, transformation, and lifecycle control.
---@class Actor
Actor = {}

---Set whether this actor replicates to network clients When this actor is spawned on the server it will be sent to clients as well
function Actor:SetReplicates() end

---Set whether this actor's movement replicates to network clients
function Actor:SetReplicateMovement() end

---Returns whether this actor has network authority (server-side check)
function Actor:HasAuthority() end

---Set this actor's tick functions to be enabled or disabled
function Actor:SetActorTickEnabled() end

---Retunrn whether this actor's tick functions are be enabled or disabled
function Actor:IsActorTickEnabled() end

---Sets the tick interval of this actor's primary tick function. Will not enable a disabled tick function. Takes effect on next tick
function Actor:SetActorTickInterval() end

---Returns the tick interval of this actor's primary tick function
function Actor:GetActorTickInterval() end

---Set the Actor's world-space scale
function Actor:SetActorScale3D() end

---Set the actor's RootComponent to the specified relative scale 3d
function Actor:SetActorRelativeScale3D() end

---Teleport this actor to a new location. If the actor doesn't fit exactly at the location specified, tries to slightly move it out of walls and such
function Actor:K2_TeleportTo() end

---Set the Actors transform to the specified one. Only the root component is swept and checked for blocking collision, child components move without sweeping. If collision is off, this has no effect. If true, physics velocity for this object is unchanged (so ragdoll parts are not affected by change in location). If false, physics velocity is updated based on the change in position (affecting ragdoll parts). If CCD is on and not teleporting, this will affect objects along the entire swept volume. Note that when teleporting, any child/attached components will be teleported too, maintaining their current offset even if they are being simulated. Setting the transform without teleporting will not update the transform of simulated child/attached components.
function Actor:K2_SetActorTransform() end

---Set the Actor's rotation instantly to the specified rotation. If true, physics velocity for this object is unchanged (so ragdoll parts are not affected by change in location). If false, physics velocity is updated based on the change in position (affecting ragdoll parts). Note that when teleporting, any child/attached components will be teleported too, maintaining their current offset even if they are being simulated. Setting the rotation without teleporting will not update the rotation of simulated child/attached components.
function Actor:K2_SetActorRotation() end

---Set the actor's `RootComponent` to the specified relative transform. Only the root component is swept and checked for blocking collision; child components move without sweeping. If collision is disabled, this has no effect. If `bTeleport` is true, physics velocity is unchanged (e.g. ragdoll parts won't be affected). If false, velocity is updated based on the movement delta, affecting simulated physics. With continuous collision detection (CCD) enabled and not teleporting, movement will sweep the full volume. Note: Teleporting moves all child components while maintaining offsets. Without teleporting, simulated children will not update.
function Actor:K2_SetActorRelativeTransform() end

---Set the actor's `RootComponent` to the specified relative rotation. Only the root component is swept and checked for blocking collision; child components move without sweeping. If collision is disabled, this has no effect. If `bTeleport` is true, physics velocity remains unchanged (e.g. ragdoll parts are not affected). If false, velocity is recalculated based on movement delta, potentially affecting physics bodies. With continuous collision detection (CCD) and sweeping, rotation affects objects along the swept path. Note: Teleporting updates all child components while maintaining relative offsets. Without teleporting, attached simulated components will not rotate with the actor.
function Actor:K2_SetActorRelativeRotation() end

---Set the actor's `RootComponent` to the specified relative location. Only the root component is swept and checked for blocking collision; child components move without sweeping. If collision is disabled, this has no effect. If `bTeleport` is true, physics velocity is unchanged (raggdoll and physics bodies are unaffected). If false, physics velocity is recalculated based on movement, which may impact simulated physics. If continuous collision detection (CCD) is enabled and sweeping is used, movement checks the full volume. Note: When teleporting, child components move while maintaining their offset, regardless of physics simulation. Without teleporting, child components using physics simulation do not move with the actor.
function Actor:K2_SetActorRelativeLocation() end

---Move the actor instantly to the specified location and rotation. Only the root component is swept and checked for blocking collision; child components move without sweeping. If collision is disabled, this has no effect. If `bTeleport` is true, physics velocity is unchanged (e.g. ragdoll parts remain unaffected). If false, physics velocity is updated based on movement, potentially affecting simulated physics. If continuous collision detection (CCD) is enabled and not teleporting, movement checks along the full swept path. Note: Teleporting also moves attached components, maintaining their relative offsets. Without teleporting, simulated children will not update their transforms.
function Actor:K2_SetActorLocationAndRotation() end

---Move the actor to the specified world-space location. Only the root component is swept and checked for blocking collision; child components move without sweeping. If collision is disabled, this has no effect. If `bTeleport` is true, the actor's physics velocity remains unchanged (e.g. ragdoll parts won't be affected). If false, physics velocity is updated based on movement delta, which can affect physics simulation. If continuous collision detection (CCD) is enabled and sweeping, the actor will check the entire volume along the path. Note: When teleporting, all child components will move while maintaining their offset. Without teleporting, simulated child components will not update location.
function Actor:K2_SetActorLocation() end

---Returns the root scene component of the actor. This component defines the actor’s transform in the world and acts as the parent for all other attached components. Useful for modifying transforms or attaching other objects dynamically.
function Actor:K2_GetRootComponent() end

---Returns the world rotation of the actor’s RootComponent.
function Actor:K2_GetActorRotation() end

---Returns the world location of the actor’s RootComponent.
function Actor:K2_GetActorLocation() end

---Applies a delta transform to the actor in world space while preserving scale. Only the root component is swept during movement.
function Actor:K2_AddActorWorldTransformKeepScale() end

---Applies a delta transform to the actor in world space, resetting scale to (1,1,1). Only the root component is swept during movement.
function Actor:K2_AddActorWorldTransform() end

---Adds a delta to the rotation of this actor in world space. If `bTeleport` is true, the actor’s velocity remains unchanged. If false, velocity is updated based on the movement delta, which can affect simulated components. With CCD enabled and sweeping, the full rotation arc is considered for collision. Teleporting also moves attached components while maintaining their offsets.
function Actor:K2_AddActorWorldRotation() end

---Adds a delta to the location of this actor in world space. Only the root component is swept for collisions; child components are moved without sweeping. Teleporting leaves velocity unchanged, while non-teleporting movement affects physics. CCD can be used to consider the entire movement path.
function Actor:K2_AddActorWorldOffset() end

---Adds a delta transform to the actor relative to its local reference frame. Only the root component is swept; attached components follow without collision checks. Teleporting avoids changing velocity. Without teleporting, simulated children won't follow the transform change.
function Actor:K2_AddActorLocalTransform() end

---Adds a local-space delta rotation to the actor’s root. Sweep, teleport, and CCD behavior is the same as other movement methods. This rotates the actor relative to its current orientation.
function Actor:K2_AddActorLocalRotation() end

---Adds a local-space delta location to the actor’s root. Only the root is swept for collisions; attached simulated components do not follow unless teleporting. CCD affects the whole movement arc if enabled.
function Actor:K2_AddActorLocalOffset() end

---Returns the full world-space transform of the actor, including location, rotation, and scale. Useful for applying the actor’s transform to other components or objects.
function Actor:GetTransform() end

---Returns the actor's current world-space scale as a vector. This reflects the actual size scaling applied to the root component.
function Actor:GetActorScale3D() end

---Returns the scale of the actor's root component relative to its parent. This does not reflect the final world-space scale.
function Actor:GetActorRelativeScale3D() end

---Returns the viewpoint (location and rotation) of the actor's eyes, not necessarily its camera. Often used for AI, weapons, or line traces that simulate vision or targeting.
function Actor:GetActorEyesViewPoint() end

---Finalizes the creation of a new actor component. Typically called after `AddComponentByClass` or when setting expose-on-spawn properties in Blueprint. Can handle manual or automatic attachment with an optional relative transform.
function Actor:FinishAddComponent() end

---Creates and adds a new component of the given class to the actor. If `bManualAttachment` is false, it is automatically attached and may become the root. If `bDeferredFinish` is true, the component must be finalized using `FinishAddComponent`.
function Actor:AddComponentByClass() end

---Attaches the actor’s `RootComponent` to another actor, optionally at a named socket. This uses the target actor’s `RootComponent` as the parent component. Attachment rules determine how transform alignment is handled.
function Actor:K2_AttachToActor() end

---Detaches the actor’s `RootComponent` from any parent it may be attached to. You can optionally specify how to handle transform rules during detachment (location, rotation, and scale).
function Actor:K2_DetachFromActor() end

---Attaches the actor’s `RootComponent` to the specified `USceneComponent`, optionally at a named socket. The parent component must be registered. You can control how location, rotation, and scale are applied via attachment rules. Welding simulated bodies combines their physics for shared simulation.
function Actor:K2_AttachToComponent() end

---Attaches the actor’s root to another actor using a given socket and attachment method. Simplified variant of `K2_AttachToActor` with less control over individual transform rules.
function Actor:K2_AttachRootComponentToActor() end

---Attaches the actor’s root to a scene component at a socket. This is a lower-level variant of `K2_AttachToComponent`.
function Actor:K2_AttachRootComponentTo() end

---Detaches the actor's `RootComponent` from its parent scene component or actor. Optionally maintains its world position after detachment.
function Actor:DetachRootComponentFromParent() end

---Fills an array with all actors attached to components on this actor. You can optionally reset the array first or include recursively attached actors.
function Actor:GetAttachedActors() end

---Set the lifespan of this actor. When it expires the object will be destroyed If requested lifespan is 0, the timer is cleared and the actor will not be destroyed
function Actor:SetLifeSpan() end

---Get the remaining lifespan of this actor. If zero is returned the actor lives forever.
function Actor:GetLifeSpan() end

---Destroys the actor and removes it from the level. Once destroyed, the actor can no longer be referenced.
function Actor:K2_DestroyActor() end

---Returns true if this actor is currently being destroyed
function Actor:IsActorBeingDestroyed() end

---Allows enabling/disabling collision for the whole actor
function Actor:SetActorEnableCollision() end

---Returns whether collision is currently enabled for the actor as a whole. This checks the aggregate setting across components.
function Actor:GetActorEnableCollision() end

---Returns the origin and box extent of the actor’s combined components. Can include only colliding components, and optionally child actors.
function Actor:GetActorBounds() end

---Searches the actor's components and returns the first one found of the specified class type. Returns `nil` if no component of that type exists.
function Actor:GetComponentByClass() end

---Gets all components on this actor that are instances of the specified class or a subclass of it. Returns an array of `UActorComponent`, which you may need to cast to the desired type. This function is primarily intended for use in Blueprints; in C++ or Lua, consider using more direct methods if available.
function Actor:K2_GetComponentsByClass() end

---Adds this actor to the input stack for the specified `PlayerController`. Once enabled, the actor can handle input events like key presses or axis movements.
function Actor:EnableInput() end

---Removes this actor from the input stack of the specified `PlayerController`. After this, the actor will no longer receive input events.
function Actor:DisableInput() end

---Returns the velocity of the actor in centimeters per second (Unreal Units/sec). This works if the `RootComponent` is using physics or has a movement component.
function Actor:GetVelocity() end

---Returns the vertical (Z-axis only) distance from this actor to another actor. This ignores X and Y differences and is useful for checking elevation differences.
function Actor:GetVerticalDistanceTo() end

---Returns the squared horizontal (X and Y only) distance from this actor to another actor, ignoring Z. This is more efficient than `GetHorizontalDistanceTo` since it avoids computing a square root.
function Actor:GetSquaredHorizontalDistanceTo() end

---Returns the squared 3D distance from this actor to another actor. This avoids the cost of a square root and is ideal for comparisons.
function Actor:GetSquaredDistanceTo() end

---Returns the full 3D distance from this actor to another actor in world space. Useful for gameplay logic that depends on proximity.
function Actor:GetDistanceTo() end

---Returns the up vector (Z axis) of the actor in world space. This vector has a length of 1.0 and represents the local "up" direction.
function Actor:GetActorUpVector() end

---Returns the right (Y axis) vector of the actor in world space. Useful for positioning or offsetting objects relative to the actor's right-hand side.
function Actor:GetActorRightVector() end

---Returns the forward (X axis) vector of the actor in world space. Used to determine the direction the actor is "facing".
function Actor:GetActorForwardVector() end

---Sets the actor to be hidden in the game
function Actor:SetActorHiddenInGame() end

---The Animation class provides methods for controlling animations on actors in your game. As a static module, you access its methods directly without instantiation. The class supports playing and stopping animations with extensive customization through the [FHelixPlayAnimParams](#fhelixplayanimparams) struct.
---@class Animation
Animation = {}

---Plays the specificed animation or animation montage on a Target Actor with parameters.
function Animation.Play() end

---Stops the animation being played on the TargetActor.
function Animation.Stop() end

---Billboard spawns a 2D sprite in 3D space that always faces the camera. This is commonly used for markers, indicators, floating icons, or simple world labels. The billboard can be screen-size scaled or world-size scaled and can be textured using any valid sprite or texture asset
---@class Billboard : Actor
Billboard = {}

---Change which part of the texture (image) the sprite displays.
---@param X any
---@param Y any
---@param Width any
---@param Height any
function Billboard:SetUV(X, Y, Width, Height) end

---Change the sprite’s texture and which part of that texture (UVs) is displayed.
---@param TexturePath any
---@param X any
---@param Y any
---@param Width any
---@param Height any
function Billboard:SetSpriteAndUV(TexturePath, X, Y, Width, Height) end

---Change the texture (image) used by this sprite component.
---@param TexturePath any
function Billboard:SetSprite(TexturePath) end

---Change how transparent or solid parts of the sprite are, based on an opacity mask value.
---@param arg1 any
---@param Range any
---@param RefVal any
function Billboard:SetOpacityMaskRefVal(arg1, Range, RefVal) end

---HELIX Cables are composed primarily of two Unreal Engine components: a [Cable](https://docs.unrealengine.com/en-US/API/Plugins/CableComponent/UCableComponent/index.html) and a [PhysicsConstraint](https://docs.unrealengine.com/en-US/InteractiveExperiences/Physics/Constraints/ConstraintsBlueprints/index.html). The first is used for visual purposes only and the second one gives the effective physical effects that are applied to each end of the Cable.
---@class Cable
Cable = {}

---Attaches the start of a cable to another actor
---@param TargetActor any
---@param RelativeLocation any
---@param Socket any
---@return boolean
function Cable:AttachStartTo(TargetActor, RelativeLocation, Socket) end

---Attaches the end of a cable to another actor
---@param TargetActor any
---@param RelativeLocation any
---@param Socket any
function Cable:AttachEndTo(TargetActor, RelativeLocation, Socket) end

---Detaches the end of the cable from the actor
function Cable:DetachEnd() end

---Detaches the start of the cable from the actor
function Cable:DetachStart() end

---Sets the cable settings, like length
---@param Length any
---@param Segments any
---@param SolverIterations any
function Cable:SetCableSettings(Length, Segments, SolverIterations) end

---Sets the vector of force to be applied to all particles in the cable
---@param Force any
---@param GravityScale any
function Cable:SetForces(Force, GravityScale) end

---Sets the angular limits for the cable
---@param Swing1Motion any
---@param Swing2Motion any
---@param TwistMotion any
---@param Swing1LimitAngle any
---@param Swing2LimitAngle any
---@param TwistLimitAngle any
function Cable:SetAngularLimits(Swing1Motion, Swing2Motion, TwistMotion, Swing1LimitAngle, Swing2LimitAngle, TwistLimitAngle) end

---Sets the linear limits for the cable
---@param XMotion any
---@param YMotion any
---@param ZMotion any
---@param Limit any
---@param Restitution any
---@param bUseSoftConstraint any
---@param Stiffness any
---@param Damping any
function Cable:SetLinearLimits(XMotion, YMotion, ZMotion, Limit, Restitution, bUseSoftConstraint, Stiffness, Damping) end

---Sets the rendering settings for the cable
---@param Width any
---@param NumberOfSides any
---@param TileMaterial any
function Cable:SetRenderingSettings(Width, NumberOfSides, TileMaterial) end

---Gets the actor that the start of the cable is attached to
---@return Actor
function Cable:GetAttachedStartTo() end

---Gets the component referenced that the end of the cable is attached to
---@return FComponentReference
function Cable:GetAttachedEndTo() end

---PlayerController is the class responsible for handling player input and possessing pawns. It acts as the bridge between the player's inputs (keyboard, mouse, gamepad) and the game world, processing input events, managing the HUD, camera control, and interacting with possessed pawns or characters. Controllers exist independently of pawns and can be reassigned dynamically.
---@class Controller : Actor
Controller = {}

---Handles attaching this controller to the specified pawn Only runs on the network authority (where HasAuthority() returns true)
function Controller:Possess() end

---Called to unpossess our pawn for any reason that is not the pawn being destroyed
function Controller:UnPossess() end

---Return the Pawn that is currently 'controlled' by this PlayerController
function Controller:K2_GetPawn() end

---Aborts the move the controller is currently performing
function Controller:StopMovement() end

---Locks or unlocks movement input
function Controller:SetIgnoreMoveInput() end

---Locks or unlocks look input
function Controller:SetIgnoreLookInput() end

---Returns true if movement input is ignored
function Controller:IsMoveInputIgnored() end

---Returns true if look input is ignored
function Controller:IsLookInputIgnored() end

---Stops ignoring move input by resetting the ignore move input state
function Controller:ResetIgnoreMoveInput() end

---Stops ignoring look input by resetting the ignore look input state
function Controller:ResetIgnoreLookInput() end

---Get the actor the controller is looking at
function Controller:GetViewTarget() end

---Returns true if the given key/button was down last frame and up this frame
function Controller:WasInputKeyJustReleased() end

---Returns true if the given key/button was up last frame and down this frame
function Controller:WasInputKeyJustPressed() end

---Tries to set the player's name to the given name
function Controller:SetName() end

---Positions the mouse cursor in screen space, in pixels
function Controller:SetMouseLocation() end

---Retrieves the current X and Y screen coordinates of the mouse cursor. Returns `false` if no mouse is available (e.g. on gamepad or touchscreen).
function Controller:GetMousePosition() end

---Returns true if the given key/button is pressed on the input of the controller (if present)
function Controller:IsInputKeyDown() end

---Returns how long the given key/button has been down. Returns 0 if it's up or it just went down this frame
function Controller:GetInputKeyTimeDown() end

---Returns the current size of the viewport (screen resolution in pixels) for this player controller
function Controller:GetViewportSize() end

---Retrieves how far the mouse moved this frame on the X and Y axes
function Controller:GetInputMouseDelta() end

---Set the field of view
function Controller:FOV() end

---Convert a World Space 3D position into a 2D Screen Space position
function Controller:ProjectWorldLocationToScreen() end

---Convert 2D screen position to World Space 3D position and direction Returns false if unable to determine value
function Controller:DeprojectScreenPositionToWorld() end

---Converts the current mouse 2D position into a 3D world location and direction Returns `false` if unable to deproject (e.g., no mouse available)
function Controller:DeprojectMousePositionToWorld() end

---Sets the view target (camera focus) of the player to the specified actor You can use this to smoothly switch to another camera, focus on a cinematic actor, or temporarily follow another pawn. To make an instant switch, set BlendTime to 0
function Controller:ClientSetViewTarget() end

---Plays a sound locally on the client (only this player will hear it)
function Controller:ClientPlaySound() end

---Adds horizontal rotation input (turning left/right). This value is scaled by the controller's `InputYawScale`
function Controller:AddYawInput() end

---Adds roll rotation input (tilting the camera left/right). This value is scaled by the controller's InputRollScale
function Controller:AddRollInput() end

---Adds vertical rotation input (looking up/down). This value is scaled by the controller's InputPitchScale
function Controller:AddPitchInput() end

---The Database module makes it easy to use an SQLite database in your Lua scripts. You can store and load data like player info, settings, or anything else - and you don’t need to worry about opening or closing the database yourself. Just set it up once and run your queries.
---@class Database
Database = {}

---Sets the file path for your database. This only needs to be called once.
---@param path any
function Database:Initialize(path) end

---Runs a SQL command like `CREATE TABLE`, `INSERT`, or `UPDATE`.
---@param query string
---@param params table
---@return boolean
function Database:Execute(query, params) end

---Same as `Execute`, but runs in the background so it won’t freeze the game.
---@param query string
---@param params table
---@param callback any
function Database:ExecuteAsync(query, params, callback) end

---Runs a SQL `SELECT` query and returns a list of rows.
---@param query string
---@param params table
---@return any
function Database:Select(query, params) end

---Same as `Select`, but runs in the background
---@param query string
---@param params table
---@param callback function
function Database:SelectAsync(query, params, callback) end

---Decal spawns a 3D projected material onto surfaces in the world. This is useful for things like graffiti, blood splatters, burn marks, ground targets, or bullet impacts. Decals can fade based on screen size and automatically destroy themselves after a set lifespan.
---@class Decal : Actor
Decal = {}

---Changes the decal’s material at runtime.
---@param material any
function Decal:SetDecalMaterial(material) end

---Returns the currently assigned material.
---@return UMaterialInterface
function Decal:GetDecalMaterial() end

---Creates a dynamic material instance for modifying parameters.
---@return UMaterialInstanceDynamic
function Decal:CreateDynamicMaterialInstance() end

---Returns the dynamic material instance (if previously created).
---@return UMaterialInstanceDynamic|nil
function Decal:GetDecalMaterialInstance() end

---Tints the decal color (if supported by the material).
---@param color any
function Decal:SetDecalColor(color) end

---Gets the current color tint.
---@return Color
function Decal:GetDecalColor() end

---Controls how small the decal appears before fading out.
---@param value any
function Decal:SetFadeScreenSize(value) end

---Returns the current fade screen size threshold.
---@return number
function Decal:GetFadeScreenSize() end

---Begins fade-out after a delay, with optional destruction
---@param startDelay any
---@param duration any
---@param bDestroyOwnerAfterFade any
function Decal:SetFadeOut(startDelay, duration, bDestroyOwnerAfterFade) end

---Fades the decal in over time
---@param startDelay any
---@param duration any
function Decal:SetFadeIn(startDelay, duration) end

---Controls which decals are rendered in front (higher draws later).
---@param sortOrder any
function Decal:SetSortOrder(sortOrder) end

---Gets the current sort order value.
---@return integer
function Decal:GetSortOrder() end

---Discord is a utility class that allows Lua scripts to create, configure, and update Discord Rich Presence. It provides modular functions for setting activity metadata, assets, party info, secrets, and interactive buttons using Unreal Engine’s Discord SDK.
---@class Discord
Discord = {}

---Creates a new Discord activity and applies basic metadata
---@param config table
---@param appId? string
---@param details? string
---@param state? string
---@return UDiscordActivity
function Discord:Initialize(config, appId, details, state) end

---Sets Discord image keys and hover tooltips
---@param activity UDiscordActivity
---@param assets table
---@param largeImage? string
---@param largeText? string
---@param smallImage? string
---@param smallText? string
function Discord:SetAssets(activity, assets, largeImage, largeText, smallImage, smallText) end

---Adds party information to the activity
---@param activity UDiscordActivity
---@param party table
---@param id? string
---@param size? number
---@param max? number
function Discord:SetParty(activity, party, id, size, max) end

---Sets join secrets for enabling Discord join feature
---@param activity UDiscordActivity
---@param secrets table
---@param join? string
function Discord:SetSecrets(activity, secrets, join) end

---Adds one or more clickable buttons to the activity
---@param activity UDiscordActivity
---@param buttons table
---@param label string
---@param url string
function Discord:SetButtons(activity, buttons, label, url) end

---Pushes the constructed activity to Discord Rich Presence.
---@param activity UDiscordActivity
---@param callback? any
function Discord:Update(activity, callback) end

---The Door class creates functional, interactable doors at specified locations in the world. There are various door types, which also allow for custom static meshes. This class provides methos to allow for runtime customisation of doors.
---@class Door
Door = {}

---Broadcasted when the locked state of the door changes.
---@param MulticastDelegate any
function Door:OnDoorLockStateChanged(MulticastDelegate) end

---Broadcasted when doors reach their opened or closed state parameters.
---@param MulticastDelegate any
function Door:OnDoorOpenStateChanged(MulticastDelegate) end

---Broadcasted when one of the proximity tracked actor classes enter or exit the proximity sphere.
---@param MulticastDelegate any
function Door:OnDoorActorProximityStateChanged(MulticastDelegate) end

---Change the static mesh of the door actor.
function Door:SetStaticMesh() end

---Gets whether the door is opened or not.
---@return boolean
function Door:IsOpened() end

---Gets whether the door is locked or not.
---@return boolean
function Door:IsLocked() end

---Gets whether the specified actor is on the front side of the door or not.
---@return boolean
function Door:IsActorInFrontSideOfDoor() end

---Gets the open alpha of the door. Either rotation amount compared to max allowed rotation, or sideways amount compared to the max offset for sliding doors.
---@return number
function Door:GetDoorOpenAlpha() end

---Gets the angle difference between the characters forward vector, and the door collision forward vector.
---@return number
function Door:GetAngleDifferenceBetweenDoorAndCharacter() end

---HCharacter spawns a customizable player character into the world with support for animation, mesh overrides, ragdoll physics, and attachments. It is designed for gameplay characters that need full control over visuals, input, skeletal sockets, and interactions. This class is ideal for roleplay systems, test bots, or any scenario where you need a fully controllable humanoid character
---@class HCharacter : Actor
HCharacter = {}

---Plays a montage animation on the character.
function HCharacter:PlayAnimation() end

---Stops an active montage with an optional blend-out.
function HCharacter:StopAnimation() end

---Attaches a static mesh to a bone/socket on the character.
function HCharacter:AddStaticMeshAttached() end

---Removes a previously attached mesh by ID.
function HCharacter:RemoveStaticMeshAttached() end

---Removes all attached meshes from the character.
function HCharacter:RemoveAllStaticMeshesAttached() end

---Enables or disables player input for movement and look.
function HCharacter:SetInputEnabled() end

---Toggles ragdoll physics on or off.
function HCharacter:SetRagdollMode() end

---Overrides the character’s skeletal mesh.
function HCharacter:SetMesh() end

---Returns the underlying `ACharacter` actor.
function HCharacter:GetPawn() end

---Returns the controlling `APlayerController`.
function HCharacter:GetPlayer() end

---Returns the team value assigned to the character.
function HCharacter:GetTeam() end

---Returns the name of the currently assigned skeletal mesh.
function HCharacter:GetMesh() end

---Returns a `FTransform` for a bone name (e.g., `"hand_r"`).
function HCharacter:GetBoneTransform() end

---Returns true if ragdoll physics are currently active.
function HCharacter:IsInRagdollMode() end

---Returns whether input is currently enabled.
function HCharacter:IsInputEnabled() end

---@class HInventory
HInventory = {}

---HPawn creates a non‑player character (NPC) actor with helper functions for playing animations, attaching meshes, toggling ragdoll, and querying state. Ideal for passive/ambient NPCs, enemies, or scripted actors
---@class HPawn : Actor
HPawn = {}

---Plays a montage animation on the character
---@param montage any
---@param playRate any
---@param startSection string|any
function HPawn:PlayAnimation(montage, playRate, startSection) end

---Stops an active montage with an optional blend-out
---@param blendOutTime any
---@param montage UAnimMontage|any
function HPawn:StopAnimation(blendOutTime, montage) end

---Spawns a `AStaticMeshActor`, attaches it to a bone/socket, and tracks it by ID. Replaces any prior attachment with the same ID. Default socket is `"hand_l"`
---@param id any
---@param staticMesh any
---@param socketName? any
---@return AStaticMeshActor|any
function HPawn:AddStaticMeshAttached(id, staticMesh, socketName) end

---Removes a previously attached mesh by ID
---@param id any
---@return any
function HPawn:RemoveStaticMeshAttached(id) end

---Removes all attached meshes from the character
function HPawn:RemoveAllStaticMeshesAttached() end

---Toggles ragdoll physics on or off
---@param bEnable any
function HPawn:SetRagdollMode(bEnable) end

---Overrides the character’s skeletal mesh
---@param mesh any
function HPawn:SetMesh(mesh) end

---Sets a display/name for the pawn (implementation placeholder calls into pawn)
---@param name any
function HPawn:SetName(name) end

---Assigns a simple team tag on the wrapper
---@param team any
function HPawn:SetTeam(team) end

---Returns the underlying `ACharacter` actor. (may be `nil` until the async spawn finishes)
---@return ACharacter|nil
function HPawn:GetPawn() end

---Returns the name of the currently assigned skeletal mesh
---@return string|nil
function HPawn:GetMesh() end

---Returns a `FTransform` for a bone name (e.g., `"hand_r"`)
---@param boneName any
---@return Transform|nil
function HPawn:GetBoneTransform(boneName) end

---Returns true if ragdoll physics are currently active
---@return boolean
function HPawn:IsInRagdollMode() end

---HPlayer is a high-level wrapper for the local or remote player controller It extends the core functionality of Controller class, providing utility methods and accessors commonly used in gameplay scripting Unlike actors or components, HPlayer is not spawned manually, instead it represents an already-existing controller instance, typically associated with a connected player Each connected player (local or remote) can be accessed and controlled through this class, and a global Players table keeps track of all active instances
---@class HPlayer : Controller
HPlayer = {}

---Retrieves the character currently controlled by this player
---@return APawn
function HPlayer:GetControlledCharacter() end

---Returns the camera's world location
---@return Vector
function HPlayer:GetCameraLocation() end

---Returns the camera's world rotation
---@return FRotator
function HPlayer:GetCameraRotation() end

---Returns the spring arm length, if any
---@return number|nil
function HPlayer:GetCameraArmLength() end

---Starts a fade effect on the camera
---@param FromAlpha number
---@param ToAlpha number
---@param Duration number
---@param Color LinearColor
---@param bShouldFadeAudio boolean
---@param bHoldWhenFinished boolean
function HPlayer:StartCameraFade(FromAlpha, ToAlpha, Duration, Color, bShouldFadeAudio, bHoldWhenFinished) end

---Applies a constant fade at a given opacity
---@param InFadeAmount number
---@param Color LinearColor
---@param bInFadeAudio boolean
function HPlayer:SetManualCameraFade(InFadeAmount, Color, bInFadeAudio) end

---Stops any active fade effect on the camera
function HPlayer:StopCameraFade() end

---Moves the spring arm to a new location
---@param NewLocation Vector
---@param bSweep boolean
---@param bTeleport boolean
function HPlayer:SetCameraLocation(NewLocation, bSweep, bTeleport) end

---Rotates the spring arm in world space
---@param NewRotation Rotator
---@param bSweep boolean
---@param bTeleport boolean
function HPlayer:SetCameraRotation(NewRotation, bSweep, bTeleport) end

---Interpolates the camera's location
---@param Target Vector
---@param DeltaTime number
---@param InterpSpeed number
function HPlayer:TranslateCameraTo(Target, DeltaTime, InterpSpeed) end

---Sets the camera's socket offset (end of spring arm)
---@param Offset Vector
function HPlayer:SetCameraSocketOffset(Offset) end

---Sets the arm length for the spring arm
---@param Length number
---@param bSkipLerp boolean
function HPlayer:SetCameraArmLength(Length, bSkipLerp) end

---Attaches the camera to another scene component
---@param InParent USceneComponent
---@param SocketOffset Vector
---@param BlendSpeed number
---@return boolean
function HPlayer:AttachCameraTo(InParent, SocketOffset, BlendSpeed) end

---Resets the camera to its default state
function HPlayer:ResetCamera() end

---Smoothly rotates the player’s view
---@param Rotation Rotator
---@param Time number
---@param BlendSpeed number
function HPlayer:RotateCameraTo(Rotation, Time, BlendSpeed) end

---Stores a custom value
---@param key any
---@param value any
---@return boolean
function HPlayer:SetValue(key, value) end

---Retrieves a stored custom value
---@param key any
---@return any
function HPlayer:GetValue(key) end

---Returns the player's name
---@return string
function HPlayer:GetName() end

---Returns the player’s ping
---@return number
function HPlayer:GetPing() end

---Checks if this is the local player
---@return boolean
function HPlayer:IsLocalPlayer() end

---Grants an item to the player
---@param key any
---@return ULyraInventoryItemInstance|nil
function HPlayer:GiveItemByKey(key) end

---Removes an item by key
---@param key any
---@return boolean
function HPlayer:RemoveItemByKey(key) end

---Clears the player’s inventory
function HPlayer:ClearInventory() end

---Returns all active players
---@return table
function HPlayer:GetAll() end

---Gets a player by controller reference
---@param Controller APlayerController
---@return HPlayer
function HPlayer:GetByIndex(Controller) end

---Returns the `number` of tracked players
---@return number
function HPlayer:GetCount() end

---Joins particular voice channel id. Only callable by the server/host.
---@param InChannelId number
function HPlayer:JoinVoiceChannel(InChannelId) end

---Leaves particular voice channel id. Only callable by the server/host.
---@param InChannelId number
function HPlayer:LeaveVoiceChannel(InChannelId) end

---Checks if player is present in a provided voice channel. Only callable by the server/host.
---@param InChannelId number
---@return boolean
function HPlayer:IsInVoiceChannel(InChannelId) end

---Mutes this player in a particular voice channel. The player can't talk, but is still able to hear others. Only callable by the server/host.
---@param InChannelId number
function HPlayer:MuteInVoiceChannel(InChannelId) end

---Unmutes this player in a particular voice channel. Only callable by the server/host.
---@param InChannelId number
function HPlayer:UnmuteInVoiceChannel(InChannelId) end

---Checks if player is muted inside a particular voice channel. Only callable by the server/host.
---@param InChannelId number
---@return boolean
function HPlayer:IsMutedInVoiceChannel(InChannelId) end

---Mutes this player for another player. The other player won't be able to hear this player. Only callable by the server/host.
---@param InOtherPlayer APlayerState
function HPlayer:MuteForOtherPlayer(InOtherPlayer) end

---Unmutes this player for another player. Only callable by the server/host.
---@param InOtherPlayer APlayerState
function HPlayer:UnmuteForOtherPlayer(InOtherPlayer) end

---Checks if player is muted for another player. Only callable by the server/host.
---@param InOtherPlayer APlayerState
---@return boolean
function HPlayer:IsMutedForOtherPlayer(InOtherPlayer) end

---Returns all voice channel ids that the player belongs to. Only callable by the server/host.
---@return table
function HPlayer:GetVoiceChannels() end

---Checks if the player is currently talking. Only callable by the **local** player.
---@return boolean
function HPlayer:IsTalking() end

---Returns current amplitude of the voice during talking. Only callable by the **local** player.
---@return number
function HPlayer:GetVoiceAmplitude() end

---Sets threshold at which the voice noise gate cuts off the voice. Only callable by the **local** player.
---@param InThreshold number
function HPlayer:SetMicNoiseGateThreshold(InThreshold) end

---Sets threshold at which the voice system interprets our voice as "silence". When the silence is detected, no information about the audio will be sent. Only callable by the **local** player.
---@param InThreshold number
function HPlayer:SetMicSilenceDetectionThreshold(InThreshold) end

---Returns threshold at which the voice noise gate cuts off the voice. Only callable by the **local** player.
---@return number
function HPlayer:GetMicNoiseGateThreshold() end

---Returns threshold at which the voice system interprets our voice as "silence". When the silence is detected. Only callable by the **local** player.
---@return number
function HPlayer:GetMicSilenceDetectionThreshold() end

---HVehicle constructor and functions. This allows you to spawn a vehicle actor in the world and perform logical actions through class methods. This class also provides getter methods, allowing you to obtain data relating to specific vehicle actors.
---@class HVehicle
HVehicle = {}

---Sets the throttle input for the vehicle.
---@param value any
function HVehicle:SetThrottleInput(value) end

---Sets the steering input for the vehicle.
---@param value any
function HVehicle:SetSteeringInput(value) end

---Sets the brake input for the vehicle.
---@param value any
function HVehicle:SetBrakeInput(value) end

---Sets the handbrake state for the vehicle.
---@param enabled any
function HVehicle:SetHandBrakeInput(enabled) end

---Sets the horn state for the vehicle.
---@param state any
function HVehicle:Horn(state) end

---Holds the engine starter for a specified duration.
---@param startTime? any
function HVehicle:HoldStarter(startTime) end

---Releases the engine starter.
function HVehicle:ReleaseStarter() end

---Stops the engine.
function HVehicle:StopEngine() end

---Sets the engine health.
---@param arg1 any
function HVehicle:SetEngineHealth(arg1) end

---Gets the engine/vehicle health.
---@return number|any
function HVehicle:GetEngineHealth() end

---Adds fuel to the vehicle’s current fuel level.
---@param arg1 any
function HVehicle:AddFuel(arg1) end

---Sets the fuel level of the vehicle.
---@param arg1 any
function HVehicle:SetFuel(arg1) end

---Gets the current fuel ratio of the vehicle.
---@return any
function HVehicle:GetFuelRatio() end

---Returns if the vehicle is currently in reverse gear.
---@return any
function HVehicle:IsInReverse() end

---Gets the normalized engine RPM.
---@return any
function HVehicle:GetRPMRatio() end

---Returns the total number of wheels on the vehicle.
---@return any
function HVehicle:GetNumberOfWheels() end

---Returns how many wheels are currently touching the ground.
---@return any
function HVehicle:GetNumberOfWheelsTouchingGround() end

---Returns how many drive wheels are drive wheels and touching the ground.
---@return any
function HVehicle:GetNumberOfDriveWheelsTouchingGround() end

---Returns the mass per wheel.
---@return any
function HVehicle:GetMassPerWheel() end

---Returns whether the vehicle is currently braking.
---@return any
function HVehicle:IsBraking() end

---Controls whether the vehicle is allowed to go to sleep (physics idle).
---@param enabled any
function HVehicle:SetCanSleep(enabled) end

---Forces the vehicle into or out of sleeping state.
---@param enabled any
function HVehicle:SetSleeping(enabled) end

---Applies airborne physics behavior once (used when the vehicle is in the air).
function HVehicle:ApplyAirbornePhysics() end

---Returns the vehicle’s setup data.
---@return UModularVehicleData|any
function HVehicle:GetSetup() end

---Returns the wheels on the vehicle.
---@return any
function HVehicle:GetWheels() end

---Updates vehicle components with additional wheels.
---@param additionalWheels any
function HVehicle:UpdateComponents(additionalWheels) end

---Requests a direct move towards a velocity (AI/navigation helper).
---@param moveVelocity any
---@param forceMaxSpeed? any
function HVehicle:RequestDirectMove(moveVelocity, forceMaxSpeed) end

---Requests movement through a new move input vector (AI/navigation helper).
---@param inputVector any
function HVehicle:RequestPathMove(inputVector) end

---Stops applying further movement (usually zeroes acceleration).
function HVehicle:StopActiveMovement() end

---Stops movement immediately but continues following the current navigation path.
function HVehicle:StopMovementKeepPathing() end

---Sets replicated cosmetic data on the server.
---@param data any
function HVehicle:SetCosmeticDataOnServer(data) end

---Whether the vehicle is considered flying.
---@return any
function HVehicle:IsFlying() end

---Whether the vehicle is falling.
---@return any
function HVehicle:IsFalling() end

---Whether the vehicle is moving on the ground.
---@return any
function HVehicle:IsMovingOnGround() end

---Whether the vehicle is swimming (moving through fluid).
---@return any
function HVehicle:IsSwimming() end

---Whether the nav movement considers the vehicle “crouching” (rare for vehicles, but exposed).
---@return any
function HVehicle:IsCrouching() end

---Gets the current velocity used by nav movement.
---@return any
function HVehicle:GetVelocityForNavMovement() end

---Gets the maximum speed used for navigation.
---@return any
function HVehicle:GetMaxSpeedForNavMovement() end

---Sets the right indicator/blinker state.
---@param arg1 any
function HVehicle:SetRightIndicator(arg1) end

---Sets the left indicator/blinker state.
---@param arg1 any
function HVehicle:SetLeftIndicator(arg1) end

---Sets the reverse light state.
---@param arg1 any
function HVehicle:SetReverseLight(arg1) end

---Sets the red light intensity (e.g. emergency light).
---@param Value any
function HVehicle:SetRedLightIntensity(Value) end

---Sets overall light emissive strength.
---@param Value any
function HVehicle:SetLightsEmissiveStrength(Value) end

---Sets indicator light intensity.
---@param Value any
function HVehicle:SetIndicatorLightsIntensity(Value) end

---Sets indicator blink animation speed.
---@param Value any
function HVehicle:SetIndicatorAnimationSpeed(Value) end

---Sets the hazard lights state.
---@param NewState any
function HVehicle:SetHazardLight(NewState) end

---Sets the brake light state manually.
---@param arg1 any
function HVehicle:SetBrakeLight(arg1) end

---Toggles the siren state if a siren component is present.
---@param arg1 any
function HVehicle:SetSirenState(arg1) end

---Sets siren light emission strength.
---@param arg1 any
function HVehicle:SetSirenEmissionStrength(arg1) end

---Sets the siren red color.
---@param NewColor any
function HVehicle:SetSirenRedColor(NewColor) end

---Sets the siren blue color.
---@param NewColor any
function HVehicle:SetSirenBlueColor(NewColor) end

---Sets the siren base color.
---@param NewColor any
function HVehicle:SetSirenBaseColor(NewColor) end

---Sets the siren animation speed.
---@param Speed any
function HVehicle:SetSirenAnimationSpeed(Speed) end

---Weapons are entities with firing, reloading and aiming functionalities They are fully customizable, all pieces of the weapon can be changed with immense possibility of creation
---@class HWeapon : Actor
HWeapon = {}

---The Input class provides a way to listen for key events such as presses or releases. You can bind custom functions to specific keys, allowing for flexible input handling.
---@class Input
Input = {}

---Binds a function to event listener type for a specific key.
---@param Key string
---@param Callback function
---@param ListenerType? any
function Input:BindKey(Key, Callback, ListenerType) end

---Interactable allows you to spawn a HInteractableActor in the world with one or more interaction options. Each option supports text, subtext, input action, ability class, and a Lua callback fired when the player interacts.
---@class Interactable
Interactable = {}

---Sets the Actor to be used for interactions if attaching to a pre-existing actor
---@param actor any
function Interactable:SetInteractableProp(actor) end

---Adds an interaction option to the interactable
---@param option any
function Interactable:AddInteractionOption(option) end

---Sets the relative location of the interaction point
---@param location any
function Interactable:SetInteractionPointRelativeLocation(location) end

---Sets the absolute location of the interaction point
---@param location any
function Interactable:SetInteractivePointAbsoluteLocation(location) end

---The LevelInstance API provides a simple interface for spawning and managing dynamically loaded level instances at runtime
---@class LevelInstance
LevelInstance = {}

---Hides the level instance while keeping it loaded in memory This improves performance when you need to temporarily hide a level without unloading it
function LevelInstance:Hide() end

---Makes a hidden level instance visible again
function LevelInstance:Show() end

---Completely unloads the level instance from memory, freeing up resources
function LevelInstance:Unload() end

---Reloads a previously unloaded level instance
function LevelInstance:Reload() end

---Returns whether the level instance is currently hidden
---@return boolean
function LevelInstance:IsHidden() end

---Returns whether the level instance is currently loaded in memory
---@return boolean
function LevelInstance:IsLoaded() end

---Registers a callback function to be called when the level becomes visible
---@param Callback function Function to execute when the level is shown
function LevelInstance:OnShown(Callback) end

---Registers a callback function to be called when the level is hidden
---@param Callback function Function to execute when the level is hidden
function LevelInstance:OnHidden(Callback) end

---Registers a callback function to be called when the level finishes loading
---@param Callback function Function to execute when the level is loaded
function LevelInstance:OnLoaded(Callback) end

---Registers a callback function to be called when the level is unloaded
---@param Callback function Function to execute when the level is unloaded
function LevelInstance:OnUnloaded(Callback) end

---Light is a callable class that simplifies the process of spawning and configuring dynamic lights in Unreal Engine. It supports three light types-Point, Spot, and Rect-and automatically sets up location, rotation, color, intensity, attenuation, and shadow settings. The returned wrapper provides unified access to both the underlying light actor and its component, making it easy to manipulate lights in real time through Lua scripts.
---@class Light : Actor
Light = {}

---Enables/disables the light
function Light:ToggleEnabled() end

---Returns boolean of enabled status of light
---@return boolean
function Light:IsEnabled() end

---Returns the current color of the light
---@return Color
function Light:GetLightColor() end

---Returns brightness amount
---@return integer
function Light:GetBrightness() end

---Set the color of the light
---@param NewLightColor Color
function Light:SetLightFColor(NewLightColor) end

---Set the color of the light
---@param NewLightColor LinearColor
function Light:SetLightColor(NewLightColor) end

---Sets the scale of the light function projection
---@param NewLightFunctionScale Vector
function Light:SetLightFunctionScale(NewLightFunctionScale) end

---Sets a material to use as the light function (gobo effect)
---@param NewLightFunctionMaterial UMaterialInterface
function Light:SetLightFunctionMaterial(NewLightFunctionMaterial) end

---Controls how far the light function effect fades out
---@param NewLightFunctionFadeDistance number
function Light:SetLightFunctionFadeDistance(NewLightFunctionFadeDistance) end

---Sets how the light's intensity is measured. Options include unitless values, lumens, candelas, or exposure values (EV)
---@param NewIntensityUnits ELightUnits
function Light:SetIntensityUnits(NewIntensityUnits) end

---Sets the distance at which the light has no effect
---@param NewRadius number
function Light:SetAttenuationRadius(NewRadius) end

---Sets whether this light casts shadows
---@param bNewValue boolean
function Light:SetCastShadows(bNewValue) end

---Enable or disable whether this light casts volumetric shadows
---@param bNewValue boolean
function Light:SetCastVolumetricShadow(bNewValue) end

---Enable or disable this light's influence on reflections
---@param bNewValue boolean
function Light:SetAffectReflection(bNewValue) end

---Enable or disable this light's contribution to global illumination
---@param bNewValue boolean
function Light:SetAffectGlobalIllumination(bNewValue) end

---Controls how much this light contributes to the volumetric lighting system
---@param NewIntensity number
function Light:SetVolumetricScatteringIntensity(NewIntensity) end

---Enable or disable using Kelvin temperature for light color
---@param bNewValue boolean
function Light:SetUseTemperature(bNewValue) end

---Set the color temperature in Kelvin (only affects light if `SetUseTemperature(true)` is enabled)
---@param NewTemperature number
function Light:SetTemperature(NewTemperature) end

---Sets the outer cone angle for spot lights
---@param NewOuterConeAngle number
function Light:SetOuterConeAngle(NewOuterConeAngle) end

---Sets the inner cone angle for spot lights
---@param NewInnerConeAngle number
function Light:SetInnerConeAngle(NewInnerConeAngle) end

---Sets the width of the source rectangle for rect lights
---@param NewValue number
function Light:SetSourceWidth(NewValue) end

---Sets the height of the source rectangle for rect lights
---@param NewValue number
function Light:SetSourceHeight(NewValue) end

---Assigns a texture to the rect light source
---@param NewValue UTexture
function Light:SetSourceTexture(NewValue) end

---Controls the length of the barn doors for rect lights
---@param NewValue number
function Light:SetBarnDoorLength(NewValue) end

---Controls the angle of the barn doors for rect lights
---@param NewValue number
function Light:SetBarnDoorAngle(NewValue) end

---Set the radius of the source for point lights
---@param NewValue number
function Light:SetSourceRadius(NewValue) end

---Set the radius of the soft source effect for point lights
---@param NewValue number
function Light:SetSoftSourceRadius(NewValue) end

---Set the source length for tube-style light emission
---@param NewValue number
function Light:SetSourceLength(NewValue) end

---NiagaraParticle allows you to spawn advanced visual effects using Unreal Engine’s Niagara VFX system. Niagara is a modular particle system designed for real-time simulations such as fire, smoke, sparks, explosions, magic, trails, and complex environmental effects. This class makes it easy to trigger those systems at runtime, giving you dynamic control over visuals, behavior, and performance features like pooling and auto-destructionng.
---@class Niagara
Niagara = {}

---Notification creates a temporary popup widget on the player's HUD with a type, and timeout. These are useful for alerts, ability failures, errors, status info, or short-lived feedback messages. The popups auto-fade after a set time and do not require manual cleanup
---@class Notification
Notification = {}

---Particle allows you to spawn and control legacy visual effects created using Unreal Engine’s deprecated Cascade particle system. Cascade was the original VFX solution used for simulating explosions, fire, smoke, and other environmental effects before Niagara was introduced. While still supported, it is no longer maintained and should only be used for older assets that haven't been converted to Niagara
---@class Particle
Particle = {}

---Changes the particle system to a different UParticleSystem asset at runtime
function Particle:SetTemplate() end

---Sets a material parameter by name for the emitter
function Particle:SetMaterialParameter() end

---Creates or retrieves a dynamic material instance for the particle system
function Particle:CreateNamedDynamicMaterialInstance() end

---Returns how many particles are currently active (useful for pooling or gameplay checks)
function Particle:GetNumActiveParticles() end

---The SceneCapture module provides a simple interface for creating scene capture components that render the game world to render targets. This is useful for creating security cameras, mirrors, portals, picture-in-picture effects, and more.
---@class scenecapture
scenecapture = {}

---Makes the scene capture automatically follow the player's camera position and rotation.
---@param updateInterval? any
function scenecapture:FollowPlayerCamera(updateInterval) end

---Stops the scene capture from following the player camera.
function scenecapture:StopFollowing() end

---Sets the world position and rotation of the scene capture.
---@param location any
---@param rotation any
function scenecapture:SetTransform(location, rotation) end

---Sky is a callable class that spawns and configures the Ultra Dynamic Sky and Ultra Dynamic Weather systems in your level. This gives you real-time control over time of day, weather effects, sun and moon properties, cloud coverage, and atmosphere settings. Ideal for dynamic open-world environments, the Sky system allows for fully procedural skies that change over time or in response to scripted events.
---@class Sky
Sky = {}

---Sets the time of day in 24h format (e.g. `1330` for 1:30 PM)
---@param time number
function Sky.SetTimeOfDay(time) end

---Returns the current time of day in minutes (0-2400).
---@return number
function Sky.GetTimeOfDay() end

---Toggles automatic time progression
---@param enabled boolean
function Sky.SetAnimateTimeOfDay(enabled) end

---Changes the current weather type
---@param newWeather WeatherType
---@param transitionTime any
function Sky.ChangeWeather(newWeather, transitionTime) end

---Returns the current weather type
---@return WeatherType
function Sky.GetWeather() end

---Changes the sky rendering mode (e.g. fully dynamic, hybrid)
---@param mode number
function Sky.SetSkyMode(mode) end

---Sets the density of clouds in the sky. Accepted range: 0-10
---@param coverage number
function Sky.SetCloudCoverage(coverage) end

---Sets the tint color of the volumetric clouds
---@param color LinearColor
function Sky.SetVolumetricCloudColor(color) end

---Adjusts atmospheric fog intensity
---@param fog number
function Sky.SetFog(fog) end

---Adjusts global sky contrast
---@param contrast number
function Sky.SetContrast(contrast) end

---Sets overall brightness of the sky
---@param intensity number
function Sky.SetOverallIntensity(intensity) end

---Controls how bright the sky is at night
---@param brightness number
function Sky.SetNightBrightness(brightness) end

---Enables or disables the aurora borealis effect
---@param bool boolean
function Sky.EnableAurora(bool) end

---Sets a texture to be used for the moon
---@param texture Texture
function Sky.SetMoonTexture(texture) end

---Rotates the moon texture in degrees
---@param rotation number
function Sky.SetMoonTextureRotation(rotation) end

---Adjusts the moon's vertical screen offset
---@param offset number
function Sky.SetMoonVerticalOffset(offset) end

---Scales the size of the visible moon
---@param scale number
function Sky.SetMoonScale(scale) end

---Sets the moon phase manually (0-1 where 0 = new moon, 1 = full moon)
---@param phase number
function Sky.SetMoonPhase(phase) end

---Controls how bright the glow around the moon appears
---@param intensity number
function Sky.SetMoonGlowIntensity(intensity) end

---Controls how much light the moon casts in the scene
---@param intensity number
function Sky.SetMoonLightIntensity(intensity) end

---Sets the light color emitted by the moon
---@param color LinearColor
function Sky.SetMoonColor(color) end

---Adjusts the visible size of the sun
---@param radius number
function Sky.SetSunRadius(radius) end

---Controls how much light the sun emits
---@param intensity number
function Sky.SetSunLightIntensity(intensity) end

---The Sound class provides a high-level interface for playing and controlling both 2D and 3D audio in-game. It allows you to spawn sounds at specific locations, adjust playback properties such as volume, pitch, and attenuation, and apply effects like fading, filtering, and modulation. The class also exposes functions for querying playback state, retrieving audio analysis data (such as FFT and envelope data), and customizing audio routing and parameters.
---@class Sound
Sound = {}

---Starts playing the targeted audio component’s sound.
---@param startTime number Time offset (in seconds) to begin playback from
function Sound:Play(startTime) end

---Stops the audio component’s sound immediately and issues any relevant delegates.
function Sound:Stop() end

---Cues a stop request after a given delay (in seconds). Stops immediately if `DelayTime <= 0`.
---@param delayTime number Delay before stopping the sound
function Sound:StopDelayed(delayTime) end

---Fades the sound in over a duration with optional volume curve
---@param FadeInDuration any
---@param FadeVolumeLevel? any
---@param StartTime? any
---@param FadeCurve? any
function Sound:FadeIn(FadeInDuration, FadeVolumeLevel, StartTime, FadeCurve) end

---Fades the sound out over a duration with optional volume curve
---@param FadeOutDuration number duration of fade-out
---@param FadeVolumeLevel? number final volume level
---@param FadeCurve any
function Sound:FadeOut(FadeOutDuration, FadeVolumeLevel, FadeCurve) end

---Pauses or resumes the audio component’s playback
---@param bPause boolean
function Sound:SetPaused(bPause) end

---Sets a new global volume multiplier for the sound
---@param NewVolumeMultiplier number
function Sound:SetVolumeMultiplier(NewVolumeMultiplier) end

---Sets a new pitch multiplier for the sound
---@param NewPitchMultiplier number Multiplier for playback pitch (e.g., 1.0 is normal pitch)
function Sound:SetPitchMultiplier(NewPitchMultiplier) end

---Marks the sound as UI sound (used for mixing purposes)
---@param bInUISound boolean Whether this sound should be treated as a UI sound
function Sound:SetUISound(bInUISound) end

---Changes the sound asset being played by the component
---@param NewSound USoundBase
function Sound:SetSound(NewSound) end

---Enables/disables a low-pass filter for this sound
---@param InLowPassFilterEnabled boolean Whether the LPF is enabled
function Sound:SetLowPassFilterEnabled(InLowPassFilterEnabled) end

---Sets the cutoff frequency (Hz) for the low-pass filter
---@param InLowPassFilterFrequency number Frequency threshold for LPF (in Hz)
function Sound:SetLowPassFilterFrequency(InLowPassFilterFrequency) end

---Enables/disables a high-pass filter for this sound
---@param InHighPassFilterEnabled boolean Whether the HPF is enabled
function Sound:SetHighPassFilterEnabled(InHighPassFilterEnabled) end

---Sets the cutoff frequency (Hz) for the high-pass filter
---@param InHighPassFilterFrequency number Frequency threshold for HPF (in Hz)
function Sound:SetHighPassFilterFrequency(InHighPassFilterFrequency) end

---Sets the send level to a specific submix
---@param Submix USoundSubmixBase
---@param SendLevel number Volume level of the send
function Sound:SetSubmixSend(Submix, SendLevel) end

---Sets how much audio is sent to an Audio Bus before source effects
---@param AudioBus UAudioBus Audio bus to send to pre-effects
---@param AudioBusSendLevel number Volume level of the send
function Sound:SetAudioBusSendPreEffect(AudioBus, AudioBusSendLevel) end

---Sets how much audio is sent to an Audio Bus after source effects
---@param AudioBus UAudioBus Audio bus to send to pre-effects
---@param AudioBusSendLevel number Volume level of the send
function Sound:SetAudioBusSendPostEffect(AudioBus, AudioBusSendLevel) end

---Sets the send level to a Source Bus before effect processing
---@param SoundSourceBus USoundSourceBus Source bus to send to pre-effects
---@param SourceBusSendLevel number Volume level of the send
function Sound:SetSourceBusSendPreEffect(SoundSourceBus, SourceBusSendLevel) end

---Sets the send level to a Source Bus after effect processing
---@param SoundSourceBus USoundSourceBus Source bus to send to pre-effects
---@param SourceBusSendLevel number Volume level of the send
function Sound:SetSourceBusSendPostEffect(SoundSourceBus, SourceBusSendLevel) end

---Adjusts the playback volume smoothly over time using a curve
---@param AdjustVolumeDuration number Time to reach the target volume
---@param AdjustVolumeLevel number Target volume level
---@param FadeCurve EAudioFaderCurve Curve used for adjustment
function Sound:AdjustVolume(AdjustVolumeDuration, AdjustVolumeLevel, FadeCurve) end

---Returns whether the sound is currently playing
---@return boolean
function Sound:IsPlaying() end

---Returns whether the sound is virtualized (paused due to distance or other factors)
---@return boolean
function Sound:IsVirtualized() end

---Returns the current play state of the audio component
---@return EAudioComponentPlayState Enum indicating current playback state
function Sound:GetPlayState() end

---Checks if the current sound has precomputed FFT data available
---@return boolean
function Sound:HasCookedFFTData() end

---Checks if the current sound has amplitude envelope data
---@return boolean
function Sound:HasCookedAmplitudeEnvelopeData() end

---Gets the current-time amplitude envelope data of the sounds playing on the audio component. Envelope data is not averaged or interpolated. Instead an array of data with all playing sound waves with cooked data is returned.
---@return boolean|TArray
function Sound:GetCookedEnvelopeDataForAllPlayingSounds() end

---Gets the current amplitude envelope value of the sound
---@param OutEnvelopeData number Output variable for the current envelope value
---@return boolean
function Sound:GetCookedEnvelopeData(OutEnvelopeData) end

---Gets the current-time cooked spectral data of the sounds playing on the audio component. Spectral data is not averaged or interpolated. Instead an array of data with all playing sound waves with cooked data is returned.
---@return boolean|TArray
function Sound:GetCookedFFTDataForAllPlayingSounds() end

---Gets the spectral FFT data for specified frequencies
---@param FrequenciesToGet TArray List of frequencies to retrieve data for
---@param OutSoundWaveSpectralData TArray Output array for spectral data
---@return boolean
function Sound:GetCookedFFTData(FrequenciesToGet, OutSoundWaveSpectralData) end

---Sets a named integer parameter on the sound
---@param InName string Name of the parameter
---@param InInt integer Value to set
function Sound:SetIntParameter(InName, InInt) end

---Sets a named float parameter on the sound
---@param InName string Name of the parameter
---@param InFloat number Value to set
function Sound:SetFloatParameter(InName, InFloat) end

---Sets a named boolean parameter on the sound
---@param InName string Name of the parameter
---@param InBool boolean Value to set
function Sound:SetBoolParameter(InName, InBool) end

---Sets a named wave parameter on the sound
---@param InName string Name of the parameter
---@param InWave USoundWave Wave to assign
function Sound:SetWaveParameter(InName, InWave) end

---Sets the attenuation settings for the sound
---@param InAttenuationSettings USoundAttenuation The sound attenuation instance used to be set
function Sound:SetAttenuationSettings(InAttenuationSettings) end

---Sets the attenuation settings for the sound by overriding
---@param InAttenuationSettings FSoundAttenuationSettings The sound attenuation structure used to override the attenuation settings
function Sound:SetAttenuationOverrides(InAttenuationSettings) end

---Modifies the attenuation settings on the component
---@param InAttenuationSettings FSoundAttenuationSettings Updated settings to apply
function Sound:AdjustAttenuation(InAttenuationSettings) end

---Retrieves the current attenuation settings applied to the sound
---@param OutAttenuationSettings FSoundAttenuationSettings Output structure to receive settings
---@return boolean
function Sound:BP_GetAttenuationSettingsToApply(OutAttenuationSettings) end

---Controls whether the audio is output only to the bus
---@param bInOutputToBusOnly boolean Whether to route output only to the bus
function Sound:SetOutputToBusOnly(bInOutputToBusOnly) end

---Overrides the default attenuation behavior
---@param bInOverrideAttenuation boolean Whether to override attenuation settings
function Sound:SetOverrideAttenuation(bInOverrideAttenuation) end

---Sets modulation routing for a destination
---@param Modulators USoundModulatorBase Modulators to use
---@param Destination EModulationDestination Where to apply modulation
---@param RoutingMethod EModulationRouting Method of routing modulators
function Sound:SetModulationRouting(Modulators, Destination, RoutingMethod) end

---Adds modulators to existing modulation routing
---@param Modulators USoundModulatorBase Modulators to add
---@param Destination EModulationDestination Where to apply added modulators
function Sound:AddModulationRouting(Modulators, Destination) end

---Removes modulators from existing routing
---@param Modulators USoundModulatorBase Modulators to remove
---@param Destination EModulationDestination Where to remove modulators from
function Sound:RemoveModulationRouting(Modulators, Destination) end

---Gets active modulators for a given modulation destination
---@param Destination EModulationDestination Which destination to query
---@return any
function Sound:GetModulators(Destination) end

---Plays the sound aligned to a quantization boundary using a clock handle
---@param WorldContextObject UObject Context object, for example the world.
---@param InClockHandle UQuartzClockHandle Handle to the clock.
---@param InQuantizationBoundary FQuartzQuantizationBoundary Quantization boundary.
---@param InDelegate Delegate Delegate to call on completion.
---@param InStartTime? number Optional start time.
---@param InFadeInDuration? number Fade-in duration.
---@param InFadeVolumeLevel? number Target volume.
---@param InFadeCurve? EAudioFaderCurve Fade curve.
function Sound:PlayQuantized(WorldContextObject, InClockHandle, InQuantizationBoundary, InDelegate, InStartTime, InFadeInDuration, InFadeVolumeLevel, InFadeCurve) end

---StaticMesh is a callable class for spawning a static mesh actor into the world with configurable collision behavior. It wraps Unreal’s AStaticMeshActor and its UStaticMeshComponent, giving direct access to mesh, mobility, transform, materials, and all standard component functions. This is ideal for props, obstacles, architecture, or decorative geometry in your scene
---@class StaticMesh : Actor
StaticMesh = {}

---Changes the mesh to another asset at runtime
---@param StaticMesh any
function StaticMesh:SetStaticMesh(StaticMesh) end

---Applies a material to the mesh by index
---@param ElementIndex any
---@param Material any
function StaticMesh:SetMaterial(ElementIndex, Material) end

---Changes the mesh’s collision mode after spawn
---@param CollisionType any
function StaticMesh:SetCollisionEnabled(CollisionType) end

---Sets whether the mesh is movable, static, or stationary
---@param Mobility any
function StaticMesh:SetMobility(Mobility) end

---TextRender creates 3D floating text in the world that always faces forward by default. It’s useful for labeling objects, creating signs, markers, or displaying messages in the game environment. The text can be customized with different fonts, colors, sizes, and rotations, making it suitable for both debug information and immersive in-world displays
---@class TextRender : Actor
TextRender = {}

---Updates the text content
---@param message string
function TextRender:SetText(message) end

---Changes the text color
---@param Color Color
function TextRender:SetTextRenderColor(Color) end

---Changes the font to an engine enum or a loaded asset
---@param Font FontType
function TextRender:SetFont(Font) end

---Sets horizontal scale (width)
---@param scale number
function TextRender:SetXScale(scale) end

---Sets vertical scale (depth)
---@param scale number
function TextRender:SetYScale(scale) end

---A global utility class for scheduling delayed or repeating callbacks Provides both classic timer-based control and coroutine-style asynchronous flows for scripting convenience
---@class Timer
Timer = {}

---Schedules a one-time callback to run on the next engine tick
---@param callback fun(...) Callback function.
function Timer.SetNextTick(callback) end

---Schedules a one-time callback to execute after a delay (in milliseconds)
---@param callback fun(...) Callback function.
---@param timeout number timeout length
function Timer.SetTimeout(callback, timeout) end

---Runs the callback repeatedly every interval_ms milliseconds until cleared
---@param callback fun(...) Callback function.
---@param interval number interval amount
---@return number
function Timer.SetInterval(callback, interval) end

---Alias of Timer.ClearTimeout
---@param myIntervalId number timer id
function Timer.ClearInterval(myIntervalId) end

---Stops a one-shot or repeating timer by ID
---@param myIntervalId number timer id
function Timer.ClearTimeout(myIntervalId) end

---Pauses a currently active timer
---@param myIntervalId number timer id
function Timer.Pause(myIntervalId) end

---Resumes a paused timer
---@param myIntervalId number timer id
function Timer.Resume(myIntervalId) end

---Returns true if a timer is still active and not cleared or expired
---@param myIntervalId number timer id
---@return boolean
function Timer.IsValid(myIntervalId) end

---Returns true if the timer is currently paused
---@param myIntervalId number timer id
---@return boolean
function Timer.IsPaused(myIntervalId) end

---Returns how much time (in milliseconds) has passed since the timer started or last ran
---@param myIntervalId number timer id
---@return boolean
function Timer.GetElapsedTime(myIntervalId) end

---Returns the number of milliseconds left before the next callback execution
---@param myIntervalId number timer id
---@return number
function Timer.GetRemainingTime(myIntervalId) end

---Manually invalidates a timer handle so that it won't run again, even if not cleared
---@param myIntervalId number timer id
function Timer.Invalidate(myIntervalId) end

---Returns true if a timer has a valid handle, even if paused
---@param myIntervalId number timer id
---@return boolean
function Timer.HasHandle(myIntervalId) end

---Restarts a timer with the same delay and arguments, resetting its elapsed time
---@param myIntervalId number timer id
function Timer.ResetElapsedTime(myIntervalId) end

---Coroutine-safe delay method that pauses execution for the given seconds, then runs the callback
---@param worldContext any HPlayer or HWorld
---@param seconds number amount of time to delay
---@param function_ function callback
function Timer.Delay(worldContext, seconds, function_) end

---Runs a Lua function as a coroutine thread, similar to FiveM behavior
---@param callback fun(...) Callback function.
function Timer.CreateThread(callback) end

---Coroutine-only delay (must be called from inside Timer.CreateThread)
---@param waitTime number time in milliseconds
function Timer.Wait(waitTime) end

---Trace is a static utility class used for performing line traces (raycasts) and shape-based sweeps in the world. These functions are commonly used for detecting collisions, line-of-sight checks, target selection, and environmental interactions. Trace supports multiple geometry types including lines, spheres, capsules, and boxes - with both single-hit and multi-hit versions
---@class Trace
Trace = {}

---Performs a raycast between two points and returns the first blocking hit (if any)
---@param start Vector
---@param endPos Vector
---@return FHitResult|nil
function Trace.LineSingle(start, endPos) end

---Performs a raycast between two points and returns all hit results (blocking and overlapping)
---@param start Vector
---@param endPos Vector
---@return TArray|nil
function Trace.LineMulti(start, endPos) end

---Casts a sphere from start to end and returns the first blocking hit
---@param start Vector
---@param endPos Vector
---@param radius number
---@return FHitResult|nil
function Trace.SphereSingle(start, endPos, radius) end

---Casts a sphere from start to end and returns all hit results
---@param start Vector
---@param endPos Vector
---@param radius number
---@return FHitResult|nil
function Trace.SphereMulti(start, endPos, radius) end

---Performs a box sweep and returns the first hit
---@param start Vector
---@param endPos Vector
---@param extent Vector
---@param orientation Rotator
---@return FHitResult|nil
function Trace.BoxSingle(start, endPos, extent, orientation) end

---Performs a box sweep and returns all hits
---@param start Vector
---@param endPos Vector
---@param extent Vector
---@param orientation Rotator
---@return TArray|nil
function Trace.BoxMulti(start, endPos, extent, orientation) end

---Sweeps a capsule shape and returns the first hit
---@param start Vector
---@param endPos Vector
---@param radius number
---@param height number
---@return FHitResult|nil
function Trace.CapsuleSingle(start, endPos, radius, height) end

---Sweeps a capsule shape and returns all hits
---@param start Vector
---@param endPos Vector
---@param radius number
---@param height number
---@return TArray|nil
function Trace.CapsuleMulti(start, endPos, radius, height) end

---Trigger creates a shape-based volume in the world that detects when other actors overlap it. These triggers are useful for gameplay logic like entering zones, starting scripted events, teleporting players, or detecting proximity. Supported shapes include spheres, boxes, and capsules. You can assign a Lua callback to respond to overlaps and optionally restrict which classes are allowed to trigger them
---@class Trigger : Actor
Trigger = {}

---WebUI is a class that creates and manages web-based user interfaces within an application. It allows developers to display web content (URLs or HTML) as interactive widgets with full browser functionality.
---@class WebUI
WebUI = {}

---Brings the interface to the top of the UI stack
function WebUI:BringToFront() end

---Sets the Z-Index for the UI in the stack
---@param order number
function WebUI:SetStackOrder(order) end

---Sets what type of input the UI receives
---@param arg1 any
---@param arg2 any
---@param arg3 any
function WebUI:SetInputMode(arg1, arg2, arg3) end

---Registers a Lua event by name with args
---@param eventName string
---@param function_ function
---@param callback any optional
function WebUI:RegisterEventHandler(eventName, function_, callback) end

---Sends an event by name to JS with args through message events
---@param eventName string
---@param payload any
function WebUI:SendEvent(eventName, payload) end

---Deactivates and destroys the WebUI Instance
function WebUI:Destroy() end

---The Widget class lets Lua scripts spawn User Widgets (Blueprint classes) or native Unreal Widgets and then manipulate them exactly as you would in Blueprints. It is the building‑block for creating 2‑D user interfaces in‑game.
---@class Widget
Widget = {}

---Sets the visibility of the widget on screen
---@param visibility number 0 Hidden, 1 Visible, 2 VisibleNotHitTestable
function Widget:SetVisibility(visibility) end

---Returns the current visibility state
---@return ESlateVisibility
function Widget:GetVisibility() end

---Gives keyboard / game‑pad focus to this widget
function Widget:SetFocus() end

---Moves this widget to the top‑most Z‑order
function Widget:BringToFront() end

---Adds the widget to the game viewport and stretches it full‑screen
function Widget:AddToViewport() end

---Adds another widget as a child, if parent widget is a Panel
---@param widget any
function Widget:AddChild(widget) end

---Sets the widget for a given slot by name, if this is a **UserWidget**
---@param name string
---@param widget UWidget
function Widget:SetContentForSlot(name, widget) end

---Sets anchors / position / size when the widget is a child of a **CanvasPanel**
---@param position Vector2D
---@param size Vector2D
function Widget:SetCanvasLayout(position, size) end

---Calls any Blueprint function or event on the underlying widget and returns its results
---@param widget any
function Widget:CallBlueprintEvent(widget) end

---Binds a Blueprint dispatcher and returns the Lua callback reference
function Widget:BindBlueprintEventDispatcher() end

---Unbinds a previously bound dispatcher
function Widget:UnbindBlueprintEventDispatcher() end

---Sets a Blueprint variable directly
function Widget:SetBlueprintPropertyValue() end

---Gets a Blueprint variable value
function Widget:GetBlueprintPropertyValue() end

---Xray is a static class that provides methods to manipulate and hook into the native Xray system used to outline actors in the game world. It provides detection, highlighting, and selection of actors with customizable outline colors and intensities. Xray listeners can be implemented to facilitate gameplay features, such as showing UI during Xray interactions.
---@class Xray
Xray = {}

---Registers a listener for generic Xray events that triggers when any actor's X-ray state changes
---@param cb function Callback function with parameters (Instigator: [AHPlayerController](./controller.md), Target: [AActor](./actor.md), State: [XrayState](../global-variables/enums.md#xraystate))
---@return boolean true if listener was registered successfully
function Xray:RegisterListener(cb) end

---Removes all registered Xray listeners
---@return boolean true if listeners were cleared successfully
function Xray:RemoveListeners() end

---Registers an actor into the Xray system and optionally adds a listener for its state changes
---@param Actor AActor The actor to make X-rayable
---@param cb function Optional callback function for state changes (Instigator: [AHPlayerController](./controller.md), Target: [AActor](./actor.md), State: [XrayState](../global-variables/enums.md#xraystate))
---@return UHXRayTargetActorComponent The X-ray component added to the actor
function Xray:RegisterActor(Actor, cb) end

---Unregisters an actor from the Xray system and removes its X-ray component
---@param Actor AActor The actor to unregister
---@return boolean true if actor was unregistered successfully
function Xray:UnregisterActor(Actor) end

---Sets scalar parameters for the X-ray outline material intensity
---@param InnerlineIntensity? number Intensity of the inner line
---@param OutlineIntensity? number Intensity of the outline
---@return boolean true if intensities were set successfully
function Xray:SetOutlineIntensity(InnerlineIntensity, OutlineIntensity) end

---Sets color parameters for the X-ray outline material (standard colors)
---@param HighlightColor FLinearColor|FColor Color for highlighted state (optional, accepts FLinearColor or FColor with 0-255 values)
---@param SelectColor FLinearColor|FColor Color for selected state (optional, accepts FLinearColor or FColor with 0-255 values)
---@return boolean true if colors were set successfully
function Xray:SetOutlineColors(HighlightColor, SelectColor) end

---Sets premium color parameters for the X-ray outline material (premium tier colors)
---@param HighlightColor FLinearColor|FColor Color for highlighted state (premium tier, optional)
---@param SelectColor FLinearColor|FColor Color for selected state (premium tier, optional)
---@return boolean true if premium colors were set successfully
function Xray:SetPremiumOutlineColors(HighlightColor, SelectColor) end

---Sets the strength multiplier for the selected outline relative to the highlight outline
---@param Multiplier number Strength of selected outline (1 = same as highlight)
---@return boolean true if multiplier was set successfully
function Xray:SetSelectionMultiplier(Multiplier) end

---Gets the minimum required distance to outline X-ray target actors
---@return number|boolean Distance in Unreal units, or false if Xray system is unavailable
function Xray:GetDetectionDistance() end

---Overrides the minimum required distance to outline X-ray target actors
---@param NewDistance number New distance to set
---@return boolean true on success, false if Xray system is unavailable
function Xray:SetDetectionDistanceOverride(NewDistance) end

---Gets the minimum required distance to focus on X-ray target actors to trigger additional events
---@return number|boolean Distance in Unreal units, or false if Xray system is unavailable
function Xray:GetMinFocusDistance() end

---Overrides the minimum required distance to focus on X-ray target actors to trigger additional events
---@param NewDistance number New distance to set
---@return boolean true on success, false if Xray system is unavailable
function Xray:SetMinFocusDistanceOverride(NewDistance) end

---Gets the radius used for trace sphere to detect X-ray target actors
---@return number|boolean Radius in Unreal units, or false if Xray system is unavailable
function Xray:GetTraceRadius() end

---Overrides the radius used for trace sphere to detect X-ray target actors
---@param NewRadius number New radius to set
---@return boolean true on success, false if Xray system is unavailable
function Xray:SetTraceRadiusOverride(NewRadius) end

---Gets the frequency (per second) used for traces to detect X-ray target actors
---@return number|boolean Frequency (traces per second), or false if Xray system is unavailable
function Xray:GetTraceFrequency() end

---Overrides the frequency used for traces to detect X-ray target actors
---@param Frequency number The number of traces per second
---@return boolean true on success, false if Xray system is unavailable
function Xray:SetTraceFrequency(Frequency) end

---HELIXMath is a static utility class that wraps common math functions from Unreal Engine's UKismetMathLibrary. It includes helpers for clamping, interpolation, vector math, angle conversions, transforms, and more. This makes math-heavy scripting simpler and consistent across Lua and Blueprint.
---@class HELIXMath
HELIXMath = {}

---Clamps a number between a minimum and maximum value
---@param value any
---@param min any
---@param max any
function HELIXMath.Clamp(value, min, max) end

---Rounds a number to the nearest whole integer
---@param value any
function HELIXMath.Round(value) end

---Returns the sine of an angle in radians
---@param radians any
function HELIXMath.Sin(radians) end

---Returns the cosine of an angle in radians
---@param radians any
function HELIXMath.Cos(radians) end

---Returns the tangent of an angle in radians
---@param radians any
function HELIXMath.Tan(radians) end

---Returns the square root of a number
---@param value any
function HELIXMath.Sqrt(value) end

---Returns the square (value * value) of a number
---@param value any
function HELIXMath.Square(value) end

---Returns -1 for negative values, 1 for positive values, and 0 for zero
---@param value any
function HELIXMath.Sign(value) end

---Safely divides two numbers. If `b` is 0, returns 0 instead of an error
---@param a any
---@param b any
function HELIXMath.SafeDivide(a, b) end

---Clamps an angle to the range [0, 360). Useful for wrapping yaw angles
---@param angle any
function HELIXMath.ClampAxis(angle) end

---Normalizes an angle to the range [-180, 180). Useful for delta comparisons
---@param angle any
function HELIXMath.NormalizeAxis(angle) end

---Converts degrees to radians
---@param degrees any
function HELIXMath.DegreesToRadians(degrees) end

---Converts radians to degrees
---@param radians any
function HELIXMath.RadiansToDegrees(radians) end

---Smoothly interpolates between two float values using exponential smoothing
---@param current any
---@param target any
---@param deltaTime any
---@param interpSpeed any
function HELIXMath.FInterpTo(current, target, deltaTime, interpSpeed) end

---Interpolates between two rotators over time
---@param current any
---@param target any
---@param deltaTime any
---@param interpSpeed any
function HELIXMath.RInterpTo(current, target, deltaTime, interpSpeed) end

---Interpolates between two rotators at a constant rate
---@param current any
---@param target any
---@param deltaTime any
---@param interpSpeed any
function HELIXMath.RInterpConstantTo(current, target, deltaTime, interpSpeed) end

---Smoothly interpolates between two vectors
---@param current any
---@param target any
---@param deltaTime any
---@param interpSpeed any
function HELIXMath.VInterpTo(current, target, deltaTime, interpSpeed) end

---Interpolates between two vectors at a constant rate
---@param current any
---@param target any
---@param deltaTime any
---@param interpSpeed any
function HELIXMath.VInterpConstantTo(current, target, deltaTime, interpSpeed) end

---Performs linear interpolation between two rotators
---@param A any
---@param B any
---@param alpha any
---@param shortestPath any
function HELIXMath.RLerp(A, B, alpha, shortestPath) end

---Linearly interpolates between two vectors
---@param A any
---@param B any
---@param alpha any
function HELIXMath.VLerp(A, B, alpha) end

---Linearly interpolates between two transforms
---@param A any
---@param B any
---@param alpha any
function HELIXMath.TLerp(A, B, alpha) end

---Returns the length (magnitude) of a vector
---@param vec any
function HELIXMath.VectorLength(vec) end

---Returns the distance between two vectors
---@param vecA any
---@param vecB any
function HELIXMath.VectorDistance(vecA, vecB) end

---Returns the distance between two vectors on the XY plane
---@param vecA any
---@param vecB any
function HELIXMath.VectorDistance2D(vecA, vecB) end

---Returns the normalized (unit) vector in the same direction
---@param vec any
function HELIXMath.VectorNormalize(vec) end

---Performs linear interpolation between two vectors
---@param vecA any
---@param vecB any
---@param alpha any
function HELIXMath.VectorLerp(vecA, vecB, alpha) end

---Limits a vector's length to a maximum size, preserving direction
---@param vec any
---@param maxSize any
function HELIXMath.VectorClampSize(vec, maxSize) end

---Projects one vector onto another
---@param vec any
---@param target any
function HELIXMath.ProjectVectorOnToVector(vec, target) end

---Projects a vector onto a plane defined by a normal
---@param vec any
---@param planeNormal any
function HELIXMath.ProjectVectorOnToPlane(vec, planeNormal) end

---Reflects a vector off a plane defined by a normal
---@param vec any
---@param normal any
function HELIXMath.MirrorVectorByNormal(vec, normal) end

---Creates a rotator from a direction vector and angle in degrees
---@param axis any
---@param angle any
function HELIXMath.RotatorFromAxisAndAngle(axis, angle) end

---Returns the normalized difference between two rotators
---@param rotatorA any
---@param rotatorB any
function HELIXMath.NormalizeDeltaRotator(rotatorA, rotatorB) end

---Transforms a local position to world space using a given transform
---@param transform any
---@param location any
function HELIXMath.TransformLocation(transform, location) end

---Applies a transform’s rotation to a local rotator
---@param transform any
---@param rotator any
function HELIXMath.TransformRotation(transform, rotator) end

---Transforms a local direction vector into world space using the transform's rotation
---@param transform any
---@param direction any
function HELIXMath.TransformDirection(transform, direction) end

---Normalizes a value between 0 and 1 based on a specified range
---@param value any
---@param rangeMin any
---@param rangeMax any
function HELIXMath.NormalizeToRange(value, rangeMin, rangeMax) end

---Wraps a value to stay within a specified range, looping around when necessary
---@param value any
---@param min any
---@param max any
function HELIXMath.Wrap(value, min, max) end

---The HELIXTable class provides helper functions for table operations such as mapping, filtering, merging, slicing, and more. These are inspired by functional programming concepts and common Lua table patterns.
---@class HELIXTable
HELIXTable = {}

---Pretty-prints the structure of a Lua table, helpful for debugging nested data
---@param tbl any
---@param indent any
function HELIXTable.dump(tbl, indent) end

---Searches a table for a specific value. If recursive is true, it will search nested tables and return the path to the value
---@param table any
---@param value any
---@param recursive any
---@param path any
function HELIXTable.find(table, value, recursive, path) end

---Filters a table using a predicate function, returning a new table with only the matching entries
---@param tbl any
---@param predicate any
function HELIXTable.filter(tbl, predicate) end

---Applies a transformation function to every value in a table and returns the resulting table
---@param tbl any
---@param mapper any
function HELIXTable.map(tbl, mapper) end

---Combines multiple tables into one. Later values overwrite earlier ones for conflicting keys
---@param arg any
function HELIXTable.merge(arg) end

---Recursively merges multiple tables. Nested tables are merged rather than replaced
---@param arg any
function HELIXTable.deepMerge(arg) end

---Reduces a table into a single result using a reducer function
---@param tbl any
---@param reducer any
---@param initialValue any
function HELIXTable.reduce(tbl, reducer, initialValue) end

---Returns a sub-section of an array-like table
---@param tbl any
---@param start any
---@param stop any
---@param step any
function HELIXTable.slice(tbl, start, stop, step) end

---Returns the number of entries in the table (works for key-value pairs too)
---@param tbl any
function HELIXTable.size(tbl) end

---Randomizes the order of values in an array-like table
---@param tbl any
function HELIXTable.shuffle(tbl) end

---JSON.stringify
---@class JSON
JSON = {}
