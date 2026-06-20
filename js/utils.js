/* ===========================
   Utility Functions
   =========================== */

/**
 * Copy code block content to clipboard
 * @param {string} id - Element ID containing the code
 */
function copyCode(id) {
  const el = document.getElementById(id);
  const clone = el.cloneNode(true);
  clone.querySelectorAll("button").forEach((b) => b.remove());
  copyText(clone.textContent.trim());
}

/**
 * Copy text to clipboard with fallback support
 * @param {string} text - Text to copy
 */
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

/**
 * Display toast notification
 * @param {string} message - Message to display
 */
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1500);
}
