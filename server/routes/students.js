import express from 'express';
import {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
  getStatsOverview,
  resetSeedData,
} from '../controllers/studentController.js';

const router = express.Router();

// Stats overview
router.get('/stats/overview', getStatsOverview);

// Reset seed data
router.post('/bulk-seed', resetSeedData);

// CRUD routes
router.get('/', getAllStudents);
router.get('/:id', getStudentById);
router.post('/', createStudent);
router.put('/:id', updateStudent);
router.delete('/:id', deleteStudent);

export default router;
