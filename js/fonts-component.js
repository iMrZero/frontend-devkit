/* ===========================
   Fonts Component
   Using Google Fonts API
   =========================== */

const googleFontsApiKey = "AIzaSyCxOhcA-gIPJ9WkGwfbugo0f8uqhrLb_QU";
let googleFonts = []; // Store fetched fonts

/**
 * Initialize Google Fonts data from API
 */
async function initGoogleFonts() {
  try {
    const response = await fetch(
      `https://www.googleapis.com/webfonts/v1/webfonts?key=${googleFontsApiKey}&sort=popularity`,
    );
    const data = await response.json();
    googleFonts = data.items || [];
    console.log(`Loaded ${googleFonts.length} fonts from Google Fonts API`);
  } catch (error) {
    console.error("Error loading Google Fonts:", error);
    googleFonts = [];
  }
}

/**
 * Render fonts grid based on search query
 * @param {string} query - Search query
 */
function renderFonts(query) {
  if (googleFonts.length === 0) {
    document.getElementById("font-grid").innerHTML =
      '<div style="padding:2rem;text-align:center;color:var(--text-secondary);">Loading fonts...</div>';
    return;
  }

  const q = query.toLowerCase();
  const filtered = googleFonts.filter(
    (f) =>
      f.family.toLowerCase().includes(q) ||
      f.category.toLowerCase().includes(q),
  );

  const grid = document.getElementById("font-grid");
  grid.innerHTML = filtered
    .slice(0, 50) // Limit to first 50 results
    .map((f) => {
      const isSelected =
        appState.selectedFont && appState.selectedFont.family === f.family;
      return `
      <div class="font-card ${isSelected ? "selected" : ""}"
           onclick="selectFont('${f.family}')">
        <div class="font-name">${f.family}</div>
        <div class="font-meta">${f.category} • ${f.variants.length} weights</div>
        <div class="font-sample-display" style="font-family:'${f.family}',serif">
          ${f.family}
        </div>
        <div class="font-sample-body" style="font-family:'${f.family}',sans-serif">
          Sample text — ${f.variants.join(", ")}
        </div>
      </div>`;
    })
    .join("");
}

/**
 * Select a font and display its details with weight options
 * @param {string} fontFamily - Font family name
 */
function selectFont(fontFamily) {
  // Find the font data from googleFonts array
  const fontData = googleFonts.find((f) => f.family === fontFamily);
  if (!fontData) {
    console.error("Font not found:", fontFamily);
    return;
  }

  const variants = fontData.variants;
  appState.selectedFont = {
    family: fontFamily,
    variants,
    selectedVariant: "400",
  };

  // Load the font with default weight
  loadFontVariant(fontFamily, "400");

  const detail = document.getElementById("font-detail");
  detail.style.display = "block";

  // Build variant selector UI
  let variantSelectorHtml = "";
  if (variants && variants.length > 1) {
    variantSelectorHtml = `
    <div style="margin-bottom:1.5rem;">
      <label style="display:block;margin-bottom:0.5rem;font-weight:600;">Choose Weight:</label>
      <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
        ${variants
          .map(
            (variant) => `
          <button class="weight-btn ${variant === "400" ? "active" : ""}" 
                  onclick="selectFontWeight('${fontFamily}', '${variant}')"
                  style="padding:0.5rem 1rem;border:1px solid var(--border);background:${variant === "400" ? "var(--primary)" : "transparent"};color:${variant === "400" ? "white" : "var(--text)"};border-radius:4px;cursor:pointer;transition:all 0.2s;">
            ${getVariantLabel(variant)}
          </button>
        `,
          )
          .join("")}
      </div>
    </div>`;
  }

  // Update import code with selected weight
  updateFontImportCode(fontFamily, "400", variants);
  updateFontCssCode(fontFamily, "400");
  updateSelectedFontInfo(fontFamily, "400");

  document.getElementById("font-weight-selector").innerHTML =
    variantSelectorHtml;
  document.getElementById("font-preview-text").style.fontFamily =
    `'${fontFamily}', serif`;

  renderFonts(appState.searchQuery);
}

/**
 * Load a specific font variant from Google Fonts
 * @param {string} fontFamily - Font family name
 * @param {string} variant - Font weight/style (e.g., "400", "700", "400i")
 */
function loadFontVariant(fontFamily, variant) {
  const weightMap = {
    100: "100",
    "100i": "100",
    200: "200",
    "200i": "200",
    300: "300",
    "300i": "300",
    400: "400",
    "400i": "400",
    500: "500",
    "500i": "500",
    600: "600",
    "600i": "600",
    700: "700",
    "700i": "700",
    800: "800",
    "800i": "800",
    900: "900",
    "900i": "900",
  };

  const weight = weightMap[variant] || "400";
  const isItalic = variant.includes("i");

  const url = `https://fonts.googleapis.com/css2?family=${fontFamily.replace(/ /g, "+")}:wght@${weight}${isItalic ? ";ital@1" : ""}&display=swap`;

  // Remove existing link if present
  const existingLink = document.querySelector(
    `link[href*="${fontFamily.replace(/ /g, "+")}"]`,
  );
  if (existingLink) {
    existingLink.remove();
  }

  // Add new link
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = url;
  document.head.appendChild(link);

  appState.selectedFont.selectedVariant = variant;
}

