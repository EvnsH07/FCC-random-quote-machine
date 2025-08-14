export function getQuotes() {
    const quotes = [
        { quote: "The only limit to our realization of tomorrow is our doubts of today.", author: "Franklin D. Roosevelt" },
        { quote: "In the middle of every difficulty lies opportunity.", author: "Albert Einstein" },
        { quote: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" },
        { quote: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
        { quote: "Happiness is not something ready-made. It comes from your own actions.", author: "Dalai Lama" },
        { quote: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
        { quote: "It always seems impossible until it’s done.", author: "Nelson Mandela" },
        { quote: "Your time is limited, so don’t waste it living someone else’s life.", author: "Steve Jobs" },
        { quote: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
        { quote: "Don’t count the days, make the days count.", author: "Muhammad Ali" },
        { quote: "I have not failed. I've just found 10,000 ways that won't work.", author: "Thomas A. Edison" },
        { quote: "Act as if what you do makes a difference. It does.", author: "William James" },
        { quote: "What you get by achieving your goals is not as important as what you become by achieving your goals.", author: "Zig Ziglar" },
        { quote: "Don’t watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
        { quote: "Everything you’ve ever wanted is on the other side of fear.", author: "George Addair" },
        { quote: "Opportunities don't happen. You create them.", author: "Chris Grosser" },
        { quote: "Dream big and dare to fail.", author: "Norman Vaughan" },
        { quote: "Hardships often prepare ordinary people for an extraordinary destiny.", author: "C.S. Lewis" },
        { quote: "Don’t be pushed around by the fears in your mind. Be led by the dreams in your heart.", author: "Roy T. Bennett" },
        { quote: "We become what we think about.", author: "Earl Nightingale" }
    ];

    const randomIndex = Math.floor(Math.random() * quotes.length);
    return quotes[randomIndex];
}