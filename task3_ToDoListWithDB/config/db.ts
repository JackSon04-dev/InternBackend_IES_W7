import mongoose from 'mongoose';

const MONGODB_URI = 'mongodb://localhost:27017/ToDoListDB';

const connectDB = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Đã kết nối thành công tới MongoDB (ToDoListDB)');
  } catch (error) {
    console.error('❌ Lỗi kết nối MongoDB:', error);
    process.exit(1); // Thoát chương trình nếu không kết nối được DB
  }
};

export default connectDB;
