export const admin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Admin only',
    });
  }
};

export const receptionist = (req, res, next) => {
  if (req.user && req.user.role === 'receptionist') {
    next();
  } else {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Receptionist only',
    });
  }
};
export const patient = (req, res, next) => {
  if (req.user && req.user.role === 'patient') {
    next();
  } else {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Patient only',
    });
  }
};

export const doctor = (req, res, next) => {
  if (req.user && req.user.role === 'doctor') {
    next();
  } else {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Doctor only',
    });
  }
};
