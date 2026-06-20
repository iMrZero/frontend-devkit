/* ===========================
   CSS Kit Component
   =========================== */

/**
 * Display selected CSS reset type
 * @param {string} type - Reset type: 'modern', 'minimal', or 'meyer'
 */
function showReset(type) {
  document.getElementById("reset-code").innerHTML =
    `<button class="copy-btn" onclick="copyCode('reset-code')">Copy</button>` +
    RESETS[type];
}

/**
 * Render responsive breakpoints table
 */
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

/**
 * Render CSS utility snippets
 */
function renderSnippets() {
  document.getElementById("snippets-grid").innerHTML = SNIPPETS.map(
    (s) => `
    <div>
      <div class="snippet-label">${s.label}</div>
      <div class="code-block" style="white-space:pre;font-size:11px;min-height:60px">${s.code}<button class="copy-btn" onclick="copyText(${JSON.stringify(s.code)})">Copy</button></div>
    </div>`,
  ).join("");
}
