import User from '../models/userModel.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { Request, Response } from 'express';
import { validateRegisterInput } from '../utils/authValidation.js';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { ApiError } from '../utils/ApiError.js';


export const registerUser = asyncHandler(async (req: Request, res: Response) => {
    const { email, password } = req.body;

    const validation = validateRegisterInput(email, password);
    if (!validation.isValid) {
        throw new ApiError(400, validation.message);
    }

    const { email: cleanEmail, password: cleanPassword } = validation.sanitizedData!;

    const userExists = await User.findOne({ email: cleanEmail });
    if (userExists) {
        throw new ApiError(409, 'User already exists');
    }

    const hashedPassword = await bcrypt.hash(cleanPassword, 10);

    const user = await User.create({
        email: cleanEmail,
        password: hashedPassword
    });

    if (user) {
        res.status(201).json({
            message: 'User registered successfully'
        });
    }
});


export const loginUser = asyncHandler(async (req: Request, res: Response) => {
    const { email, password } = req.body;

    if (!email || !password) {
        throw new ApiError(400, 'Email and password are required');
    }

    const normalizedEmail = email.trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail });

    if (!user || !(await bcrypt.compare(password, user.password))) {
        throw new ApiError(401, 'Invalid email or password');
    }

    const token = jwt.sign(
        { id: user._id, role: user.role },
        process.env.JWT_SECRET!,
        { expiresIn: '1h' }
    );

    res.status(200).json({
        email: user.email,
        role: user.role,
        token
    });
});
