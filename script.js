function scrollToDownloads() {
    document.getElementById('downloads').scrollIntoView({ behavior: 'smooth' });
}

function filterApplications() {
    // Get the search term and convert it to lowercase for case-insensitive matching
    const searchInput = document.getElementById('app-search');
    const filter = searchInput.value.toLowerCase();
    
    // Get all application items on the page
    const downloadItems = document.querySelectorAll('.download-item');
    
    // Loop through all app items
    downloadItems.forEach(item => {
        // Find the title and description elements within the app item
        const title = item.querySelector('h4').textContent.toLowerCase();
        const description = item.querySelector('p').textContent.toLowerCase();
        
        // Check if the search term is found in either the title OR the description
        if (title.includes(filter) || description.includes(filter)) {
            // If found, show the item
            item.style.display = 'block';
            
            // Re-apply the flex-basis property to keep it looking nice after filtering
            item.style.flex = '1 1 200px'; 
            item.style.maxWidth = '230px';
        } else {
            // If not found, hide the item
            item.style.display = 'none';
        }
    });
}