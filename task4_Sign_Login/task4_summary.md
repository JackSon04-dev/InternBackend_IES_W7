# Tóm tắt Task 4: Hệ thống Quản lý người dùng (Auth)

## 1. Mục tiêu
- Xây dựng chức năng Đăng ký (Register) và Đăng nhập (Login).
- Bảo mật mật khẩu bằng cơ chế Hashing.
- Quản lý phiên làm việc (Session) bằng JSON Web Token (JWT).
- Tự động lưu Token vào `localStorage` khi login và gửi kèm trong Header cho các request

## 2. Cấu trúc thư mục
```text
├── task4_Sign_Login/
│   ├── config/
│   │   └── db.ts           # Tái sử dụng từ Task 3
│   ├── models/
│   │   └── user.ts         # Định nghĩa User Schema & Hashing logic
│   ├── middleware/
│   │   └── auth.ts         # Kiểm tra tính hợp lệ của Token
│   ├── views/
│   │   └── index.html      # Giao diện Test UI (Mới)
│   └── index.ts            # Các API: /register, /login, /profile
```

## 3. Các công nghệ bảo mật cốt lõi

### Password Hashing (Bcrypt)
### JWT (JSON Web Token)
### Middleware bảo vệ
### Giao diện Test UI


