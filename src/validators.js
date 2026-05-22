/**
 * Parses and validates raw command-line arguments.
 */

/**
 * Parses raw CLI arguments into a structured options object.
 * @param {string[]} args - process.argv.slice(2)
 * @returns {Object} Structured CLI arguments
 */
function parseArgs(args) {
  const parsed = {
    command: null,
    query: null,
    limit: null,
    year: null,
    author: null,
    unknown: []
  };

  let commandAssigned = false;
  let queryAssigned = false;

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];

    if (arg.startsWith('--')) {
      const optionName = arg.slice(2);
      const optionValue = args[i + 1];

      if (optionName === 'limit') {
        parsed.limit = optionValue;
        i++; // Skip the value argument
      } else if (optionName === 'year') {
        parsed.year = optionValue;
        i++; // Skip the value argument
      } else if (optionName === 'author') {
        parsed.author = optionValue;
        i++; // Skip the value argument
      } else {
        parsed.unknown.push(arg);
      }
    } else {
      if (!commandAssigned) {
        parsed.command = arg;
        commandAssigned = true;
      } else if (!queryAssigned) {
        parsed.query = arg;
        queryAssigned = true;
      } else {
        parsed.unknown.push(arg);
      }
    }
  }

  return parsed;
}

/**
 * Validates parsed CLI arguments.
 * @param {Object} parsed - Parsed CLI options
 * @returns {string[]} Array of error messages, empty if valid
 */
function validateArgs(parsed) {
  const errors = [];

  // 1. Validate Command
  if (!parsed.command) {
    errors.push("Error: Missing command. Use 'search' command to find books.");
  } else if (parsed.command !== 'search') {
    errors.push(`Error: Unknown command "${parsed.command}". Only "search" is supported.`);
  }

  // If command is invalid, we don't need to perform further validation
  if (errors.length > 0) {
    return errors;
  }

  // 2. Validate Query
  if (parsed.query === null || parsed.query === undefined) {
    errors.push('Error: Missing search query. Example: node src/index.js search "atomic habits"');
  } else if (typeof parsed.query === 'string' && parsed.query.trim() === '') {
    errors.push('Error: Search query cannot be empty.');
  }

  // 3. Validate Limit
  if (parsed.limit !== null && parsed.limit !== undefined) {
    const limitNum = Number(parsed.limit);
    if (!Number.isInteger(limitNum) || limitNum <= 0 || isNaN(limitNum)) {
      errors.push('Error: Invalid limit value. Limit must be a valid positive number.');
    }
  }

  // 4. Validate Year
  if (parsed.year !== null && parsed.year !== undefined) {
    const yearNum = Number(parsed.year);
    // Year must be a valid integer, e.g. between 1000 and 3000
    if (!Number.isInteger(yearNum) || yearNum < 1000 || yearNum > 3000 || isNaN(yearNum)) {
      errors.push('Error: Invalid year value. Year must be a valid 4-digit number (e.g. 1997).');
    }
  }

  // 5. Check for unknown options/arguments
  if (parsed.unknown.length > 0) {
    errors.push(`Error: Unknown or invalid argument(s) provided: ${parsed.unknown.join(', ')}`);
  }

  return errors;
}

module.exports = {
  parseArgs,
  validateArgs
};
