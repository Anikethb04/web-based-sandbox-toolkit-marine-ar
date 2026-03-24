export const OBJECT_LIBRARY = [
  {
    type: "fish",
    label: "Fish",
    color: "var(--fish-color)",
    defaultBehavior: "swim",
  },
  {
    type: "coral",
    label: "Coral",
    color: "var(--coral-color)",
    defaultBehavior: "float",
  },
  {
    type: "rock",
    label: "Rock",
    color: "var(--rock-color)",
    defaultBehavior: "rotate",
  },
  {
    type: "turtle",
    label: "Turtle",
    color: "var(--turtle-color)",
    defaultBehavior: "swim",
  },
  {
    type: "jellyfish",
    label: "Jellyfish",
    color: "var(--jellyfish-color)",
    defaultBehavior: "float",
  },
  {
    type: "seaweed",
    label: "Seaweed",
    color: "var(--seaweed-color)",
    defaultBehavior: "float",
  },
  {
    type: "starfish",
    label: "Starfish",
    color: "var(--starfish-color)",
    defaultBehavior: "rotate",
  },
  {
    type: "shell",
    label: "Shell",
    color: "var(--shell-color)",
    defaultBehavior: "none",
  },
];

export function getObjectDefinition(type) {
  return OBJECT_LIBRARY.find((entry) => entry.type === type);
}
