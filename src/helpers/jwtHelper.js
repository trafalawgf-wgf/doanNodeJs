const jwt = require('jsonwebtoken');

const SECRET = 'my_simple_secret_key_123';

const generateToken = (userId) => {
  return jwt.sign({ userId: userId.toString() }, SECRET, { expiresIn: '7d' });
};

const verifyToken = (token) => {
  try {
    return jwt.verify(token, SECRET);
  } catch (error) {
    console.log('JWT Error:', error.message);
    return null;
  }
};

module.exports = { generateToken, verifyToken };