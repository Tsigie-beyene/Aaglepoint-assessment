// Task 2: Async Data Fetcher with Retry
// Fetches data from URL with automatic retries and 1-second delays

async function fetchWithRetry(url, maxRetries = 3) {
    if (typeof url !== 'string' || url.trim().length === 0) {
        throw new Error('URL must be a non-empty string');
    }

    if (typeof maxRetries !== 'number' || maxRetries < 0) {
        throw new Error('maxRetries must be a non-negative number');
    }

    let lastError = null;
    
    for (let attempt = 0; attempt <= maxRetries; attempt++) {
        try {
            console.log(`Attempt ${attempt + 1} of ${maxRetries + 1}: Fetching ${url}`);
            
            const response = await fetch(url);
            
            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);
            }
            
            const data = await response.json();
            console.log(`Success on attempt ${attempt + 1}`);
            return data;
            
        } catch (error) {
            lastError = error;
            console.log(`Attempt ${attempt + 1} failed: ${error.message}`);
            
            if (attempt < maxRetries) {
                console.log('Waiting 1 second before retry...');
                await sleep(1000);
            }
        }
    }
    
    throw new Error(`Failed after ${maxRetries + 1} attempts. Last error: ${lastError.message}`);
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Mock fetch for testing - randomly succeeds or fails
async function mockFetch(url) {
    await sleep(Math.random() * 500 + 200);
    
    const shouldSucceed = Math.random() < 0.3;
    
    if (shouldSucceed) {
        return {
            ok: true,
            status: 200,
            statusText: 'OK',
            json: async () => ({
                message: 'Success',
                url: url,
                timestamp: new Date().toISOString(),
                data: { id: 1, value: 'test data' }
            })
        };
    } else {
        const errorType = Math.random();
        if (errorType < 0.5) {
            throw new Error('Network error: Connection timeout');
        } else {
            return {
                ok: false,
                status: 500,
                statusText: 'Internal Server Error',
                json: async () => ({ error: 'Server error' })
            };
        }
    }
}

// Test examples
async function runExamples() {
    console.log('Task 2: Async Data Fetcher with Retry\n');

    global.fetch = mockFetch;

    try {
        console.log('Example 1: Fetching with 3 retries\n');
        const data = await fetchWithRetry('https://api.example.com/data', 3);
        console.log('\nResult:', JSON.stringify(data, null, 2));
    } catch (error) {
        console.log('\nError:', error.message);
    }

    console.log('\n---\n');

    try {
        console.log('Example 2: Fetching with 5 retries\n');
        const data = await fetchWithRetry('https://api.example.com/users', 5);
        console.log('\nResult:', JSON.stringify(data, null, 2));
    } catch (error) {
        console.log('\nError:', error.message);
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { fetchWithRetry, mockFetch };
}

if (require.main === module) {
    runExamples();
}

