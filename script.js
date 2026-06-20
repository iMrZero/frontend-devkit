/* ===========================
   Frontend DevKit — script.js
   =========================== */

"use strict";

// ---- State ----

let selectedFont = null;
let iconSize = 20;
let iconFormat = "tabler";
let searchQuery = "";
let currentTab = "fonts";

// ---- Data ----

const FONTS = [
  {
    name: "Inter + Playfair Display",
    display: "Playfair Display",
    body: "Inter",
    category: "Modern Serif",
    families: "Inter:wght@400;500&family=Playfair+Display:wght@400;700",
  },
  {
    name: "Roboto + Merriweather",
    display: "Merriweather",
    body: "Roboto",
    category: "Classic",
    families: "Roboto:wght@400;500&family=Merriweather:wght@400;700",
  },
  {
    name: "Poppins + Lora",
    display: "Poppins",
    body: "Lora",
    category: "Friendly",
    families: "Poppins:wght@400;600&family=Lora:wght@400;700",
  },
  {
    name: "Outfit + Source Serif",
    display: "Outfit",
    body: "Source Serif 4",
    category: "Editorial",
    families: "Outfit:wght@400;600&family=Source+Serif+4:wght@400;700",
  },
  {
    name: "DM Sans + DM Serif",
    display: "DM Serif Display",
    body: "DM Sans",
    category: "Sharp",
    families: "DM+Sans:wght@400;500&family=DM+Serif+Display",
  },
  {
    name: "Space Grotesk + Crimson",
    display: "Space Grotesk",
    body: "Crimson Pro",
    category: "Tech",
    families: "Space+Grotesk:wght@400;600&family=Crimson+Pro:wght@400;600",
  },
  {
    name: "Nunito + PT Serif",
    display: "Nunito",
    body: "PT Serif",
    category: "Rounded",
    families: "Nunito:wght@400;600&family=PT+Serif:wght@400;700",
  },
  {
    name: "JetBrains Mono + Inter",
    display: "JetBrains Mono",
    body: "Inter",
    category: "Dev",
    families: "JetBrains+Mono:wght@400;600&family=Inter:wght@400;500",
  },
];

const ICONS = [
  "home",
  "settings",
  "user",
  "search",
  "x",
  "check",
  "plus",
  "trash",
  "edit",
  "download",
  "upload",
  "file",
  "folder",
  "chart-bar",
  "calendar",
  "clock",
  "arrow-right",
  "arrow-left",
  "chevron-down",
  "external-link",
  "copy",
  "refresh",
  "player-play",
  "player-pause",
  "heart",
  "star",
  "bell",
  "mail",
  "lock",
  "eye",
  "menu-2",
  "code",
  "palette",
  "photo",
  "letter-case",
  "icons",
  "layout",
  "device-mobile",
  "database",
  "cloud",
  "shield",
  "zap",
  "cpu",
  "git-branch",
  "terminal",
  "world",
  "link",
  "share",
  "bookmark",
  "tag",
  "filter",
  "sort-ascending",
  "dots",
  "grid-dots",
  "list",
  "table",
  "map",
  "location",
  "phone",
  "video",
  "microphone",
  "volume",
  "wifi",
  "bluetooth",
];

const QUICK_TAGS = [
  "nature",
  "technology",
  "office",
  "food",
  "travel",
  "architecture",
  "people",
  "abstract",
  "dark",
  "minimal",
];

const BREAKPOINTS = [
  {
    name: "xs",
    min: "0px",
    max: "575px",
    mediaMin: null,
    note: "Small phones",
  },
  {
    name: "sm",
    min: "576px",
    max: "767px",
    mediaMin: 576,
    note: "Large phones",
  },
  { name: "md", min: "768px", max: "991px", mediaMin: 768, note: "Tablets" },
  {
    name: "lg",
    min: "992px",
    max: "1199px",
    mediaMin: 992,
    note: "Small laptops",
  },
  {
    name: "xl",
    min: "1200px",
    max: "1399px",
    mediaMin: 1200,
    note: "Desktops",
  },
  {
    name: "2xl",
    min: "1400px",
    max: "∞",
    mediaMin: 1400,
    note: "Wide screens",
  },
];

