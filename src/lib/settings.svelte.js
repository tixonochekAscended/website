import { config } from "$lib/config";

export const settings = $state({
    winter: config.winterTheme,
    fontIndex: 0,
    reducedMotion: false,
});

function applyFont() {
    const font = config.fonts[settings.fontIndex];
    const vars = {
        "--site-font": font.family,
        "--site-font-variation": font.variation ?? "normal",
        "--site-font-features": font.features ?? "normal",
    };

    for (const [name, value] of Object.entries(vars)) {
        document.documentElement.style.setProperty(name, value);
    }

    // read by the script in app.html on the next visit
    localStorage.setItem("fontVars", JSON.stringify(vars));
}

export function loadSettings() {
    const saved = config.fonts.findIndex((f) => f.name === localStorage.getItem("font"));

    settings.fontIndex = Math.max(saved, 0);
    settings.winter = config.winterTheme && localStorage.getItem("winter") !== "off";
    applyFont();

    const motion = localStorage.getItem("motion");
    settings.reducedMotion = motion
        ? motion === "reduce"
        : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    applyMotion();

    // show the page once Svelte has updated it
    requestAnimationFrame(() => document.documentElement.removeAttribute("data-pending"));
}

export function nextFont() {
    settings.fontIndex = (settings.fontIndex + 1) % config.fonts.length;
    localStorage.setItem("font", config.fonts[settings.fontIndex].name);
    applyFont();
}

export function toggleWinter() {
    settings.winter = !settings.winter;
    localStorage.setItem("winter", settings.winter ? "on" : "off");
}

function applyMotion() {
    document.documentElement.toggleAttribute("data-reduced-motion", settings.reducedMotion);
}

export function toggleReducedMotion() {
    settings.reducedMotion = !settings.reducedMotion;
    localStorage.setItem("motion", settings.reducedMotion ? "reduce" : "full");
    applyMotion();
}
