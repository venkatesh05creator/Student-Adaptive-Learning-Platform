const mongoose = require('mongoose');

const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/memx';
  try {
    const options = {
      serverSelectionTimeoutMS: 15000,
      socketTimeoutMS: 45000,
    };

    // Only add tls/ssl if it's NOT already in the URI query string
    if (!uri.includes('ssl=') && !uri.includes('tls=')) {
      options.tls = uri.startsWith('mongodb+srv');
    }

    await mongoose.connect(uri, options);
    console.log('✅ MongoDB Connected');
  } catch (error) {
    console.error(`❌ MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;