const SNIPPETS = [
  {
    label: "Flex center",
    code: "display: flex;\nalign-items: center;\njustify-content: center;",
  },
  {
    label: "Grid auto-fill",
    code: "display: grid;\ngrid-template-columns:\n  repeat(auto-fill, minmax(240px, 1fr));\ngap: 1rem;",
  },
  {
    label: "Absolute center",
    code: "position: absolute;\ntop: 50%; left: 50%;\ntransform: translate(-50%, -50%);",
  },
  {
    label: "Text truncate",
    code: "overflow: hidden;\nwhite-space: nowrap;\ntext-overflow: ellipsis;",
  },
  {
    label: "Smooth scroll",
    code: "html { scroll-behavior: smooth; }\n* { scroll-margin-top: 80px; }",
  },
  {
    label: "Custom scrollbar",
    code: "::-webkit-scrollbar { width: 6px; }\n::-webkit-scrollbar-track { background: transparent; }\n::-webkit-scrollbar-thumb {\n  background: #888;\n  border-radius: 3px;\n}",
  },
  {
    label: "Aspect ratio box",
    code: "aspect-ratio: 16 / 9;\nobject-fit: cover;\nwidth: 100%;",
  },
  {
    label: "CSS variables",
    code: ":root {\n  --color-primary: #6C63FF;\n  --color-text: #1a1a2e;\n  --radius: 8px;\n  --shadow: 0 2px 8px rgba(0,0,0,.1);\n}",
  },
];

const RESETS = {
  modern: `*, *::before, *::after {
  box-sizing: border-box;
}
* {
  margin: 0;
}
body {
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}
img, picture, video, canvas, svg {
  display: block;
  max-width: 100%;
}
input, button, textarea, select {
  font: inherit;
}
p, h1, h2, h3, h4, h5, h6 {
  overflow-wrap: break-word;
}
#root, #__next {
  isolation: isolate;
}`,

  minimal: `* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: system-ui, sans-serif; line-height: 1.6; }
img { max-width: 100%; display: block; }
a { color: inherit; text-decoration: none; }
button { cursor: pointer; background: none; border: none; }`,

  meyer: `html, body, div, span,
h1, h2, h3, h4, h5, h6,
p, a, img, ul, ol, li,
form, label, input, button,
table, tr, td, th {
  margin: 0; padding: 0; border: 0;
  font-size: 100%; font: inherit;
  vertical-align: baseline;
}
body { line-height: 1; }
ol, ul { list-style: none; }
table {
  border-collapse: collapse;
  border-spacing: 0;
}`,
};

// ---- Tab switching ----

function switchTab(tab, el) {
  document
    .querySelectorAll(".module")
    .forEach((m) => m.classList.remove("active"));
  document
    .querySelectorAll(".nav-item")
    .forEach((n) => n.classList.remove("active"));
  document.getElementById("tab-" + tab).classList.add("active");
  el.classList.add("active");
  currentTab = tab;
  searchQuery = "";

  const input = document.getElementById("search-input");
  input.value = "";

  // Set appropriate placeholder for each tab
  if (tab === "fonts") {
    input.placeholder = "Search fonts by name or category...";
    renderFonts("");
  } else if (tab === "icons") {
    input.placeholder = "Search icons...";
    renderIcons();
  } else if (tab === "colors") {
    input.placeholder = "Search (disabled for colors)";
    updateColors();
    checkContrast();
  } else if (tab === "images") {
    input.placeholder = "Or type here and press Enter...";
    renderImageTags();
  } else if (tab === "css") {
    input.placeholder = "Search (disabled for CSS Kit)";
    showReset("modern");
    renderBreakpoints();
    renderSnippets();
  }
}

