import { useEffect, useRef, useState } from "react";
import { BASE_OBJECT_SIZE, CANVAS_DIMENSIONS } from "../models/sceneDefaults";
import { getObjectDefinition } from "../models/objectCatalog";
import { useScene } from "../state/SceneContext";

export default function SceneCanvas({ objects, selectedObjectId }) {
  const { selectObject, updateObject } = useScene();
  const canvasRef = useRef(null);
  const [dragState, setDragState] = useState(null);

  useEffect(() => {
    function handlePointerMove(event) {
      if (!dragState || !canvasRef.current) {
        return;
      }

      const rect = canvasRef.current.getBoundingClientRect();
      const nextX = event.clientX - rect.left - dragState.offsetX;
      const nextY = event.clientY - rect.top - dragState.offsetY;

      updateObject(
        dragState.id,
        {
          x: nextX,
          y: nextY,
        },
        { snap: dragState.snap },
      );
    }

    function handlePointerUp() {
      setDragState(null);
    }

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, [dragState, updateObject]);

  return (
    <section className="canvas-shell">
      <div
        ref={canvasRef}
        className="scene-canvas"
        style={{
          width: CANVAS_DIMENSIONS.width,
          height: CANVAS_DIMENSIONS.height,
        }}
      >
        {objects.length === 0 && (
          <div className="empty-state">
            <h3>Scene is empty</h3>
            <p>Add fish, coral, or rock objects from the left panel to begin.</p>
          </div>
        )}

        {objects.map((object) => {
          const definition = getObjectDefinition(object.type);
          const size = BASE_OBJECT_SIZE * object.scale;

          return (
            <button
              key={object.id}
              className={`scene-object ${
                object.id === selectedObjectId ? "scene-object-selected" : ""
              }`}
              style={{
                width: size,
                height: size,
                transform: `translate(${object.x}px, ${object.y}px) rotate(${object.rotation}deg)`,
                background: definition?.color,
              }}
              onClick={() => selectObject(object.id)}
              onPointerDown={(event) => {
                event.preventDefault();
                const rect = event.currentTarget.getBoundingClientRect();
                selectObject(object.id);
                setDragState({
                  id: object.id,
                  offsetX: event.clientX - rect.left,
                  offsetY: event.clientY - rect.top,
                  snap: event.shiftKey ? false : undefined,
                });
              }}
            >
              <span>{definition?.label ?? object.type}</span>
              <small>{object.behavior?.type ?? "none"}</small>
            </button>
          );
        })}
      </div>
    </section>
  );
}
