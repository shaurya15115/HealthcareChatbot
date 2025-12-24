const mongoose = require('mongoose');

// Define Message Schema (structure of each message)
const messageSchema = new mongoose.Schema({
  role: {
    type: String,
    enum: ['user', 'bot'], // Can only be 'user' or 'bot'
    required: true
  },
  content: {
    type: String, // The actual message text
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now // Automatically set current time
  }
});

// Define Chat Schema (structure of chat session)
const chatSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId, // Link to User
    ref: 'User',
    required: true
  },
  messages: [messageSchema], // Array of messages
  isActive: {
    type: Boolean,
    default: true // Is this chat session active?
  }
}, {
  timestamps: true // Automatically add createdAt and updatedAt
});

// Export Chat model
module.exports = mongoose.model('Chat', chatSchema);