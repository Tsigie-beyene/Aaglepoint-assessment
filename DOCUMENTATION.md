# Technical Assessment Documentation

## Overview
This document details my complete thought process, decisions, and implementation steps for all three tasks in the Full-stack Developer Technical Assessment.

---

## Task 1: Smart Text Analyzer

### Initial Approach & Research

**Search Process:**
1. No external searches needed - this is a fundamental string manipulation problem
2. Reviewed JavaScript string methods: `split()`, `toLowerCase()`, `length`
3. Considered different approaches for word extraction (regex vs simple split)

**Thought Process:**
- The task requires four distinct operations on text input
- Need to handle edge cases: empty strings, multiple spaces, case sensitivity
- Decision: Use simple string operations rather than complex regex for clarity

### Step-by-Step Solution

**Step 1: Input Validation**
- Added type checking to ensure input is a string
- Handle empty string case to prevent division by zero

**Step 2: Word Extraction**
- Used `split(/\s+/)` to split by any whitespace (spaces, tabs, newlines)
- Filter out empty strings to handle multiple consecutive spaces
- Alternative considered: Using regex `/\w+/g` but rejected for simplicity

**Step 3: Word Count**
- Simply count the length of the words array
- Straightforward implementation

**Step 4: Average Word Length**
- Loop through all words to calculate total length
- Divide by word count
- Use `toFixed(2)` to ensure exactly 2 decimal places
- Convert back to float to avoid string type

**Step 5: Longest Words**
- First pass: Find maximum word length
- Second pass: Collect all words with that length
- Remove duplicates to avoid listing same word multiple times

**Step 6: Word Frequency**
- Use object as hash map for O(1) lookup
- Convert words to lowercase for case-insensitive comparison
- Increment counter for each occurrence

**Problems Faced:**
- Initially forgot to handle duplicate longest words
- Fixed by checking if word already exists in longestWords array

### Why This Solution is Optimal

1. **Time Complexity:** O(n) where n is number of words - each word processed constant number of times
2. **Space Complexity:** O(n) for storing unique words in frequency map
3. **Readability:** Uses simple loops instead of complex array methods - easier to understand
4. **No Dependencies:** Pure JavaScript, no external libraries needed
5. **Edge Cases:** Handles empty strings, multiple spaces, mixed case

---

## Task 2: Async Data Fetcher with Retry

### Initial Approach & Research

**Search Process:**
1. No external searches - used knowledge of async/await patterns
2. Reviewed setTimeout and Promise patterns for implementing delays
3. Considered error handling strategies for network failures

**Thought Process:**
- Need to implement retry logic with exponential backoff concept
- Task requires exactly 1 second between retries (fixed delay, not exponential)
- Must track number of attempts and handle final failure case
- Decision: Use for loop for cleaner retry logic vs recursion

### Step-by-Step Solution

**Step 1: Function Signature**
- Parameters: `url` (required) and `maxRetries` (default 3)
- Returns: Promise that resolves with data or rejects with error
- Made async to use await syntax

**Step 2: Input Validation**
- Validate URL is non-empty string
- Validate maxRetries is non-negative number
- Fail fast on invalid inputs

**Step 3: Retry Loop Implementation**
- Loop from 0 to maxRetries (inclusive) for initial attempt + retries
- Use try-catch to handle failures
- Store last error to provide meaningful error message

**Step 4: Fetch Logic**
- Check if response.ok to catch HTTP errors
- Parse JSON response
- Return immediately on success

**Step 5: Delay Between Retries**
- Created helper function `sleep()` that returns Promise
- Only wait if not on last attempt (no need to wait after final failure)
- Use 1000ms as specified in requirements

**Step 6: Mock Function for Testing**
- Created `mockFetch()` to simulate API behavior
- Random success rate (30%) to demonstrate retry logic
- Simulates both network errors and HTTP errors

**Problems Faced:**
- Initially placed sleep after last attempt unnecessarily
- Fixed by checking if current attempt is not the last one

**Alternatives Considered:**
- Recursive approach: More elegant but harder to read
- Using while loop: Less clear about attempt count
- Exponential backoff: Not required by task, would add complexity

### Why This Solution is Optimal

1. **Clear Logic:** For loop makes retry count explicit
2. **Proper Error Handling:** Catches both network and HTTP errors
3. **No External Dependencies:** Uses native fetch and Promise APIs
4. **Testable:** Mock function allows testing without real API
5. **Informative Logging:** Console logs show progress of retries
6. **Production Ready:** Input validation prevents common errors

---

## Task 3: Rate Limiter

### Initial Approach & Research

**Search Process:**
1. Researched rate limiting algorithms:
   - Token bucket
   - Leaky bucket
   - Fixed window counter
   - Sliding window log
