import { createBehavior } from "../models/behaviorTemplates";
import {
  CANVAS_DIMENSIONS,
  GRID_SIZE,
  MAX_OBJECTS,
  createEmptyScene,
  createSceneObject,
} from "../models/sceneDefaults";
import {
  normalizeObjectPosition,
  sanitizeScene,
  validateScene,
} from "../utils/sceneValidation";
import { clamp } from "../utils/math";

export const initialSceneState = {
  scene: createEmptyScene(),
  selectedObjectId: null,
  validationWarnings: [],
  notice: "",
  canvas: CANVAS_DIMENSIONS,
  settings: {
    gridSize: GRID_SIZE,
    snapToGrid: true,
  },
};

function withValidation(state, notice = state.notice) {
  return {
    ...state,
    notice,
    validationWarnings: validateScene(state.scene),
  };
}

export function sceneReducer(state, action) {
  switch (action.type) {
    case "scene/reset": {
      const nextState = {
        ...initialSceneState,
        scene: createEmptyScene(),
      };

      return withValidation(nextState, "Started a new module.");
    }

    case "scene/addObject": {
      if (state.scene.objects.length >= MAX_OBJECTS) {
        return {
          ...state,
          notice: `Object limit reached (${MAX_OBJECTS}). Delete one to continue.`,
        };
      }

      const nextObject = createSceneObject(action.payload.type, state.scene.objects.length);
      const nextScene = {
        ...state.scene,
        objects: [...state.scene.objects, normalizeObjectPosition(nextObject)],
      };

      return withValidation(
        {
          ...state,
          scene: nextScene,
          selectedObjectId: nextObject.id,
        },
        `${action.payload.label} added to the scene.`,
      );
    }

    case "scene/selectObject":
      return {
        ...state,
        selectedObjectId: action.payload.id,
      };

    case "scene/updateObject": {
      const nextScene = {
        ...state.scene,
        objects: state.scene.objects.map((object) => {
          if (object.id !== action.payload.id) {
            return object;
          }

          const nextObject = {
            ...object,
            ...action.payload.updates,
          };

          return normalizeObjectPosition(nextObject, {
            snap: action.payload.snap ?? state.settings.snapToGrid,
          });
        }),
      };

      return withValidation({
        ...state,
        scene: nextScene,
      });
    }

    case "scene/updateScale": {
      const nextScene = {
        ...state.scene,
        objects: state.scene.objects.map((object) => {
          if (object.id !== action.payload.id) {
            return object;
          }

          const nextScale = clamp(action.payload.scale, 0.5, 2);
          return normalizeObjectPosition({
            ...object,
            scale: nextScale,
          });
        }),
      };

      return withValidation({
        ...state,
        scene: nextScene,
      });
    }

    case "scene/updateBehavior": {
      const nextScene = {
        ...state.scene,
        objects: state.scene.objects.map((object) =>
          object.id === action.payload.id
            ? {
                ...object,
                behavior: action.payload.behavior,
              }
            : object,
        ),
      };

      return withValidation({
        ...state,
        scene: nextScene,
      });
    }

    case "scene/changeBehaviorType": {
      const nextScene = {
        ...state.scene,
        objects: state.scene.objects.map((object) =>
          object.id === action.payload.id
            ? {
                ...object,
                behavior: createBehavior(action.payload.behaviorType),
              }
            : object,
        ),
      };

      return withValidation({
        ...state,
        scene: nextScene,
      });
    }

    case "scene/deleteObject": {
      const nextObjects = state.scene.objects.filter(
        (object) => object.id !== action.payload.id,
      );

      return withValidation(
        {
          ...state,
          scene: {
            ...state.scene,
            objects: nextObjects,
          },
          selectedObjectId:
            state.selectedObjectId === action.payload.id
              ? nextObjects[0]?.id ?? null
              : state.selectedObjectId,
        },
        "Object removed from the scene.",
      );
    }

    case "scene/import": {
      const scene = sanitizeScene(action.payload.scene);

      return withValidation(
        {
          ...state,
          scene,
          selectedObjectId: scene.objects[0]?.id ?? null,
        },
        action.payload.notice ?? "Scene imported successfully.",
      );
    }

    case "settings/toggleSnap":
      return {
        ...state,
        settings: {
          ...state.settings,
          snapToGrid: !state.settings.snapToGrid,
        },
      };

    case "notice/set":
      return {
        ...state,
        notice: action.payload.notice,
      };

    default:
      return state;
  }
}
