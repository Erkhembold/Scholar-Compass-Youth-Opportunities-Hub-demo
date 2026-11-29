// Loads the Desmos Graphing Calculator API once, on demand.
// Desmos publishes a shared demo key for development. For a production site
// set VITE_DESMOS_API_KEY (free key: https://www.desmos.com/api).
export const DESMOS_DEMO_KEY = "dcb31709b452b1cf9dc26972add0fda6";

export function desmosScriptUrl(key = DESMOS_DEMO_KEY) {
  return `https://www.desmos.com/api/v1.11/calculator.js?apiKey=${encodeURIComponent(key || DESMOS_DEMO_KEY)}`;
}

// Calculator options that mirror the Digital SAT (Bluebook) calculator:
// expression list + on-screen keypad, zoom buttons, no sharing/links.
export const DESMOS_OPTIONS = {
  keypad: true,
  expressions: true,
  settingsMenu: true,
  zoomButtons: true,
  expressionsTopbar: true,
  border: false,
  links: false,
  lockViewport: false,
  projectorMode: false,
  pasteGraphLink: false,
  images: false,
  folders: false,
  notes: false,
};

let loading = null;

export function loadDesmos() {
  if (typeof window === "undefined") return Promise.reject(new Error("no window"));
  if (window.Desmos) return Promise.resolve(window.Desmos);
  if (loading) return loading;
  loading = new Promise((resolve, reject) => {
    const key = (typeof import.meta !== "undefined" && import.meta.env && import.meta.env.VITE_DESMOS_API_KEY) || DESMOS_DEMO_KEY;
    const s = document.createElement("script");
    s.src = desmosScriptUrl(key);
    s.async = true;
    s.onload = () => (window.Desmos ? resolve(window.Desmos) : reject(new Error("Desmos missing")));
    s.onerror = () => {
      loading = null; // allow a retry
      s.remove();
      reject(new Error("Desmos failed to load"));
    };
    document.head.appendChild(s);
  });
  return loading;
}
