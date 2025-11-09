// here first I need to require the nono id package to generate unique short ids

const { nanoid } = require("nanoid");

const URL = require("../models/Url.js"); // that means I am requiring the Url model here to interact with the database
const { isValidHttpUrl } = require("../utils/validators"); // to validate the original url provided by user

async function handleGenerateShortUrl(req, res) {
  const shortId = nanoid(8); // generating a unique short id of length 8 characters

  if (!isValidHttpUrl(req.body.originalUrl)) {
    return res.status(400).json({ error: "Invalid URL format" });
  }

  await URL.create({
    shortId: shortId,
    originalUrl: req.body.originalUrl,
    visitHistory: [], // initially empty visit history because no one has accessed it yet
  });

  return res.status(201).json({
    id: shortId,
  });
}

// now here I need to create the function to handle redirection
async function handleRedirectUrl(req, res) {
  const { shortId } = req.params;
  const entry = await URL.findOneAndUpdate(
    { shortId },
    { $push: { visitHistory: { timestamp: Date.now() } } }
  );
  if (!entry) return res.status(404).json({ error: "URL not found" });
  res.redirect(entry.originalUrl);
}

module.exports = { handleGenerateShortUrl, handleRedirectUrl };