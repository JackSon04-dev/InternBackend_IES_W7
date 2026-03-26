# Tóm tắt Task 3: Kết nối Cơ sở dữ liệu (MongoDB)

## 1. Mục tiêu
- Thay thế mảng `todos` trong RAM bằng cơ sở dữ liệu **MongoDB**.
- Áp dụng cấu trúc thư mục chuyên nghiệp (Clean Architecture).

## 2. Cấu trúc thư mục mới
```text
├── task3_ToDoListWithDB/
│   ├── config/
│   │   └── db.ts       # Cấu hình kết nối MongoDB
│   ├── models/
│   │   └── todo.ts     # Định nghĩa Schema và Model Todo
│   ├── index.ts        # File chạy chính (Main entry)
│   └── index.html      # Giao diện người dùng
```

## 3. Các thay đổi quan trọng

### Tách biệt thành phần (Separation of Concerns)
- **Config**: Quản lý việc kết nối đến Database.
- **Models**: Quản lý cấu trúc dữ liệu và các quy tắc của Todo.
- **Index**: Chỉ tập trung vào việc định nghĩa các đường dẫn API.

### Xử lý Bất đồng bộ (Async/Await)
Tất cả các hàm xử lý API đã được chuyển sang dạng `async/await` để đảm bảo Server không bị treo khi đợi Database phản hồi.

## 4. Hướng dẫn chạy
1. Đảm bảo dịch vụ MongoDB đang chạy trên máy.
2. Chạy lệnh:
   ```bash
   npm run dev:3
   ```
3. Mở file `task3_ToDoListWithDB/views/index.html` trong trình duyệt.
