import express from 'express';
import {
  getPatientDashboard,
  getPatientProfile,
  updatePatientProfile,
} from '../controller/patientController.js';
import { protect } from '../middleware/authMiddleware.js';
import { patient } from '../middleware/roleMiddleware.js';

const router = express.Router();
router.get('/profile', protect, patient, getPatientProfile);
router.put('/profile', protect, patient, updatePatientProfile);
router.get('/dashboard', protect, patient, getPatientDashboard);
export default router;
