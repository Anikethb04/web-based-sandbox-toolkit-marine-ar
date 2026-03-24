export default function ObjectPalette({ objects, onAddObject, objectCount, maxObjects }) {
  return (
    <aside className="panel palette-panel">
      <div className="panel-header">
        <p className="eyebrow">Objects</p>
        <h2>Asset palette</h2>
      </div>
      <p className="panel-copy">
        Add marine components to the scene. The editor enforces a maximum of {maxObjects}{" "}
        objects to keep payloads manageable.
      </p>

      <div className="palette-grid">
        {objects.map((entry) => (
          <button
            key={entry.type}
            className="palette-card"
            onClick={() => onAddObject(entry.type)}
            disabled={objectCount >= maxObjects}
          >
            <span
              className="palette-swatch"
              style={{ background: entry.color }}
              aria-hidden="true"
            />
            <span>{entry.label}</span>
          </button>
        ))}
      </div>
    </aside>
  );
}
