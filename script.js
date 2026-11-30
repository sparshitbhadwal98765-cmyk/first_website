const properties = [
  {
    id: "green-courtyard",
    title: "The Green Courtyard",
    location: "Indiranagar, Bengaluru",
    kind: "Apartment",
    mode: "Buy",
    price: 18500000,
    label: "A little more light",
    beds: 3,
    baths: 3,
    area: 1680,
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=82",
    description: "A bright, quietly detailed home with a generous balcony, warm natural finishes, and room to slow down.",
  },
  {
    id: "terrace-house",
    title: "The Terrace House",
    location: "Jubilee Hills, Hyderabad",
    kind: "House",
    mode: "Buy",
    price: 32500000,
    label: "Room to grow",
    beds: 4,
    baths: 4,
    area: 2860,
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=82",
    description: "An open, leafy home with an easy indoor-outdoor rhythm and a peaceful terrace for unhurried evenings.",
  },
  {
    id: "quiet-corner",
    title: "A Quiet Corner",
    location: "Koregaon Park, Pune",
    kind: "Apartment",
    mode: "Rent",
    price: 65000,
    label: "Ready to move",
    beds: 2,
    baths: 2,
    area: 1240,
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=82",
    description: "An airy apartment with soft tones, thoughtful storage, and neighbourhood cafés just around the corner.",
  },
  {
    id: "sunroom-residence",
    title: "The Sunroom Residence",
    location: "Powai, Mumbai",
    kind: "Apartment",
    mode: "Buy",
    price: 28700000,
    label: "Open views",
    beds: 3,
    baths: 2,
    area: 1510,
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=82",
    description: "A considered city home with generous windows, a welcoming living room, and long views over the treetops.",
  },
  {
    id: "little-garden-villa",
    title: "The Little Garden Villa",
    location: "Whitefield, Bengaluru",
    kind: "Villa",
    mode: "Buy",
    price: 39800000,
    label: "A garden of your own",
    beds: 4,
    baths: 4,
    area: 3120,
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1000&q=82",
    description: "A private garden, warm timber details, and calm spaces make this an easy home to settle into.",
  },
  {
    id: "slow-morning-flat",
    title: "The Slow Morning Flat",
    location: "Bandra West, Mumbai",
    kind: "Apartment",
    mode: "Rent",
    price: 92000,
    label: "City, softened",
    beds: 2,
    baths: 2,
    area: 1090,
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1000&q=82",
    description: "A calm city base with an open kitchen, a soft morning light, and the best of the neighbourhood close by.",
  },
];

const grid = document.querySelector("#property-grid");
const locationInput = document.querySelector("#location-input");
const typeSelect = document.querySelector("#type-select");
const budgetSelect = document.querySelector("#budget-select");
const sortSelect = document.querySelector("#sort-select");
const resultCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
const dialog = document.querySelector("#property-dialog");
const savedKey = "haven-static-saved-homes";
let listingMode = "Buy";

function getSaved() {
  try {
    const value = JSON.parse(localStorage.getItem(savedKey) || "[]");
    return new Set(Array.isArray(value) ? value : []);
  } catch {
    return new Set();
  }
}

let savedHomes = getSaved();

function formatPrice(property) {
  if (property.mode === "Rent") {
    return `₹${new Intl.NumberFormat("en-IN").format(property.price)}<small> / month</small>`;
  }
  if (property.price >= 10000000) {
    return `₹${(property.price / 10000000).toLocaleString("en-IN", { maximumFractionDigits: 2 })} Cr`;
  }
  return `₹${new Intl.NumberFormat("en-IN").format(property.price)}`;
}

function visibleProperties() {
  const location = locationInput.value.trim().toLowerCase();
  const type = typeSelect.value;
  const budget = budgetSelect.value === "all" ? Infinity : Number(budgetSelect.value);
  const matching = properties.filter((property) => {
    const matchesMode = property.mode === listingMode;
    const matchesLocation = !location || `${property.title} ${property.location}`.toLowerCase().includes(location);
    const matchesType = type === "all" || property.kind === type;
    const matchesBudget = property.price <= budget;
    return matchesMode && matchesLocation && matchesType && matchesBudget;
  });

  if (sortSelect.value === "price-low") matching.sort((a, b) => a.price - b.price);
  if (sortSelect.value === "price-high") matching.sort((a, b) => b.price - a.price);
  return matching;
}

