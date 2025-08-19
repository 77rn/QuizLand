import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

import authRoutes from './src/routes/auth.js';
import examRoutes from './src/routes/exam.js';

dotenv.config();
const app = express();

app.use(cors({ origin: process.env.FRONTEND_ORIGIN || 'http://localhost:5173', credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.get('/', (_req, res) => res.json({ ok: true, service: 'LeadMasters Exam API v2' }));
app.use('/api/auth', authRoutes);
app.use('/api/exam', examRoutes);

const start = async () => {
  try{
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');
    const port = process.env.PORT || 4000;
    app.listen(port, () => console.log(`API running on http://localhost:${port}`));
  }catch(e){
    console.error('Failed to start API:', e);
    process.exit(1);
  }
};
start();
