# Tóm tắt cấu trúc Task 5: MiniSearch API

## 1. Mục tiêu dự án
- Xây dựng API tìm kiếm sản phẩm cơ bản với Node.js và Express.
- Tích hợp cơ sở dữ liệu MongoDB thông qua Mongoose để lưu trữ và truy xuất sản phẩm.
- Hỗ trợ tìm kiếm sản phẩm theo name của sản phẩm.

## 2. Cấu trúc thư mục
```text
intern_backend_week1/
├── task5_MiniSearch_API/
│   ├── config/
│   │   └── db.ts           # Kết nối cơ sở dữ liệu MongoDB
│   ├── models/
│   │   └── productModel.ts # Model tương tác với Database
│   ├── views/
│   │   └── index.html      # Giao diện kiểm thử (UI Search)
│   └── index.ts            # Mã nguồn Backend (Xử lý API)
```

## 3. Thành phần cốt lõi

### Backend (`index.ts`)
- **Express Server**: Khởi tạo Server tại cổng 5001.
- **Middleware**:
  - `express.json()`: Dùng để đọc dữ liệu JSON gửi từ Client.
  - `cors()`: Cho phép truy cập chéo tên miền (Cross-Origin Resource Sharing).
- **Database**: Gọi hàm `connectDB()` để kết nối đến Mongoose Models.

### Model (`productModel.ts`)
- Schema đại diện cho sản phẩm, quản lý thông tin như tên sản phẩm, trạng thái hiển thị (`isActive`).

## 4. Các đường dẫn API (Endpoints)

| **GET** | `/products` | Lấy danh sách toàn bộ các sản phẩm đang được kích hoạt hiển thị (`isActive: true`). |

| **GET** | `/search?name=...` | Tìm kiếm một hoặc nhiều sản phẩm dựa trên từ khóa truyền vào ở query parameter `name` (tìm kiếm gần đúng). |

## 5. Hướng dẫn chạy chương trình
1. Mở terminal tại thư mục gốc của dự án.
2. Hãy đảm bảo MongoDB đã được khởi chạy.
3. Chạy lệnh:
   ```bash
   npm run dev:5
   ```
4. Truy cập Web API thông qua Postman, trình duyệt hoặc giao diện tại file HTML với kết nối đến `http://localhost:5001`.
