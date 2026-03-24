import { createContext, useContext, useMemo, useReducer } from "react";
import { exportScene, importScene } from "../utils/sceneSerializer";
import { sceneReducer, initialSceneState } from "./sceneReducer";
import { getObjectDefinition } from "../models/objectCatalog";

const SceneContext = createContext(null);

export function SceneProvider({ children }) {
  const [state, dispatch] = useReducer(sceneReducer, initialSceneState);

  // Scene mutations are funneled through reducer actions to keep state predictable.
  const value = useMemo(
    () => ({
      state,
      addObject(type) {
        const definition = getObjectDefinition(type);
        dispatch({
          type: "scene/addObject",
          payload: {
            type,
            label: definition?.label ?? type,
          },
        });
      },
      selectObject(id) {
        dispatch({
          type: "scene/selectObject",
          payload: { id },
        });
      },
      updateObject(id, updates, options = {}) {
        dispatch({
          type: "scene/updateObject",
          payload: {
            id,
            updates,
            snap: options.snap,
          },
        });
      },
      updateScale(id, scale) {
        dispatch({
          type: "scene/updateScale",
          payload: { id, scale },
        });
      },
      setBehaviorType(id, behaviorType) {
        dispatch({
          type: "scene/changeBehaviorType",
          payload: { id, behaviorType },
        });
      },
      updateBehaviorField(id, behavior) {
        dispatch({
          type: "scene/updateBehavior",
          payload: { id, behavior },
        });
      },
      deleteObject(id) {
        dispatch({
          type: "scene/deleteObject",
          payload: { id },
        });
      },
      toggleSnap() {
        dispatch({ type: "settings/toggleSnap" });
      },
      resetScene() {
        dispatch({ type: "scene/reset" });
      },
      serializeScene() {
        return exportScene(state.scene);
      },
      loadSceneFromText(text) {
        const { scene, warnings } = importScene(text);
        dispatch({
          type: "scene/import",
          payload: {
            scene,
            notice:
              warnings.length > 0
                ? `Scene imported with ${warnings.length} warning(s).`
                : "Scene imported successfully.",
          },
        });

        return warnings;
      },
    }),
    [state],
  );

  return <SceneContext.Provider value={value}>{children}</SceneContext.Provider>;
}

export function useScene() {
  const context = useContext(SceneContext);

  if (!context) {
    throw new Error("useScene must be used within a SceneProvider");
  }

  return context;
}
