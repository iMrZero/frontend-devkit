/* ===========================
   State Management
   =========================== */

// Global app state
const appState = {
  selectedFont: null,
  iconSize: 20,
  iconFormat: "tabler",
  searchQuery: "",
  currentTab: "fonts",
};

// Data constants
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
