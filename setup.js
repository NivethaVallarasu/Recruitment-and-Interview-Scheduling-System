const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/recruitment_db';
    
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log('✓ MongoDB Connected');
  } catch (error) {
    console.error('MongoDB Connection Error:', error);
    process.exit(1);
  }
};

const setupDatabase = async () => {
  try {
    await connectDB();

    // Import models to trigger schema creation
    const Candidate = require('./models/Candidate');
    const Interview = require('./models/Interview');

    // Create collections
    await mongoose.connection.db.createCollection('candidates').catch(() => {
      console.log('candidates collection already exists');
    });

    await mongoose.connection.db.createCollection('interviews').catch(() => {
      console.log('interviews collection already exists');
    });

    // Create unique index on email for candidates
    await Candidate.collection.createIndex({ email: 1 }, { unique: true }).catch(() => {
      console.log('Email index already exists');
    });

    console.log('✓ Database setup completed successfully!');
    console.log('✓ Collections created: candidates, interviews');
    console.log('✓ Unique index created on email field');

    mongoose.connection.close();
    process.exit(0);

  } catch (error) {
    console.error('Setup Error:', error);
    process.exit(1);
  }
};

setupDatabase();
