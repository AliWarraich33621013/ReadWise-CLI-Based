# ANSWERS.md

## 1. How to run

Install Node.js version 18 or above.

Clone the repository, then run:

```bash
npm install
node src/index.js search "atomic habits"
```

## 2. Stack choice

I used Node.js with a command-line interface because it is lightweight, easy to run on a fresh machine, and suitable for consuming a public API without adding unnecessary complexity. A CLI also makes the assessment easy to test because the reviewer can run one command and immediately see the result.

A worse choice would have been a full-stack application with React, backend, database, authentication, and deployment setup. That would increase setup time and distract from the main requirement, which is to consume a public API properly and handle real-world failure cases.

## 3. One real edge case

One edge case my code handles is an invalid `--limit` value, such as:

```bash
node src/index.js search "books" --limit abc
```

This is handled in [src/validators.js](file:///c:/Users/HP/Desktop/ReadWise-CLI/src/validators.js) in the limit validation section (lines 86-91):

```javascript
  if (parsed.limit !== null && parsed.limit !== undefined) {
    const limitNum = Number(parsed.limit);
    if (!Number.isInteger(limitNum) || limitNum <= 0 || isNaN(limitNum)) {
      errors.push('Error: Invalid limit value. Limit must be a valid positive number.');
    }
  }
```

Without this handling, the application might pass an invalid value into the result formatting logic, causing confusing output or unexpected behavior. With the validation, the user gets a clear message explaining that the limit must be a valid positive number.

## 4. AI usage

I used AI in the following places:
- To understand the assessment requirements and choose a realistic project idea.
- To plan the project structure.
- To generate the first draft of the CLI implementation.
- To improve error handling for slow API responses, failed API requests, and bad user input.
- To draft the `README.md` and `ANSWERS.md` files.

One thing I changed from the AI output was the project scope. The first idea was closer to a web app, but I simplified it into a CLI because the assessment focuses on working code, clean setup, and attention to detail. A CLI is easier to run, easier to test, and less likely to fail because of frontend or deployment issues.

## 5. Honest gap

One thing that is not good enough yet is the lack of automated tests. The validation and API handling are written carefully, but they are not covered by test cases.

With another day, I would add unit tests for input validation, mock tests for API timeout and API error responses, and a GitHub Actions workflow to run the tests automatically on every push.
