
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/database';

import authRoutes from './routes/authRoutes';
import assessmentRoutes from './routes/assessmentRoutes';
import roadmapRoutes from './routes/roadmapRoutes';
import adminRoutes from './routes/adminRoutes';

dotenv.config();

const app = express();

const allowedOrigins = [
  ['http:', '/', '/', 'localhost:5173'].join(''),
  ['https:', '/', '/', 'career-saathi-ai-rho.vercel.app'].join(''),
];

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
}));

app.use(express.json());

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/assessments', assessmentRoutes);
app.use('/api/roadmap', roadmapRoutes);
app.use('/api/admin', adminRoutes);

app.get('/', (_req, res) => {
  res.json({
    message: 'Welcome to CareerSaathi AI API!',
    status: 'Running successfully',
  });
});

const PORT = process.env.PORT || 5001;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`CareerSaathi AI server running on port ${PORT}`);
  });
};

startServer();
