const jwt = require('jsonwebtoken');

// Middleware to check if user is logged in
module.exports = (req, res, next) => {
  // Get token from request header
  const token = req.header('Authorization')?.replace('Bearer ', '');

  // If no token, user is not logged in
  if (!token) {
    return res.status(401).json({ message: 'Please login first' });
  }

  try {
    // Verify token is valid
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Add user ID to request so routes can use it
    req.userId = decoded.userId;
    
    // Continue to next function
    next();
  } catch (error) {
    // Token is invalid or expired
    res.status(401).json({ message: 'Invalid token, please login again' });
  }
};