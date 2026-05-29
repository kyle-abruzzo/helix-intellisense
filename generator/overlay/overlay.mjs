export const STRUCT_FIELDS = {
  Vector: [
    { name: "X", type: "number" },
    { name: "Y", type: "number" },
    { name: "Z", type: "number" },
  ],
  Vector2D: [
    { name: "X", type: "number" },
    { name: "Y", type: "number" },
  ],
  Rotator: [
    { name: "Pitch", type: "number" },
    { name: "Yaw", type: "number" },
    { name: "Roll", type: "number" },
  ],
  Quat: [
    { name: "X", type: "number" },
    { name: "Y", type: "number" },
    { name: "Z", type: "number" },
    { name: "W", type: "number" },
  ],
  Color: [
    { name: "R", type: "number" },
    { name: "G", type: "number" },
    { name: "B", type: "number" },
    { name: "A", type: "number" },
  ],
  LinearColor: [
    { name: "R", type: "number" },
    { name: "G", type: "number" },
    { name: "B", type: "number" },
    { name: "A", type: "number" },
  ],
  Transform: [
    { name: "Location", type: "Vector" },
    { name: "Rotation", type: "Rotator" },
    { name: "Scale", type: "Vector" },
  ],
};

export const UE_ALIASES = {
  FVector: "Vector",
  FVector2D: "Vector2D",
  FRotator: "Rotator",
  FQuat: "Quat",
  FTransform: "Transform",
  FLinearColor: "LinearColor",
  FColor: "Color",
};
