// config/db.js
import mongoose from 'mongoose'

const MONGO_URI = 'mongodb://localhost:27017/authdb'

const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI)
    console.log('MongoDB connected successfully')
  } catch (err) {
    console.error('MongoDB connection error:', err)
    process.exit(1) // Thoát nếu kết nối thất bại
  }
}
export default connectDB