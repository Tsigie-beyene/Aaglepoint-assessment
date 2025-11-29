// Task 3: Rate Limiter
// Limits requests to 5 per 60 seconds per user using sliding window

class RateLimiter {
    constructor(maxRequests = 5, windowSizeMs = 60000) {
        this.requestLog = {};
        this.maxRequests = maxRequests;
        this.windowSizeMs = windowSizeMs;
    }

    allowRequest(userId) {
        const currentTime = Date.now();
        
        if (!this.requestLog[userId]) {
            this.requestLog[userId] = [];
        }

        const userRequests = this.requestLog[userId];
        const windowStart = currentTime - this.windowSizeMs;
        const validRequests = userRequests.filter(timestamp => timestamp > windowStart);
        
        this.requestLog[userId] = validRequests;

        if (validRequests.length >= this.maxRequests) {
            const oldestRequestTime = validRequests[0];
            const resetTime = oldestRequestTime + this.windowSizeMs;
            
            return {
                allowed: false,
                remainingRequests: 0,
                resetTime: resetTime,
                message: `Rate limit exceeded. Try again in ${Math.ceil((resetTime - currentTime) / 1000)} seconds.`
            };
        }

        this.requestLog[userId].push(currentTime);
        const remaining = this.maxRequests - this.requestLog[userId].length;

        return {
            allowed: true,
            remainingRequests: remaining,
            resetTime: currentTime + this.windowSizeMs,
            message: 'Request allowed'
        };
    }

    getStatus(userId) {
        const currentTime = Date.now();
        
        if (!this.requestLog[userId]) {
            return {
                requestCount: 0,
                remainingRequests: this.maxRequests,
                message: 'No requests made yet'
            };
        }

        const windowStart = currentTime - this.windowSizeMs;
        const validRequests = this.requestLog[userId].filter(timestamp => timestamp > windowStart);

        return {
            requestCount: validRequests.length,
            remainingRequests: Math.max(0, this.maxRequests - validRequests.length),
            message: `${validRequests.length} requests in current window`
        };
    }

    reset(userId) {
        if (this.requestLog[userId]) {
            delete this.requestLog[userId];
        }
    }

    resetAll() {
        this.requestLog = {};
    }
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Test examples
async function runExamples() {
    console.log('Task 3: Rate Limiter\n');
    console.log('Config: 5 requests per 60 seconds\n');

    const limiter = new RateLimiter(5, 60000);

    console.log('Example 1: Testing rate limit\n');

    for (let i = 1; i <= 7; i++) {
        const result = limiter.allowRequest('user_a');
        console.log(`Request ${i}: ${result.allowed ? 'ALLOWED' : 'BLOCKED'} - Remaining: ${result.remainingRequests}`);
        await sleep(100);
    }

    console.log('\n---\n');
    console.log('Example 2: Multiple users\n');

    limiter.resetAll();
    const users = ['user_b', 'user_c', 'user_b', 'user_c', 'user_b'];
    
    for (let i = 0; i < users.length; i++) {
        const result = limiter.allowRequest(users[i]);
        console.log(`${users[i]}: Remaining ${result.remainingRequests}`);
    }

    console.log('\n---\n');
    console.log('Example 3: Status check\n');

    console.log('user_b:', limiter.getStatus('user_b'));
    console.log('user_c:', limiter.getStatus('user_c'));
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { RateLimiter };
}

if (require.main === module) {
    runExamples();
}

