# Technical Assessment Solutions

Solutions for the three technical assessment tasks.

## Files

- `task1_text_analyzer.js` - Smart Text Analyzer
- `task2_async_fetcher.js` - Async Data Fetcher with Retry
- `task3_rate_limiter.js` - Rate Limiter
- `DOCUMENTATION.md` - Complete process documentation

## Running

Node.js 14+ required. No installation needed.

Run each task:
```bash
node task1_text_analyzer.js
node task2_async_fetcher.js
node task3_rate_limiter.js
```

Or run all:
```bash
npm test
```

## Task 1: Smart Text Analyzer

Analyzes text and returns:
- Total word count
- Average word length (2 decimals)
- Longest words (all if tied)
- Word frequency (case-insensitive)

Example:
```javascript
const { analyzeText } = require('./task1_text_analyzer');
const result = analyzeText("The quick brown fox");
```

## Task 2: Async Data Fetcher with Retry

Fetches data with automatic retries and 1-second delays between attempts.

Example:
```javascript
const { fetchWithRetry } = require('./task2_async_fetcher');
const data = await fetchWithRetry('https://api.example.com/data', 3);
```

## Task 3: Rate Limiter

Limits requests to 5 per 60 seconds per user using sliding window algorithm.

Example:
```javascript
const { RateLimiter } = require('./task3_rate_limiter');
const limiter = new RateLimiter(5, 60000);
const result = limiter.allowRequest('user123');
```

## Documentation

See `DOCUMENTATION.md` for complete implementation details including:
- Thought process and decision making
- Step-by-step solution approach
- Problems encountered and solutions
- Why each approach was chosen