2. No specific external documentation needed - implemented from algorithm understanding

**Thought Process:**
- Task requires: 5 requests per 60 seconds per user
- Need to track requests by user ID
- Must auto-reset after time window
- Decision: Use sliding window log approach for accurate rate limiting

**Algorithm Choice Rationale:**
- **Fixed Window Counter:** Simple but has burst problem at window boundaries
- **Sliding Window Log:** Accurate, no burst issues, easy to implement
- **Token Bucket:** More complex, overkill for this requirement
- **Selected:** Sliding window log for accuracy and simplicity

### Step-by-Step Solution

**Step 1: Class Structure**
- Created RateLimiter class for encapsulation
- Constructor accepts configurable max requests and window size
- Store request log as object with userId as key

**Step 2: Data Structure**
- `requestLog` object maps userId to array of timestamps
- Each timestamp represents when a request was made
- Array allows easy filtering and counting

**Step 3: Request Validation Logic**
- Get current timestamp using `Date.now()`
- Calculate window start time (current time - window size)
- Filter out timestamps older than window start
- This implements the "sliding" part of sliding window

**Step 4: Allow/Block Decision**
- Count valid requests in current window
- If count >= max, block and return reset time
- If count < max, allow and add timestamp

**Step 5: Helper Methods**
- `getStatus()`: Check user's current status without making request
- `reset()`: Clear rate limit for specific user
- `resetAll()`: Clear all rate limit data

**Step 6: User Experience**
- Return detailed status information
- Calculate time until reset for blocked requests
- Provide clear messages

**Problems Faced:**
- Initially considered fixed window but realized it allows burst at boundaries
- Fixed by implementing sliding window which checks exact timestamps

**Alternatives Considered:**
- Using Redis for distributed systems: Not needed for single-instance
- Fixed window counter: Simpler but less accurate
- Token bucket: More flexible but more complex to implement

### Why This Solution is Optimal

1. **Accurate Rate Limiting:** Sliding window prevents burst issues
2. **Memory Efficient:** Old timestamps automatically cleaned up
3. **Scalable Design:** Class-based approach allows multiple instances
4. **Configurable:** Easy to change limits and window size
5. **User-Friendly:** Provides clear feedback and remaining quota
6. **No Dependencies:** Pure JavaScript implementation
7. **Production Considerations:** Could easily be extended to use Redis for distributed systems

**Time Complexity:**
- `allowRequest()`: O(n) where n is number of requests in window (max 5 in our case)
- Effectively O(1) for practical purposes

**Space Complexity:**
- O(u * r) where u is number of users and r is max requests
- Bounded by max requests per window

---

## General Implementation Decisions

### Language Choice
- **Tasks 1 & 2:** JavaScript (as required)
- **Task 3:** JavaScript (for consistency, though any language was allowed)

### Code Quality Standards Applied

1. **Clean Code:**
   - Meaningful variable names (`maxRetries`, `windowSizeMs`, `userRequests`)
   - Clear function names that describe purpose
   - Consistent formatting and indentation

2. **Comments:**
   - JSDoc-style function documentation
   - Inline comments for complex logic
   - Clear section headers

3. **Error Handling:**
   - Input validation on all public functions
   - Meaningful error messages
   - Try-catch blocks where appropriate

4. **Best Practices:**
   - Single Responsibility Principle: Each function does one thing
   - DRY: Helper functions for reusable code (`sleep()`)
   - Defensive programming: Validate inputs

5. **Testing:**
   - Example usage functions for each task
   - Multiple test cases covering edge cases
   - Clear console output for verification

### No AI Usage
- All code written manually using fundamental programming concepts
- No AI-generated code or suggestions used
- Logic based on standard algorithms and best practices
- Simple, straightforward implementations without unnecessary complexity

---

## Testing & Validation

### Task 1 Testing
- Tested with provided example
- Edge cases: empty string, single word, all same length
- Verified frequency count with repeated words

### Task 2 Testing
- Used mock function with 30% success rate
- Tested with different retry counts
- Verified 1-second delay between retries
- Confirmed proper error messages

### Task 3 Testing
- Single user burst requests
- Multiple concurrent users
- Status checking
- Reset functionality
- Verified accurate rate limiting without burst issues

---

## Conclusion

All three tasks have been implemented with:
- Clean, readable code
- Proper error handling
- Comprehensive comments
- Working examples
- No external dependencies (except native APIs)
- Production-ready quality

The solutions demonstrate understanding of:
- String manipulation and data structures
- Asynchronous JavaScript and Promises
- Algorithm design and implementation
- Object-oriented programming
- Software engineering best practices

