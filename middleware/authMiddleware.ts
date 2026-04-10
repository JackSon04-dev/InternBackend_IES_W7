import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';
import { asyncHandler } from './asyncHandler.js';
import { ApiError } from '../utils/ApiError.js';
import User from '../models/userModel.js';

// Extend the Request interface to include the user property
export interface AuthRequest extends Request {
    user?: any;
}

// Check authentication by verifying JWT token
export const protect = asyncHandler(async (req: AuthRequest, res: Response, next: NextFunction) => {
    let token;

    // Check if Authorization header exists and starts with Bearer
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // Get token from header
            token = req.headers.authorization.split(' ')[1];
            
            // Verify token
            const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);

            // Get user from the token and attach it to the request object
            req.user = await User.findById(decoded.id).select('-password');
            
            if (!req.user) {
                throw new ApiError(401, 'Người dùng không tồn tại');
            }

            next();
        } catch (error) {
            throw new ApiError(401, 'Token không hợp lệ hoặc đã hết hạn');
        }
    }

    if (!token) {
        throw new ApiError(401, 'Yêu cầu quyền truy cập, vui lòng đăng nhập');
    }
});

// @desc    Check if user is admin
export const admin = (req: AuthRequest, res: Response, next: NextFunction) => {
    if (req.user && req.user.role === 'admin') {
        next();
    } else {
        throw new ApiError(403, 'Chỉ dành cho quyền Admin');
    }
};
