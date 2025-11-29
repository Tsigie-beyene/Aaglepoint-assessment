// Task 1: Smart Text Analyzer
// Analyzes text and returns word count, average length, longest words, and frequency

function analyzeText(text) {
    if (typeof text !== 'string') {
        throw new Error('Input must be a string');
    }

    if (text.trim().length === 0) {
        return {
            word_count: 0,
            average_word_length: 0.00,
            longest_words: [],
            word_frequency: {}
        };
    }

    const words = text.trim().split(/\s+/).filter(word => word.length > 0);
    const wordCount = words.length;

    // Calculate average word length
    let totalLength = 0;
    for (let i = 0; i < words.length; i++) {
        totalLength += words[i].length;
    }
    const averageLength = parseFloat((totalLength / wordCount).toFixed(2));

    // Find longest words
    let maxLength = 0;
    for (let i = 0; i < words.length; i++) {
        if (words[i].length > maxLength) {
            maxLength = words[i].length;
        }
    }

    const longestWords = [];
    for (let i = 0; i < words.length; i++) {
        if (words[i].length === maxLength && longestWords.indexOf(words[i]) === -1) {
            longestWords.push(words[i]);
        }
    }

    // Build frequency map (case-insensitive)
    const wordFrequency = {};
    for (let i = 0; i < words.length; i++) {
        const lowerWord = words[i].toLowerCase();
        if (wordFrequency[lowerWord]) {
            wordFrequency[lowerWord]++;
        } else {
            wordFrequency[lowerWord] = 1;
        }
    }

    return {
        word_count: wordCount,
        average_word_length: averageLength,
        longest_words: longestWords,
        word_frequency: wordFrequency
    };
}

// Test examples
function runExamples() {
    console.log('Task 1: Smart Text Analyzer\n');

    const example1 = "The quick brown fox jumps over the lazy dog the fox";
    console.log('Input:', example1);
    console.log('Output:', JSON.stringify(analyzeText(example1), null, 2));
    console.log('\n---\n');

    const example2 = "Hello world";
    console.log('Input:', example2);
    console.log('Output:', JSON.stringify(analyzeText(example2), null, 2));
    console.log('\n');
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { analyzeText };
}

if (require.main === module) {
    runExamples();
}

