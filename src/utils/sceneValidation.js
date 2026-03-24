import {
  BASE_OBJECT_SIZE,
  CANVAS_DIMENSIONS,
  GRID_SIZE,
  MAX_OBJECTS,
} from "../models/sceneDefaults";
import { BEHAVIOR_LIBRARY } from "../models/behaviorTemplates";
import { OBJECT_LIBRARY } from "../models/objectCatalog";
import { clamp, snapToGrid } from "./math";

function getObjectBounds(scale = 1) {
  const size = BASE_OBJECT_SIZE * scale;

  return {
    width: size,
    height: size,
  };
}

export function normalizeObjectPosition(object, options = {}) {
  const { snap = true } = options;
  const { width, height } = getObjectBounds(object.scale);
  const maxX = CANVAS_DIMENSIONS.width - width;
  const maxY = CANVAS_DIMENSIONS.height - height;
  const nextX = snap ? snapToGrid(object.x, GRID_SIZE) : object.x;
  const nextY = snap ? snapToGrid(object.y, GRID_SIZE) : object.y;

  return {
    ...object,
    x: clamp(nextX, 0, maxX),
    y: clamp(nextY, 0, maxY),
  };
}

export function validateScene(scene) {
  const warnings = [];

  if (!scene || !Array.isArray(scene.objects)) {
    return ["Scene payload must include an objects array."];
  }

  if (scene.objects.length > MAX_OBJECTS) {
    warnings.push(`Scene exceeds the maximum of ${MAX_OBJECTS} objects.`);
  }

  scene.objects.forEach((object, index) => {
    if (!object.id || !object.type) {
      warnings.push(`Object ${index + 1} is missing required id or type fields.`);
    }

    if (object.type && !OBJECT_LIBRARY.some((entry) => entry.type === object.type)) {
      warnings.push(`Object ${object.id ?? index + 1} uses unknown type "${object.type}".`);
    }

    ["x", "y", "rotation", "scale"].forEach((field) => {
      if (typeof object[field] !== "number") {
        warnings.push(`Object ${object.id ?? index + 1} is missing numeric "${field}".`);
      }
    });

    if (!object.behavior || !object.behavior.type) {
      warnings.push(`Object ${object.id ?? index + 1} is missing a behavior definition.`);
      return;
    }

    if (!BEHAVIOR_LIBRARY[object.behavior.type]) {
      warnings.push(
        `Object ${object.id ?? index + 1} uses unknown behavior "${object.behavior.type}".`,
      );
    }
  });

  return warnings;
}

export function sanitizeScene(scene) {
  const safeScene = {
    objects: Array.isArray(scene?.objects) ? scene.objects.slice(0, MAX_OBJECTS) : [],
  };

  safeScene.objects = safeScene.objects.map((object, index) => {
    const normalized = {
      id: object.id ?? `imported-${index + 1}`,
      type: object.type ?? "fish",
      x: typeof object.x === "number" ? object.x : 0,
      y: typeof object.y === "number" ? object.y : 0,
      rotation: typeof object.rotation === "number" ? object.rotation : 0,
      scale:
        typeof object.scale === "number" && object.scale > 0 ? object.scale : 1,
      behavior:
        object.behavior && typeof object.behavior.type === "string"
          ? object.behavior
          : { type: "none" },
    };

    return normalizeObjectPosition(normalized);
  });

  return safeScene;
}
