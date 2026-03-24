import { useState } from "react";

export default function ExportImportPanel({ mode, sceneText, onClose, onImport }) {
  const [textValue, setTextValue] = useState(sceneText);
  const [warnings, setWarnings] = useState([]);
  const isExport = mode === "export";

  return (
    <div className="dialog-backdrop" role="presentation">
      <section className="dialog-panel" role="dialog" aria-modal="true">
        <div className="section-header">
          <div>
            <p className="eyebrow">{isExport ? "Export" : "Import"}</p>
            <h2>{isExport ? "Scene JSON" : "Load Scene JSON"}</h2>
          </div>
          <button className="ghost-button" onClick={onClose}>
            Close
          </button>
        </div>

        <textarea
          className="json-textarea"
          value={textValue}
          onChange={(event) => setTextValue(event.target.value)}
          readOnly={isExport}
          spellCheck="false"
        />

        {warnings.length > 0 && (
          <div className="warning-panel compact">
            <h3>Import warnings</h3>
            <ul>
              {warnings.map((warning) => (
                <li key={warning}>{warning}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="dialog-actions">
          {!isExport && (
            <button
              className="primary-button"
              onClick={() => {
                try {
                  const importWarnings = onImport(textValue);
                  setWarnings(importWarnings);
                } catch (error) {
                  setWarnings([error.message]);
                }
              }}
            >
              Import Scene
            </button>
          )}
          {isExport && (
            <button
              className="primary-button"
              onClick={async () => {
                await navigator.clipboard.writeText(textValue);
              }}
            >
              Copy JSON
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
