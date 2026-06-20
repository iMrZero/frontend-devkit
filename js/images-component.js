/* ===========================
   Images Component
   Using Unsplash Official Library
   =========================== */

// Initialize Unsplash API
const unsplashAccessKey = "ZvTxjQYuLrkvUZjT-rn1ys99ZGxWXxZeDTToYLa2oi0";

/**
 * Render quick tag buttons for image search
 */
function renderImageTags() {
  document.getElementById("img-quick-tags").innerHTML = QUICK_TAGS.map(
    (tag) =>
      `<button class="btn" style="font-size:12px"
       onclick="document.getElementById('img-search').value='${tag}';searchImages()">${tag}</button>`,
  ).join("");
}

/**
 * Search and display images using Unsplash API
 * Uses async function to fetch images from Unsplash library
 */
async function searchImages() {
  let query = appState.searchQuery.trim();
  if (!query) {
    query = document.getElementById("img-search").value.trim() || "nature";
  }

  const sizeVal = document.getElementById("img-size").value;
  const [w, h] = sizeVal.split("x");

  // Show loading state
  document.getElementById("img-grid").innerHTML =
    '<div style="text-align:center;padding:2rem;color:var(--text-secondary);">Loading images...</div>';

  try {
    // Fetch images from Unsplash API
    const imageUrls = await fetchUnsplashImages(query, w, h, 9);

    // Render images
    if (imageUrls && imageUrls.length > 0) {
      document.getElementById("img-grid").innerHTML = imageUrls
        .map((imageData) => {
          const url = imageData.url;
          const alt = imageData.alt || query;
          return `
      <div class="img-item">
        <img src="${url}" alt="${alt}" loading="lazy"
             onerror="this.parentElement.style.display='none'">
        <div class="img-overlay">
          <div class="img-overlay-btns">
            <button class="img-overlay-btn" onclick="copyText('${url}')">Copy URL</button>
            <button class="img-overlay-btn"
              onclick="copyText(&quot;<img src='${url}' alt='${alt}' />&quot;)" title="Copy HTML tag">Copy tag</button>
          </div>
        </div>
      </div>`;
        })
        .join("");
    } else {
      document.getElementById("img-grid").innerHTML =
        '<div style="text-align:center;padding:2rem;color:var(--text-secondary);">No images found. Try a different search.</div>';
    }
  } catch (error) {
    console.error("Error fetching images from Unsplash:", error);
    document.getElementById("img-grid").innerHTML =
      '<div style="text-align:center;padding:2rem;color:#ef4444;">Error loading images. Please try again.</div>';
  }
}

/**
 * Fetch images from Unsplash API using the official library
 * @param {string} query - Search query
 * @param {string} width - Image width
 * @param {string} height - Image height
 * @param {number} count - Number of images to fetch
 * @returns {Promise<Array>} Array of image objects with url and alt text
 */
async function fetchUnsplashImages(query, width, height, count) {
  try {
    // Use Unsplash API directly via fetch with proper authorization
    const response = await fetch(
      `https://api.unsplash.com/photos/random?query=${encodeURIComponent(query)}&count=${count}&w=${width}&h=${height}&client_id=${unsplashAccessKey}`,
    );

    if (!response.ok) {
      throw new Error(`Unsplash API error: ${response.status}`);
    }

    const photos = await response.json();

    // Map photos to image objects with optimized URLs
    return photos.map((photo) => ({
      url: `${photo.urls.regular}?w=${width}&h=${height}&fit=crop`,
      alt: photo.alt_description || photo.description || query,
    }));
  } catch (error) {
    console.error("Failed to fetch images from Unsplash:", error);
    throw error;
  }
}
