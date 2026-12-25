
displayLeaderboard(members);


// Calculate statistics
function updateStatistics() {

    const totalMembers = members.length;

    const coreMembers = members.filter(
        member => member.category === "Core"
    ).length;

    const normalMembers = members.filter(
        member => member.category === "Normal"
    ).length;

    const ratedMembers = members.filter(
        member => member.rating !== null
    );

    const highestRating = ratedMembers.length > 0
        ? Math.max(...ratedMembers.map(member => member.rating))
        : "N/A";


    // Update HTML elements

    document.getElementById("total-members").textContent = totalMembers;

    document.getElementById("core-members").textContent = coreMembers;

    document.getElementById("normal-members").textContent = normalMembers;

    document.getElementById("highest-rating").textContent = highestRating;
}


// Execute the function
updateStatistics();


// Search functionality

const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const sortFilter = document.getElementById("sort-filter");


function applyFilters() {
    
    const searchTerm = searchInput.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;
    const selectedSort = sortFilter.value;



    const filteredMembers = members.filter(member => {

        const matchesSearch = member.name
            .toLowerCase()
            .includes(searchTerm);

        const matchesCategory =
            selectedCategory === "all" ||
            member.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    // Sort filtered members
    filteredMembers.sort((a, b) => {

        // Keep unrated members at the bottom
        if (a.rating === null) return 1;
        if (b.rating === null) return -1;

        if (selectedSort === "rating-desc") {
            return b.rating - a.rating;
        }

        if (selectedSort === "rating-asc") {
            return a.rating - b.rating;
        }

        if (selectedSort === "name-asc") {
            return a.name.localeCompare(b.name);
        }

    });


    
displayLeaderboard(filteredMembers);
}

const modal = document.getElementById("member-modal");
const closeModal = document.getElementById("close-modal");

closeModal.addEventListener("click", function() {
    modal.style.display = "none";
});

// Close modal when clicking outside the content
modal.addEventListener("click", function(event) {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});


// Close modal using Escape key
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        modal.style.display = "none";
    }
});



function showMemberDetails(member) {

    document.getElementById("modal-member-name").textContent = member.name;

    document.getElementById("modal-member-category").textContent = member.category;

    document.getElementById("modal-rank").textContent =
        member.rank ?? "Unranked";

    document.getElementById("modal-rating").textContent =
        member.rating ?? "Unrated";

    document.getElementById("modal-previous-rank").textContent =
        member.previousRank ?? "N/A";

    // Display rating history
    const historyContainer = document.getElementById("modal-history");

    historyContainer.innerHTML = "";

    if (member.history.length === 0) {
        historyContainer.textContent = "No rating history available.";
    } else {
        member.history.forEach((rating, index) => {

            const historyItem = document.createElement("p");

            historyItem.textContent = `Evaluation ${index + 1}: ${rating}`;

            historyContainer.appendChild(historyItem);
        });
    }

    // Open modal
    document.getElementById("member-modal").style.display = "flex";
}


// Listen for search input
searchInput.addEventListener("input", applyFilters);

// Listen for category selection
categoryFilter.addEventListener("change", applyFilters);


/* Sorting functionality */
sortFilter.addEventListener("change", applyFilters);