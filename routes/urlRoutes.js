// here I will define the routes related to URL operations

const express = require('express');
const { handleGenerateShortUrl } = require('../controllers/urlController');// requiring the controller function to handle URL shortening
const { handleRedirectUrl } = require('../controllers/urlController');  // You'll need to implement this

const router = express.Router();

router.post('/', handleGenerateShortUrl);// defining a POST route to generate short URLs

router.get('/:shortId', handleRedirectUrl);  // New GET route for redirection

module.exports = router;// exporting the router to be used in the main application file

