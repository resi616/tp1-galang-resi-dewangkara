import dotenv from 'dotenv';
import mongoose from 'mongoose';

dotenv.config();
const MONGO_URI = process.env.MONGO_URI;

const connectDB = async () => {
  try {
    const connect = await mongoose.connect(MONGO_URI);
    console.log(
      'database connected:\nHost: ',
      connect.connection.host,
      '\nName: ',
      connect.connection.name
    );
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
};
export default connectDB;
