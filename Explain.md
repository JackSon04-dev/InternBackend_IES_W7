
## 1. Tổ Chức Thư Mục (Kiến trúc MVC)

Dự án được chia module để đảm bảo tính đơn trách nhiệm, dễ bảo trì:

```text
📦 InternBackend_IES_W9
 ┣ 📂 config       => Thiết lập cấu hình (Ví dụ: kết nối MongoDB).
 ┣ 📂 models       => Định nghĩa cấu trúc dữ liệu (Mongoose Schemas).
 ┣ 📂 controllers  => Nơi xử lý logic nghiệp vụ chính, giao tiếp với DB.
 ┣ 📂 routes       => Điều hướng URL API tới các Controller tương ứng.
 ┣ 📂 middleware   => Nơi kiểm duyệt Request (Bảo mật JWT, Bắt lỗi tập trung).
 ┣ 📂 utils        => Chứa cấu trúc dùng chung (Class `ApiError`, Zod Validate).
 ┣ 📜 index.ts     => Điểm vào (Entry-point) khởi chạy, lắp ráp toàn bộ server.
```

---

## 2. Luồng Xử Lý API Cơ Bản

Một Request (Yêu cầu) từ phía ngoài đi vào Server sẽ trải qua luồng chuẩn hóa sau:

**Request** ⭢ **1. Routes** ⭢ **2. Middleware** (Auth/Validate) ⭢ **3. Controller** (kết hợp Model) ⭢ **Response**.

---

## 3. Các Nhánh Chức Năng Trọng Tâm

### A. Xử Lý Lỗi Tập Trung (Global Error Handling)
Thay vì dùng `try...catch` rải rác khắp nơi, dự án dùng bộ đôi:
*   **`asyncHandler.ts`**: Tự động bắt mọi ngoại lệ trong Controller và đẩy thẳng về cuối luồng.
*   **`errorMiddleware.ts`**: "Lưới chắn cuối cùng". Thu gom mọi lỗi gửi tới và phản hồi bằng định dạng JSON chuẩn (giúp Frontend dễ đọc lỗi). Bắt cả các lỗi Validation từ thư viện hay Database. 

### B. Phân Quyền Bảo Mật (RBAC)
Mọi thao tác bảo vệ API đều nằm trong `authMiddleware.ts` gồm 2 lớp:
1.  **Xác minh `protect`:** Kiểm tra chuỗi JWT Token do user gửi lên. Nếu hợp lệ, nó gán thông tin vào biến `req.user` và cho qua. Nếu báo "lạ", chặn đứng lập tức.
2.  **Phân quyền `admin`:** Kiểm tra xem biến `req.user.role` có đúng là quản trị viên không.

*Ví dụ ứng dụng:* Trong `productRoute.ts`, lệnh `router.patch('/:id/status', protect, admin, ...)` yêu cầu người dùng vừa phải đăng nhập hợp lệ (`protect`) và vừa phải là quản lý (`admin`) thì mới được phép cập nhật sản phẩm.
