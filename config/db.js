// config/db.js

const mongoose = require('mongoose');

const connectDB = async (mongoUri) => {
  try {
    await mongoose.connect(mongoUri, {
      useNewUrlParser: true, // it means : "Use the new MongoDB connection string parser"
      useUnifiedTopology: true, // it means : "Use the new Server Discover and Monitoring engine"
    });
    console.log('MongoDB connected ✅'); // Success message will be shown in the console
  } catch (err) {
    console.error('MongoDB connection error ❌', err);
    process.exit(1);
  }
};

module.exports = connectDB;
