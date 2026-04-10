import { z } from 'zod';

// Định nghĩa Schema chuẩn Production bằng Zod
const registerSchema = z.object({
    email: z.string()
        .trim()
        .toLowerCase()
        .email('Invalid email format')
        .max(255, 'Email is too long'),
    password: z.string()
        .refine(val => val.trim().length > 0, {
            message: 'Password cannot be empty or spaces only'
        })
        .min(8, 'Password must be at least 8 characters')
        .max(72, 'Password is too long')
        .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
        .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
        .regex(/\d/, 'Password must contain at least one number')
});

export const validateRegisterInput = (email: unknown, password: unknown) => {
    // safeParse giúp bắt lỗi mà không làm crash server
    const result = registerSchema.safeParse({ email, password });

    if (!result.success) {
        // Trình bày lỗi một cách dễ hiểu
        const firstError = result.error.issues[0];
        return {    
            isValid: false,
            message: firstError.message,
            errors: result.error.issues.map((err) => err.message) // Danh sách toàn bộ lỗi
        };
    }

    return {
        isValid: true,
        message: '',
        sanitizedData: result.data // Dữ liệu đã được trim() và gán kiểu đúng
    };
};
