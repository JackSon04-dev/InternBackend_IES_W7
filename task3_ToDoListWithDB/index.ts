import express, { Request, Response } from 'express';
import cors from 'cors';
import Todo from './models/todo.js';
import connectDB from './config/db.js';

const app = express();
const port: number = 3000;

connectDB();

app.use(express.json());
app.use(cors());


app.get('/todos', async (req: Request, res: Response) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 }); // Sắp xếp mới nhất lên đầu
    res.json(todos);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi khi lấy danh sách công việc' });
  }
});


app.post('/todos', async (req: Request, res: Response) => {
  try {
    const { task } = req.body;
    
    if (!task) {
      return res.status(400).json({ error: 'Nội dung công việc không được để trống' });
    }

    const newTodo = new Todo({ task });
    await newTodo.save();
    
    res.status(201).json(newTodo);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi khi tạo công việc mới' });
  }
});


app.patch('/todos/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    // Tìm todo theo ID
    const todo = await Todo.findById(id);
    
    if (!todo) {
      return res.status(404).json({ error: 'Không tìm thấy công việc với ID này' });
    }

    // Đảo ngược trạng thái completed
    todo.completed = !todo.completed;
    await todo.save();

    res.json(todo);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi khi cập nhật công việc' });
  }
});


app.delete('/todos/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    const deletedTodo = await Todo.findByIdAndDelete(id);
    
    if (!deletedTodo) {
      return res.status(404).json({ error: 'Không tìm thấy công việc với ID này' });
    }

    res.json({ 
      message: 'Xóa thành công', 
      todo: deletedTodo 
    });
  } catch (error) {
    res.status(500).json({ error: 'Lỗi khi xóa công việc' });
  }
});

app.listen(port, () => {
  console.log(`🚀 Server Task 3 đang chạy tại http://localhost:${port}`);
});
