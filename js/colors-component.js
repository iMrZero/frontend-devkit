/* ===========================
   Colors Component
   =========================== */

/**
 * Convert hex color to HSL
 * @param {string} hex - Hex color (e.g., '#6C63FF')
 * @returns {array} [hue, saturation, lightness]
 */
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

/**
 * Convert HSL to hex color
 * @param {number} h - Hue (0-360)
 * @param {number} s - Saturation (0-100)
 * @param {number} l - Lightness (0-100)
 * @returns {string} Hex color
 */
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

/**
 * Update color display with shades and palette
 */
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
    `:root {\\n  --color-primary: ${hex};\\n  --color-primary-light: ${shades[1]};\\n  --color-primary-dark: ${shades[7]};\\n  --color-complementary: ${paletteColors[0].hex};\\n}`;
}

/**
 * Sync color picker from text input
 * @param {string} value - Hex color value
 */
function syncColorFromText(value) {
  if (/^#[0-9a-fA-F]{6}$/.test(value)) {
    document.getElementById("color-picker").value = value;
    updateColors();
  }
}

/**
 * Calculate relative luminance for contrast checking
 * @param {string} hex - Hex color
 * @returns {number} Luminance value
 */
function getLuminance(hex) {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const toLinear = (v) =>
    v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

/**
 * Check WCAG contrast ratio between two colors
 */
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
