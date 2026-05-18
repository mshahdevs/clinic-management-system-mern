import express from 'express';
import {
  createAppointment,
  deleteAppointment,
  getDoctorAppointments,
  getMyAppointments,
  updateAppointmentStatus,
} from '../controller/appointmentController.js';
import { protect } from '../middleware/authMiddleware.js';
import { patient, doctor } from '../middleware/roleMiddleware.js';

const router = express.Router();
router.post('/', protect, patient, createAppointment);
router.get('/my', protect, patient, getMyAppointments);
router.get('/doctor', protect, doctor, getDoctorAppointments);
router.put('/:id/status', protect, doctor, updateAppointmentStatus);
router.delete('/:id', protect, patient, deleteAppointment);
export default router;
