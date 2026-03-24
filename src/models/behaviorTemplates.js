export const BEHAVIOR_LIBRARY = {
  none: {
    type: "none",
    label: "None",
    fields: [],
    defaults: {},
  },
  swim: {
    type: "swim",
    label: "Swim",
    fields: [
      { key: "speed", label: "Speed", min: 1, max: 10, step: 1 },
      { key: "amplitude", label: "Amplitude", min: 1, max: 20, step: 1 },
    ],
    defaults: {
      speed: 2,
      amplitude: 8,
    },
  },
  rotate: {
    type: "rotate",
    label: "Rotate",
    fields: [
      { key: "speed", label: "Speed", min: 1, max: 12, step: 1 },
      { key: "clockwise", label: "Clockwise", kind: "boolean" },
    ],
    defaults: {
      speed: 3,
      clockwise: true,
    },
  },
  float: {
    type: "float",
    label: "Float",
    fields: [
      { key: "speed", label: "Speed", min: 1, max: 8, step: 1 },
      { key: "range", label: "Range", min: 5, max: 40, step: 1 },
    ],
    defaults: {
      speed: 1,
      range: 12,
    },
  },
};

export function createBehavior(type) {
  const template = BEHAVIOR_LIBRARY[type] ?? BEHAVIOR_LIBRARY.none;

  return {
    type: template.type,
    ...template.defaults,
  };
}
