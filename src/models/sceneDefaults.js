import { createBehavior } from "./behaviorTemplates";
import { getObjectDefinition } from "./objectCatalog";

export const CANVAS_DIMENSIONS = {
  width: 760,
  height: 520,
};

export const GRID_SIZE = 20;
export const MAX_OBJECTS = 20;
export const BASE_OBJECT_SIZE = 72;

export function createSceneObject(type, index) {
  const definition = getObjectDefinition(type);
  const startX = 80 + (index % 4) * 96;
  const startY = 80 + Math.floor(index / 4) * 96;

  return {
    id: crypto.randomUUID(),
    type,
    x: startX,
    y: startY,
    rotation: 0,
    scale: 1,
    behavior: createBehavior(definition?.defaultBehavior ?? "none"),
  };
}

export function createEmptyScene() {
  return {
    objects: [],
  };
}
