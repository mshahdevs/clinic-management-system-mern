import User from '../models/userModel.js';

export const getAllDoctors = async (req, res) => {
  try {
    const doctors = await User.find({
      role: 'doctor',
      isActive: true,
    }).select('-password');

    return res.status(200).json({
      success: true,
      message: 'Doctors fetched successfully',
      totalDoctors: doctors.length,
      data: doctors,
    });
  } catch (error) {
    console.error('getAllDoctors error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to fetch doctors',
      data: {
        error: error.message,
      },
    });
  }
};

export const getSingleDoctor = async (req, res) => {
  try {
    const { id } = req.params;

    const doctor = await User.findOne({
      _id: id,
      role: 'doctor',
      isActive: true,
    }).select('-password');

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found',
        data: {},
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Doctor fetched successfully',
      data: doctor,
    });
  } catch (error) {
    console.error('getSingleDoctor error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to fetch doctor',
      data: {
        error: error.message,
      },
    });
  }
};

export const getDoctorProfile = async (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      message: 'Doctor profile fetched successfully',
      data: req.user,
    });
  } catch (error) {
    console.error('getDoctorProfile error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to fetch doctor profile',
      data: {
        error: error.message,
      },
    });
  }
};

export const updateDoctorProfile = async (req, res) => {
  try {
    const {
      fullName,
      phone,
      gender,
      specialization,
      experience,
      qualification,
      consultationFee,
    } = req.body;

    const doctor = await User.findById(req.user._id);

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found',
        data: {},
      });
    }

    doctor.fullName = fullName || doctor.fullName;
    doctor.phone = phone || doctor.phone;
    doctor.gender = gender || doctor.gender;

    doctor.specialization = specialization || doctor.specialization;

    doctor.experience = experience ?? doctor.experience;

    doctor.qualification = qualification || doctor.qualification;

    doctor.consultationFee = consultationFee ?? doctor.consultationFee;

    const updatedDoctor = await doctor.save();

    return res.status(200).json({
      success: true,
      message: 'Doctor profile updated successfully',
      data: {
        user: {
          id: updatedDoctor._id,
          fullName: updatedDoctor.fullName,
          email: updatedDoctor.email,
          phone: updatedDoctor.phone,
          role: updatedDoctor.role,
          gender: updatedDoctor.gender,
          specialization: updatedDoctor.specialization,
          experience: updatedDoctor.experience,
          qualification: updatedDoctor.qualification,
          consultationFee: updatedDoctor.consultationFee,
          updatedAt: updatedDoctor.updatedAt,
        },
      },
    });
  } catch (error) {
    console.error('updateDoctorProfile error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to update doctor profile',
      data: {
        error: error.message,
      },
    });
  }
};
