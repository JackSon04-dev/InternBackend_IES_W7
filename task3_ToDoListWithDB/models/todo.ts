import mongoose, { Schema, Document } from 'mongoose';

// Định nghĩa giao diện cho dữ liệu Todo (TypeScript)
export interface ITodo extends Document {
  task: string;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Khai báo Schema
const TodoSchema: Schema = new Schema({
  task: { 
    type: String, 
    required: [true, 'Nội dung công việc là bắt buộc'] 
  },
  completed: { 
    type: Boolean, 
    default: false 
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  },
  updatedAt: { 
    type: Date, 
    default: Date.now 
  }
});

// Xuất Model
export default mongoose.model<ITodo>('Todo', TodoSchema);
