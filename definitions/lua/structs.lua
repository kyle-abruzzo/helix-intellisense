---@meta

---Represents a quaternion used for smooth rotation calculations and interpolation without gimbal lock. Commonly used for 3D orientation
---@class Quat
---@field X number
---@field Y number
---@field Z number
---@field W number
---@overload fun(x?: number, y?: number, z?: number, w?: number): Quat
Quat = {}

---Represents a high-precision color in linear color space. Useful for HDR lighting and physically based rendering
---@class LinearColor
---@field R number
---@field G number
---@field B number
---@field A number
---@overload fun(r?: number, g?: number, b?: number, a?: number): LinearColor
LinearColor = {}

---Represents a 3D point or direction with X, Y, Z components
---@class Vector
---@field X number
---@field Y number
---@field Z number
---@overload fun(x?: number, y?: number, z?: number): Vector
Vector = {}

---Represents a 2D vector with X and Y components. Often used for UI layout, screen positions, or texture coordinates
---@class Vector2D
---@field X number
---@field Y number
---@overload fun(x?: number, y?: number): Vector2D
Vector2D = {}

---Represents a set of Euler angles in degrees for Pitch (X), Yaw (Y), and Roll (Z) rotation
---@class Rotator
---@field Pitch number
---@field Yaw number
---@field Roll number
---@overload fun(pitch?: number, yaw?: number, roll?: number): Rotator
Rotator = {}

---Represents a combination of translation (Vector), rotation (Quat or Rotator), and scale (Vector). Used to position objects in 3D space
---@class Transform
---@field Location Vector
---@field Rotation Rotator
---@field Scale Vector
---@overload fun(location?: Vector, rotation?: Rotator, scale?: Vector): Transform
Transform = {}

---Represents a color using 8-bit per channel sRGB values (0-255), suitable for most UI and non-HDR use cases
---@class Color
---@field R number
---@field G number
---@field B number
---@field A number
---@field WHITE Color
---@field BLACK Color
---@field TRANSPARENT Color
---@field RED Color
---@field GREEN Color
---@field BLUE Color
---@field YELLOW Color
---@field CYAN Color
---@field MAGENTA Color
---@field ORANGE Color
---@field CHARTREUSE Color
---@field AQUAMARINE Color
---@field AZURE Color
---@field VIOLET Color
---@field ROSE Color
---@overload fun(r?: number, g?: number, b?: number, a?: number): Color
Color = {}

---A generic, dynamic array container similar to std::vector in C++ or Lua tables, but with explicit control over capacity, type safety, and memory layout. Used to store a sequence of elements with built-in utility methods
---@class TArray
---@overload fun(...): TArray
TArray = {}

---A generic, unordered container for storing unique elements - similar to std::unordered_set in C++ or a Lua table used as a set. TSet ensures there are no duplicates and provides fast lookup and removal
---@class TSet
---@overload fun(...): TSet
TSet = {}

---A generic key-value container similar to std::unordered_map in C++ or a Lua table with indexed keys. It provides fast lookup, replacement, and key/value iteration with type safety
---@class TMap
---@overload fun(...): TMap
TMap = {}
