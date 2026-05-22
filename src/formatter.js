/**
 * Results formatter module.
 * Formats lists of books into a clean, readable text-based table structure.
 */

/**
 * Truncates a string to a specified length, appending an ellipsis if truncated.
 * @param {string} str - String to truncate
 * @param {number} maxLength - Maximum character length
 * @returns {string} Truncated string
 */
function truncate(str, maxLength) {
  if (!str) return 'N/A';
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength - 3) + '...';
}

/**
 * Formats and prints search results in a clean, table-like layout.
 * 
 * @param {Object[]} books - Array of books returned from the API and filtered
 */
function formatResults(books) {
  if (!books || books.length === 0) {
    console.log('\nNo books were found matching your search and filter criteria.\n');
    return;
  }

  // Map book data to our clean display format
  const rows = books.map(book => {
    // Author name(s)
    let authorStr = 'N/A';
    if (Array.isArray(book.author_name) && book.author_name.length > 0) {
      authorStr = book.author_name.join(', ');
    }

    // First publish year
    const yearStr = book.first_publish_year ? String(book.first_publish_year) : 'N/A';

    // Edition count
    const editionStr = book.edition_count ? String(book.edition_count) : 'N/A';

    // Language(s)
    let langStr = 'N/A';
    if (Array.isArray(book.language) && book.language.length > 0) {
      // Show first 3 languages to keep table columns reasonably sized
      const displayLangs = book.language.slice(0, 3);
      langStr = displayLangs.join(', ');
      if (book.language.length > 3) {
        langStr += '...';
      }
    }

    // Work Link
    const linkStr = book.key ? `https://openlibrary.org${book.key}` : 'N/A';

    return {
      title: truncate(book.title, 35),
      author: truncate(authorStr, 25),
      year: yearStr,
      editions: editionStr,
      languages: truncate(langStr, 15),
      link: linkStr
    };
  });

  // Headers definitions
  const headers = {
    title: 'Title',
    author: 'Author(s)',
    year: 'Year',
    editions: 'Editions',
    languages: 'Languages',
    link: 'Work Link'
  };

  // Determine dynamic column widths based on maximum length in each column
  const colWidths = {
    title: Math.max(headers.title.length, ...rows.map(r => r.title.length)),
    author: Math.max(headers.author.length, ...rows.map(r => r.author.length)),
    year: Math.max(headers.year.length, ...rows.map(r => r.year.length)),
    editions: Math.max(headers.editions.length, ...rows.map(r => r.editions.length)),
    languages: Math.max(headers.languages.length, ...rows.map(r => r.languages.length)),
    link: Math.max(headers.link.length, ...rows.map(r => r.link.length))
  };

  // Row helper to format a single line of the table
  const formatRow = (r) => {
    return [
      r.title.padEnd(colWidths.title),
      r.author.padEnd(colWidths.author),
      r.year.padEnd(colWidths.year),
      r.editions.padEnd(colWidths.editions),
      r.languages.padEnd(colWidths.languages),
      r.link.padEnd(colWidths.link)
    ].join('  │  ');
  };

  // Build the horizontal separator line
  const divider = [
    '─'.repeat(colWidths.title),
    '─'.repeat(colWidths.author),
    '─'.repeat(colWidths.year),
    '─'.repeat(colWidths.editions),
    '─'.repeat(colWidths.languages),
    '─'.repeat(colWidths.link)
  ].join('──┼──');

  // Print results
  console.log(`\nFound ${books.length} result(s):\n`);
  console.log(formatRow(headers));
  console.log(divider);
  rows.forEach(row => {
    console.log(formatRow(row));
  });
  console.log('\n');
}

module.exports = {
  formatResults
};
