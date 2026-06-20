/* ===========================
   Icons Component
   =========================== */

/**
 * Render icons grid based on search query
 */
function renderIcons() {
  const q = appState.searchQuery.toLowerCase();
  const color = document.getElementById("icon-color")?.value || "#6C63FF";
  const filtered = ICONS.filter((ic) => ic.includes(q));

  document.getElementById("icon-grid").innerHTML = filtered
    .map(
      (ic) => `
    <div class="icon-item" onclick="copyIcon('${ic}')" title="Copy ${ic}">
      <i class="ti ti-${ic}" style="font-size:${appState.iconSize}px;color:${color}" aria-hidden="true"></i>
      <span>${ic}</span>
    </div>`,
    )
    .join("");
}

/**
 * Set icon size and re-render
 * @param {number} size - Size in pixels
 */
function setIconSize(size) {
  appState.iconSize = size;
  renderIcons();
}

/**
 * Set icon copy format
 * @param {string} format - Format: 'tabler', 'jsx', or 'svg'
 */
function setIconFormat(format) {
  appState.iconFormat = format;
}

/**
 * Copy icon to clipboard in selected format
 * @param {string} ic - Icon name
 */
function copyIcon(ic) {
  const color = document.getElementById("icon-color").value;
  let text = "";

  if (appState.iconFormat === "tabler") {
    text = `<i class="ti ti-${ic}"></i>`;
  } else if (appState.iconFormat === "jsx") {
    text = `<i className="ti ti-${ic}" />`;
  } else {
    text = `<svg width="${appState.iconSize}" height="${appState.iconSize}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="ti ti-${ic}"></svg>`;
  }

  copyText(text);
}
