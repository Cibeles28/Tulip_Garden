const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Middleware to parse JSON bodies
app.use(express.json());

// Route to serve the main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API endpoint to handle todo operations (for future expansion)
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'Todo List Server is running!' });
});

// Start the server
app.listen(PORT, () => {
    console.log(`🚀 Todo List Server is running on http://localhost:${PORT}`);
    console.log(`📝 Open your browser and navigate to the URL above to use the app`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('👋 Server shutting down gracefully...');
    process.exit(0);
});

process.on('SIGINT', () => {
    console.log('👋 Server shutting down gracefully...');
    process.exit(0);
});
