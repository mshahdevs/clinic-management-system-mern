import Appointment from '../models/Appointment.js';
import User from '../models/userModel.js';

export const createAppointment = async (req, res) => {
  try {
    const { doctorId, appointmentDate, appointmentTime, reason } = req.body;

    // Required fields validation
    if (!doctorId || !appointmentDate || !appointmentTime) {
      return res.status(400).json({
        success: false,
        message: 'doctorId, appointmentDate and appointmentTime are required',
        data: {},
      });
    }

    // Check doctor exists
    const doctor = await User.findOne({
      _id: doctorId,
      role: 'doctor',
      isActive: true,
    });

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found',
        data: {},
      });
    }

    // Create appointment
    const appointment = await Appointment.create({
      patientId: req.user._id,
      doctorId,
      appointmentDate,
      appointmentTime,
      reason,
      status: 'pending',
    });

    return res.status(201).json({
      success: true,
      message: 'Appointment booked successfully',
      data: appointment,
    });
  } catch (error) {
    console.error('createAppointment error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to create appointment',
      data: {
        error: error.message,
      },
    });
  }
};

export const getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({
      patientId: req.user._id,
    })
      .populate(
        'doctorId',
        'fullName email phone specialization qualification consultationFee',
      )
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: 'My appointments fetched successfully',
      totalAppointments: appointments.length,
      data: appointments,
    });
  } catch (error) {
    console.error('getMyAppointments error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to fetch appointments',
      data: {
        error: error.message,
      },
    });
  }
};

export const getDoctorAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({
      doctorId: req.user._id,
    })
      .populate('patientId', 'fullName email phone gender age address')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: 'Doctor appointments fetched successfully',
      totalAppointments: appointments.length,
      data: appointments,
    });
  } catch (error) {
    console.error('getDoctorAppointments error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to fetch doctor appointments',
      data: {
        error: error.message,
      },
    });
  }
};

export const updateAppointmentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ['confirmed', 'completed', 'cancelled'];

    if (!status) {
      return res.status(400).json({
        success: false,
        message: 'Status is required',
        data: {},
      });
    }

    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Status must be one of: ${validStatuses.join(', ')}`,
        data: {},
      });
    }

    const appointment = await Appointment.findById(id);

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found',
        data: {},
      });
    }

    if (appointment.doctorId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to update this appointment',
        data: {},
      });
    }

    appointment.status = status;

    const updatedAppointment = await appointment.save();

    return res.status(200).json({
      success: true,
      message: 'Appointment status updated successfully',
      data: updatedAppointment,
    });
  } catch (error) {
    console.error('updateAppointmentStatus error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to update appointment status',
      data: {
        error: error.message,
      },
    });
  }
};

export const deleteAppointment = async (req, res) => {
  try {
    const { id } = req.params;

    const appointment = await Appointment.findById(id);

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found',
        data: {},
      });
    }

    if (appointment.patientId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to delete this appointment',
        data: {},
      });
    }

    if (appointment.status === 'completed') {
      return res.status(400).json({
        success: false,
        message: 'Completed appointment cannot be deleted',
        data: {},
      });
    }

    await appointment.deleteOne();

    return res.status(200).json({
      success: true,
      message: 'Appointment deleted successfully',
      data: {},
    });
  } catch (error) {
    console.error('deleteAppointment error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to delete appointment',
      data: {
        error: error.message,
      },
    });
  }
};
