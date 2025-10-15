const authorize = (allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
    }
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Insufficient permissions.',
        requiredRole: allowedRoles,
        userRole: req.user.role
      });
    }

    next();
  };
};

const isProfessor = authorize(['professor']);


const isStudent = authorize(['student']);

const isAuthenticated = authorize(['student', 'professor']);

module.exports = {
  authorize,
  isProfessor,
  isStudent,
  isAuthenticated
};