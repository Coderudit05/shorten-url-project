// utils/validators.js
const validUrl = require('valid-url');

function isValidHttpUrl(value) {
  // using valid-url to check format, and ensure http/https
  return validUrl.isWebUri(value);
}

module.exports = { isValidHttpUrl };
