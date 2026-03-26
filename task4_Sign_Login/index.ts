import express, { Request, Response } from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import connectDB from '../task3_ToDoListWithDB/config/db.js';
import User from './models/user.js';

const app = express();
const port: number = 5000;
const JWT_SECRET = 'your_super_secret_key_123';

// Kết nối Database
connectDB();

app.use(express.json());
app.use(cors({
  origin: true, // Cho phép tất cả các origin gửi credentials
  credentials: true
}));

app.post('/register', async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Vui lòng nhập đầy đủ username và password' });
    }

    // Kiểm tra xem username đã tồn tại chưa
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ error: 'Username này đã được sử dụng' });
    }

    const newUser = new User({ username, password });
    await newUser.save();

    res.status(201).json({ message: 'Đăng ký thành công!', user: { username: newUser.username } });
  } catch (error) {
    res.status(500).json({ error: 'Lỗi khi đăng ký người dùng' });
  }
});


app.post('/login', async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Vui lòng nhập đầy đủ username và password' });
    }

    const user = await User.findOne({ username });
    if (!user) {
      return res.status(401).json({ error: 'Thông tin đăng nhập username không chính xác' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Thông tin đăng nhập password không chính xác' });
    }

    const token = jwt.sign(
      { userId: user._id, username: user.username },
      JWT_SECRET,
      { expiresIn: '7m' } // Token hết hạn sau 7 phút
    );

    res.json({
      message: 'Đăng nhập thành công!',
      token: token // Trả về token để UI có thể lưu/hiển thị
    });
  } catch (error) {
    res.status(500).json({ error: 'Lỗi khi đăng nhập' });
  }
});

import { authMiddleware, AuthRequest } from './middleware/auth.js';

app.get('/profile', authMiddleware, (req: AuthRequest, res: Response) => {
  res.json({
    user: req.user
  });
});

app.listen(port, () => {
  console.log(`🔒 Auth Server (Task 4) is running at http://localhost:${port}`);
});
