#!/usr/bin/env node

/**
 * ReadWise CLI
 * Entrypoint file that orchestrates argument parsing, validation,
 * API fetching, filter applications, and output formatting.
 */

const { parseArgs, validateArgs } = require('./validators');
const { fetchBooks } = require('./api');
const { formatResults } = require('./formatter');

function printUsage() {
  console.log(`
ReadWise CLI - Book Search Tool

Usage:
  node src/index.js search "<query>" [options]

Options:
  --limit <number>   Limit the number of results displayed (default: 10)
  --year <number>    Filter results by first publish year (exact match)
  --author <string>  Filter results by author name (case-insensitive substring)

Examples:
  node src/index.js search "atomic habits"
  node src/index.js search "harry potter" --year 1997
  node src/index.js search "javascript" --limit 5
  node src/index.js search "history" --author "Yuval Noah Harari"
  npm start -- search "atomic habits"
  npm run search -- "atomic habits"
`);
}

async function main() {
  const rawArgs = process.argv.slice(2);
  const parsed = parseArgs(rawArgs);
  const errors = validateArgs(parsed);

  if (errors.length > 0) {
    console.error('\n' + errors.join('\n'));
    printUsage();
    process.exit(1);
  }

  console.log(`Searching Open Library for: "${parsed.query}"...`);

  try {
    const books = await fetchBooks(parsed.query);

    let filtered = books;

    // Apply author filter (case-insensitive substring match)
    if (parsed.author) {
      const authorQuery = parsed.author.trim().toLowerCase();
      filtered = filtered.filter(book => {
        if (!book.author_name || !Array.isArray(book.author_name)) {
          return false;
        }
        return book.author_name.some(name => 
          name.toLowerCase().includes(authorQuery)
        );
      });
    }

    // Apply year filter (exact match)
    if (parsed.year) {
      const yearQuery = Number(parsed.year);
      filtered = filtered.filter(book => book.first_publish_year === yearQuery);
    }

    // Apply limit filter
    const limit = parsed.limit ? Number(parsed.limit) : 10;
    filtered = filtered.slice(0, limit);

    formatResults(filtered);
  } catch (error) {
    console.error(`\nError: ${error.message}\n`);
    process.exit(1);
  }
}

main();
