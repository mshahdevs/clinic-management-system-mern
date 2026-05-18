import express from 'express';
import {
  getAllDoctors,
  getDoctorProfile,
  getSingleDoctor,
  updateDoctorProfile,
} from '../controller/doctorController.js';
import { protect } from '../middleware/authMiddleware.js';
import { doctor } from '../middleware/roleMiddleware.js';

const router = express.Router();
router.get('/', protect, doctor, getAllDoctors);
router.get('/:id', protect, doctor, getSingleDoctor);
router.get('/profile/me', protect, doctor, getDoctorProfile);
router.put('/profile/me', protect, doctor, updateDoctorProfile);
export default router;
