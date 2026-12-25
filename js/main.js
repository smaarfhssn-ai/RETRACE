
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

menuToggle?.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

// Placeholder statistics.
// Will be connected to the RETRACE database in a later phase.
const stats = {
    total: 0,
    lost: 0,
    found: 0,
    claimed: 0
};

document.getElementById("totalItems").textContent = stats.total;
document.getElementById("lostItems").textContent = stats.lost;
document.getElementById("foundItems").textContent = stats.found;
document.getElementById("claimedItems").textContent = stats.claimed;
