export {};

declare global {
  /**
   * Represents a quaternion used for smooth rotation calculations and interpolation without gimbal lock. Commonly used for 3D orientation
   */
  interface Quat {
    X: number;
    Y: number;
    Z: number;
    W: number;
  }
  const Quat: {
    (x?: number, y?: number, z?: number, w?: number): Quat;
  };

  /**
   * Represents a high-precision color in linear color space. Useful for HDR lighting and physically based rendering
   */
  interface LinearColor {
    R: number;
    G: number;
    B: number;
    A: number;
  }
  const LinearColor: {
    (r?: number, g?: number, b?: number, a?: number): LinearColor;
  };

  /**
   * Represents a 3D point or direction with X, Y, Z components
   */
  interface Vector {
    X: number;
    Y: number;
    Z: number;
  }
  const Vector: {
    (x?: number, y?: number, z?: number): Vector;
  };

  /**
   * Represents a 2D vector with X and Y components. Often used for UI layout, screen positions, or texture coordinates
   */
  interface Vector2D {
    X: number;
    Y: number;
  }
  const Vector2D: {
    (x?: number, y?: number): Vector2D;
  };

  /**
   * Represents a set of Euler angles in degrees for Pitch (X), Yaw (Y), and Roll (Z) rotation
   */
  interface Rotator {
    Pitch: number;
    Yaw: number;
    Roll: number;
  }
  const Rotator: {
    (pitch?: number, yaw?: number, roll?: number): Rotator;
  };

  /**
   * Represents a combination of translation (Vector), rotation (Quat or Rotator), and scale (Vector). Used to position objects in 3D space
   */
  interface Transform {
    Location: Vector;
    Rotation: Rotator;
    Scale: Vector;
  }
  const Transform: {
    (location?: Vector, rotation?: Rotator, scale?: Vector): Transform;
  };

  /**
   * Represents a color using 8-bit per channel sRGB values (0-255), suitable for most UI and non-HDR use cases
   */
  interface Color {
    R: number;
    G: number;
    B: number;
    A: number;
    readonly WHITE: Color;
    readonly BLACK: Color;
    readonly TRANSPARENT: Color;
    readonly RED: Color;
    readonly GREEN: Color;
    readonly BLUE: Color;
    readonly YELLOW: Color;
    readonly CYAN: Color;
    readonly MAGENTA: Color;
    readonly ORANGE: Color;
    readonly CHARTREUSE: Color;
    readonly AQUAMARINE: Color;
    readonly AZURE: Color;
    readonly VIOLET: Color;
    readonly ROSE: Color;
  }
  const Color: {
    (r?: number, g?: number, b?: number, a?: number): Color;
    readonly WHITE: Color;
    readonly BLACK: Color;
    readonly TRANSPARENT: Color;
    readonly RED: Color;
    readonly GREEN: Color;
    readonly BLUE: Color;
    readonly YELLOW: Color;
    readonly CYAN: Color;
    readonly MAGENTA: Color;
    readonly ORANGE: Color;
    readonly CHARTREUSE: Color;
    readonly AQUAMARINE: Color;
    readonly AZURE: Color;
    readonly VIOLET: Color;
    readonly ROSE: Color;
  };

  /**
   * A generic, dynamic array container similar to std::vector in C++ or Lua tables, but with explicit control over capacity, type safety, and memory layout. Used to store a sequence of elements with built-in utility methods
   */
  interface TArray {
  }
  const TArray: {
    (...args: any[]): TArray;
  };

  /**
   * A generic, unordered container for storing unique elements - similar to std::unordered_set in C++ or a Lua table used as a set. TSet ensures there are no duplicates and provides fast lookup and removal
   */
  interface TSet {
  }
  const TSet: {
    (...args: any[]): TSet;
  };

  /**
   * A generic key-value container similar to std::unordered_map in C++ or a Lua table with indexed keys. It provides fast lookup, replacement, and key/value iteration with type safety
   */
  interface TMap {
  }
  const TMap: {
    (...args: any[]): TMap;
  };

  /**
   * Specifies which type of light actor to spawn when using the Light(...) API
   */
  const enum LightType {
    /** A point light that emits in all directions */
    Point,
    /** A spotlight with a focused cone shape. */
    Spot,
    /** A rectangular area light (like a panel). */
    Rect,
  }

  /**
   * Flags that customize trace behavior in raycasting and overlap queries
   */
  const enum TraceMode {
    /** Visually draws the trace line. */
    DrawDebug,
    /** Traces against complex (per-poly) collision */
    TraceComplex,
    /** Includes surface material info in results. */
    ReturnPhysicalMaterial,
    /** Includes any hit entity reference. */
    ReturnEntity,
    /** Returns Actor, Component, and Bone names. */
    ReturnNames,
    /** Returns UV coordinate of the hit point. */
    ReturnUV,
  }

  /**
   * Channels used to filter collision and trace checks
   */
  const enum CollisionChannel {
    /** Static map geometry (e.g., buildings, terrain) */
    WorldStatic,
    /** Movable objects and props. */
    WorldDynamic,
    /** Character capsule collisions. */
    Pawn,
    /** Physics-enabled bodies and pickable items. */
    PhysicsBody,
    /** Character skeletal mesh. */
    Mesh,
    /** Water bodies or volumes. */
    Water,
    /** Grass, bushes, and other foliage. */
    Foliage,
    /** Vehicle hitboxes and physics. */
    Vehicle,
  }

  /**
   * Rules that define how objects attach and maintain transforms
   */
  const enum AttachmentRule {
    /** Keeps relative transform when attaching */
    KeepRelative,
    /** Maintains world transform. */
    KeepWorld,
    /** Snaps directly to target's transform. */
    SnapToTarget,
  }

  /**
   * Rules that define how objects detach and maintain transforms
   */
  const enum DetachmentRule {
    /** Keeps relative transform when detaching */
    KeepRelative,
    /** Maintains world transform. */
    KeepWorld,
  }

  /**
   * Used in physics constraints to restrict axis movement
   */
  const enum ConstraintMotion {
    /** Axis is fully free. */
    Free,
    /** Axis is restricted to a range */
    Limited,
    /** Axis is completely locked. */
    Locked,
  }

  /**
   * Predefined weather presets compatible with Ultra Dynamic Sky. Use with SetWeather(...) to apply different weather conditions
   */
  const enum WeatherType {
    /** No clouds or weather effects. */
    ClearSkies,
    /** Scattered clouds with sunlight. */
    PartlyCloudy,
    /** Overcast sky, no rain. */
    Cloudy,
    /** Dense cloud cover, darker lighting. */
    Overcast,
    /** Low visibility due to fog. */
    Foggy,
    /** Light rain effect. */
    RainLight,
    /** Steady moderate rainfall. */
    Rain,
    /** Heavy rain with thunder and lightning */
    RainThunderstorm,
    /** Light snowfall. */
    SnowLight,
    /** Normal snow accumulation. */
    Snow,
    /** Strong snowstorm with wind. */
    SnowBlizzard,
    /** Light sand/dust in the air. */
    SandDustCalm,
    /** Heavy dust storm conditions. */
    SandDustStorm,
  }

  /**
   * Controls where on the screen a UI notification appears
   */
  const enum NotificationType {
    /** Green success notification with a tick */
    Success,
    /** Red error notification with a cross */
    Error,
    /** Blue information notification with an info symbol */
    Info,
    /** Turqoise download update notification */
    Update,
  }

  /**
   * Built-in engine fonts available for use with TextBlock:SetFont(...) or other UI elements
   */
  const enum FontType {
    /** Standard sans-serif font. */
    Roboto,
    /** Monospaced version of Roboto, good for code and numeric text */
    RobotoMono,
    /** Distance field version for scalable text. */
    RobotoDistanceField,
  }

  /**
   * Shape types used when creating trigger volumes (e.g., proximity or overlap detectors)
   */
  const enum TriggerType {
    /** Spherical trigger volume. */
    Sphere,
    /** Box-shaped trigger volume. */
    Box,
    /** Capsule-shaped trigger, ideal for characters */
    Capsule,
  }

  /**
   * Specifies which animation slot group to play animations in
   */
  const enum AnimationSlotType {
    /** Plays in the full-body slot, overriding all movement */
    FullBody,
    /** Plays only in the upper-body slot, allowing legs to animate independently */
    UpperBody,
  }

  /**
   * Specifies how a material blends with the background
   */
  const enum BlendMode {
    /** No transparency. Fully solid */
    Opaque,
    /** Hard cutoff using an opacity mask */
    Masked,
    /** Smooth transparency */
    Translucent,
    /** Adds light values to background - good for effects */
    Additive,
    /** Multiplies source and dest - rarely used */
    Modulate,
    /** Used with distance field materials for cutouts */
    MaskedDistanceField,
    /** Same as above but allows shadows */
    MaskedDistanceFieldShadowed,
    /** Translucent with distance field */
    TranslucentDistanceField,
    /** Translucent + distance field + shadows */
    TranslucentDistanceFieldShadowed,
    /** Composites using alpha channels */
    AlphaComposite,
    /** Uses alpha to mask out content */
    AlphaHoldout,
    /** Blends two materials using alpha */
    AlphaBlend,
    /** Writes only alpha */
    TranslucentAlphaOnly,
    /** Writes only alpha, not color */
    TranslucentAlphaOnlyWriteAlpha,
  }

  /**
   * Controls Continuous Collision Detection for moving objects
   */
  const enum CCDMode {
    /** Automatically enables CCD when needed */
    Auto,
    /** Disables CCD entirely */
    Disabled,
    /** Forces CCD for this object */
    Enabled,
  }

  /**
   * Defines general collision behavior when spawning or simulating actors
   */
  const enum CollisionType {
    /** Standard collision based on channel settings */
    Normal,
    /** Only collides with static objects */
    StaticOnly,
    /** Ignores all collisions */
    NoCollision,
    /** Ignores player and NPCs, but collides with everything else */
    IgnoreOnlyPawn,
    /** Chooses the best setting automatically */
    Auto,
  }

  /**
   * Defines how audio or light falloff behaves over distance
   */
  const enum AttenuationFunction {
    /** Linear drop-off */
    Linear,
    /** Logarithmic curve, most natural */
    Logarithmic,
    /** Slower drop-off near the source */
    Inverse,
    /** Reverse-log for unusual effects */
    LogReverse,
    /** Optimized for spatialized audio */
    NaturalSound,
  }

  /**
   * Defines the shape of a sound or light attenuation volume
   */
  const enum AttenuationShape {
    /** Omnidirectional sphere */
    Sphere,
    /** Capsule shape, elongated along one axis */
    Capsule,
    /** Box-shaped volume */
    Box,
    /** Directional cone shape */
    Cone,
  }

  /**
   * Defines the shape of a sound or light attenuation volume
   */
  const enum DoorType {
    /** Standard */
    Classic,
    /** Capsule shape, elongated along one axis */
    Swinging,
    /** Sliding door, like store doors */
    Sliding,
    /** Garage-like door, based on the sliding door */
    Garage,
  }

  /**
   * Specifies what render data the scene capture should output to its render target
   */
  const enum CaptureSources {
    /** Final color with tone mapping (most common) */
    FinalColorLDR,
    /** Final color without tone mapping */
    FinalColorHDR,
    /** Scene color before post-processing */
    SceneColorHDR,
    /** Scene depth buffer */
    SceneDepth,
    /** Device depth buffer */
    DeviceDepth,
    /** World space normals */
    Normal,
    /** Base color only */
    BaseColor,
  }

  /**
   * Specifies the current Xray interaction state for a target actor
   */
  const enum XrayState {
    /** No Xray interaction active */
    None,
    /** Player has started focusing on the target */
    BeginFocus,
    /** Player has stopped focusing on the target */
    EndFocus,
    /** Player has released Xray key whilst target is in focus */
    Reveal,
    /** Xray interaction has been cancelled */
    Cancel,
  }

  /**
   * Actor is the base class for all objects that can be placed or spawned in a level. All lights, pawns, and gameplay entities inherit from this class. It provides functionality for replication, ticking, input handling, transformation, and lifecycle control.
   */
  interface Actor {
    /**
     * Set whether this actor replicates to network clients When this actor is spawned on the server it will be sent to clients as well
     */
    SetReplicates(): void;
    /**
     * Set whether this actor's movement replicates to network clients
     */
    SetReplicateMovement(): void;
    /**
     * Returns whether this actor has network authority (server-side check)
     */
    HasAuthority(): void;
    /**
     * Set this actor's tick functions to be enabled or disabled
     */
    SetActorTickEnabled(): void;
    /**
     * Retunrn whether this actor's tick functions are be enabled or disabled
     */
    IsActorTickEnabled(): void;
    /**
     * Sets the tick interval of this actor's primary tick function. Will not enable a disabled tick function. Takes effect on next tick
     */
    SetActorTickInterval(): void;
    /**
     * Returns the tick interval of this actor's primary tick function
     */
    GetActorTickInterval(): void;
    /**
     * Set the Actor's world-space scale
     */
    SetActorScale3D(): void;
    /**
     * Set the actor's RootComponent to the specified relative scale 3d
     */
    SetActorRelativeScale3D(): void;
    /**
     * Teleport this actor to a new location. If the actor doesn't fit exactly at the location specified, tries to slightly move it out of walls and such
     */
    K2_TeleportTo(): void;
    /**
     * Set the Actors transform to the specified one. Only the root component is swept and checked for blocking collision, child components move without sweeping. If collision is off, this has no effect. If true, physics velocity for this object is unchanged (so ragdoll parts are not affected by change in location). If false, physics velocity is updated based on the change in position (affecting ragdoll parts). If CCD is on and not teleporting, this will affect objects along the entire swept volume. Note that when teleporting, any child/attached components will be teleported too, maintaining their current offset even if they are being simulated. Setting the transform without teleporting will not update the transform of simulated child/attached components.
     */
    K2_SetActorTransform(): void;
    /**
     * Set the Actor's rotation instantly to the specified rotation. If true, physics velocity for this object is unchanged (so ragdoll parts are not affected by change in location). If false, physics velocity is updated based on the change in position (affecting ragdoll parts). Note that when teleporting, any child/attached components will be teleported too, maintaining their current offset even if they are being simulated. Setting the rotation without teleporting will not update the rotation of simulated child/attached components.
     */
    K2_SetActorRotation(): void;
    /**
     * Set the actor's `RootComponent` to the specified relative transform. Only the root component is swept and checked for blocking collision; child components move without sweeping. If collision is disabled, this has no effect. If `bTeleport` is true, physics velocity is unchanged (e.g. ragdoll parts won't be affected). If false, velocity is updated based on the movement delta, affecting simulated physics. With continuous collision detection (CCD) enabled and not teleporting, movement will sweep the full volume. Note: Teleporting moves all child components while maintaining offsets. Without teleporting, simulated children will not update.
     */
    K2_SetActorRelativeTransform(): void;
    /**
     * Set the actor's `RootComponent` to the specified relative rotation. Only the root component is swept and checked for blocking collision; child components move without sweeping. If collision is disabled, this has no effect. If `bTeleport` is true, physics velocity remains unchanged (e.g. ragdoll parts are not affected). If false, velocity is recalculated based on movement delta, potentially affecting physics bodies. With continuous collision detection (CCD) and sweeping, rotation affects objects along the swept path. Note: Teleporting updates all child components while maintaining relative offsets. Without teleporting, attached simulated components will not rotate with the actor.
     */
    K2_SetActorRelativeRotation(): void;
    /**
     * Set the actor's `RootComponent` to the specified relative location. Only the root component is swept and checked for blocking collision; child components move without sweeping. If collision is disabled, this has no effect. If `bTeleport` is true, physics velocity is unchanged (raggdoll and physics bodies are unaffected). If false, physics velocity is recalculated based on movement, which may impact simulated physics. If continuous collision detection (CCD) is enabled and sweeping is used, movement checks the full volume. Note: When teleporting, child components move while maintaining their offset, regardless of physics simulation. Without teleporting, child components using physics simulation do not move with the actor.
     */
    K2_SetActorRelativeLocation(): void;
    /**
     * Move the actor instantly to the specified location and rotation. Only the root component is swept and checked for blocking collision; child components move without sweeping. If collision is disabled, this has no effect. If `bTeleport` is true, physics velocity is unchanged (e.g. ragdoll parts remain unaffected). If false, physics velocity is updated based on movement, potentially affecting simulated physics. If continuous collision detection (CCD) is enabled and not teleporting, movement checks along the full swept path. Note: Teleporting also moves attached components, maintaining their relative offsets. Without teleporting, simulated children will not update their transforms.
     */
    K2_SetActorLocationAndRotation(): void;
    /**
     * Move the actor to the specified world-space location. Only the root component is swept and checked for blocking collision; child components move without sweeping. If collision is disabled, this has no effect. If `bTeleport` is true, the actor's physics velocity remains unchanged (e.g. ragdoll parts won't be affected). If false, physics velocity is updated based on movement delta, which can affect physics simulation. If continuous collision detection (CCD) is enabled and sweeping, the actor will check the entire volume along the path. Note: When teleporting, all child components will move while maintaining their offset. Without teleporting, simulated child components will not update location.
     */
    K2_SetActorLocation(): void;
    /**
     * Returns the root scene component of the actor. This component defines the actor’s transform in the world and acts as the parent for all other attached components. Useful for modifying transforms or attaching other objects dynamically.
     */
    K2_GetRootComponent(): void;
    /**
     * Returns the world rotation of the actor’s RootComponent.
     */
    K2_GetActorRotation(): void;
    /**
     * Returns the world location of the actor’s RootComponent.
     */
    K2_GetActorLocation(): void;
    /**
     * Applies a delta transform to the actor in world space while preserving scale. Only the root component is swept during movement.
     */
    K2_AddActorWorldTransformKeepScale(): void;
    /**
     * Applies a delta transform to the actor in world space, resetting scale to (1,1,1). Only the root component is swept during movement.
     */
    K2_AddActorWorldTransform(): void;
    /**
     * Adds a delta to the rotation of this actor in world space. If `bTeleport` is true, the actor’s velocity remains unchanged. If false, velocity is updated based on the movement delta, which can affect simulated components. With CCD enabled and sweeping, the full rotation arc is considered for collision. Teleporting also moves attached components while maintaining their offsets.
     */
    K2_AddActorWorldRotation(): void;
    /**
     * Adds a delta to the location of this actor in world space. Only the root component is swept for collisions; child components are moved without sweeping. Teleporting leaves velocity unchanged, while non-teleporting movement affects physics. CCD can be used to consider the entire movement path.
     */
    K2_AddActorWorldOffset(): void;
    /**
     * Adds a delta transform to the actor relative to its local reference frame. Only the root component is swept; attached components follow without collision checks. Teleporting avoids changing velocity. Without teleporting, simulated children won't follow the transform change.
     */
    K2_AddActorLocalTransform(): void;
    /**
     * Adds a local-space delta rotation to the actor’s root. Sweep, teleport, and CCD behavior is the same as other movement methods. This rotates the actor relative to its current orientation.
     */
    K2_AddActorLocalRotation(): void;
    /**
     * Adds a local-space delta location to the actor’s root. Only the root is swept for collisions; attached simulated components do not follow unless teleporting. CCD affects the whole movement arc if enabled.
     */
    K2_AddActorLocalOffset(): void;
    /**
     * Returns the full world-space transform of the actor, including location, rotation, and scale. Useful for applying the actor’s transform to other components or objects.
     */
    GetTransform(): void;
    /**
     * Returns the actor's current world-space scale as a vector. This reflects the actual size scaling applied to the root component.
     */
    GetActorScale3D(): void;
    /**
     * Returns the scale of the actor's root component relative to its parent. This does not reflect the final world-space scale.
     */
    GetActorRelativeScale3D(): void;
    /**
     * Returns the viewpoint (location and rotation) of the actor's eyes, not necessarily its camera. Often used for AI, weapons, or line traces that simulate vision or targeting.
     */
    GetActorEyesViewPoint(): void;
    /**
     * Finalizes the creation of a new actor component. Typically called after `AddComponentByClass` or when setting expose-on-spawn properties in Blueprint. Can handle manual or automatic attachment with an optional relative transform.
     */
    FinishAddComponent(): void;
    /**
     * Creates and adds a new component of the given class to the actor. If `bManualAttachment` is false, it is automatically attached and may become the root. If `bDeferredFinish` is true, the component must be finalized using `FinishAddComponent`.
     */
    AddComponentByClass(): void;
    /**
     * Attaches the actor’s `RootComponent` to another actor, optionally at a named socket. This uses the target actor’s `RootComponent` as the parent component. Attachment rules determine how transform alignment is handled.
     */
    K2_AttachToActor(): void;
    /**
     * Detaches the actor’s `RootComponent` from any parent it may be attached to. You can optionally specify how to handle transform rules during detachment (location, rotation, and scale).
     */
    K2_DetachFromActor(): void;
    /**
     * Attaches the actor’s `RootComponent` to the specified `USceneComponent`, optionally at a named socket. The parent component must be registered. You can control how location, rotation, and scale are applied via attachment rules. Welding simulated bodies combines their physics for shared simulation.
     */
    K2_AttachToComponent(): void;
    /**
     * Attaches the actor’s root to another actor using a given socket and attachment method. Simplified variant of `K2_AttachToActor` with less control over individual transform rules.
     */
    K2_AttachRootComponentToActor(): void;
    /**
     * Attaches the actor’s root to a scene component at a socket. This is a lower-level variant of `K2_AttachToComponent`.
     */
    K2_AttachRootComponentTo(): void;
    /**
     * Detaches the actor's `RootComponent` from its parent scene component or actor. Optionally maintains its world position after detachment.
     */
    DetachRootComponentFromParent(): void;
    /**
     * Fills an array with all actors attached to components on this actor. You can optionally reset the array first or include recursively attached actors.
     */
    GetAttachedActors(): void;
    /**
     * Set the lifespan of this actor. When it expires the object will be destroyed If requested lifespan is 0, the timer is cleared and the actor will not be destroyed
     */
    SetLifeSpan(): void;
    /**
     * Get the remaining lifespan of this actor. If zero is returned the actor lives forever.
     */
    GetLifeSpan(): void;
    /**
     * Destroys the actor and removes it from the level. Once destroyed, the actor can no longer be referenced.
     */
    K2_DestroyActor(): void;
    /**
     * Returns true if this actor is currently being destroyed
     */
    IsActorBeingDestroyed(): void;
    /**
     * Allows enabling/disabling collision for the whole actor
     */
    SetActorEnableCollision(): void;
    /**
     * Returns whether collision is currently enabled for the actor as a whole. This checks the aggregate setting across components.
     */
    GetActorEnableCollision(): void;
    /**
     * Returns the origin and box extent of the actor’s combined components. Can include only colliding components, and optionally child actors.
     */
    GetActorBounds(): void;
    /**
     * Searches the actor's components and returns the first one found of the specified class type. Returns `nil` if no component of that type exists.
     */
    GetComponentByClass(): void;
    /**
     * Gets all components on this actor that are instances of the specified class or a subclass of it. Returns an array of `UActorComponent`, which you may need to cast to the desired type. This function is primarily intended for use in Blueprints; in C++ or Lua, consider using more direct methods if available.
     */
    K2_GetComponentsByClass(): void;
    /**
     * Adds this actor to the input stack for the specified `PlayerController`. Once enabled, the actor can handle input events like key presses or axis movements.
     */
    EnableInput(): void;
    /**
     * Removes this actor from the input stack of the specified `PlayerController`. After this, the actor will no longer receive input events.
     */
    DisableInput(): void;
    /**
     * Returns the velocity of the actor in centimeters per second (Unreal Units/sec). This works if the `RootComponent` is using physics or has a movement component.
     */
    GetVelocity(): void;
    /**
     * Returns the vertical (Z-axis only) distance from this actor to another actor. This ignores X and Y differences and is useful for checking elevation differences.
     */
    GetVerticalDistanceTo(): void;
    /**
     * Returns the squared horizontal (X and Y only) distance from this actor to another actor, ignoring Z. This is more efficient than `GetHorizontalDistanceTo` since it avoids computing a square root.
     */
    GetSquaredHorizontalDistanceTo(): void;
    /**
     * Returns the squared 3D distance from this actor to another actor. This avoids the cost of a square root and is ideal for comparisons.
     */
    GetSquaredDistanceTo(): void;
    /**
     * Returns the full 3D distance from this actor to another actor in world space. Useful for gameplay logic that depends on proximity.
     */
    GetDistanceTo(): void;
    /**
     * Returns the up vector (Z axis) of the actor in world space. This vector has a length of 1.0 and represents the local "up" direction.
     */
    GetActorUpVector(): void;
    /**
     * Returns the right (Y axis) vector of the actor in world space. Useful for positioning or offsetting objects relative to the actor's right-hand side.
     */
    GetActorRightVector(): void;
    /**
     * Returns the forward (X axis) vector of the actor in world space. Used to determine the direction the actor is "facing".
     */
    GetActorForwardVector(): void;
    /**
     * Sets the actor to be hidden in the game
     */
    SetActorHiddenInGame(): void;
  }

  /**
   * The Animation class provides methods for controlling animations on actors in your game. As a static module, you access its methods directly without instantiation. The class supports playing and stopping animations with extensive customization through the [FHelixPlayAnimParams](#fhelixplayanimparams) struct.
   */
  interface Animation {
    /**
     * Plays the specificed animation or animation montage on a Target Actor with parameters.
     */
    Play(): void;
    /**
     * Stops the animation being played on the TargetActor.
     */
    Stop(): void;
  }
  const Animation: Animation;

  /**
   * Billboard spawns a 2D sprite in 3D space that always faces the camera. This is commonly used for markers, indicators, floating icons, or simple world labels. The billboard can be screen-size scaled or world-size scaled and can be textured using any valid sprite or texture asset
   */
  interface Billboard extends Actor {
    /**
     * Change which part of the texture (image) the sprite displays.
     */
    SetUV(X: any, Y: any, Width: any, Height: any): void;
    /**
     * Change the sprite’s texture and which part of that texture (UVs) is displayed.
     */
    SetSpriteAndUV(TexturePath: any, X: any, Y: any, Width: any, Height: any): void;
    /**
     * Change the texture (image) used by this sprite component.
     */
    SetSprite(TexturePath: any): void;
    /**
     * Change how transparent or solid parts of the sprite are, based on an opacity mask value.
     */
    SetOpacityMaskRefVal(arg1: any, Range: any, RefVal: any): void;
  }

  /**
   * HELIX Cables are composed primarily of two Unreal Engine components: a [Cable](https://docs.unrealengine.com/en-US/API/Plugins/CableComponent/UCableComponent/index.html) and a [PhysicsConstraint](https://docs.unrealengine.com/en-US/InteractiveExperiences/Physics/Constraints/ConstraintsBlueprints/index.html). The first is used for visual purposes only and the second one gives the effective physical effects that are applied to each end of the Cable.
   */
  interface Cable {
    /**
     * Attaches the start of a cable to another actor
     */
    AttachStartTo(TargetActor: any, RelativeLocation: any, Socket: any): boolean;
    /**
     * Attaches the end of a cable to another actor
     */
    AttachEndTo(TargetActor: any, RelativeLocation: any, Socket: any): void;
    /**
     * Detaches the end of the cable from the actor
     */
    DetachEnd(): void;
    /**
     * Detaches the start of the cable from the actor
     */
    DetachStart(): void;
    /**
     * Sets the cable settings, like length
     */
    SetCableSettings(Length: any, Segments: any, SolverIterations: any): void;
    /**
     * Sets the vector of force to be applied to all particles in the cable
     */
    SetForces(Force: any, GravityScale: any): void;
    /**
     * Sets the angular limits for the cable
     */
    SetAngularLimits(Swing1Motion: any, Swing2Motion: any, TwistMotion: any, Swing1LimitAngle: any, Swing2LimitAngle: any, TwistLimitAngle: any): void;
    /**
     * Sets the linear limits for the cable
     */
    SetLinearLimits(XMotion: any, YMotion: any, ZMotion: any, Limit: any, Restitution: any, bUseSoftConstraint: any, Stiffness: any, Damping: any): void;
    /**
     * Sets the rendering settings for the cable
     */
    SetRenderingSettings(Width: any, NumberOfSides: any, TileMaterial: any): void;
    /**
     * Gets the actor that the start of the cable is attached to
     */
    GetAttachedStartTo(): Actor;
    /**
     * Gets the component referenced that the end of the cable is attached to
     */
    GetAttachedEndTo(): FComponentReference;
  }

  /**
   * PlayerController is the class responsible for handling player input and possessing pawns. It acts as the bridge between the player's inputs (keyboard, mouse, gamepad) and the game world, processing input events, managing the HUD, camera control, and interacting with possessed pawns or characters. Controllers exist independently of pawns and can be reassigned dynamically.
   */
  interface Controller extends Actor {
    /**
     * Handles attaching this controller to the specified pawn Only runs on the network authority (where HasAuthority() returns true)
     */
    Possess(): void;
    /**
     * Called to unpossess our pawn for any reason that is not the pawn being destroyed
     */
    UnPossess(): void;
    /**
     * Return the Pawn that is currently 'controlled' by this PlayerController
     */
    K2_GetPawn(): void;
    /**
     * Aborts the move the controller is currently performing
     */
    StopMovement(): void;
    /**
     * Locks or unlocks movement input
     */
    SetIgnoreMoveInput(): void;
    /**
     * Locks or unlocks look input
     */
    SetIgnoreLookInput(): void;
    /**
     * Returns true if movement input is ignored
     */
    IsMoveInputIgnored(): void;
    /**
     * Returns true if look input is ignored
     */
    IsLookInputIgnored(): void;
    /**
     * Stops ignoring move input by resetting the ignore move input state
     */
    ResetIgnoreMoveInput(): void;
    /**
     * Stops ignoring look input by resetting the ignore look input state
     */
    ResetIgnoreLookInput(): void;
    /**
     * Get the actor the controller is looking at
     */
    GetViewTarget(): void;
    /**
     * Returns true if the given key/button was down last frame and up this frame
     */
    WasInputKeyJustReleased(): void;
    /**
     * Returns true if the given key/button was up last frame and down this frame
     */
    WasInputKeyJustPressed(): void;
    /**
     * Tries to set the player's name to the given name
     */
    SetName(): void;
    /**
     * Positions the mouse cursor in screen space, in pixels
     */
    SetMouseLocation(): void;
    /**
     * Retrieves the current X and Y screen coordinates of the mouse cursor. Returns `false` if no mouse is available (e.g. on gamepad or touchscreen).
     */
    GetMousePosition(): void;
    /**
     * Returns true if the given key/button is pressed on the input of the controller (if present)
     */
    IsInputKeyDown(): void;
    /**
     * Returns how long the given key/button has been down. Returns 0 if it's up or it just went down this frame
     */
    GetInputKeyTimeDown(): void;
    /**
     * Returns the current size of the viewport (screen resolution in pixels) for this player controller
     */
    GetViewportSize(): void;
    /**
     * Retrieves how far the mouse moved this frame on the X and Y axes
     */
    GetInputMouseDelta(): void;
    /**
     * Set the field of view
     */
    FOV(): void;
    /**
     * Convert a World Space 3D position into a 2D Screen Space position
     */
    ProjectWorldLocationToScreen(): void;
    /**
     * Convert 2D screen position to World Space 3D position and direction Returns false if unable to determine value
     */
    DeprojectScreenPositionToWorld(): void;
    /**
     * Converts the current mouse 2D position into a 3D world location and direction Returns `false` if unable to deproject (e.g., no mouse available)
     */
    DeprojectMousePositionToWorld(): void;
    /**
     * Sets the view target (camera focus) of the player to the specified actor You can use this to smoothly switch to another camera, focus on a cinematic actor, or temporarily follow another pawn. To make an instant switch, set BlendTime to 0
     */
    ClientSetViewTarget(): void;
    /**
     * Plays a sound locally on the client (only this player will hear it)
     */
    ClientPlaySound(): void;
    /**
     * Adds horizontal rotation input (turning left/right). This value is scaled by the controller's `InputYawScale`
     */
    AddYawInput(): void;
    /**
     * Adds roll rotation input (tilting the camera left/right). This value is scaled by the controller's InputRollScale
     */
    AddRollInput(): void;
    /**
     * Adds vertical rotation input (looking up/down). This value is scaled by the controller's InputPitchScale
     */
    AddPitchInput(): void;
  }

  /**
   * The Database module makes it easy to use an SQLite database in your Lua scripts. You can store and load data like player info, settings, or anything else - and you don’t need to worry about opening or closing the database yourself. Just set it up once and run your queries.
   */
  interface Database {
    /**
     * Sets the file path for your database. This only needs to be called once.
     */
    Initialize(path: any): void;
    /**
     * Runs a SQL command like `CREATE TABLE`, `INSERT`, or `UPDATE`.
     */
    Execute(query: string, params: Record<string, any>): boolean;
    /**
     * Same as `Execute`, but runs in the background so it won’t freeze the game.
     */
    ExecuteAsync(query: string, params: Record<string, any>, callback: any): void;
    /**
     * Runs a SQL `SELECT` query and returns a list of rows.
     */
    Select(query: string, params: Record<string, any>): any;
    /**
     * Same as `Select`, but runs in the background
     */
    SelectAsync(query: string, params: Record<string, any>, callback: ((...args: any[]) => any)): void;
  }

  /**
   * Decal spawns a 3D projected material onto surfaces in the world. This is useful for things like graffiti, blood splatters, burn marks, ground targets, or bullet impacts. Decals can fade based on screen size and automatically destroy themselves after a set lifespan.
   */
  interface Decal extends Actor {
    /**
     * Changes the decal’s material at runtime.
     */
    SetDecalMaterial(material: any): void;
    /**
     * Returns the currently assigned material.
     */
    GetDecalMaterial(): UMaterialInterface;
    /**
     * Creates a dynamic material instance for modifying parameters.
     */
    CreateDynamicMaterialInstance(): UMaterialInstanceDynamic;
    /**
     * Returns the dynamic material instance (if previously created).
     */
    GetDecalMaterialInstance(): UMaterialInstanceDynamic | null;
    /**
     * Tints the decal color (if supported by the material).
     */
    SetDecalColor(color: any): void;
    /**
     * Gets the current color tint.
     */
    GetDecalColor(): Color;
    /**
     * Controls how small the decal appears before fading out.
     */
    SetFadeScreenSize(value: any): void;
    /**
     * Returns the current fade screen size threshold.
     */
    GetFadeScreenSize(): number;
    /**
     * Begins fade-out after a delay, with optional destruction
     */
    SetFadeOut(startDelay: any, duration: any, bDestroyOwnerAfterFade: any): void;
    /**
     * Fades the decal in over time
     */
    SetFadeIn(startDelay: any, duration: any): void;
    /**
     * Controls which decals are rendered in front (higher draws later).
     */
    SetSortOrder(sortOrder: any): void;
    /**
     * Gets the current sort order value.
     */
    GetSortOrder(): number;
  }

  /**
   * Discord is a utility class that allows Lua scripts to create, configure, and update Discord Rich Presence. It provides modular functions for setting activity metadata, assets, party info, secrets, and interactive buttons using Unreal Engine’s Discord SDK.
   */
  interface Discord {
    /**
     * Creates a new Discord activity and applies basic metadata
     */
    Initialize(config: Record<string, any>, appId?: string, details?: string, state?: string): UDiscordActivity;
    /**
     * Sets Discord image keys and hover tooltips
     */
    SetAssets(activity: UDiscordActivity, assets: Record<string, any>, largeImage?: string, largeText?: string, smallImage?: string, smallText?: string): void;
    /**
     * Adds party information to the activity
     */
    SetParty(activity: UDiscordActivity, party: Record<string, any>, id?: string, size?: number, max?: number): void;
    /**
     * Sets join secrets for enabling Discord join feature
     */
    SetSecrets(activity: UDiscordActivity, secrets: Record<string, any>, join?: string): void;
    /**
     * Adds one or more clickable buttons to the activity
     */
    SetButtons(activity: UDiscordActivity, buttons: Record<string, any>, label: string, url: string): void;
    /**
     * Pushes the constructed activity to Discord Rich Presence.
     */
    Update(activity: UDiscordActivity, callback?: any): void;
  }

  /**
   * The Door class creates functional, interactable doors at specified locations in the world. There are various door types, which also allow for custom static meshes. This class provides methos to allow for runtime customisation of doors.
   */
  interface Door {
    /**
     * Broadcasted when the locked state of the door changes.
     */
    OnDoorLockStateChanged(MulticastDelegate: any): void;
    /**
     * Broadcasted when doors reach their opened or closed state parameters.
     */
    OnDoorOpenStateChanged(MulticastDelegate: any): void;
    /**
     * Broadcasted when one of the proximity tracked actor classes enter or exit the proximity sphere.
     */
    OnDoorActorProximityStateChanged(MulticastDelegate: any): void;
    /**
     * Change the static mesh of the door actor.
     */
    SetStaticMesh(): void;
    /**
     * Gets whether the door is opened or not.
     */
    IsOpened(): boolean;
    /**
     * Gets whether the door is locked or not.
     */
    IsLocked(): boolean;
    /**
     * Gets whether the specified actor is on the front side of the door or not.
     */
    IsActorInFrontSideOfDoor(): boolean;
    /**
     * Gets the open alpha of the door. Either rotation amount compared to max allowed rotation, or sideways amount compared to the max offset for sliding doors.
     */
    GetDoorOpenAlpha(): number;
    /**
     * Gets the angle difference between the characters forward vector, and the door collision forward vector.
     */
    GetAngleDifferenceBetweenDoorAndCharacter(): number;
  }

  /**
   * HCharacter spawns a customizable player character into the world with support for animation, mesh overrides, ragdoll physics, and attachments. It is designed for gameplay characters that need full control over visuals, input, skeletal sockets, and interactions. This class is ideal for roleplay systems, test bots, or any scenario where you need a fully controllable humanoid character
   */
  interface HCharacter extends Actor {
    /**
     * Plays a montage animation on the character.
     */
    PlayAnimation(): void;
    /**
     * Stops an active montage with an optional blend-out.
     */
    StopAnimation(): void;
    /**
     * Attaches a static mesh to a bone/socket on the character.
     */
    AddStaticMeshAttached(): void;
    /**
     * Removes a previously attached mesh by ID.
     */
    RemoveStaticMeshAttached(): void;
    /**
     * Removes all attached meshes from the character.
     */
    RemoveAllStaticMeshesAttached(): void;
    /**
     * Enables or disables player input for movement and look.
     */
    SetInputEnabled(): void;
    /**
     * Toggles ragdoll physics on or off.
     */
    SetRagdollMode(): void;
    /**
     * Overrides the character’s skeletal mesh.
     */
    SetMesh(): void;
    /**
     * Returns the underlying `ACharacter` actor.
     */
    GetPawn(): void;
    /**
     * Returns the controlling `APlayerController`.
     */
    GetPlayer(): void;
    /**
     * Returns the team value assigned to the character.
     */
    GetTeam(): void;
    /**
     * Returns the name of the currently assigned skeletal mesh.
     */
    GetMesh(): void;
    /**
     * Returns a `FTransform` for a bone name (e.g., `"hand_r"`).
     */
    GetBoneTransform(): void;
    /**
     * Returns true if ragdoll physics are currently active.
     */
    IsInRagdollMode(): void;
    /**
     * Returns whether input is currently enabled.
     */
    IsInputEnabled(): void;
  }

  interface HInventory {
  }

  /**
   * HPawn creates a non‑player character (NPC) actor with helper functions for playing animations, attaching meshes, toggling ragdoll, and querying state. Ideal for passive/ambient NPCs, enemies, or scripted actors
   */
  interface HPawn extends Actor {
    /**
     * Plays a montage animation on the character
     */
    PlayAnimation(montage: any, playRate: any, startSection: string | any): void;
    /**
     * Stops an active montage with an optional blend-out
     */
    StopAnimation(blendOutTime: any, montage: UAnimMontage | any): void;
    /**
     * Spawns a `AStaticMeshActor`, attaches it to a bone/socket, and tracks it by ID. Replaces any prior attachment with the same ID. Default socket is `"hand_l"`
     */
    AddStaticMeshAttached(id: any, staticMesh: any, socketName?: any): AStaticMeshActor | any;
    /**
     * Removes a previously attached mesh by ID
     */
    RemoveStaticMeshAttached(id: any): any;
    /**
     * Removes all attached meshes from the character
     */
    RemoveAllStaticMeshesAttached(): void;
    /**
     * Toggles ragdoll physics on or off
     */
    SetRagdollMode(bEnable: any): void;
    /**
     * Overrides the character’s skeletal mesh
     */
    SetMesh(mesh: any): void;
    /**
     * Sets a display/name for the pawn (implementation placeholder calls into pawn)
     */
    SetName(name: any): void;
    /**
     * Assigns a simple team tag on the wrapper
     */
    SetTeam(team: any): void;
    /**
     * Returns the underlying `ACharacter` actor. (may be `nil` until the async spawn finishes)
     */
    GetPawn(): ACharacter | null;
    /**
     * Returns the name of the currently assigned skeletal mesh
     */
    GetMesh(): string | null;
    /**
     * Returns a `FTransform` for a bone name (e.g., `"hand_r"`)
     */
    GetBoneTransform(boneName: any): Transform | null;
    /**
     * Returns true if ragdoll physics are currently active
     */
    IsInRagdollMode(): boolean;
  }

  /**
   * HPlayer is a high-level wrapper for the local or remote player controller It extends the core functionality of Controller class, providing utility methods and accessors commonly used in gameplay scripting Unlike actors or components, HPlayer is not spawned manually, instead it represents an already-existing controller instance, typically associated with a connected player Each connected player (local or remote) can be accessed and controlled through this class, and a global Players table keeps track of all active instances
   */
  interface HPlayer extends Controller {
    /**
     * Retrieves the character currently controlled by this player
     */
    GetControlledCharacter(): APawn;
    /**
     * Returns the camera's world location
     */
    GetCameraLocation(): Vector;
    /**
     * Returns the camera's world rotation
     */
    GetCameraRotation(): FRotator;
    /**
     * Returns the spring arm length, if any
     */
    GetCameraArmLength(): number | null;
    /**
     * Starts a fade effect on the camera
     */
    StartCameraFade(FromAlpha: number, ToAlpha: number, Duration: number, Color: LinearColor, bShouldFadeAudio: boolean, bHoldWhenFinished: boolean): void;
    /**
     * Applies a constant fade at a given opacity
     */
    SetManualCameraFade(InFadeAmount: number, Color: LinearColor, bInFadeAudio: boolean): void;
    /**
     * Stops any active fade effect on the camera
     */
    StopCameraFade(): void;
    /**
     * Moves the spring arm to a new location
     */
    SetCameraLocation(NewLocation: Vector, bSweep: boolean, bTeleport: boolean): void;
    /**
     * Rotates the spring arm in world space
     */
    SetCameraRotation(NewRotation: Rotator, bSweep: boolean, bTeleport: boolean): void;
    /**
     * Interpolates the camera's location
     */
    TranslateCameraTo(Target: Vector, DeltaTime: number, InterpSpeed: number): void;
    /**
     * Sets the camera's socket offset (end of spring arm)
     */
    SetCameraSocketOffset(Offset: Vector): void;
    /**
     * Sets the arm length for the spring arm
     */
    SetCameraArmLength(Length: number, bSkipLerp: boolean): void;
    /**
     * Attaches the camera to another scene component
     */
    AttachCameraTo(InParent: USceneComponent, SocketOffset: Vector, BlendSpeed: number): boolean;
    /**
     * Resets the camera to its default state
     */
    ResetCamera(): void;
    /**
     * Smoothly rotates the player’s view
     */
    RotateCameraTo(Rotation: Rotator, Time: number, BlendSpeed: number): void;
    /**
     * Stores a custom value
     */
    SetValue(key: any, value: any): boolean;
    /**
     * Retrieves a stored custom value
     */
    GetValue(key: any): any;
    /**
     * Returns the player's name
     */
    GetName(): string;
    /**
     * Returns the player’s ping
     */
    GetPing(): number;
    /**
     * Checks if this is the local player
     */
    IsLocalPlayer(): boolean;
    /**
     * Grants an item to the player
     */
    GiveItemByKey(key: any): ULyraInventoryItemInstance | null;
    /**
     * Removes an item by key
     */
    RemoveItemByKey(key: any): boolean;
    /**
     * Clears the player’s inventory
     */
    ClearInventory(): void;
    /**
     * Returns all active players
     */
    GetAll(): Record<string, any>;
    /**
     * Gets a player by controller reference
     */
    GetByIndex(Controller: APlayerController): HPlayer;
    /**
     * Returns the `number` of tracked players
     */
    GetCount(): number;
    /**
     * Joins particular voice channel id. Only callable by the server/host.
     */
    JoinVoiceChannel(InChannelId: number): void;
    /**
     * Leaves particular voice channel id. Only callable by the server/host.
     */
    LeaveVoiceChannel(InChannelId: number): void;
    /**
     * Checks if player is present in a provided voice channel. Only callable by the server/host.
     */
    IsInVoiceChannel(InChannelId: number): boolean;
    /**
     * Mutes this player in a particular voice channel. The player can't talk, but is still able to hear others. Only callable by the server/host.
     */
    MuteInVoiceChannel(InChannelId: number): void;
    /**
     * Unmutes this player in a particular voice channel. Only callable by the server/host.
     */
    UnmuteInVoiceChannel(InChannelId: number): void;
    /**
     * Checks if player is muted inside a particular voice channel. Only callable by the server/host.
     */
    IsMutedInVoiceChannel(InChannelId: number): boolean;
    /**
     * Mutes this player for another player. The other player won't be able to hear this player. Only callable by the server/host.
     */
    MuteForOtherPlayer(InOtherPlayer: APlayerState): void;
    /**
     * Unmutes this player for another player. Only callable by the server/host.
     */
    UnmuteForOtherPlayer(InOtherPlayer: APlayerState): void;
    /**
     * Checks if player is muted for another player. Only callable by the server/host.
     */
    IsMutedForOtherPlayer(InOtherPlayer: APlayerState): boolean;
    /**
     * Returns all voice channel ids that the player belongs to. Only callable by the server/host.
     */
    GetVoiceChannels(): Record<string, any>;
    /**
     * Checks if the player is currently talking. Only callable by the **local** player.
     */
    IsTalking(): boolean;
    /**
     * Returns current amplitude of the voice during talking. Only callable by the **local** player.
     */
    GetVoiceAmplitude(): number;
    /**
     * Sets threshold at which the voice noise gate cuts off the voice. Only callable by the **local** player.
     */
    SetMicNoiseGateThreshold(InThreshold: number): void;
    /**
     * Sets threshold at which the voice system interprets our voice as "silence". When the silence is detected, no information about the audio will be sent. Only callable by the **local** player.
     */
    SetMicSilenceDetectionThreshold(InThreshold: number): void;
    /**
     * Returns threshold at which the voice noise gate cuts off the voice. Only callable by the **local** player.
     */
    GetMicNoiseGateThreshold(): number;
    /**
     * Returns threshold at which the voice system interprets our voice as "silence". When the silence is detected. Only callable by the **local** player.
     */
    GetMicSilenceDetectionThreshold(): number;
  }

  /**
   * HVehicle constructor and functions. This allows you to spawn a vehicle actor in the world and perform logical actions through class methods. This class also provides getter methods, allowing you to obtain data relating to specific vehicle actors.
   */
  interface HVehicle {
    /**
     * Sets the throttle input for the vehicle.
     */
    SetThrottleInput(value: any): void;
    /**
     * Sets the steering input for the vehicle.
     */
    SetSteeringInput(value: any): void;
    /**
     * Sets the brake input for the vehicle.
     */
    SetBrakeInput(value: any): void;
    /**
     * Sets the handbrake state for the vehicle.
     */
    SetHandBrakeInput(enabled: any): void;
    /**
     * Sets the horn state for the vehicle.
     */
    Horn(state: any): void;
    /**
     * Holds the engine starter for a specified duration.
     */
    HoldStarter(startTime?: any): void;
    /**
     * Releases the engine starter.
     */
    ReleaseStarter(): void;
    /**
     * Stops the engine.
     */
    StopEngine(): void;
    /**
     * Sets the engine health.
     */
    SetEngineHealth(arg1: any): void;
    /**
     * Gets the engine/vehicle health.
     */
    GetEngineHealth(): number | any;
    /**
     * Adds fuel to the vehicle’s current fuel level.
     */
    AddFuel(arg1: any): void;
    /**
     * Sets the fuel level of the vehicle.
     */
    SetFuel(arg1: any): void;
    /**
     * Gets the current fuel ratio of the vehicle.
     */
    GetFuelRatio(): any;
    /**
     * Returns if the vehicle is currently in reverse gear.
     */
    IsInReverse(): any;
    /**
     * Gets the normalized engine RPM.
     */
    GetRPMRatio(): any;
    /**
     * Returns the total number of wheels on the vehicle.
     */
    GetNumberOfWheels(): any;
    /**
     * Returns how many wheels are currently touching the ground.
     */
    GetNumberOfWheelsTouchingGround(): any;
    /**
     * Returns how many drive wheels are drive wheels and touching the ground.
     */
    GetNumberOfDriveWheelsTouchingGround(): any;
    /**
     * Returns the mass per wheel.
     */
    GetMassPerWheel(): any;
    /**
     * Returns whether the vehicle is currently braking.
     */
    IsBraking(): any;
    /**
     * Controls whether the vehicle is allowed to go to sleep (physics idle).
     */
    SetCanSleep(enabled: any): void;
    /**
     * Forces the vehicle into or out of sleeping state.
     */
    SetSleeping(enabled: any): void;
    /**
     * Applies airborne physics behavior once (used when the vehicle is in the air).
     */
    ApplyAirbornePhysics(): void;
    /**
     * Returns the vehicle’s setup data.
     */
    GetSetup(): UModularVehicleData | any;
    /**
     * Returns the wheels on the vehicle.
     */
    GetWheels(): any;
    /**
     * Updates vehicle components with additional wheels.
     */
    UpdateComponents(additionalWheels: any): void;
    /**
     * Requests a direct move towards a velocity (AI/navigation helper).
     */
    RequestDirectMove(moveVelocity: any, forceMaxSpeed?: any): void;
    /**
     * Requests movement through a new move input vector (AI/navigation helper).
     */
    RequestPathMove(inputVector: any): void;
    /**
     * Stops applying further movement (usually zeroes acceleration).
     */
    StopActiveMovement(): void;
    /**
     * Stops movement immediately but continues following the current navigation path.
     */
    StopMovementKeepPathing(): void;
    /**
     * Sets replicated cosmetic data on the server.
     */
    SetCosmeticDataOnServer(data: any): void;
    /**
     * Whether the vehicle is considered flying.
     */
    IsFlying(): any;
    /**
     * Whether the vehicle is falling.
     */
    IsFalling(): any;
    /**
     * Whether the vehicle is moving on the ground.
     */
    IsMovingOnGround(): any;
    /**
     * Whether the vehicle is swimming (moving through fluid).
     */
    IsSwimming(): any;
    /**
     * Whether the nav movement considers the vehicle “crouching” (rare for vehicles, but exposed).
     */
    IsCrouching(): any;
    /**
     * Gets the current velocity used by nav movement.
     */
    GetVelocityForNavMovement(): any;
    /**
     * Gets the maximum speed used for navigation.
     */
    GetMaxSpeedForNavMovement(): any;
    /**
     * Sets the right indicator/blinker state.
     */
    SetRightIndicator(arg1: any): void;
    /**
     * Sets the left indicator/blinker state.
     */
    SetLeftIndicator(arg1: any): void;
    /**
     * Sets the reverse light state.
     */
    SetReverseLight(arg1: any): void;
    /**
     * Sets the red light intensity (e.g. emergency light).
     */
    SetRedLightIntensity(Value: any): void;
    /**
     * Sets overall light emissive strength.
     */
    SetLightsEmissiveStrength(Value: any): void;
    /**
     * Sets indicator light intensity.
     */
    SetIndicatorLightsIntensity(Value: any): void;
    /**
     * Sets indicator blink animation speed.
     */
    SetIndicatorAnimationSpeed(Value: any): void;
    /**
     * Sets the hazard lights state.
     */
    SetHazardLight(NewState: any): void;
    /**
     * Sets the brake light state manually.
     */
    SetBrakeLight(arg1: any): void;
    /**
     * Toggles the siren state if a siren component is present.
     */
    SetSirenState(arg1: any): void;
    /**
     * Sets siren light emission strength.
     */
    SetSirenEmissionStrength(arg1: any): void;
    /**
     * Sets the siren red color.
     */
    SetSirenRedColor(NewColor: any): void;
    /**
     * Sets the siren blue color.
     */
    SetSirenBlueColor(NewColor: any): void;
    /**
     * Sets the siren base color.
     */
    SetSirenBaseColor(NewColor: any): void;
    /**
     * Sets the siren animation speed.
     */
    SetSirenAnimationSpeed(Speed: any): void;
  }

  /**
   * Weapons are entities with firing, reloading and aiming functionalities They are fully customizable, all pieces of the weapon can be changed with immense possibility of creation
   */
  interface HWeapon extends Actor {
  }

  /**
   * The Input class provides a way to listen for key events such as presses or releases. You can bind custom functions to specific keys, allowing for flexible input handling.
   */
  interface Input {
    /**
     * Binds a function to event listener type for a specific key.
     */
    BindKey(Key: string, Callback: ((...args: any[]) => any), ListenerType?: any): void;
  }

  /**
   * Interactable allows you to spawn a HInteractableActor in the world with one or more interaction options. Each option supports text, subtext, input action, ability class, and a Lua callback fired when the player interacts.
   */
  interface Interactable {
    /**
     * Sets the Actor to be used for interactions if attaching to a pre-existing actor
     */
    SetInteractableProp(actor: any): void;
    /**
     * Adds an interaction option to the interactable
     */
    AddInteractionOption(option: any): void;
    /**
     * Sets the relative location of the interaction point
     */
    SetInteractionPointRelativeLocation(location: any): void;
    /**
     * Sets the absolute location of the interaction point
     */
    SetInteractivePointAbsoluteLocation(location: any): void;
  }

  /**
   * The LevelInstance API provides a simple interface for spawning and managing dynamically loaded level instances at runtime
   */
  interface LevelInstance {
    /**
     * Hides the level instance while keeping it loaded in memory This improves performance when you need to temporarily hide a level without unloading it
     */
    Hide(): void;
    /**
     * Makes a hidden level instance visible again
     */
    Show(): void;
    /**
     * Completely unloads the level instance from memory, freeing up resources
     */
    Unload(): void;
    /**
     * Reloads a previously unloaded level instance
     */
    Reload(): void;
    /**
     * Returns whether the level instance is currently hidden
     */
    IsHidden(): boolean;
    /**
     * Returns whether the level instance is currently loaded in memory
     */
    IsLoaded(): boolean;
    /**
     * Registers a callback function to be called when the level becomes visible
     */
    OnShown(Callback: ((...args: any[]) => any)): void;
    /**
     * Registers a callback function to be called when the level is hidden
     */
    OnHidden(Callback: ((...args: any[]) => any)): void;
    /**
     * Registers a callback function to be called when the level finishes loading
     */
    OnLoaded(Callback: ((...args: any[]) => any)): void;
    /**
     * Registers a callback function to be called when the level is unloaded
     */
    OnUnloaded(Callback: ((...args: any[]) => any)): void;
  }

  /**
   * Light is a callable class that simplifies the process of spawning and configuring dynamic lights in Unreal Engine. It supports three light types-Point, Spot, and Rect-and automatically sets up location, rotation, color, intensity, attenuation, and shadow settings. The returned wrapper provides unified access to both the underlying light actor and its component, making it easy to manipulate lights in real time through Lua scripts.
   */
  interface Light extends Actor {
    /**
     * Enables/disables the light
     */
    ToggleEnabled(): void;
    /**
     * Returns boolean of enabled status of light
     */
    IsEnabled(): boolean;
    /**
     * Returns the current color of the light
     */
    GetLightColor(): Color;
    /**
     * Returns brightness amount
     */
    GetBrightness(): number;
    /**
     * Set the color of the light
     */
    SetLightFColor(NewLightColor: Color): void;
    /**
     * Set the color of the light
     */
    SetLightColor(NewLightColor: LinearColor): void;
    /**
     * Sets the scale of the light function projection
     */
    SetLightFunctionScale(NewLightFunctionScale: Vector): void;
    /**
     * Sets a material to use as the light function (gobo effect)
     */
    SetLightFunctionMaterial(NewLightFunctionMaterial: UMaterialInterface): void;
    /**
     * Controls how far the light function effect fades out
     */
    SetLightFunctionFadeDistance(NewLightFunctionFadeDistance: number): void;
    /**
     * Sets how the light's intensity is measured. Options include unitless values, lumens, candelas, or exposure values (EV)
     */
    SetIntensityUnits(NewIntensityUnits: ELightUnits): void;
    /**
     * Sets the distance at which the light has no effect
     */
    SetAttenuationRadius(NewRadius: number): void;
    /**
     * Sets whether this light casts shadows
     */
    SetCastShadows(bNewValue: boolean): void;
    /**
     * Enable or disable whether this light casts volumetric shadows
     */
    SetCastVolumetricShadow(bNewValue: boolean): void;
    /**
     * Enable or disable this light's influence on reflections
     */
    SetAffectReflection(bNewValue: boolean): void;
    /**
     * Enable or disable this light's contribution to global illumination
     */
    SetAffectGlobalIllumination(bNewValue: boolean): void;
    /**
     * Controls how much this light contributes to the volumetric lighting system
     */
    SetVolumetricScatteringIntensity(NewIntensity: number): void;
    /**
     * Enable or disable using Kelvin temperature for light color
     */
    SetUseTemperature(bNewValue: boolean): void;
    /**
     * Set the color temperature in Kelvin (only affects light if `SetUseTemperature(true)` is enabled)
     */
    SetTemperature(NewTemperature: number): void;
    /**
     * Sets the outer cone angle for spot lights
     */
    SetOuterConeAngle(NewOuterConeAngle: number): void;
    /**
     * Sets the inner cone angle for spot lights
     */
    SetInnerConeAngle(NewInnerConeAngle: number): void;
    /**
     * Sets the width of the source rectangle for rect lights
     */
    SetSourceWidth(NewValue: number): void;
    /**
     * Sets the height of the source rectangle for rect lights
     */
    SetSourceHeight(NewValue: number): void;
    /**
     * Assigns a texture to the rect light source
     */
    SetSourceTexture(NewValue: UTexture): void;
    /**
     * Controls the length of the barn doors for rect lights
     */
    SetBarnDoorLength(NewValue: number): void;
    /**
     * Controls the angle of the barn doors for rect lights
     */
    SetBarnDoorAngle(NewValue: number): void;
    /**
     * Set the radius of the source for point lights
     */
    SetSourceRadius(NewValue: number): void;
    /**
     * Set the radius of the soft source effect for point lights
     */
    SetSoftSourceRadius(NewValue: number): void;
    /**
     * Set the source length for tube-style light emission
     */
    SetSourceLength(NewValue: number): void;
  }

  /**
   * NiagaraParticle allows you to spawn advanced visual effects using Unreal Engine’s Niagara VFX system. Niagara is a modular particle system designed for real-time simulations such as fire, smoke, sparks, explosions, magic, trails, and complex environmental effects. This class makes it easy to trigger those systems at runtime, giving you dynamic control over visuals, behavior, and performance features like pooling and auto-destructionng.
   */
  interface Niagara {
  }

  /**
   * Notification creates a temporary popup widget on the player's HUD with a type, and timeout. These are useful for alerts, ability failures, errors, status info, or short-lived feedback messages. The popups auto-fade after a set time and do not require manual cleanup
   */
  interface Notification {
  }
  const Notification: Notification;

  /**
   * Particle allows you to spawn and control legacy visual effects created using Unreal Engine’s deprecated Cascade particle system. Cascade was the original VFX solution used for simulating explosions, fire, smoke, and other environmental effects before Niagara was introduced. While still supported, it is no longer maintained and should only be used for older assets that haven't been converted to Niagara
   */
  interface Particle {
    /**
     * Changes the particle system to a different UParticleSystem asset at runtime
     */
    SetTemplate(): void;
    /**
     * Sets a material parameter by name for the emitter
     */
    SetMaterialParameter(): void;
    /**
     * Creates or retrieves a dynamic material instance for the particle system
     */
    CreateNamedDynamicMaterialInstance(): void;
    /**
     * Returns how many particles are currently active (useful for pooling or gameplay checks)
     */
    GetNumActiveParticles(): void;
  }

  /**
   * The SceneCapture module provides a simple interface for creating scene capture components that render the game world to render targets. This is useful for creating security cameras, mirrors, portals, picture-in-picture effects, and more.
   */
  interface scenecapture {
    /**
     * Makes the scene capture automatically follow the player's camera position and rotation.
     */
    FollowPlayerCamera(updateInterval?: any): void;
    /**
     * Stops the scene capture from following the player camera.
     */
    StopFollowing(): void;
    /**
     * Sets the world position and rotation of the scene capture.
     */
    SetTransform(location: any, rotation: any): void;
  }

  /**
   * Sky is a callable class that spawns and configures the Ultra Dynamic Sky and Ultra Dynamic Weather systems in your level. This gives you real-time control over time of day, weather effects, sun and moon properties, cloud coverage, and atmosphere settings. Ideal for dynamic open-world environments, the Sky system allows for fully procedural skies that change over time or in response to scripted events.
   */
  interface Sky {
    /**
     * Sets the time of day in 24h format (e.g. `1330` for 1:30 PM)
     */
    SetTimeOfDay(time: number): void;
    /**
     * Returns the current time of day in minutes (0-2400).
     */
    GetTimeOfDay(): number;
    /**
     * Toggles automatic time progression
     */
    SetAnimateTimeOfDay(enabled: boolean): void;
    /**
     * Changes the current weather type
     */
    ChangeWeather(newWeather: WeatherType, transitionTime: any): void;
    /**
     * Returns the current weather type
     */
    GetWeather(): WeatherType;
    /**
     * Changes the sky rendering mode (e.g. fully dynamic, hybrid)
     */
    SetSkyMode(mode: number): void;
    /**
     * Sets the density of clouds in the sky. Accepted range: 0-10
     */
    SetCloudCoverage(coverage: number): void;
    /**
     * Sets the tint color of the volumetric clouds
     */
    SetVolumetricCloudColor(color: LinearColor): void;
    /**
     * Adjusts atmospheric fog intensity
     */
    SetFog(fog: number): void;
    /**
     * Adjusts global sky contrast
     */
    SetContrast(contrast: number): void;
    /**
     * Sets overall brightness of the sky
     */
    SetOverallIntensity(intensity: number): void;
    /**
     * Controls how bright the sky is at night
     */
    SetNightBrightness(brightness: number): void;
    /**
     * Enables or disables the aurora borealis effect
     */
    EnableAurora(bool: boolean): void;
    /**
     * Sets a texture to be used for the moon
     */
    SetMoonTexture(texture: Texture): void;
    /**
     * Rotates the moon texture in degrees
     */
    SetMoonTextureRotation(rotation: number): void;
    /**
     * Adjusts the moon's vertical screen offset
     */
    SetMoonVerticalOffset(offset: number): void;
    /**
     * Scales the size of the visible moon
     */
    SetMoonScale(scale: number): void;
    /**
     * Sets the moon phase manually (0-1 where 0 = new moon, 1 = full moon)
     */
    SetMoonPhase(phase: number): void;
    /**
     * Controls how bright the glow around the moon appears
     */
    SetMoonGlowIntensity(intensity: number): void;
    /**
     * Controls how much light the moon casts in the scene
     */
    SetMoonLightIntensity(intensity: number): void;
    /**
     * Sets the light color emitted by the moon
     */
    SetMoonColor(color: LinearColor): void;
    /**
     * Adjusts the visible size of the sun
     */
    SetSunRadius(radius: number): void;
    /**
     * Controls how much light the sun emits
     */
    SetSunLightIntensity(intensity: number): void;
  }
  const Sky: Sky;

  /**
   * The Sound class provides a high-level interface for playing and controlling both 2D and 3D audio in-game. It allows you to spawn sounds at specific locations, adjust playback properties such as volume, pitch, and attenuation, and apply effects like fading, filtering, and modulation. The class also exposes functions for querying playback state, retrieving audio analysis data (such as FFT and envelope data), and customizing audio routing and parameters.
   */
  interface Sound {
    /**
     * Starts playing the targeted audio component’s sound.
     */
    Play(startTime: number): void;
    /**
     * Stops the audio component’s sound immediately and issues any relevant delegates.
     */
    Stop(): void;
    /**
     * Cues a stop request after a given delay (in seconds). Stops immediately if `DelayTime <= 0`.
     */
    StopDelayed(delayTime: number): void;
    /**
     * Fades the sound in over a duration with optional volume curve
     */
    FadeIn(FadeInDuration: any, FadeVolumeLevel?: any, StartTime?: any, FadeCurve?: any): void;
    /**
     * Fades the sound out over a duration with optional volume curve
     */
    FadeOut(FadeOutDuration: number, FadeVolumeLevel?: number, FadeCurve?: any): void;
    /**
     * Pauses or resumes the audio component’s playback
     */
    SetPaused(bPause: boolean): void;
    /**
     * Sets a new global volume multiplier for the sound
     */
    SetVolumeMultiplier(NewVolumeMultiplier: number): void;
    /**
     * Sets a new pitch multiplier for the sound
     */
    SetPitchMultiplier(NewPitchMultiplier: number): void;
    /**
     * Marks the sound as UI sound (used for mixing purposes)
     */
    SetUISound(bInUISound: boolean): void;
    /**
     * Changes the sound asset being played by the component
     */
    SetSound(NewSound: USoundBase): void;
    /**
     * Enables/disables a low-pass filter for this sound
     */
    SetLowPassFilterEnabled(InLowPassFilterEnabled: boolean): void;
    /**
     * Sets the cutoff frequency (Hz) for the low-pass filter
     */
    SetLowPassFilterFrequency(InLowPassFilterFrequency: number): void;
    /**
     * Enables/disables a high-pass filter for this sound
     */
    SetHighPassFilterEnabled(InHighPassFilterEnabled: boolean): void;
    /**
     * Sets the cutoff frequency (Hz) for the high-pass filter
     */
    SetHighPassFilterFrequency(InHighPassFilterFrequency: number): void;
    /**
     * Sets the send level to a specific submix
     */
    SetSubmixSend(Submix: USoundSubmixBase, SendLevel: number): void;
    /**
     * Sets how much audio is sent to an Audio Bus before source effects
     */
    SetAudioBusSendPreEffect(AudioBus: UAudioBus, AudioBusSendLevel: number): void;
    /**
     * Sets how much audio is sent to an Audio Bus after source effects
     */
    SetAudioBusSendPostEffect(AudioBus: UAudioBus, AudioBusSendLevel: number): void;
    /**
     * Sets the send level to a Source Bus before effect processing
     */
    SetSourceBusSendPreEffect(SoundSourceBus: USoundSourceBus, SourceBusSendLevel: number): void;
    /**
     * Sets the send level to a Source Bus after effect processing
     */
    SetSourceBusSendPostEffect(SoundSourceBus: USoundSourceBus, SourceBusSendLevel: number): void;
    /**
     * Adjusts the playback volume smoothly over time using a curve
     */
    AdjustVolume(AdjustVolumeDuration: number, AdjustVolumeLevel: number, FadeCurve: EAudioFaderCurve): void;
    /**
     * Returns whether the sound is currently playing
     */
    IsPlaying(): boolean;
    /**
     * Returns whether the sound is virtualized (paused due to distance or other factors)
     */
    IsVirtualized(): boolean;
    /**
     * Returns the current play state of the audio component
     */
    GetPlayState(): EAudioComponentPlayState;
    /**
     * Checks if the current sound has precomputed FFT data available
     */
    HasCookedFFTData(): boolean;
    /**
     * Checks if the current sound has amplitude envelope data
     */
    HasCookedAmplitudeEnvelopeData(): boolean;
    /**
     * Gets the current-time amplitude envelope data of the sounds playing on the audio component. Envelope data is not averaged or interpolated. Instead an array of data with all playing sound waves with cooked data is returned.
     */
    GetCookedEnvelopeDataForAllPlayingSounds(): boolean | TArray;
    /**
     * Gets the current amplitude envelope value of the sound
     */
    GetCookedEnvelopeData(OutEnvelopeData: number): boolean;
    /**
     * Gets the current-time cooked spectral data of the sounds playing on the audio component. Spectral data is not averaged or interpolated. Instead an array of data with all playing sound waves with cooked data is returned.
     */
    GetCookedFFTDataForAllPlayingSounds(): boolean | TArray;
    /**
     * Gets the spectral FFT data for specified frequencies
     */
    GetCookedFFTData(FrequenciesToGet: TArray, OutSoundWaveSpectralData: TArray): boolean;
    /**
     * Sets a named integer parameter on the sound
     */
    SetIntParameter(InName: string, InInt: number): void;
    /**
     * Sets a named float parameter on the sound
     */
    SetFloatParameter(InName: string, InFloat: number): void;
    /**
     * Sets a named boolean parameter on the sound
     */
    SetBoolParameter(InName: string, InBool: boolean): void;
    /**
     * Sets a named wave parameter on the sound
     */
    SetWaveParameter(InName: string, InWave: USoundWave): void;
    /**
     * Sets the attenuation settings for the sound
     */
    SetAttenuationSettings(InAttenuationSettings: USoundAttenuation): void;
    /**
     * Sets the attenuation settings for the sound by overriding
     */
    SetAttenuationOverrides(InAttenuationSettings: FSoundAttenuationSettings): void;
    /**
     * Modifies the attenuation settings on the component
     */
    AdjustAttenuation(InAttenuationSettings: FSoundAttenuationSettings): void;
    /**
     * Retrieves the current attenuation settings applied to the sound
     */
    BP_GetAttenuationSettingsToApply(OutAttenuationSettings: FSoundAttenuationSettings): boolean;
    /**
     * Controls whether the audio is output only to the bus
     */
    SetOutputToBusOnly(bInOutputToBusOnly: boolean): void;
    /**
     * Overrides the default attenuation behavior
     */
    SetOverrideAttenuation(bInOverrideAttenuation: boolean): void;
    /**
     * Sets modulation routing for a destination
     */
    SetModulationRouting(Modulators: USoundModulatorBase, Destination: EModulationDestination, RoutingMethod: EModulationRouting): void;
    /**
     * Adds modulators to existing modulation routing
     */
    AddModulationRouting(Modulators: USoundModulatorBase, Destination: EModulationDestination): void;
    /**
     * Removes modulators from existing routing
     */
    RemoveModulationRouting(Modulators: USoundModulatorBase, Destination: EModulationDestination): void;
    /**
     * Gets active modulators for a given modulation destination
     */
    GetModulators(Destination: EModulationDestination): any;
    /**
     * Plays the sound aligned to a quantization boundary using a clock handle
     */
    PlayQuantized(WorldContextObject: UObject, InClockHandle: UQuartzClockHandle, InQuantizationBoundary: FQuartzQuantizationBoundary, InDelegate: Delegate, InStartTime?: number, InFadeInDuration?: number, InFadeVolumeLevel?: number, InFadeCurve?: EAudioFaderCurve): void;
  }

  /**
   * StaticMesh is a callable class for spawning a static mesh actor into the world with configurable collision behavior. It wraps Unreal’s AStaticMeshActor and its UStaticMeshComponent, giving direct access to mesh, mobility, transform, materials, and all standard component functions. This is ideal for props, obstacles, architecture, or decorative geometry in your scene
   */
  interface StaticMesh extends Actor {
    /**
     * Changes the mesh to another asset at runtime
     */
    SetStaticMesh(StaticMesh: any): void;
    /**
     * Applies a material to the mesh by index
     */
    SetMaterial(ElementIndex: any, Material: any): void;
    /**
     * Changes the mesh’s collision mode after spawn
     */
    SetCollisionEnabled(CollisionType: any): void;
    /**
     * Sets whether the mesh is movable, static, or stationary
     */
    SetMobility(Mobility: any): void;
  }

  /**
   * TextRender creates 3D floating text in the world that always faces forward by default. It’s useful for labeling objects, creating signs, markers, or displaying messages in the game environment. The text can be customized with different fonts, colors, sizes, and rotations, making it suitable for both debug information and immersive in-world displays
   */
  interface TextRender extends Actor {
    /**
     * Updates the text content
     */
    SetText(message: string): void;
    /**
     * Changes the text color
     */
    SetTextRenderColor(Color: Color): void;
    /**
     * Changes the font to an engine enum or a loaded asset
     */
    SetFont(Font: FontType): void;
    /**
     * Sets horizontal scale (width)
     */
    SetXScale(scale: number): void;
    /**
     * Sets vertical scale (depth)
     */
    SetYScale(scale: number): void;
  }

  /**
   * A global utility class for scheduling delayed or repeating callbacks Provides both classic timer-based control and coroutine-style asynchronous flows for scripting convenience
   */
  interface Timer {
    /**
     * Schedules a one-time callback to run on the next engine tick
     */
    SetNextTick(callback: ((...args: any[]) => any)): void;
    /**
     * Schedules a one-time callback to execute after a delay (in milliseconds)
     */
    SetTimeout(callback: ((...args: any[]) => any), timeout: number): void;
    /**
     * Runs the callback repeatedly every interval_ms milliseconds until cleared
     */
    SetInterval(callback: ((...args: any[]) => any), interval: number): number;
    /**
     * Alias of Timer.ClearTimeout
     */
    ClearInterval(myIntervalId: number): void;
    /**
     * Stops a one-shot or repeating timer by ID
     */
    ClearTimeout(myIntervalId: number): void;
    /**
     * Pauses a currently active timer
     */
    Pause(myIntervalId: number): void;
    /**
     * Resumes a paused timer
     */
    Resume(myIntervalId: number): void;
    /**
     * Returns true if a timer is still active and not cleared or expired
     */
    IsValid(myIntervalId: number): boolean;
    /**
     * Returns true if the timer is currently paused
     */
    IsPaused(myIntervalId: number): boolean;
    /**
     * Returns how much time (in milliseconds) has passed since the timer started or last ran
     */
    GetElapsedTime(myIntervalId: number): boolean;
    /**
     * Returns the number of milliseconds left before the next callback execution
     */
    GetRemainingTime(myIntervalId: number): number;
    /**
     * Manually invalidates a timer handle so that it won't run again, even if not cleared
     */
    Invalidate(myIntervalId: number): void;
    /**
     * Returns true if a timer has a valid handle, even if paused
     */
    HasHandle(myIntervalId: number): boolean;
    /**
     * Restarts a timer with the same delay and arguments, resetting its elapsed time
     */
    ResetElapsedTime(myIntervalId: number): void;
    /**
     * Coroutine-safe delay method that pauses execution for the given seconds, then runs the callback
     */
    Delay(worldContext: any, seconds: number, function_: ((...args: any[]) => any)): void;
    /**
     * Runs a Lua function as a coroutine thread, similar to FiveM behavior
     */
    CreateThread(callback: ((...args: any[]) => any)): void;
    /**
     * Coroutine-only delay (must be called from inside Timer.CreateThread)
     */
    Wait(waitTime: number): void;
  }
  const Timer: Timer;

  /**
   * Trace is a static utility class used for performing line traces (raycasts) and shape-based sweeps in the world. These functions are commonly used for detecting collisions, line-of-sight checks, target selection, and environmental interactions. Trace supports multiple geometry types including lines, spheres, capsules, and boxes - with both single-hit and multi-hit versions
   */
  interface Trace {
    /**
     * Performs a raycast between two points and returns the first blocking hit (if any)
     */
    LineSingle(start: Vector, endPos: Vector): FHitResult | null;
    /**
     * Performs a raycast between two points and returns all hit results (blocking and overlapping)
     */
    LineMulti(start: Vector, endPos: Vector): TArray | null;
    /**
     * Casts a sphere from start to end and returns the first blocking hit
     */
    SphereSingle(start: Vector, endPos: Vector, radius: number): FHitResult | null;
    /**
     * Casts a sphere from start to end and returns all hit results
     */
    SphereMulti(start: Vector, endPos: Vector, radius: number): FHitResult | null;
    /**
     * Performs a box sweep and returns the first hit
     */
    BoxSingle(start: Vector, endPos: Vector, extent: Vector, orientation: Rotator): FHitResult | null;
    /**
     * Performs a box sweep and returns all hits
     */
    BoxMulti(start: Vector, endPos: Vector, extent: Vector, orientation: Rotator): TArray | null;
    /**
     * Sweeps a capsule shape and returns the first hit
     */
    CapsuleSingle(start: Vector, endPos: Vector, radius: number, height: number): FHitResult | null;
    /**
     * Sweeps a capsule shape and returns all hits
     */
    CapsuleMulti(start: Vector, endPos: Vector, radius: number, height: number): TArray | null;
  }
  const Trace: Trace;

  /**
   * Trigger creates a shape-based volume in the world that detects when other actors overlap it. These triggers are useful for gameplay logic like entering zones, starting scripted events, teleporting players, or detecting proximity. Supported shapes include spheres, boxes, and capsules. You can assign a Lua callback to respond to overlaps and optionally restrict which classes are allowed to trigger them
   */
  interface Trigger extends Actor {
  }

  /**
   * WebUI is a class that creates and manages web-based user interfaces within an application. It allows developers to display web content (URLs or HTML) as interactive widgets with full browser functionality.
   */
  interface WebUI {
    /**
     * Brings the interface to the top of the UI stack
     */
    BringToFront(): void;
    /**
     * Sets the Z-Index for the UI in the stack
     */
    SetStackOrder(order: number): void;
    /**
     * Sets what type of input the UI receives
     */
    SetInputMode(arg1: any, arg2: any, arg3: any): void;
    /**
     * Registers a Lua event by name with args
     */
    RegisterEventHandler(eventName: string, function_: ((...args: any[]) => any), callback: any): void;
    /**
     * Sends an event by name to JS with args through message events
     */
    SendEvent(eventName: string, payload: any): void;
    /**
     * Deactivates and destroys the WebUI Instance
     */
    Destroy(): void;
  }

  /**
   * The Widget class lets Lua scripts spawn User Widgets (Blueprint classes) or native Unreal Widgets and then manipulate them exactly as you would in Blueprints. It is the building‑block for creating 2‑D user interfaces in‑game.
   */
  interface Widget {
    /**
     * Sets the visibility of the widget on screen
     */
    SetVisibility(visibility: number): void;
    /**
     * Returns the current visibility state
     */
    GetVisibility(): ESlateVisibility;
    /**
     * Gives keyboard / game‑pad focus to this widget
     */
    SetFocus(): void;
    /**
     * Moves this widget to the top‑most Z‑order
     */
    BringToFront(): void;
    /**
     * Adds the widget to the game viewport and stretches it full‑screen
     */
    AddToViewport(): void;
    /**
     * Adds another widget as a child, if parent widget is a Panel
     */
    AddChild(widget: any): void;
    /**
     * Sets the widget for a given slot by name, if this is a **UserWidget**
     */
    SetContentForSlot(name: string, widget: UWidget): void;
    /**
     * Sets anchors / position / size when the widget is a child of a **CanvasPanel**
     */
    SetCanvasLayout(position: Vector2D, size: Vector2D): void;
    /**
     * Calls any Blueprint function or event on the underlying widget and returns its results
     */
    CallBlueprintEvent(widget: any): void;
    /**
     * Binds a Blueprint dispatcher and returns the Lua callback reference
     */
    BindBlueprintEventDispatcher(): void;
    /**
     * Unbinds a previously bound dispatcher
     */
    UnbindBlueprintEventDispatcher(): void;
    /**
     * Sets a Blueprint variable directly
     */
    SetBlueprintPropertyValue(): void;
    /**
     * Gets a Blueprint variable value
     */
    GetBlueprintPropertyValue(): void;
  }

  /**
   * Xray is a static class that provides methods to manipulate and hook into the native Xray system used to outline actors in the game world. It provides detection, highlighting, and selection of actors with customizable outline colors and intensities. Xray listeners can be implemented to facilitate gameplay features, such as showing UI during Xray interactions.
   */
  interface Xray {
    /**
     * Registers a listener for generic Xray events that triggers when any actor's X-ray state changes
     */
    RegisterListener(cb: ((...args: any[]) => any)): boolean;
    /**
     * Removes all registered Xray listeners
     */
    RemoveListeners(): boolean;
    /**
     * Registers an actor into the Xray system and optionally adds a listener for its state changes
     */
    RegisterActor(Actor: AActor, cb: ((...args: any[]) => any)): UHXRayTargetActorComponent;
    /**
     * Unregisters an actor from the Xray system and removes its X-ray component
     */
    UnregisterActor(Actor: AActor): boolean;
    /**
     * Sets scalar parameters for the X-ray outline material intensity
     */
    SetOutlineIntensity(InnerlineIntensity?: number, OutlineIntensity?: number): boolean;
    /**
     * Sets color parameters for the X-ray outline material (standard colors)
     */
    SetOutlineColors(HighlightColor: FLinearColor | FColor, SelectColor: FLinearColor | FColor): boolean;
    /**
     * Sets premium color parameters for the X-ray outline material (premium tier colors)
     */
    SetPremiumOutlineColors(HighlightColor: FLinearColor | FColor, SelectColor: FLinearColor | FColor): boolean;
    /**
     * Sets the strength multiplier for the selected outline relative to the highlight outline
     */
    SetSelectionMultiplier(Multiplier: number): boolean;
    /**
     * Gets the minimum required distance to outline X-ray target actors
     */
    GetDetectionDistance(): number | boolean;
    /**
     * Overrides the minimum required distance to outline X-ray target actors
     */
    SetDetectionDistanceOverride(NewDistance: number): boolean;
    /**
     * Gets the minimum required distance to focus on X-ray target actors to trigger additional events
     */
    GetMinFocusDistance(): number | boolean;
    /**
     * Overrides the minimum required distance to focus on X-ray target actors to trigger additional events
     */
    SetMinFocusDistanceOverride(NewDistance: number): boolean;
    /**
     * Gets the radius used for trace sphere to detect X-ray target actors
     */
    GetTraceRadius(): number | boolean;
    /**
     * Overrides the radius used for trace sphere to detect X-ray target actors
     */
    SetTraceRadiusOverride(NewRadius: number): boolean;
    /**
     * Gets the frequency (per second) used for traces to detect X-ray target actors
     */
    GetTraceFrequency(): number | boolean;
    /**
     * Overrides the frequency used for traces to detect X-ray target actors
     */
    SetTraceFrequency(Frequency: number): boolean;
  }

  /**
   * HELIXMath is a static utility class that wraps common math functions from Unreal Engine's UKismetMathLibrary. It includes helpers for clamping, interpolation, vector math, angle conversions, transforms, and more. This makes math-heavy scripting simpler and consistent across Lua and Blueprint.
   */
  interface HELIXMath {
    /**
     * Clamps a number between a minimum and maximum value
     */
    Clamp(value: any, min: any, max: any): void;
    /**
     * Rounds a number to the nearest whole integer
     */
    Round(value: any): void;
    /**
     * Returns the sine of an angle in radians
     */
    Sin(radians: any): void;
    /**
     * Returns the cosine of an angle in radians
     */
    Cos(radians: any): void;
    /**
     * Returns the tangent of an angle in radians
     */
    Tan(radians: any): void;
    /**
     * Returns the square root of a number
     */
    Sqrt(value: any): void;
    /**
     * Returns the square (value * value) of a number
     */
    Square(value: any): void;
    /**
     * Returns -1 for negative values, 1 for positive values, and 0 for zero
     */
    Sign(value: any): void;
    /**
     * Safely divides two numbers. If `b` is 0, returns 0 instead of an error
     */
    SafeDivide(a: any, b: any): void;
    /**
     * Clamps an angle to the range [0, 360). Useful for wrapping yaw angles
     */
    ClampAxis(angle: any): void;
    /**
     * Normalizes an angle to the range [-180, 180). Useful for delta comparisons
     */
    NormalizeAxis(angle: any): void;
    /**
     * Converts degrees to radians
     */
    DegreesToRadians(degrees: any): void;
    /**
     * Converts radians to degrees
     */
    RadiansToDegrees(radians: any): void;
    /**
     * Smoothly interpolates between two float values using exponential smoothing
     */
    FInterpTo(current: any, target: any, deltaTime: any, interpSpeed: any): void;
    /**
     * Interpolates between two rotators over time
     */
    RInterpTo(current: any, target: any, deltaTime: any, interpSpeed: any): void;
    /**
     * Interpolates between two rotators at a constant rate
     */
    RInterpConstantTo(current: any, target: any, deltaTime: any, interpSpeed: any): void;
    /**
     * Smoothly interpolates between two vectors
     */
    VInterpTo(current: any, target: any, deltaTime: any, interpSpeed: any): void;
    /**
     * Interpolates between two vectors at a constant rate
     */
    VInterpConstantTo(current: any, target: any, deltaTime: any, interpSpeed: any): void;
    /**
     * Performs linear interpolation between two rotators
     */
    RLerp(A: any, B: any, alpha: any, shortestPath: any): void;
    /**
     * Linearly interpolates between two vectors
     */
    VLerp(A: any, B: any, alpha: any): void;
    /**
     * Linearly interpolates between two transforms
     */
    TLerp(A: any, B: any, alpha: any): void;
    /**
     * Returns the length (magnitude) of a vector
     */
    VectorLength(vec: any): void;
    /**
     * Returns the distance between two vectors
     */
    VectorDistance(vecA: any, vecB: any): void;
    /**
     * Returns the distance between two vectors on the XY plane
     */
    VectorDistance2D(vecA: any, vecB: any): void;
    /**
     * Returns the normalized (unit) vector in the same direction
     */
    VectorNormalize(vec: any): void;
    /**
     * Performs linear interpolation between two vectors
     */
    VectorLerp(vecA: any, vecB: any, alpha: any): void;
    /**
     * Limits a vector's length to a maximum size, preserving direction
     */
    VectorClampSize(vec: any, maxSize: any): void;
    /**
     * Projects one vector onto another
     */
    ProjectVectorOnToVector(vec: any, target: any): void;
    /**
     * Projects a vector onto a plane defined by a normal
     */
    ProjectVectorOnToPlane(vec: any, planeNormal: any): void;
    /**
     * Reflects a vector off a plane defined by a normal
     */
    MirrorVectorByNormal(vec: any, normal: any): void;
    /**
     * Creates a rotator from a direction vector and angle in degrees
     */
    RotatorFromAxisAndAngle(axis: any, angle: any): void;
    /**
     * Returns the normalized difference between two rotators
     */
    NormalizeDeltaRotator(rotatorA: any, rotatorB: any): void;
    /**
     * Transforms a local position to world space using a given transform
     */
    TransformLocation(transform: any, location: any): void;
    /**
     * Applies a transform’s rotation to a local rotator
     */
    TransformRotation(transform: any, rotator: any): void;
    /**
     * Transforms a local direction vector into world space using the transform's rotation
     */
    TransformDirection(transform: any, direction: any): void;
    /**
     * Normalizes a value between 0 and 1 based on a specified range
     */
    NormalizeToRange(value: any, rangeMin: any, rangeMax: any): void;
    /**
     * Wraps a value to stay within a specified range, looping around when necessary
     */
    Wrap(value: any, min: any, max: any): void;
  }
  const HELIXMath: HELIXMath;

  /**
   * The HELIXTable class provides helper functions for table operations such as mapping, filtering, merging, slicing, and more. These are inspired by functional programming concepts and common Lua table patterns.
   */
  interface HELIXTable {
    /**
     * Pretty-prints the structure of a Lua table, helpful for debugging nested data
     */
    dump(tbl: any, indent: any): void;
    /**
     * Searches a table for a specific value. If recursive is true, it will search nested tables and return the path to the value
     */
    find(table: any, value: any, recursive: any, path: any): void;
    /**
     * Filters a table using a predicate function, returning a new table with only the matching entries
     */
    filter(tbl: any, predicate: any): void;
    /**
     * Applies a transformation function to every value in a table and returns the resulting table
     */
    map(tbl: any, mapper: any): void;
    /**
     * Combines multiple tables into one. Later values overwrite earlier ones for conflicting keys
     */
    merge(arg: any): void;
    /**
     * Recursively merges multiple tables. Nested tables are merged rather than replaced
     */
    deepMerge(arg: any): void;
    /**
     * Reduces a table into a single result using a reducer function
     */
    reduce(tbl: any, reducer: any, initialValue: any): void;
    /**
     * Returns a sub-section of an array-like table
     */
    slice(tbl: any, start: any, stop: any, step: any): void;
    /**
     * Returns the number of entries in the table (works for key-value pairs too)
     */
    size(tbl: any): void;
    /**
     * Randomizes the order of values in an array-like table
     */
    shuffle(tbl: any): void;
  }
  const HELIXTable: HELIXTable;

  /**
   * JSON.stringify
   */
  interface JSON {
  }
  const JSON: JSON;

  interface ACharacter {}
  interface APawn {}
  interface APlayerState {}
  interface AStaticMeshActor {}
  interface AVehicle {}
  interface Delegate {}
  interface EAudioComponentPlayState {}
  interface EAudioFaderCurve {}
  interface ELightUnits {}
  interface EModulationDestination {}
  interface EModulationRouting {}
  interface ESlateVisibility {}
  interface FComponentReference {}
  interface FHitResult {}
  interface FQuartzQuantizationBoundary {}
  interface FSoundAttenuationSettings {}
  interface Texture {}
  interface UAnimMontage {}
  interface UAudioBus {}
  interface UDiscordActivity {}
  interface UHXRayTargetActorComponent {}
  interface ULyraInventoryItemInstance {}
  interface UMaterialInstanceDynamic {}
  interface UMaterialInterface {}
  interface UModularVehicleData {}
  interface UObject {}
  interface UQuartzClockHandle {}
  interface USceneComponent {}
  interface USoundAttenuation {}
  interface USoundBase {}
  interface USoundModulatorBase {}
  interface USoundSourceBus {}
  interface USoundSubmixBase {}
  interface USoundWave {}
  interface UTexture {}
  interface UWidget {}

  type AHPlayerController = Controller;
  type AActor = Actor;
  type APlayerController = Controller;
  type FVector = Vector;
  type FVector2D = Vector2D;
  type FRotator = Rotator;
  type FQuat = Quat;
  type FTransform = Transform;
  type FLinearColor = LinearColor;
  type FColor = Color;

  /**
   * Sets the visibility of each HUD aspect.
   */
  function SetHUDVisibility(Aspects: Record<string, boolean>): null;
  /**
   * Get all player controllers currently in the world.
   */
  function GetAllPlayers(): APlayerController[];
  /**
   * Get the pawn controlled by a player controller. If no player is specified, returns the local player's pawn.
   */
  function GetPlayerPawn(Player?: APlayerController): APawn;
  /**
   * Get the local player controller.
   */
  function GetLocalPlayer(): APlayerController;
  /**
   * Get all players within a specified radius of the given coordinates.
   */
  function GetPlayersInArea(Coords: Vector, Radius?: number): APlayerController[];
  /**
   * Find the nearest player to the specified coordinates, optionally within a maximum radius.
   */
  function GetClosestPlayer(Coords: Vector, Radius?: number): any;
  /**
   * Get all character pawns currently in the world.
   */
  function GetAllPawns(): Record<string, any>;
  /**
   * Get all pawns within a specified radius of the given coordinates.
   */
  function GetPawnsInArea(Coords: Vector, Radius?: number): Record<string, any>;
  /**
   * Find the nearest pawn to the specified coordinates, optionally within a maximum radius.
   */
  function GetClosestPawn(Coords: Vector, Radius?: number): APawn | any | null;
  /**
   * Check if a pawn is currently inside a vehicle.
   */
  function IsPedInAnyVehicle(Pawn: APawn): boolean;
  /**
   * Get the vehicle that a pawn is currently inside.
   */
  function GetVehiclePedIsIn(Pawn: APawn): AVehicle | null;
  /**
   * Get all vehicles currently in the world.
   */
  function GetAllVehicles(): HVehicle[];
  /**
   * Get all vehicles within a specified radius of the given coordinates.
   */
  function GetVehiclesInArea(Coords: Vector, Radius?: number): HVehicle[];
  /**
   * Find the nearest vehicle to the specified coordinates, optionally within a maximum radius.
   */
  function GetClosestVehicle(Coords: Vector, Radius?: number): HVehicle | any | null;
  /**
   * Destroy all vehicles within a specified radius of the given coordinates.
   */
  function ClearAreaOfVehicles(Coords: Vector, Radius?: number): void;
  /**
   * Check if an area has no vehicles within a specified radius of the given coordinates.
   */
  function IsAreaClearOfVehicles(Coords: Vector, Radius?: number): boolean;
  /**
   * Destroy a specific vehicle, removing it from the world.
   */
  function DeleteVehicle(Vehicle: HVehicle): boolean;
  /**
   * Get the world location of an entity.
   */
  function GetEntityCoords(Entity: AActor): Vector;
  /**
   * Get the world rotation of an entity.
   */
  function GetEntityRotation(Entity: AActor): Rotator;
  /**
   * Get the yaw rotation (heading) of an entity.
   */
  function GetEntityHeading(Entity: AActor): number;
  /**
   * Teleport an entity to the specified world location.
   */
  function SetEntityCoords(Entity: AActor, Coords: Vector): void;
  /**
   * Set the world rotation of an entity.
   */
  function SetEntityRotation(Entity: AActor, Rotation: Rotator): void;
  /**
   * Set the yaw rotation (heading) of an entity.
   */
  function SetEntityHeading(Entity: AActor, Heading: number): void;
  /**
   * Destroy an entity, removing it from the world.
   */
  function DeleteEntity(Entity: AActor): void;
  /**
   * Check if an entity is valid and exists in the world.
   */
  function DoesEntityExist(Entity: AActor): boolean;
  /**
   * Attaches the RootComponent of this Actor to the supplied actor, optionally at a named socket.
   */
  function AttachActorToActor(Actor: AActor, TargetActor: AActor, Location?: Vector, Rotation?: Rotator, Socket?: string, AttachmentRules?: Record<string, AttachmentRule>, bDisableCollision?: any): boolean;
  /**
   * Attaches the RootComponent of this Actor to the supplied component, optionally at a named socket.
   */
  function AttachActorToComponent(Actor: AActor, TargetComponent: USceneComponent, Location?: Vector, Rotation?: Rotator, Socket?: string, AttachmentRules?: Record<string, AttachmentRule>, bDisableCollision?: any): boolean;
  /**
   * Detaches the RootComponent of this Actor from any SceneComponent it is currently attached to.
   */
  function DetachActor(Actor: AActor, DetachmentRules?: Record<string, DetachmentRule>): void;
  /**
   * Calculate the distance between two world positions.
   */
  function GetDistanceBetweenCoords(Coords1: Vector, Coords2: Vector): number;
  /**
   * Calculate the distance between two actors.
   */
  function GetDistanceBetweenActors(Actor1: AActor, Actor2: AActor): number | null;

  function RegisterClientEvent(name: string, callback: (...args: any[]) => void): void;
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

  namespace Helix {
    /**
     * Helix.Database provides Sequelize-based database access. Connect to MySQL (or other supported dialects), define models, sync schema, and run create/find/update/remove and raw SQL.
     */
    namespace Database {
      /**
       * Connect to database. Async.
       */
      function connect(config: any, source: any): any;
      /**
       * Disconnect from database. Async.
       */
      function disconnect(): any;
      /**
       * List all tables. Async.
       */
      function listTables(): any;
      /**
       * Define database model.
       */
      function defineModel(name: any, schema: any, options: any): any;
      /**
       * Sync models with database. Async.
       */
      function sync(force: any): any;
      /**
       * Create new record. Async.
       */
      function create(model: any, data: any): any;
      /**
       * Find single record. Async.
       */
      function findOne(model: any, where: any): any;
      /**
       * Find all records. Async.
       */
      function findAll(model: any, where: any, options: any): any;
      /**
       * Update records. Async.
       */
      function update(model: any, values: any, where: any): any;
      /**
       * Delete records. Async.
       */
      function remove(model: any, where: any): any;
      /**
       * Execute raw SQL. Async.
       */
      function raw(sql: any, replacements: any): any;
    }
    /**
     * Core runtime for client and server-side scripting. Use Helix.client and Helix.server to run code in the correct context; use Helix.on and Helix.emit for custom events and Helix.endpoint / Helix.call for RPC. Other APIs are exposed as members: Helix.Player, Helix.Database, Helix.WebUI, Helix.Input, Helix.State.
     */
    namespace Helix {
      /**
       * Execute code only on client.
       */
      function client(callback: any): any;
      /**
       * Execute code only on server.
       */
      function server(callback: any): any;
      /**
       * Listen for custom events.
       */
      function on(eventName: any, callback: any): any;
      /**
       * Emit custom events.
       */
      function emit(eventName: any, data: any): any;
      /**
       * Register RPC endpoint.
       */
      function endpoint(name: any, handler: any): any;
      /**
       * Call RPC endpoint. Async.
       */
      function call(name: any, args: any): any;
      /**
       * Handle player join events.
       */
      function playerJoined(callback: any): any;
    }
    /**
     * Helix.Input binds callbacks to key presses. Use the key name and a callback; the callback runs when the key is pressed.
     */
    namespace Input {
      /**
       * Bind key press handler. Use as `Helix.Input(key, callback)`.
       */
      function Input(key: any, callback: any): any;
    }
    /**
     * Helix.Player provides player and character APIs: pawn, controller, Helix ID, health changes, and cached character data. Use fetchData and setCharacter for persistence.
     */
    namespace Player {
      /**
       * Listen for health changes. Async.
       */
      function onHealthChanged(callback: any): any;
      /**
       * Get player pawn actor.
       */
      function getPawn(): any;
      /**
       * Get player controller.
       */
      function getController(): any;
      /**
       * Get player Helix ID.
       */
      function helixId(): any;
      /**
       * Respawn the player.
       */
      function revive(): any;
      /**
       * Fetch character data. Async.
       */
      function fetchData(): any;
      /**
       * Update character data (e.g. after character select).
       */
      function setCharacter(character: any): any;
      /**
       * Clear cached character data.
       */
      function clearCache(): any;
    }
    /**
     * Helix.State is an in-memory key-value store. Use set to store and get to retrieve. Useful for game mode, round number, or other shared state (single process).
     */
    namespace State {
      /**
       * Set state value.
       */
      function set(key: any, value: any): any;
      /**
       * Get state value.
       */
      function get(key: any): any;
    }
    /**
     * Helix.WebUI is a constructor for web-based UI widgets. Use a name, path to HTML (e.g. under js/), and optional input mode. Send events to the UI and register handlers for events from the UI.
     */
    namespace WebUI {
      /**
       * Send event to the UI.
       */
      function SendEvent(name: any, payload: any): any;
      /**
       * Handle events from the UI.
       */
      function RegisterEventHandler(name: any, handler: any): any;
      /**
       * Bring UI to front of stack.
       */
      function BringToFront(): any;
      /**
       * Set input mode: 0 = game only, 1 = UI only, 2 = game and UI.
       */
      function SetInputMode(mode: any): any;
      /**
       * Destroy the UI instance.
       */
      function Destroy(): any;
    }
  }

}
