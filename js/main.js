/* ===========================
   Main App Controller
   =========================== */

/**
 * Switch between tabs and initialize content
 * @param {string} tab - Tab name: 'fonts', 'icons', 'colors', 'images', 'css'
 * @param {Element} el - Navigation element
 */
function switchTab(tab, el) {
  document
    .querySelectorAll(".module")
    .forEach((m) => m.classList.remove("active"));
  document
    .querySelectorAll(".nav-item")
    .forEach((n) => n.classList.remove("active"));
  document.getElementById("tab-" + tab).classList.add("active");
  el.classList.add("active");
  appState.currentTab = tab;
  appState.searchQuery = "";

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

/**
 * Handle search input across all tabs
 * @param {string} value - Search query
 */
function onSearch(value) {
  appState.searchQuery = value;
  if (appState.currentTab === "fonts") renderFonts(value);
  else if (appState.currentTab === "icons") renderIcons();
  else if (appState.currentTab === "images") searchImages();
}

/**
 * Initialize keyboard shortcuts
 */
function initKeyboardShortcuts() {
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "k") {
      e.preventDefault();
      document.getElementById("search-input").focus();
    }
  });
}

/**
 * Initialize the application
 */
async function initializeApp() {
  await initGoogleFonts(); // Load fonts from API first
  renderFonts("");
  renderImageTags();
  updateColors();
  checkContrast();
  initKeyboardShortcuts();
}

// Initialize app when DOM is ready
document.addEventListener("DOMContentLoaded", initializeApp);
