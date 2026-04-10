import { Request, Response } from 'express';
import Product from '../models/productModel.js';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { ApiError } from '../utils/ApiError.js';

// Lấy thông tin sản phẩm theo ID
export const getProductById = asyncHandler(async (req: Request, res: Response) => {
    const product = await Product.findById(req.params.id);

    if (!product) {
        throw new ApiError(404, 'Sản phẩm không tồn tại');
    }

    res.status(200).json({
        success: true,
        data: product
    });
});

// Cập nhật trạng thái sản phẩm theo ID
export const updateProductStatus = asyncHandler(async (req: Request, res: Response) => {
    const { status } = req.body;

    // Check if status is provided and valid
    const validStatuses = ['active', 'inactive', 'out_of_stock'];
    if (!status || !validStatuses.includes(status)) {
        throw new ApiError(400, 'Trạng thái không hợp lệ');
    }

    const product = await Product.findByIdAndUpdate(
        req.params.id,
        { status },
        {
            new: true, // Trả về đối tượng đã cập nhật
            runValidators: true // Chạy lại các ràng buộc trong Model
        }
    );

    if (!product) {
        throw new ApiError(404, 'Sản phẩm không tồn tại để cập nhật');
    }

    res.status(200).json({
        success: true,
        message: 'Cập nhật trạng thái thành công',
        data: product
    });
});
