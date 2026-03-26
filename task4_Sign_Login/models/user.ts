import mongoose, { Schema, Document } from 'mongoose';
import bcrypt from 'bcrypt';

// Định nghĩa giao diện User
export interface IUser extends Document {
  username: string;
  password: string;
  comparePassword(password: string): Promise<boolean>;
}

const UserSchema: Schema = new Schema({
  username: { 
    type: String, 
    required: true, 
    unique: true,
    trim: true 
  },
  password: { 
    type: String, 
    required: true 
  }
}, { timestamps: true });

// Middleware: Tự động mã hóa mật khẩu trước khi lưu vào Database
UserSchema.pre<IUser>('save', async function() {
  // Chỉ mã hóa nếu mật khẩu bị thay đổi (hoặc tạo mới)
  if (!this.isModified('password')) return;

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

UserSchema.methods.comparePassword = async function(password: string): Promise<boolean> {
  return bcrypt.compare(password, this.password);
};

export default mongoose.model<IUser>('User', UserSchema);