function onSearch(value) {
  searchQuery = value;
  if (currentTab === "fonts") renderFonts(value);
  else if (currentTab === "icons") renderIcons();
  else if (currentTab === "images") searchImages();
}

// ---- FONTS ----

function renderFonts(query) {
  const q = query.toLowerCase();
  const filtered = FONTS.filter(
    (f) =>
      f.name.toLowerCase().includes(q) || f.category.toLowerCase().includes(q),
  );

  const grid = document.getElementById("font-grid");
  grid.innerHTML = filtered
    .map((f) => {
      const isSelected = selectedFont && selectedFont.name === f.name;
      return `
      <div class="font-card ${isSelected ? "selected" : ""}"
           onclick="selectFont(${FONTS.indexOf(f)})">
        <div class="font-name">${f.name}</div>
        <div class="font-meta">${f.category}</div>
        <div class="font-sample-display" style="font-family:'${f.display}',serif">
          ${f.display}
        </div>
        <div class="font-sample-body" style="font-family:'${f.body}',sans-serif">
          ${f.body} — body text
        </div>
      </div>`;
    })
    .join("");
}

function selectFont(index) {
  selectedFont = FONTS[index];
  const f = selectedFont;

  // Dynamically load font from Google Fonts
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = `https://fonts.googleapis.com/css2?family=${f.families}&display=swap`;
  document.head.appendChild(link);

  const detail = document.getElementById("font-detail");
  detail.style.display = "block";

  document.getElementById("font-import-code").innerHTML =
    `<button class="copy-btn" onclick="copyCode('font-import-code')">Copy</button>` +
    `@import url('https://fonts.googleapis.com/css2?family=${f.families}&display=swap');`;

  document.getElementById("font-css-code").innerHTML =
    `<button class="copy-btn" onclick="copyCode('font-css-code')">Copy</button>` +
    `h1, h2, h3 {\\n  font-family: '${f.display}', serif;\\n}\\nbody {\\n  font-family: '${f.body}', sans-serif;\\n}`;

  document.getElementById("font-preview-text").style.fontFamily =
    `'${f.display}', serif`;
  renderFonts(searchQuery);
}

// Re-initialize copy buttons after font detail update
function initializeCopyButtons() {
  const copyButtons = document.querySelectorAll(".copy-btn");
  copyButtons.forEach((btn) => {
    if (!btn.getAttribute("onclick")) {
      btn.setAttribute("onclick", `copyCode('${btn.parentElement.id}')`);
    }
  });
}

// ---- ICONS ----

function renderIcons() {
  const q = searchQuery.toLowerCase();
  const color = document.getElementById("icon-color")?.value || "#6C63FF";
  const filtered = ICONS.filter((ic) => ic.includes(q));

  document.getElementById("icon-grid").innerHTML = filtered
    .map(
      (ic) => `
    <div class="icon-item" onclick="copyIcon('${ic}')" title="Copy ${ic}">
      <i class="ti ti-${ic}" style="font-size:${iconSize}px;color:${color}" aria-hidden="true"></i>
      <span>${ic}</span>
    </div>`,
    )
    .join("");
}

function setIconSize(size) {
  iconSize = size;
  renderIcons();
}

function setIconFormat(format) {
  iconFormat = format;
}

function copyIcon(ic) {
  const color = document.getElementById("icon-color").value;
  let text = "";
  if (iconFormat === "tabler") {
    text = `<i class="ti ti-${ic}"></i>`;
  } else if (iconFormat === "jsx") {
    text = `<i className="ti ti-${ic}" />`;
  } else {
    text = `<svg width="${iconSize}" height="${iconSize}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="ti ti-${ic}"></svg>`;
  }
  copyText(text);
}

// ---- COLORS ----

