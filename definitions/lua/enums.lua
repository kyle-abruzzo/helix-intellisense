---@meta

---Specifies which type of light actor to spawn when using the Light(...) API
---@class LightType
---@field Point integer A point light that emits in all directions
---@field Spot integer A spotlight with a focused cone shape.
---@field Rect integer A rectangular area light (like a panel).
LightType = {}

---Flags that customize trace behavior in raycasting and overlap queries
---@class TraceMode
---@field DrawDebug integer Visually draws the trace line.
---@field TraceComplex integer Traces against complex (per-poly) collision
---@field ReturnPhysicalMaterial integer Includes surface material info in results.
---@field ReturnEntity integer Includes any hit entity reference.
---@field ReturnNames integer Returns Actor, Component, and Bone names.
---@field ReturnUV integer Returns UV coordinate of the hit point.
TraceMode = {}

---Channels used to filter collision and trace checks
---@class CollisionChannel
---@field WorldStatic integer Static map geometry (e.g., buildings, terrain)
---@field WorldDynamic integer Movable objects and props.
---@field Pawn integer Character capsule collisions.
---@field PhysicsBody integer Physics-enabled bodies and pickable items.
---@field Mesh integer Character skeletal mesh.
---@field Water integer Water bodies or volumes.
---@field Foliage integer Grass, bushes, and other foliage.
---@field Vehicle integer Vehicle hitboxes and physics.
CollisionChannel = {}

---Rules that define how objects attach and maintain transforms
---@class AttachmentRule
---@field KeepRelative integer Keeps relative transform when attaching
---@field KeepWorld integer Maintains world transform.
---@field SnapToTarget integer Snaps directly to target's transform.
AttachmentRule = {}

---Rules that define how objects detach and maintain transforms
---@class DetachmentRule
---@field KeepRelative integer Keeps relative transform when detaching
---@field KeepWorld integer Maintains world transform.
DetachmentRule = {}

---Used in physics constraints to restrict axis movement
---@class ConstraintMotion
---@field Free integer Axis is fully free.
---@field Limited integer Axis is restricted to a range
---@field Locked integer Axis is completely locked.
ConstraintMotion = {}

---Predefined weather presets compatible with Ultra Dynamic Sky. Use with SetWeather(...) to apply different weather conditions
---@class WeatherType
---@field ClearSkies integer No clouds or weather effects.
---@field PartlyCloudy integer Scattered clouds with sunlight.
---@field Cloudy integer Overcast sky, no rain.
---@field Overcast integer Dense cloud cover, darker lighting.
---@field Foggy integer Low visibility due to fog.
---@field RainLight integer Light rain effect.
---@field Rain integer Steady moderate rainfall.
---@field RainThunderstorm integer Heavy rain with thunder and lightning
---@field SnowLight integer Light snowfall.
---@field Snow integer Normal snow accumulation.
---@field SnowBlizzard integer Strong snowstorm with wind.
---@field SandDustCalm integer Light sand/dust in the air.
---@field SandDustStorm integer Heavy dust storm conditions.
WeatherType = {}

---Controls where on the screen a UI notification appears
---@class NotificationType
---@field Success integer Green success notification with a tick
---@field Error integer Red error notification with a cross
---@field Info integer Blue information notification with an info symbol
---@field Update integer Turqoise download update notification
NotificationType = {}

---Built-in engine fonts available for use with TextBlock:SetFont(...) or other UI elements
---@class FontType
---@field Roboto integer Standard sans-serif font.
---@field RobotoMono integer Monospaced version of Roboto, good for code and numeric text
---@field RobotoDistanceField integer Distance field version for scalable text.
FontType = {}

---Shape types used when creating trigger volumes (e.g., proximity or overlap detectors)
---@class TriggerType
---@field Sphere integer Spherical trigger volume.
---@field Box integer Box-shaped trigger volume.
---@field Capsule integer Capsule-shaped trigger, ideal for characters
TriggerType = {}

---Specifies which animation slot group to play animations in
---@class AnimationSlotType
---@field FullBody integer Plays in the full-body slot, overriding all movement
---@field UpperBody integer Plays only in the upper-body slot, allowing legs to animate independently
AnimationSlotType = {}

---Specifies how a material blends with the background
---@class BlendMode
---@field Opaque integer No transparency. Fully solid
---@field Masked integer Hard cutoff using an opacity mask
---@field Translucent integer Smooth transparency
---@field Additive integer Adds light values to background - good for effects
---@field Modulate integer Multiplies source and dest - rarely used
---@field MaskedDistanceField integer Used with distance field materials for cutouts
---@field MaskedDistanceFieldShadowed integer Same as above but allows shadows
---@field TranslucentDistanceField integer Translucent with distance field
---@field TranslucentDistanceFieldShadowed integer Translucent + distance field + shadows
---@field AlphaComposite integer Composites using alpha channels
---@field AlphaHoldout integer Uses alpha to mask out content
---@field AlphaBlend integer Blends two materials using alpha
---@field TranslucentAlphaOnly integer Writes only alpha
---@field TranslucentAlphaOnlyWriteAlpha integer Writes only alpha, not color
BlendMode = {}

---Controls Continuous Collision Detection for moving objects
---@class CCDMode
---@field Auto integer Automatically enables CCD when needed
---@field Disabled integer Disables CCD entirely
---@field Enabled integer Forces CCD for this object
CCDMode = {}

---Defines general collision behavior when spawning or simulating actors
---@class CollisionType
---@field Normal integer Standard collision based on channel settings
---@field StaticOnly integer Only collides with static objects
---@field NoCollision integer Ignores all collisions
---@field IgnoreOnlyPawn integer Ignores player and NPCs, but collides with everything else
---@field Auto integer Chooses the best setting automatically
CollisionType = {}

---Defines how audio or light falloff behaves over distance
---@class AttenuationFunction
---@field Linear integer Linear drop-off
---@field Logarithmic integer Logarithmic curve, most natural
---@field Inverse integer Slower drop-off near the source
---@field LogReverse integer Reverse-log for unusual effects
---@field NaturalSound integer Optimized for spatialized audio
AttenuationFunction = {}

---Defines the shape of a sound or light attenuation volume
---@class AttenuationShape
---@field Sphere integer Omnidirectional sphere
---@field Capsule integer Capsule shape, elongated along one axis
---@field Box integer Box-shaped volume
---@field Cone integer Directional cone shape
AttenuationShape = {}

---Defines the shape of a sound or light attenuation volume
---@class DoorType
---@field Classic integer Standard
---@field Swinging integer Capsule shape, elongated along one axis
---@field Sliding integer Sliding door, like store doors
---@field Garage integer Garage-like door, based on the sliding door
DoorType = {}

---Specifies what render data the scene capture should output to its render target
---@class CaptureSources
---@field FinalColorLDR integer Final color with tone mapping (most common)
---@field FinalColorHDR integer Final color without tone mapping
---@field SceneColorHDR integer Scene color before post-processing
---@field SceneDepth integer Scene depth buffer
---@field DeviceDepth integer Device depth buffer
---@field Normal integer World space normals
---@field BaseColor integer Base color only
CaptureSources = {}

---Specifies the current Xray interaction state for a target actor
---@class XrayState
---@field None integer No Xray interaction active
---@field BeginFocus integer Player has started focusing on the target
---@field EndFocus integer Player has stopped focusing on the target
---@field Reveal integer Player has released Xray key whilst target is in focus
---@field Cancel integer Xray interaction has been cancelled
XrayState = {}
