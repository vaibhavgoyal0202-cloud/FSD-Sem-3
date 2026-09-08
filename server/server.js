import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import studentRoutes from './routes/students.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(express.json());
app.use(morgan('dev'));

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Student Dashboard API is healthy and operational' });
});

// API Routes
app.use('/api/students', studentRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route not found: ${req.originalUrl}` });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ success: false, message: 'Internal server error', error: err.message });
});

// Start server
app.listen(PORT, () => {
  console.log(`===========================================`);
  console.log(`🚀 Student Dashboard Server running on http://localhost:${PORT}`);
  console.log(`📡 REST API endpoint: http://localhost:${PORT}/api/students`);
  console.log(`📊 Stats endpoint:    http://localhost:${PORT}/api/students/stats/overview`);
  console.log(`===========================================`);
});
