import { sanitizeScene, validateScene } from "./sceneValidation";

export function exportScene(scene) {
  return JSON.stringify(scene, null, 2);
}

export function importScene(text) {
  const parsed = JSON.parse(text);
  const rawWarnings = validateScene(parsed);
  const scene = sanitizeScene(parsed);
  const warnings = [...new Set([...rawWarnings, ...validateScene(scene)])];

  return {
    scene,
    warnings,
  };
}
