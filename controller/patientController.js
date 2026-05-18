import User from '../models/userModel.js';

export const getPatientProfile = async (req, res) => {
  try {
    const patient = await User.findById(req.user._id).select('-password');

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: 'Patient not found',
        data: {},
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Patient profile retrieved successfully',
      data: { patient },
    });
  } catch (error) {
    console.error('getPatientProfile error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error while retrieving patient profile',
      data: { error: error.message },
    });
  }
};

export const updatePatientProfile = async (req, res) => {
  try {
    const { fullName, phone, gender, age, address } = req.body;

    const patient = await User.findById(req.user._id);

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: 'Patient not found',
        data: {},
      });
    }

    patient.fullName = fullName || patient.fullName;
    patient.phone = phone || patient.phone;
    patient.gender = gender || patient.gender;
    patient.age = age || patient.age;
    patient.address = address || patient.address;

    const updatedPatient = await patient.save();

    return res.status(200).json({
      success: true,
      message: 'Patient profile updated successfully',
      data: {
        user: {
          id: updatedPatient._id,
          fullName: updatedPatient.fullName,
          email: updatedPatient.email,
          phone: updatedPatient.phone,
          role: updatedPatient.role,
          gender: updatedPatient.gender,
          age: updatedPatient.age,
          address: updatedPatient.address,
          isActive: updatedPatient.isActive,
          updatedAt: updatedPatient.updatedAt,
        },
      },
    });
  } catch (error) {
    console.error('updatePatientProfile error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to update patient profile',
      data: { error: error.message },
    });
  }
};

export const getPatientDashboard = async (req, res) => {
  try {
    const patient = req.user;

    return res.status(200).json({
      success: true,
      message: 'Patient dashboard fetched successfully',
      data: {
        summary: {
          id: patient._id,
          fullName: patient.fullName,
          email: patient.email,
          phone: patient.phone,
          role: patient.role,
          gender: patient.gender,
          age: patient.age,
          address: patient.address,
          isActive: patient.isActive,
        },

        stats: {
          totalAppointments: 0,
          upcomingAppointments: 0,
          completedAppointments: 0,
          totalPrescriptions: 0,
        },
      },
    });
  } catch (error) {
    console.error('getPatientDashboard error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch patient dashboard',
      data: { error: error.message },
    });
  }
};