function hexToHsl(hex) {
  let r = parseInt(hex.slice(1, 3), 16) / 255;
  let g = parseInt(hex.slice(3, 5), 16) / 255;
  let b = parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h, s;
  let l = (max + min) / 2;

  if (max === min) {
    h = s = 0;
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
        break;
      case g:
        h = ((b - r) / d + 2) / 6;
        break;
      case b:
        h = ((r - g) / d + 4) / 6;
        break;
    }
  }
  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
}

function hslToHex(h, s, l) {
  s /= 100;
  l /= 100;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => {
    const k = (n + h / 30) % 12;
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color)
      .toString(16)
      .padStart(2, "0");
  };
  return "#" + f(0) + f(8) + f(4);
}

function updateColors() {
  const hex = document.getElementById("color-picker").value;
  document.getElementById("color-hex").value = hex;

  const [h, s] = hexToHsl(hex);

  // Generate 10 shades
  const lightnesses = [95, 90, 80, 70, 55, 45, 35, 25, 15, 8];
  const shades = lightnesses.map((l) => hslToHex(h, s, l));

  const row = document.getElementById("shade-row");
  row.innerHTML = shades
    .map(
      (c) =>
        `<div class="shade" style="background:${c}" onclick="copyText('${c}')" title="${c}"></div>`,
    )
    .join("");

  // Palette generator
  const paletteColors = [
    { name: "Complementary", hex: hslToHex((h + 180) % 360, s, 50) },
    { name: "Triadic A", hex: hslToHex((h + 120) % 360, s, 50) },
    { name: "Triadic B", hex: hslToHex((h + 240) % 360, s, 50) },
    { name: "Analogous", hex: hslToHex((h + 30) % 360, s, 50) },
  ];

  document.getElementById("palette-grid").innerHTML = paletteColors
    .map(
      (p) => `
    <div class="palette-swatch" onclick="copyText('${p.hex}')">
      <div class="palette-swatch-color" style="background:${p.hex}"></div>
      <div class="palette-swatch-name">${p.name}</div>
      <div class="palette-swatch-hex">${p.hex}</div>
    </div>`,
    )
    .join("");

  // CSS output
  document.getElementById("color-css-output").innerHTML =
    `<button class="copy-btn" onclick="copyCode('color-css-output')">Copy</button>` +
    `:root {\n  --color-primary: ${hex};\n  --color-primary-light: ${shades[1]};\n  --color-primary-dark: ${shades[7]};\n  --color-complementary: ${paletteColors[0].hex};\n}`;
}

function syncColorFromText(value) {
  if (/^#[0-9a-fA-F]{6}$/.test(value)) {
    document.getElementById("color-picker").value = value;
    updateColors();
  }
}

