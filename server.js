const express = require('express');
const urlRoutes = require('./routes/urlRoutes');
const connectDB = require('./config/db');
require('dotenv').config();  // Load environment variables

const app = express();
const PORT = process.env.PORT || 3000;

connectDB(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/shorten-url-db')  // Remove spaces from URI
.then(() => {
    console.log('Connected to MongoDB');
})
.catch((err) => {
    console.error('Failed to connect to MongoDB', err);
});

// Middleware to parse JSON bodies
app.use(express.json());

// Use URL routes
app.use('/api/urls', urlRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT} 🚀`);
    // Remove redundant connectDB call here
});