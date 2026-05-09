const User = require('../models/User');
const { registerValidation, loginValidation } = require('../helpers/validation');
const { generateToken } = require('../helpers/jwtHelper');

class AuthService {
  async register(userData) {
    const { error } = registerValidation(userData);
    if (error) {
      throw new Error(error.details[0].message);
    }
    
    const existingUser = await User.findOne({
      $or: [
        { email: userData.email },
        { username: userData.username }
      ]
    });
    
    if (existingUser) {
      throw new Error('User already exists');
    }
    
    const user = new User({
      username: userData.username,
      email: userData.email,
      password: userData.password
    });
    
    await user.save();
    
    const token = generateToken(user._id);
    
    return {
      user: {
        id: user._id,
        username: user.username,
        email: user.email
      },
      token
    };
  }
  
  async login(credentials) {
    const { error } = loginValidation(credentials);
    if (error) {
      throw new Error(error.details[0].message);
    }
    
    const user = await User.findOne({ email: credentials.email });
    if (!user) {
      throw new Error('Invalid credentials');
    }
    
    const isValid = await user.comparePassword(credentials.password);
    if (!isValid) {
      throw new Error('Invalid credentials');
    }
    
    const token = generateToken(user._id);
    
    return {
      user: {
        id: user._id,
        username: user.username,
        email: user.email
      },
      token
    };
  }
  
  async logout() {
    return { message: 'Logged out successfully' };
  }
}

module.exports = new AuthService();
