const listings = [
  {
    id: 1,
    title: "Sunny Private Room Near Library",
    city: "San Mateo",
    neighborhood: "Downtown",
    rent: 950,
    roomType: "Private",
    furnished: true,
    utilitiesIncluded: true,
    distanceToCampus: 1.1,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
    description: "Bright student-friendly room with desk space and easy bus access.",
    saved: false
  },
  {
    id: 2,
    title: "Shared Room with Study Area",
    city: "San Bruno",
    neighborhood: "Rollingwood",
    rent: 780,
    roomType: "Shared",
    furnished: true,
    utilitiesIncluded: true,
    distanceToCampus: 3.4,
    image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80",
    description: "Affordable shared setup with natural light and a study corner.",
    saved: false
  },
  {
    id: 3,
    title: "Modern Private Room with Balcony",
    city: "Daly City",
    neighborhood: "Westlake",
    rent: 1250,
    roomType: "Private",
    furnished: false,
    utilitiesIncluded: false,
    distanceToCampus: 5.2,
    image: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80",
    description: "Spacious room with balcony access and nearby grocery stores.",
    saved: false
  },
  {
    id: 4,
    title: "Budget-Friendly Room by Transit",
    city: "South San Francisco",
    neighborhood: "Orange Park",
    rent: 820,
    roomType: "Shared",
    furnished: false,
    utilitiesIncluded: true,
    distanceToCampus: 4.1,
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80",
    description: "Convenient location close to transportation for commuters.",
    saved: false
  },
  {
    id: 5,
    title: "Quiet Furnished Room in Family Home",
    city: "Millbrae",
    neighborhood: "Lomita Hills",
    rent: 1100,
    roomType: "Private",
    furnished: true,
    utilitiesIncluded: true,
    distanceToCampus: 2.7,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
    description: "Comfortable private room with a calm study-friendly atmosphere.",
    saved: false
  },
  {
    id: 6,
    title: "Shared Apartment Close to Cafes",
    city: "Burlingame",
    neighborhood: "Broadway",
    rent: 890,
    roomType: "Shared",
    furnished: true,
    utilitiesIncluded: false,
    distanceToCampus: 3.8,
    image: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80",
    description: "Lively neighborhood with cafes, shops, and student energy.",
    saved: false
  }
];

const listingGrid = document.getElementById("listingGrid");
const resultsText = document.getElementById("resultsText");
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const cityOptions = document.getElementById("cityOptions");
const roomTypeFilter = document.getElementById("roomTypeFilter");
const rentFilter = document.getElementById("rentFilter");
const utilitiesFilter = document.getElementById("utilitiesFilter");
const furnishedFilter = document.getElementById("furnishedFilter");
const sortSelect = document.getElementById("sortSelect");
const showSavedButton = document.getElementById("showSavedButton");

let activeCitySearch = "";
let savedOnly = false;

function fillCityDropdown() {
  const uniqueCities = [];

  for (let i = 0; i < listings.length; i++) {
    if (!uniqueCities.includes(listings[i].city)) {
      uniqueCities.push(listings[i].city);
    }
  }

  uniqueCities.sort();

  cityOptions.innerHTML = "";

  for (let i = 0; i < uniqueCities.length; i++) {
    const option = document.createElement("option");
    option.value = uniqueCities[i];
    cityOptions.appendChild(option);
  }
}

function renderListings(items) {
  listingGrid.innerHTML = "";

  resultsText.textContent = items.length + (items.length === 1 ? " listing found" : " listings found");

  if (items.length === 0) {
    listingGrid.innerHTML = `
      <div class="empty-state">
        <h3>No listings found</h3>
        <p>Try a different city or change your filters.</p>
      </div>
    `;
    return;
  }

  for (let i = 0; i < items.length; i++) {
    const listing = items[i];

    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${listing.image}" alt="${listing.title}">
      <div class="card-content">
        <div class="card-title-row">
          <div class="card-title">${listing.title}</div>
          <div class="price">$${listing.rent}/mo</div>
        </div>
        <div class="location">${listing.city} · ${listing.neighborhood}</div>
        <div class="meta">${listing.roomType} room · ${listing.distanceToCampus} miles from campus</div>
        <div class="description">${listing.description}</div>
        <div class="tags">
          <span class="tag">${listing.roomType}</span>
          <span class="tag">${listing.furnished ? "Furnished" : "Unfurnished"}</span>
          <span class="tag">${listing.utilitiesIncluded ? "Utilities Included" : "Utilities Separate"}</span>
        </div>
        <button class="save-btn ${listing.saved ? "saved" : ""}" data-id="${listing.id}">
          ${listing.saved ? "Saved" : "Save"}
        </button>
      </div>
    `;

    listingGrid.appendChild(card);
  }

  const saveButtons = document.querySelectorAll(".save-btn");
  for (let i = 0; i < saveButtons.length; i++) {
    saveButtons[i].addEventListener("click", toggleSaved);
  }
}

function getFilteredListings() {
  let filtered = [...listings];

  if (activeCitySearch !== "") {
    filtered = filtered.filter(function (listing) {
      return listing.city.toLowerCase() === activeCitySearch.toLowerCase();
    });
  }

  if (roomTypeFilter.value !== "all") {
    filtered = filtered.filter(function (listing) {
      return listing.roomType === roomTypeFilter.value;
    });
  }

  if (rentFilter.value !== "all") {
    filtered = filtered.filter(function (listing) {
      return listing.rent <= Number(rentFilter.value);
    });
  }

  if (utilitiesFilter.checked) {
    filtered = filtered.filter(function (listing) {
      return listing.utilitiesIncluded === true;
    });
  }

  if (furnishedFilter.checked) {
    filtered = filtered.filter(function (listing) {
      return listing.furnished === true;
    });
  }

  if (savedOnly) {
    filtered = filtered.filter(function (listing) {
      return listing.saved === true;
    });
  }

  if (sortSelect.value === "rentLowHigh") {
    filtered.sort(function (a, b) {
      return a.rent - b.rent;
    });
  } else if (sortSelect.value === "rentHighLow") {
    filtered.sort(function (a, b) {
      return b.rent - a.rent;
    });
  } else if (sortSelect.value === "distanceLowHigh") {
    filtered.sort(function (a, b) {
      return a.distanceToCampus - b.distanceToCampus;
    });
  }

  return filtered;
}

function updateDisplay() {
  const filteredListings = getFilteredListings();
  renderListings(filteredListings);
}

function runSearch() {
  activeCitySearch = searchInput.value.trim();
  updateDisplay();
}

function toggleSaved(event) {
  const selectedId = Number(event.target.dataset.id);

  for (let i = 0; i < listings.length; i++) {
    if (listings[i].id === selectedId) {
      listings[i].saved = !listings[i].saved;
      break;
    }
  }

  updateDisplay();
}

function toggleSavedView() {
  savedOnly = !savedOnly;
  showSavedButton.textContent = savedOnly ? "Show All Listings" : "Show Saved Only";
  updateDisplay();
}

searchButton.addEventListener("click", runSearch);

searchInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    runSearch();
  }
});

roomTypeFilter.addEventListener("change", updateDisplay);
rentFilter.addEventListener("change", updateDisplay);
utilitiesFilter.addEventListener("change", updateDisplay);
furnishedFilter.addEventListener("change", updateDisplay);
sortSelect.addEventListener("change", updateDisplay);
showSavedButton.addEventListener("click", toggleSavedView);

fillCityDropdown();
renderListings(listings);