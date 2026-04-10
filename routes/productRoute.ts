import express from 'express';
import { getProductById, updateProductStatus } from '../controllers/productController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Lấy thông tin sản phẩm (User và Admin đều xem được)
router.get('/:id', protect, getProductById);

// Cập nhật trạng thái sản phẩm (Chỉ Admin mới có quyền)
router.patch('/:id/status', protect, admin, updateProductStatus);

export default router;
