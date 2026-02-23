import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import studentRoutes from './routes/studentRoutes.js';
import errorMiddleware from './middleware/errorMiddleware.js';
import sequelize from './config/database.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);
app.use(errorMiddleware);

// Sync database
export const initializeDatabase = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connection established');
    await sequelize.sync({ alter: true });
    console.log('Database models synced');
  } catch (error) {
    console.error('Database connection failed:', error);
    process.exit(1);
  }
};

export default app;