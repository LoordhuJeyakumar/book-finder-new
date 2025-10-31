    document.addEventListener('DOMContentLoaded', () => {

    const BASE_URL = 'https://openlibrary.org'

     const setupSearch = () => {
        const searchInput = document.getElementById('search-input');
        const searchButton = document.getElementById('search-button');
    
        searchInput.addEventListener('keydown', (e) => {
      
          if (e.key === 'Enter') {
            e.preventDefault();
           performSearch();
          }
        });
    
        searchButton.addEventListener('click', () => {
          performSearch();
        });
    
        // Debounced search as user types (optional)
        // searchInput.addEventListener('input', () => this.search());
      };

     async function performSearch() {
        const searchInput = document.getElementById('search-input');
        const query = searchInput.value.trim();
    
        if (!query) {
         console.log('No query entered');
          return;
        }
    
        console.log('Loading');
    
        try {
          console.log('Searching for:', query);
          const books = await searchBooks(query);
          console.log('Found books:', books);
          showSearchResultsInfo(books, query);
          if (books.length === 0) {
            showToast('No books found. Try different keywords.', 'info');
          }
        } catch (error) {
          console.error('Search error:', error);
        }
      }

      const searchBooks = async (query, limit = 10) => {
        if (!query || query.trim() === '') {
          throw new Error('Search query cannot be empty');
        }

    
        try {
          const url = `${BASE_URL}/search.json?q=${encodeURIComponent(query)}&limit=${limit}`;
          
          const response = await fetch(url, {
            headers: {
              'Accept': 'application/json'
            }
          });
    
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }
    
          const data = await response.json();
          return data.docs || [];
        } catch (error) {
          console.error('Search error:', error);
          throw error;
        }
      }

      function showSearchResultsInfo(books, query) {
        const searchResultInfo = document.getElementById('search-result-info');
        searchResultInfo.textContent = `Found ${books.length} books for "${query}"`;
      }
    
    setupSearch();
});