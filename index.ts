import 'dotenv/config';
import express from 'express';
import connectDB from './config/db.js';
import { errorHandler } from './middleware/errorMiddleware.js';
import userRoutes from './routes/userRoute.js';
import productRoutes from './routes/productRoute.js';

const app = express();

// Connect to Database
connectDB();

app.use(express.json());

// Routes
app.use('/api/auth', userRoutes);
app.use('/api/products', productRoutes);

// Global Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
