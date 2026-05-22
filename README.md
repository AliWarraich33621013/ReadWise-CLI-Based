# ReadWise CLI

ReadWise CLI is a lightweight command-line tool built with Node.js that interacts with the public **Open Library Search API** to let users search for books and view formatted, clean recommendations and results.

No API keys are required to use this application.

## Table of Contents
- [Requirements](#requirements)
- [Installation](#installation)
- [How to Run](#how-to-run)
- [CLI Examples](#cli-examples)
- [Assessment Coverage](#assessment-coverage)
- [Project Structure](#project-structure)

## Requirements
- **Node.js**: Version 18.0.0 or higher.
  - This application leverages native global `fetch` and `AbortController` APIs introduced in Node.js 18+.
- **NPM**: Comes bundled with Node.js.

## Installation
Clone this repository to your local machine, navigate to the root directory, and run:

```bash
npm install
```
*(Note: This project does not utilize external third-party dependencies to keep the bundle size minimal and dependencies simple, but running `npm install` is standard practice to ensure your package configuration is parsed correctly).*

## How to Run
You can run the application directly using `node` or through the pre-configured npm scripts.

### 1. Using Node Directly
```bash
node src/index.js search "<query>" [options]
```

### 2. Using NPM Scripts
To run using `npm start` or `npm run search`, use the `--` flag to forward arguments to the underlying script:
```bash
npm start -- search "<query>" [options]
# Or:
npm run search -- "<query>" [options]
```

## CLI Examples

### Basic Search
```bash
node src/index.js search "atomic habits"
```

### Filter by Publish Year
Filter results by the year they were first published:
```bash
node src/index.js search "harry potter" --year 1997
```

### Limit Results
Restrict the maximum number of items printed (default is 10):
```bash
node src/index.js search "javascript" --limit 5
```

### Filter by Author
Filter books written by a specific author (performs a case-insensitive substring match):
```bash
node src/index.js search "history" --author "Yuval Noah Harari"
```

### Combining Filters
You can combine options freely:
```bash
node src/index.js search "science" --author "Carl Sagan" --year 1980 --limit 3
```

---

## Assessment Coverage

The technical assessment requires handling API latency, server-side failures, and user input validation. Here is how this project satisfies each requirement:

### 1. Slow API Handling
The application sets an 8-second request timeout limit using Node's native `AbortController`. If the Open Library Search API takes longer than 8 seconds to respond, the request is aborted and a clear, descriptive message is printed:
> `Error: The Open Library API is taking too long. Please try again later.`

This is implemented in [src/api.js](file:///c:/Users/HP/Desktop/ReadWise-CLI/src/api.js).

### 2. API Error Handling
The application protects against server-side instability and data issues:
- **Non-200 Status Codes**: Checks `response.ok` on fetch responses. If the API returns a status code like `500 Internal Server Error` or `503 Service Unavailable`, it raises a friendly message.
- **Network Failures**: Catches network-level exceptions (e.g., when the user's internet is offline or DNS fails) and prompts the user to check their connection.
- **Invalid JSON Response**: Handles cases where the API fails to return valid JSON (e.g. returns a text error page or HTML redirection instead). The JSON-parsing phase is wrapped in a try/catch block to prevent crash-on-parse errors.

This is implemented in [src/api.js](file:///c:/Users/HP/Desktop/ReadWise-CLI/src/api.js).

### 3. Bad User Input Handling
User input validation is separated cleanly into [src/validators.js](file:///c:/Users/HP/Desktop/ReadWise-CLI/src/validators.js) and covers:
- **Missing search command**: If the user omits the command or types an invalid command, they get a descriptive message: `Error: Missing command. Use 'search' command to find books.`
- **Missing query**: Running `node src/index.js search` will produce `Error: Missing search query.`
- **Empty query**: Running `node src/index.js search ""` or a string with only spaces produces `Error: Search query cannot be empty.`
- **Invalid limit**: Providing non-numbers or non-integers (e.g. `--limit abc` or `--limit -5`) produces `Error: Invalid limit value. Limit must be a valid positive number.`
- **Invalid year**: Providing non-numbers or out-of-range years (e.g. `--year abc` or `--year 99`) produces `Error: Invalid year value. Year must be a valid 4-digit number (e.g. 1997).`
- **Unknown parameters**: If the user provides typoed parameters like `--limits 5` or extra arguments, the validator alerts them of the unknown arguments to prevent quiet failures.

---

## Project Structure
- [src/index.js](file:///c:/Users/HP/Desktop/ReadWise-CLI/src/index.js): Parsers CLI arguments, validates options, filters API response data, and coordinates control flow.
- [src/validators.js](file:///c:/Users/HP/Desktop/ReadWise-CLI/src/validators.js): Logic to parse commands, options, and validate correctness of inputs.
- [src/api.js](file:///c:/Users/HP/Desktop/ReadWise-CLI/src/api.js): Open Library client with native fetch, timeout abort control, and HTTP error catching.
- [src/formatter.js](file:///c:/Users/HP/Desktop/ReadWise-CLI/src/formatter.js): Generates a custom ASCII-styled grid output to display formatted search results cleanly.
