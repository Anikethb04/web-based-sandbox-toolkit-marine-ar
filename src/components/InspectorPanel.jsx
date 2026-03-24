import { useScene } from "../state/SceneContext";

export default function InspectorPanel({ selectedObject, behaviors }) {
  const { updateBehaviorField, setBehaviorType, updateObject, updateScale, deleteObject } =
    useScene();

  return (
    <aside className="panel inspector-panel">
      <div className="panel-header">
        <p className="eyebrow">Inspector</p>
        <h2>Selection details</h2>
      </div>

      {!selectedObject ? (
        <p className="panel-copy">
          Select an object on the canvas to edit its transform, scale, and structured
          behavior properties.
        </p>
      ) : (
        <div className="inspector-fields">
          <label className="field-group">
            <span>Object Type</span>
            <input value={selectedObject.type} disabled />
          </label>

          <div className="field-row">
            <label className="field-group">
              <span>X</span>
              <input
                type="number"
                value={selectedObject.x}
                onChange={(event) =>
                  updateObject(selectedObject.id, { x: Number(event.target.value) })
                }
              />
            </label>

            <label className="field-group">
              <span>Y</span>
              <input
                type="number"
                value={selectedObject.y}
                onChange={(event) =>
                  updateObject(selectedObject.id, { y: Number(event.target.value) })
                }
              />
            </label>
          </div>

          <div className="field-row">
            <label className="field-group">
              <span>Rotation</span>
              <input
                type="number"
                value={selectedObject.rotation}
                onChange={(event) =>
                  updateObject(selectedObject.id, {
                    rotation: Number(event.target.value),
                  })
                }
              />
            </label>

            <label className="field-group">
              <span>Scale</span>
              <input
                type="range"
                min="0.5"
                max="2"
                step="0.1"
                value={selectedObject.scale}
                onChange={(event) => updateScale(selectedObject.id, Number(event.target.value))}
              />
            </label>
          </div>

          <label className="field-group">
            <span>Behavior Template</span>
            <select
              value={selectedObject.behavior?.type ?? "none"}
              onChange={(event) => setBehaviorType(selectedObject.id, event.target.value)}
            >
              {Object.values(behaviors).map((behavior) => (
                <option key={behavior.type} value={behavior.type}>
                  {behavior.label}
                </option>
              ))}
            </select>
          </label>

          {(behaviors[selectedObject.behavior?.type] ?? behaviors.none).fields.map((field) => {
            if (field.kind === "boolean") {
              return (
                <label key={field.key} className="toggle-row">
                  <span>{field.label}</span>
                  <input
                    type="checkbox"
                    checked={Boolean(selectedObject.behavior?.[field.key])}
                    onChange={(event) =>
                      updateBehaviorField(selectedObject.id, {
                        ...selectedObject.behavior,
                        [field.key]: event.target.checked,
                      })
                    }
                  />
                </label>
              );
            }

            return (
              <label key={field.key} className="field-group">
                <span>{field.label}</span>
                <input
                  type="number"
                  min={field.min}
                  max={field.max}
                  step={field.step}
                  value={selectedObject.behavior?.[field.key] ?? ""}
                  onChange={(event) =>
                    updateBehaviorField(selectedObject.id, {
                      ...selectedObject.behavior,
                      [field.key]: Number(event.target.value),
                    })
                  }
                />
              </label>
            );
          })}

          <button className="danger-button" onClick={() => deleteObject(selectedObject.id)}>
            Delete Object
          </button>
        </div>
      )}
    </aside>
  );
}
