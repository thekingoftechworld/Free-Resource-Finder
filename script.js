const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const searchResult = document.getElementById('search-result');

function handleSearch() {
    const query = searchInput.value.trim().toLowerCase();

    // Agar input khali hai toh result area saaf kar do
    if (!query) {
        searchResult.innerHTML = '';
        return;
    }

    // data.js se match dhundna (Exact Match)
    const foundItem = linksData.find(item => item.name.toLowerCase() === query);

    if (foundItem) {
        searchResult.innerHTML = `
            <div class="result-card">
                <p>Found in ${foundItem.category}:</p>
                <a href="${foundItem.url}" target="_blank" class="result-link">
                    Open ${foundItem.name} ↗
                </a>
            </div>
        `;
    } else {
        searchResult.innerHTML = `
            <div class="result-card">
                <p class="error-text">Not Available</p>
            </div>
        `;
    }
}

// Click par search
searchBtn.addEventListener('click', handleSearch);

// Enter key par search
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSearch();
});