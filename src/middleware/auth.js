const { verifyToken } = require('../helpers/jwtHelper');
const User = require('../models/User');

const authenticate = async (req, res, next) => {
  const token = req.cookies.token;
  
  // Cho phép tất cả request đi qua, chỉ gán user nếu có token hợp lệ
  if (!token) {
    req.user = null;
    return next();
  }
  
  try {
    const decoded = verifyToken(token);
    if (!decoded) {
      req.user = null;
      return next();
    }
    
    const user = await User.findById(decoded.userId).select('-password');
    req.user = user || null;
    next();
  } catch (error) {
    req.user = null;
    next();
  }
};

const requireAuth = async (req, res, next) => {
  const token = req.cookies.token;
  
  if (!token) {
    return res.redirect('/login');
  }
  
  try {
    const decoded = verifyToken(token);
    if (!decoded) {
      res.clearCookie('token');
      return res.redirect('/login');
    }
    
    const user = await User.findById(decoded.userId).select('-password');
    if (!user) {
      res.clearCookie('token');
      return res.redirect('/login');
    }
    
    req.user = user;
    next();
  } catch (error) {
    res.clearCookie('token');
    return res.redirect('/login');
  }
};

module.exports = { authenticate, requireAuth };