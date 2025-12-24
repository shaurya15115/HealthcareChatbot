const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Define User Schema (structure of user data)
const userSchema = new mongoose.Schema({
  // Basic user information
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  // Optional profile information
  profile: {
    age: Number,
    gender: String,
    phone: String,
    medicalHistory: [String]
  }
}, {
  timestamps: true // Automatically add createdAt and updatedAt
});

// Before saving user, encrypt the password
userSchema.pre('save', async function(next) {
  // Only hash password if it's new or modified
  if (!this.isModified('password')) return next();
  
  // Encrypt password
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Method to check if password is correct during login
userSchema.methods.comparePassword = async function(password) {
  return await bcrypt.compare(password, this.password);
};

// Export User model
module.exports = mongoose.model('User', userSchema);