import mongoose from 'mongoose';
const connectDB = async () => {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/theatre_mgmt';
  await mongoose.connect(uri);
  console.log('Mongo connected');
};
export default connectDB;
