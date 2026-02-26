// Server Config
const express = require('express');
const dogFacts = require('./dog_facts-1.js');
const app = express();
const PORT = 3000;

// Set up a basic route so you can test if it's working
app.get('/', (req, res) => {
    res.send('Server is successfully initialized!');
});
app.get('/facts', (req, res) => {
// 1. Capture the 'number' query parameter
    const number = req.query.number;
// 2. Check if the user provided a number
    if (number) {
        // Convert the string to an integer
        const limit = parseInt(number);
        
        // Validate that it's a valid number
        if (isNaN(limit) || limit <= 0) {
            return res.status(400).json({ error: "Please provide a valid positive number." });
        }

        // Return only the requested number of facts using .slice(start, end)
        const requestedFacts = dogFacts.slice(0, limit);
        return res.json(requestedFacts);
        }
        const requestedFacts = dogFacts.slice(0, limit);
        return res.json(requestedFacts);
    // 3. If no number is provided, return all facts
    res.json(dogFacts);
});

// Start the server and listen on the designated port
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});