function getLuminance(hex) {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const toLinear = (v) =>
    v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function checkContrast() {
  const textColor =
    document.getElementById("contrast-text")?.value || "#ffffff";
  const bgColor = document.getElementById("contrast-bg")?.value || "#6C63FF";

  const l1 = getLuminance(textColor);
  const l2 = getLuminance(bgColor);
  const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  const ratioRounded = ratio.toFixed(2);

  const passAA = ratio >= 4.5;
  const passAAA = ratio >= 7;

  const preview = document.getElementById("contrast-preview");
  preview.style.background = bgColor;
  preview.style.color = textColor;
  preview.textContent = "Sample Text Aa";

  document.getElementById("contrast-result").innerHTML =
    `<strong style="font-size:16px">${ratioRounded}:1</strong><br>` +
    `<span style="color:${passAA ? "#22c55e" : "#ef4444"};font-size:12px">AA ${passAA ? "✓" : "✗"}</span> ` +
    `<span style="color:${passAAA ? "#22c55e" : "#ef4444"};font-size:12px">AAA ${passAAA ? "✓" : "✗"}</span>`;
}

// ---- IMAGES ----

function renderImageTags() {
  document.getElementById("img-quick-tags").innerHTML = QUICK_TAGS.map(
    (tag) =>
      `<button class="btn" style="font-size:12px"
       onclick="document.getElementById('img-search').value='${tag}';searchImages()">${tag}</button>`,
  ).join("");
}

function searchImages() {
  let query = searchQuery.trim();
  if (!query) {
    query = document.getElementById("img-search").value.trim() || "nature";
  }
  const sizeVal = document.getElementById("img-size").value;
  const [w, h] = sizeVal.split("x");
  const seeds = [1, 2, 3, 5, 7, 9, 11, 13, 17, 19, 21, 23].slice(0, 9);

  document.getElementById("img-grid").innerHTML = seeds
    .map((seed) => {
      const url = `https://source.unsplash.com/random/${w}x${h}?${encodeURIComponent(query)}&sig=${seed}`;
      return `
      <div class="img-item">
        <img src="${url}" alt="${query}" loading="lazy"
             onerror="this.parentElement.style.display='none'">
        <div class="img-overlay">
          <div class="img-overlay-btns">
            <button class="img-overlay-btn" onclick="copyText('${url}')">Copy URL</button>
            <button class="img-overlay-btn"
              onclick="copyText(&quot;<img src='${url}' alt='${query}' />&quot;)" title="Copy HTML tag">Copy tag</button>
          </div>
        </div>
      </div>`;
    })
    .join("");
}

// ---- CSS KIT ----

function showReset(type) {
  document.getElementById("reset-code").innerHTML =
    `<button class="copy-btn" onclick="copyCode('reset-code')">Copy</button>` +
    RESETS[type];
}

function renderBreakpoints() {
  const maxPx = 1400;

  const header = `
    <div class="bp-table-header">
      <span>Name</span>
      <span>Min width</span>
      <span>Visual</span>
      <span>Copy</span>
    </div>`;

  const rows = BREAKPOINTS.map((bp) => {
    const barWidth = bp.mediaMin ? Math.round((bp.mediaMin / maxPx) * 100) : 0;
    const mediaCss = bp.mediaMin
      ? `@media (min-width: ${bp.min}) { }`
      : `/* xs: default styles, no media query needed */`;
    return `
      <div class="bp-row">
        <span class="bp-name">${bp.name}</span>
        <span class="bp-range">${bp.min}</span>
        <div class="bp-bar-wrap">
          <div class="bp-bar" style="width:${Math.max(barWidth, 4)}%"></div>
        </div>
        <button class="btn" style="font-size:11px;padding:4px 8px"
          onclick="copyText(${JSON.stringify(mediaCss)})">
          <i class="ti ti-copy" aria-hidden="true"></i>
        </button>
      </div>`;
  }).join("");

  document.getElementById("bp-table").innerHTML = header + rows;
}

function renderSnippets() {
  document.getElementById("snippets-grid").innerHTML = SNIPPETS.map(
    (s) => `
    <div>
      <div class="snippet-label">${s.label}</div>
      <div class="code-block" style="white-space:pre;font-size:11px;min-height:60px">${s.code}<button class="copy-btn" onclick="copyText(${JSON.stringify(s.code)})">Copy</button></div>
    </div>`,
  ).join("");
}

// ---- Utilities ----

function copyCode(id) {
  const el = document.getElementById(id);
  const clone = el.cloneNode(true);
  clone.querySelectorAll("button").forEach((b) => b.remove());
  copyText(clone.textContent.trim());
}

function copyText(text) {
  navigator.clipboard.writeText(text).catch(() => {
    // Fallback for older browsers
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  });
  showToast("Copied!");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1500);
}

// ---- Keyboard shortcut ----

document.addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key === "k") {
    e.preventDefault();
    document.getElementById("search-input").focus();
  }
});

// ---- Init ----

document.addEventListener("DOMContentLoaded", () => {
  renderFonts("");
  renderImageTags();
  updateColors();
  checkContrast();
});