function createCard(property) {
  const article = document.createElement("article");
  article.className = "property-card";
  article.innerHTML = `
    <div class="property-image-wrap">
      <img class="property-image" src="${property.image}" alt="Interior of ${property.title}" loading="lazy" />
      <span class="property-badge">${property.label}</span>
      <button class="favorite-button" type="button" data-favorite="${property.id}" aria-label="${savedHomes.has(property.id) ? "Remove from" : "Save to"} favourites" aria-pressed="${savedHomes.has(property.id)}">${savedHomes.has(property.id) ? "♥" : "♡"}</button>
    </div>
    <div class="card-body">
      <div class="card-meta"><span>${property.kind}</span><span>${property.mode}</span></div>
      <h3 class="card-title">${property.title}</h3>
      <p class="card-location">${property.location}</p>
      <div class="card-bottom">
        <span class="card-price">${formatPrice(property)}</span>
        <button class="details-button" type="button" data-details="${property.id}">View home <span aria-hidden="true">↗</span></button>
      </div>
    </div>`;
  return article;
}

function renderProperties() {
  const matching = visibleProperties();
  grid.replaceChildren(...matching.map(createCard));
  resultCount.textContent = `${matching.length} ${listingMode.toLowerCase()} ${matching.length === 1 ? "home" : "homes"}`;
  emptyState.hidden = matching.length !== 0;
}

function openDetails(id) {
  const property = properties.find((item) => item.id === id);
  if (!property) return;
  document.querySelector("#dialog-image").src = property.image;
  document.querySelector("#dialog-image").alt = `Interior of ${property.title}`;
  document.querySelector("#dialog-kicker").textContent = `${property.kind} · ${property.mode}`;
  document.querySelector("#dialog-title").textContent = property.title;
  document.querySelector("#dialog-location").textContent = property.location;
  document.querySelector("#dialog-price").textContent = formatPrice(property).replace(/<[^>]*>/g, "");
  document.querySelector("#dialog-description").textContent = property.description;
  const features = [
    `${property.beds} bedrooms`,
    `${property.baths} bathrooms`,
    `${new Intl.NumberFormat("en-IN").format(property.area)} sq ft`,
  ];
  const featureList = document.querySelector("#dialog-features");
  featureList.replaceChildren(...features.map((feature) => {
    const chip = document.createElement("span");
    chip.className = "feature-chip";
    chip.textContent = feature;
    return chip;
  }));
  dialog.showModal();
}

document.querySelectorAll(".search-tab").forEach((button) => {
  button.addEventListener("click", () => {
    listingMode = button.dataset.mode;
    document.querySelectorAll(".search-tab").forEach((tab) => {
      const selected = tab === button;
      tab.classList.toggle("selected", selected);
      tab.setAttribute("aria-pressed", String(selected));
    });
    renderProperties();
  });
});

document.querySelector("#search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  renderProperties();
  document.querySelector("#homes-title").scrollIntoView({ behavior: "smooth", block: "start" });
});

[locationInput, typeSelect, budgetSelect, sortSelect].forEach((control) => {
  control.addEventListener("input", renderProperties);
  control.addEventListener("change", renderProperties);
});

grid.addEventListener("click", (event) => {
  const favoriteButton = event.target.closest("[data-favorite]");
  const detailsButton = event.target.closest("[data-details]");
  if (favoriteButton) {
    const id = favoriteButton.dataset.favorite;
    if (savedHomes.has(id)) savedHomes.delete(id);
    else savedHomes.add(id);
    try { localStorage.setItem(savedKey, JSON.stringify([...savedHomes])); } catch { /* Storage may be disabled. */ }
    renderProperties();
  }
  if (detailsButton) openDetails(detailsButton.dataset.details);
});

document.querySelector("#dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
document.querySelector("#current-year").textContent = new Date().getFullYear();
renderProperties();
