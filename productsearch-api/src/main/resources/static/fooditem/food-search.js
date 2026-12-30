document.addEventListener("DOMContentLoaded", () => {
  const searchForm = document.getElementById("search-form");
  const searchInput = document.getElementById("search-input");
  const resultsDiv = document.getElementById("results");
  const menuSection = document.getElementById("menu");

  if (!searchForm || !searchInput || !resultsDiv) {
    console.error("Food search page is missing required form, input, or results elements.");
    return;
  }

  function showMessage(message) {
    const paragraph = document.createElement("p");
    paragraph.textContent = message;
    resultsDiv.replaceChildren(paragraph);
  }

  if (menuSection) {
    menuSection.addEventListener("click", (ev) => {
      if (!(ev.target instanceof Element)) return;
      const card = ev.target.closest('.card');
      if (!card) return;
      const nameEl = card.querySelector('.name');
      if (!nameEl) return;
      const itemName = nameEl.textContent.trim();
      searchInput.value = itemName;
      searchInput.focus();
      searchInput.select();
    });
  }
  function renderItem(item) {
    const card = document.createElement("div");
    card.className = "food-card";

    const img = document.createElement("img");
    img.className = "food-img";
    img.alt = item.name || "food";
    img.loading = "lazy";
    const imageUrl = item.imageUrl || item.image_url;
    if (imageUrl) {
      img.src = imageUrl;
      img.addEventListener("error", () => { img.hidden = true; }, { once: true });
    } else {
      img.hidden = true;
    }

    const info = document.createElement("div");
    info.className = "food-info";

    const nameEl = document.createElement("h3");
    nameEl.className = "food-name";
    nameEl.textContent = item.name || "Unknown";

    const priceEl = document.createElement("p");
    priceEl.className = "food-price";
    priceEl.textContent = item.price != null ? `₹${item.price}` : "Price N/A";

    const ratingEl = document.createElement("p");
    ratingEl.className = "food-rating";
    ratingEl.textContent = `⭐ ${item.rating != null ? item.rating : "—"}`;

    const categoryEl = document.createElement("p");
    categoryEl.className = "food-category";
    categoryEl.textContent = item.category || "Uncategorized";

    info.append(nameEl, priceEl, ratingEl, categoryEl);
    card.append(img, info);

    return card;
  }

  searchForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const query = searchInput.value.trim();
    if (!query) {
      showMessage("Please enter a food name.");
      return;
    }

    showMessage("Loading...");

    try {
      const res = await fetch(`/api/fooditem/search?query=${encodeURIComponent(query)}`, {
        headers: { "Accept": "application/json" }
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(`Server returned ${res.status}: ${text}`);
      }

      const data = await res.json();
      const items = Array.isArray(data) ? data : (data ? [data] : []);

      resultsDiv.replaceChildren();
      if (items.length === 0) {
        showMessage("No results found.");
        return;
      }

      items.forEach(item => resultsDiv.appendChild(renderItem(item)));
    } catch (err) {
      console.error("Error fetching data:", err);
      const errorMessage = err instanceof Error ? err.message : String(err);
      showMessage("Error fetching results. Try again later.");
      const details = document.createElement("pre");
      details.style.whiteSpace = "pre-wrap";
      details.textContent = errorMessage;
      resultsDiv.appendChild(details);
    }
  });
});
