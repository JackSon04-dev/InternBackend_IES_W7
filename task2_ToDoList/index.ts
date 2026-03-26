import express, { Request, Response } from 'express';
import cors from 'cors';

const app = express();

const port: number = 3000;

app.use(express.json());
app.use(cors());

interface Todo {
  id: number;
  task: string;
  completed: boolean;
}

let todos: Todo[] = [
  { id: 1, task: 'Học Express cơ bản', completed: false },
  { id: 2, task: 'Xây dựng API Todo List', completed: false }
];


app.get('/todos', (req: Request, res: Response) => {
  res.json(todos);
});

app.post('/todos', (req: Request, res: Response) => {
  const { task } = req.body;
  
  if (!task) {
    return res.status(400).json({ error: 'Nội dung công việc không được để trống' });
  }

  const newTodo: Todo = {
    id: todos.length > 0 ? todos[todos.length - 1].id + 1 : 1,
    task,
    completed: false
  };

  todos.push(newTodo);
  res.status(201).json(newTodo);
});

app.delete('/todos/:id', (req: Request, res: Response) => {
  const { id: idParam } = req.params;
  const id = parseInt(idParam as string);
  const index = todos.findIndex(t => t.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Không tìm thấy công việc với ID này' });
  }

  const deletedTodo = todos.splice(index, 1);
  res.json({ 
    message: 'Xóa thành công', 
    todo: deletedTodo[0] 
  });
});


app.patch('/todos/:id', (req: Request, res: Response) => {
  const { id: idParam } = req.params;
  const id = parseInt(idParam as string);
  const todo = todos.find(t => t.id === id);

  if (!todo) {
    return res.status(404).json({ error: 'Không tìm thấy công việc với ID này' });
  }

  // Đảo ngược trạng thái completed
  todo.completed = !todo.completed;
  res.json(todo);
});


app.listen(port, () => {
  console.log(`Server Task 2 đang chạy tại http://localhost:${port}`);
});