/**
 * Select a font weight and update everything accordingly
 * @param {string} fontFamily - Font family name
 * @param {string} variant - Font variant
 */
function selectFontWeight(fontFamily, variant) {
  appState.selectedFont.selectedVariant = variant;

  // Update button styles
  const buttons = document.querySelectorAll(".weight-btn");
  buttons.forEach((btn) => {
    btn.classList.remove("active");
    btn.style.background = "transparent";
    btn.style.color = "var(--text)";
  });

  event.target.classList.add("active");
  event.target.style.background = "var(--primary)";
  event.target.style.color = "white";

  // Load the font variant
  loadFontVariant(fontFamily, variant);

  // Update import and CSS code
  updateFontImportCode(fontFamily, variant, appState.selectedFont.variants);
  updateFontCssCode(fontFamily, variant);

  // Update selected font info display
  updateSelectedFontInfo(fontFamily, variant);
}

/**
 * Update the font import code based on selected weight
 * @param {string} fontFamily - Font family name
 * @param {string} variant - Selected variant/weight
 * @param {array} allVariants - All available variants
 */
function updateFontImportCode(fontFamily, variant, allVariants) {
  const weight = extractWeight(variant);
  const isItalic = variant.includes("i");

  let importUrl = `https://fonts.googleapis.com/css2?family=${fontFamily.replace(/ /g, "+")}:wght@${weight}`;
  if (isItalic) {
    importUrl += ";ital@1";
  }
  importUrl += "&display=swap";

  document.getElementById("font-import-code").innerHTML =
    `<button class="copy-btn" onclick="copyCode('font-import-code')">Copy</button>` +
    `@import url('${importUrl}');`;
}

/**
 * Update CSS usage code based on selected weight
 * @param {string} fontFamily - Font family name
 * @param {string} variant - Selected variant/weight
 */
function updateFontCssCode(fontFamily, variant) {
  const weight = extractWeight(variant);
  const isItalic = variant.includes("i") ? "italic" : "normal";

  document.getElementById("font-css-code").innerHTML =
    `<button class="copy-btn" onclick="copyCode('font-css-code')">Copy</button>` +
    `h1, h2, h3 {\\n  font-family: '${fontFamily}', serif;\\n  font-weight: ${weight};\\n  font-style: ${isItalic};\\n}\\nbody {\\n  font-family: '${fontFamily}', sans-serif;\\n  font-weight: 400;\\n}`;
}

/**
 * Extract numeric weight from variant string
 * @param {string} variant - Variant like "400", "700i", etc
 * @returns {number} Weight value
 */
function extractWeight(variant) {
  return parseInt(variant.replace("i", "")) || 400;
}

/**
 * Update the selected font info display
 * @param {string} fontFamily - Font family name
 * @param {string} variant - Selected variant
 */
function updateSelectedFontInfo(fontFamily, variant) {
  const infoDiv = document.getElementById("font-selection-info");
  const infoText = document.getElementById("selected-font-info");

  infoDiv.style.display = "block";
  infoText.textContent = `${fontFamily} - ${getVariantLabel(variant)}`;
}

/**
 * Copy the selected font info (family + weight)
 */
function copySelectedFont() {
  if (!appState.selectedFont) return;

  const fontFamily = appState.selectedFont.family;
  const variant = appState.selectedFont.selectedVariant;
  const weight = extractWeight(variant);
  const isItalic = variant.includes("i") ? "italic" : "normal";

  const text = `Font: ${fontFamily}
Weight: ${getVariantLabel(variant)}
CSS: font-family: '${fontFamily}', serif;
font-weight: ${weight};
font-style: ${isItalic};`;

  copyText(text);
  showToast(`Copied: ${fontFamily} - ${getVariantLabel(variant)}`);
}

/**
 * Get human-readable label for font variant
 * @param {string} variant - Font variant (e.g., "400", "700i")
 * @returns {string} Label
 */
function getVariantLabel(variant) {
  const weightLabels = {
    100: "Thin",
    "100i": "Thin Italic",
    200: "Extra Light",
    "200i": "Extra Light Italic",
    300: "Light",
    "300i": "Light Italic",
    400: "Regular",
    "400i": "Regular Italic",
    500: "Medium",
    "500i": "Medium Italic",
    600: "Semi Bold",
    "600i": "Semi Bold Italic",
    700: "Bold",
    "700i": "Bold Italic",
    800: "Extra Bold",
    "800i": "Extra Bold Italic",
    900: "Black",
    "900i": "Black Italic",
  };
  return weightLabels[variant] || variant;
}
