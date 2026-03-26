# Tóm tắt Task 1: Hello World Server

## 1. Giai đoạn 1: Node.js + CommonJS (Ban đầu)
- **Công nghệ**: Node.js, Express framework.
- **Cú pháp**: Sử dụng `require()` để load module (CommonJS).
- **Mục tiêu**: Làm quen với cách server lắng nghe port và trả về response văn bản.

## 2. Giai đoạn 2: Chuyển sang TypeScript (TS) & ES Modules (ESM)
- **Công nghệ mới**: TypeScript, ES Modules (`import/export`).
- **Lợi ích**: 
  - Code sạch hơn, hiện đại hơn.
  - Tự động gợi ý code (IntelliSense) và kiểm tra lỗi kiểu dữ liệu (Static Typing).
- **Các thay đổi chính**:
  - `package.json`: Thêm `"type": "module"` để thông báo Node.js dùng chuẩn ESM.
  - `tsconfig.json`: File cấu hình cho trình biên dịch TypeScript.
  - Thư viện gõ (@types): Đảm bảo các thư viện như Express có kiểu dữ liệu đầy đủ.

---

## 3. Các lỗi phát sinh và Nguyên nhân

### Lỗi 1: Thư mục thực thi (CWD)
- **Lý do**: Mở terminal ở thư mục con nhưng file `package.json` nằm ở thư mục cha.
- **Khắc phục**: Chạy lệnh `cd ..` để về đúng thư mục gốc.

### Lỗi 2: "Must use import to load ES Module"
- **Lý do**: Xung đột giữa `type: module` và trình chạy `ts-node-dev`.
- **Khắc phục**: Chuyển sang sử dụng `tsx` để hỗ trợ tốt nhất cho ESM + TS.

---

## 4. Hướng dẫn chạy chương trình
1. Mở terminal tại thư mục gốc.
2. Chạy lệnh:
   ```bash
   npm run dev:1
   ```
3. Truy cập: [http://localhost:3000](http://localhost:3000)
