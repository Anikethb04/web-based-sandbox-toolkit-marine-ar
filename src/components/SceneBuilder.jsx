import { useMemo, useState } from "react";
import { OBJECT_LIBRARY } from "../models/objectCatalog";
import { BEHAVIOR_LIBRARY } from "../models/behaviorTemplates";
import { MAX_OBJECTS } from "../models/sceneDefaults";
import { useScene } from "../state/SceneContext";
import ExportImportPanel from "./ExportImportPanel";
import InspectorPanel from "./InspectorPanel";
import ObjectPalette from "./ObjectPalette";
import SceneCanvas from "./SceneCanvas";

export default function SceneBuilder({ onBack }) {
  const { state, addObject, toggleSnap, serializeScene, loadSceneFromText } = useScene();
  const [dialogMode, setDialogMode] = useState(null);

  const selectedObject = useMemo(
    () => state.scene.objects.find((object) => object.id === state.selectedObjectId) ?? null,
    [state.scene.objects, state.selectedObjectId],
  );

  return (
    <main className="builder-page">
      <header className="builder-header">
        <div>
          <button className="ghost-button" onClick={onBack}>
            Back to Dashboard
          </button>
          <p className="eyebrow">Scene Builder</p>
          <h1>Marine AR module sandbox</h1>
        </div>

        <div className="header-actions">
          <button className="secondary-button" onClick={() => setDialogMode("export")}>
            Export JSON
          </button>
          <button className="secondary-button" onClick={() => setDialogMode("import")}>
            Import JSON
          </button>
          <button className="ghost-button" onClick={toggleSnap}>
            Snap: {state.settings.snapToGrid ? "On" : "Off"}
          </button>
        </div>
      </header>

      <section className="builder-layout">
        <ObjectPalette
          objects={OBJECT_LIBRARY}
          onAddObject={addObject}
          objectCount={state.scene.objects.length}
          maxObjects={MAX_OBJECTS}
        />

        <div className="canvas-column">
          <div className="status-bar">
            <p>{state.notice || "Drag objects onto the stage and configure behaviors."}</p>
            <p>
              Objects: {state.scene.objects.length}/{MAX_OBJECTS}
            </p>
          </div>

          <SceneCanvas objects={state.scene.objects} selectedObjectId={state.selectedObjectId} />

          {state.validationWarnings.length > 0 && (
            <div className="warning-panel">
              <h3>Validation warnings</h3>
              <ul>
                {state.validationWarnings.map((warning) => (
                  <li key={warning}>{warning}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <InspectorPanel selectedObject={selectedObject} behaviors={BEHAVIOR_LIBRARY} />
      </section>

      {dialogMode && (
        <ExportImportPanel
          mode={dialogMode}
          sceneText={serializeScene()}
          onClose={() => setDialogMode(null)}
          onImport={(text) => {
            const warnings = loadSceneFromText(text);
            if (warnings.length === 0) {
              setDialogMode(null);
            }
            return warnings;
          }}
        />
      )}
    </main>
  );
}
