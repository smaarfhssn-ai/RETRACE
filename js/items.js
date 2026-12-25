
// ======================================
// RETRACE - ITEMS MANAGEMENT
// Phase 2
// ======================================

// DEMO DATA ONLY
// Will be replaced by Google Sheets API.

const items = [
    {
        id: "RT001",
        name: "Scientific Calculator",
        category: "Others",
        location: "Library",
        date: "2026-12-20",
        type: "lost",
        status: "Searching",
        icon: "🧮"
    },
    {
        id: "RT002",
        name: "Blue Water Bottle",
        category: "Water Bottle",
        location: "Dewan Nadwah",
        date: "2026-12-21",
        type: "found",
        status: "Available",
        icon: "🧴"
    },
    {
        id: "RT003",
        name: "Black Pencil Case",
        category: "Stationery",
        location: "Classroom",
        date: "2026-12-19",
        type: "lost",
        status: "Searching",
        icon: "✏️"
    },
    {
        id: "RT004",
        name: "Digital Watch",
        category: "Watch",
        location: "Patio",
        date: "2026-12-22",
        type: "found",
        status: "Available",
        icon: "⌚"
    },
    {
        id: "RT005",
        name: "School Backpack",
        category: "Bag",
        location: "UBK",
        date: "2026-12-18",
        type: "lost",
        status: "Searching",
        icon: "🎒"
    },
    {
        id: "RT006",
        name: "Black Wallet",
        category: "Wallet",
        location: "Canteen",
        date: "2026-12-23",
        type: "found",
        status: "Available",
        icon: "👛"
    }
];

const currentType = document.body.dataset.type;

const grid = document.getElementById("itemsGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const locationFilter = document.getElementById("locationFilter");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");

// Create item card
function createItemCard(item) {
    const card = document.createElement("article");
    card.className = "item-card";

    const image = document.createElement("div");
    image.className = "item-image";
    image.textContent = item.icon;

    const badge = document.createElement("span");
    badge.className = "item-badge " +
        (item.status === "Available" ? "available" : "searching");
    badge.textContent = item.status;

    image.appendChild(badge);

    const content = document.createElement("div");
    content.className = "item-content";

    const id = document.createElement("span");
    id.className = "item-id";
    id.textContent = item.id;

    const name = document.createElement("h3");
    name.textContent = item.name;

    const category = document.createElement("p");
    category.className = "item-category";
    category.textContent = item.category;

    const details = document.createElement("div");
    details.className = "item-details";

    const location = document.createElement("span");
    location.textContent = "⌖ " + item.location;

    const date = document.createElement("span");
    date.textContent = formatDate(item.date);

    details.append(location, date);

    const button = document.createElement("button");
    button.className = "item-action";
    button.type = "button";
    button.textContent = item.type === "found"
        ? "View & Claim →"
        : "View Details →";

    button.addEventListener("click", () => {
        alert(
            "Item ID: " + item.id +
            "\nName: " + item.name +
            "\nLocation: " + item.location +
            "\nStatus: " + item.status +
            "\n\nDetailed claim system coming in Phase 3."
        );
    });

    content.append(id, name, category, details, button);
    card.append(image, content);

    return card;
}

function formatDate(dateString) {
    const date = new Date(dateString + "T00:00:00");

    return date.toLocaleDateString("en-MY", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });
}

// Search and filter
function renderItems() {
    if (!grid) return;

    const keyword = searchInput.value.toLowerCase().trim();
    const category = categoryFilter.value;
    const location = locationFilter.value;

    const filteredItems = items.filter(item => {
        return (
            item.type === currentType &&
            item.name.toLowerCase().includes(keyword) &&
            (!category || item.category === category) &&
            (!location || item.location === location)
        );
    });

    grid.replaceChildren();

    filteredItems.forEach(item => {
        grid.appendChild(createItemCard(item));
    });

    resultCount.textContent =
        `${filteredItems.length} item(s) found`;

    emptyState.hidden = filteredItems.length !== 0;
}

searchInput?.addEventListener("input", renderItems);
categoryFilter?.addEventListener("change", renderItems);
locationFilter?.addEventListener("change", renderItems);

// Initial render
renderItems();
