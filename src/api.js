/**
 * API client module for interacting with the Open Library API.
 */

const API_BASE_URL = 'https://openlibrary.org/search.json';
const REQUEST_TIMEOUT_MS = 8000;

/**
 * Fetches books from the Open Library Search API matching the query.
 * Handles timeouts, network issues, non-200 statuses, and JSON parse errors.
 * 
 * @param {string} query - The search query string
 * @returns {Promise<Object[]>} Array of book docs
 */
async function fetchBooks(query) {
  // Use fields parameter to request only what we need.
  // This drastically improves response speed and reduces data usage.
  const fields = 'title,author_name,first_publish_year,edition_count,language,key';
  const url = `${API_BASE_URL}?q=${encodeURIComponent(query)}&fields=${fields}`;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => {
    controller.abort();
  }, REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'ReadWise-CLI/1.0.0 (fellowship-technical-assessment)'
      }
    });

    // Clear timeout since the request finished
    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`API returned HTTP status ${response.status} (${response.statusText || 'Error'})`);
    }

    let data;
    try {
      data = await response.json();
    } catch (parseError) {
      throw new Error('Received an invalid or malformed JSON response from the Open Library API.');
    }

    if (!data || !Array.isArray(data.docs)) {
      throw new Error('Unexpected API response structure. Expected a "docs" array.');
    }

    return data.docs;
  } catch (error) {
    // Ensure timeout is cleared in case of other errors
    clearTimeout(timeoutId);

    if (error.name === 'AbortError') {
      throw new Error('The Open Library API is taking too long. Please try again later.');
    }

    // Native fetch network failure error handling
    if (error.message && error.message.includes('fetch failed')) {
      throw new Error('Network connection failed. Please check your internet connection and try again.');
    }

    throw error;
  }
}

module.exports = {
  fetchBooks
};
