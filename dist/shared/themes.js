// src/v3/themes.ts
var THEMES = [
  {
    id: "signal-graphite",
    name: "Signal Graphite",
    colors: {
      background: "#090b0d",
      surface: "#101316",
      surfaceRaised: "#181c20",
      border: "#343a40",
      grid: "#2a3035",
      text: "#f2f5f6",
      textMuted: "#919ba1",
      momentary: "#aeb8bd",
      shortTerm: "#42d7e8",
      integrated: "#ffc857",
      program: "#61e3b4",
      dialogue: "#b79cff",
      target: "#ffd36a",
      warning: "#ffb454",
      error: "#ff5967",
      stereo: "#74d6ff"
    }
  },
  {
    id: "chromatic-noir",
    name: "Chromatic Noir",
    colors: {
      background: "#07070a",
      surface: "#0e0e13",
      surfaceRaised: "#17171e",
      border: "#383541",
      grid: "#302d3a",
      text: "#f7f4fa",
      textMuted: "#a19aa9",
      momentary: "#9f93c8",
      shortTerm: "#2ee6ed",
      integrated: "#ff62bd",
      program: "#a4ed58",
      dialogue: "#ff9d4d",
      target: "#ffcf4a",
      warning: "#ffad42",
      error: "#ff4f68",
      stereo: "#c088ff"
    }
  },
  {
    id: "studio-classic",
    name: "Studio Classic",
    colors: {
      background: "#090a09",
      surface: "#111310",
      surfaceRaised: "#1a1d18",
      border: "#3b4038",
      grid: "#30352d",
      text: "#f3f4ed",
      textMuted: "#9da397",
      momentary: "#d8d9cf",
      shortTerm: "#66db71",
      integrated: "#f5dd4c",
      program: "#5bd5dc",
      dialogue: "#f2a04d",
      target: "#f7e65f",
      warning: "#ffb342",
      error: "#ff504d",
      stereo: "#8ee79a"
    }
  },
  {
    id: "arctic-signal",
    name: "Arctic Signal",
    colors: {
      background: "#080b0e",
      surface: "#10161a",
      surfaceRaised: "#182126",
      border: "#34444c",
      grid: "#29383f",
      text: "#f4fbff",
      textMuted: "#91a6b1",
      momentary: "#d0e2e9",
      shortTerm: "#56dff4",
      integrated: "#ffcf5a",
      program: "#69e5bf",
      dialogue: "#e48cff",
      target: "#fff07b",
      warning: "#ffad57",
      error: "#ff6070",
      stereo: "#79bfff"
    }
  },
  {
    id: "coral-circuit",
    name: "Coral Circuit",
    colors: {
      background: "#0d090b",
      surface: "#171012",
      surfaceRaised: "#21171a",
      border: "#4a363b",
      grid: "#392b2f",
      text: "#fff7f5",
      textMuted: "#b59b9d",
      momentary: "#d8c7c5",
      shortTerm: "#43d9d2",
      integrated: "#ff8d78",
      program: "#8ee36f",
      dialogue: "#c99bff",
      target: "#ffd166",
      warning: "#ffb24d",
      error: "#ff4f64",
      stereo: "#73c8ff"
    }
  },
  {
    id: "high-contrast",
    name: "High Contrast",
    colors: {
      background: "#000000",
      surface: "#0a0a0a",
      surfaceRaised: "#151515",
      border: "#737373",
      grid: "#404040",
      text: "#ffffff",
      textMuted: "#d0d0d0",
      momentary: "#ffffff",
      shortTerm: "#00e5ff",
      integrated: "#ffdf00",
      program: "#55ff9a",
      dialogue: "#dd8cff",
      target: "#fff27a",
      warning: "#ff9f1c",
      error: "#ff3b4f",
      stereo: "#66bfff"
    }
  }
];
var DEFAULT_THEME_ID = "signal-graphite";
var LEGACY_THEME_IDS = {
  "broadcast-graphite": "signal-graphite",
  "hardware-meter": "studio-classic"
};
function getTheme(id) {
  const normalized = id ? LEGACY_THEME_IDS[id] ?? id : DEFAULT_THEME_ID;
  return THEMES.find((theme) => theme.id === normalized) ?? THEMES[0];
}
function themeVariables(theme) {
  return Object.fromEntries(Object.entries(theme.colors).map(([key, value]) => [
    `--${key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`,
    value
  ]));
}
export {
  DEFAULT_THEME_ID,
  THEMES,
  getTheme,
  themeVariables
};
