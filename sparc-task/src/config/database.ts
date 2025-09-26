import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config({ path: './config.env' });

const connectDB = async (): Promise<void> => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/sparc';
    
    await mongoose.connect(mongoURI);
    
    console.log('Connected to MongoDB successfully');
  } catch (error) {
    console.error('Connected to MongoDB error:', error);
    process.exit(1);
  }
};

export default connectDB;
