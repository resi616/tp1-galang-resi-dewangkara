import dotenv from 'dotenv';
import cors from 'cors';
import morgan from 'morgan';
import express from 'express';
import productRoutes from './routes/productRoutes.js';
import connectDB from './config/dbConnection.js';
import userRoutes from './routes/userRoutes.js';
dotenv.config();

connectDB();

const app = express();
const PORT = process.env.PORT;

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use('/api/users', userRoutes);
app.get('/', (req, res) => {
  res.json({ message: 'API is running' });
});

app.use('/api/products', productRoutes);

app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});
