# Tóm tắt cấu trúc Task 2: Todo List API & UI

## 1. Mục tiêu dự án
- Xây dựng hệ thống quản lý công việc (CRUD) cơ bản.
- Kết nối giữa Giao diện (Frontend) và Server (Backend) qua mạng (HTTP)

## 2. Cấu trúc thư mục
```text
intern_backend_week1/
├── task2_TodoList/
│   ├── index.ts        # Mã nguồn Backend (Xử lý API)
│   └── index.html      # Mã nguồn Frontend (Giao diện người dùng)
├── package.json        # Cấu hình chung (Lệnh chạy & Thư viện)
└── tsconfig.json       # Cấu hình TypeScript
```

## 3. Thành phần cốt lõi

### Backend (`index.ts`)

- **Express Server**: Khởi tạo Server tại cổng 3000.

- **Middleware**:
  - `express.json()`: Dùng để đọc dữ liệu JSON từ phía người dùng gửi lên.
  - `cors()`: Cho phép các ứng dụng bên ngoài (như trình duyệt) truy cập vào API.

- **In-memory Storage**: Một biến mảng (`let todos`) dùng để lưu dữ liệu tạm thời trong RAM.

### Frontend (`index.html`)

- **Fetch API**: Sử dụng hàm `fetch()` của trình duyệt để gửi các yêu cầu HTTP (GET, POST, DELETE) đến Server.

- **Dynamic Rendering**: Tự động cập nhật danh sách công việc mà không cần tải lại trang.

## 4. Các đường dẫn API (Endpoints)

| **GET** | `/todos` | Lấy toàn bộ danh sách công việc hiện có. |

| **POST** | `/todos` | Thêm một công việc mới vào mảng. |

| **PATCH** | `/todos/:id` | Thay đổi trạng thái hoàn thành (true/false). |

| **DELETE** | `/todos/:id` | Xóa một công việc dựa trên ID được truyền vào. |

## 5. Hướng dẫn chạy chương trình
1. Mở terminal tại thư mục gốc của dự án.
2. Chạy lệnh:
   ```bash
   npm run dev:2
   ```
3. Mở file `index.html` bằng trình duyệt hoặc truy cập vào địa chỉ IP của máy để bắt đầu sử dụng.
