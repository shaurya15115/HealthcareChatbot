const express = require('express');
const Chat = require('../models/Chat');
const auth = require('../middleware/auth');
const OpenAI = require('openai');
const router = express.Router();

// Initialize OpenAI with API key
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// GET CHAT SESSION - Get or create new chat session
router.get('/session', auth, async (req, res) => {
  try {
    // End any previous active sessions
    await Chat.updateMany(
      { user: req.userId, isActive: true },
      { isActive: false }
    );

    // Create new chat session with welcome message
    const chat = new Chat({
      user: req.userId,
      messages: [{
        role: 'bot',
        content: 'Hello! I\'m your AI health assistant powered by OpenAI. I can help you with health concerns, symptoms, and general medical questions. How can I assist you today?'
      }]
    });
    
    await chat.save();
    await chat.populate('user', 'name email profile');

    res.json(chat);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// SEND MESSAGE - Send message and get AI response
router.post('/message', auth, async (req, res) => {
  try {
    const { message } = req.body;

    // Find active chat session
    let chat = await Chat.findOne({ user: req.userId, isActive: true });

    if (!chat) {
      return res.status(404).json({ message: 'Chat session not found' });
    }

    // Add user's message to chat
    chat.messages.push({
      role: 'user',
      content: message,
      timestamp: new Date()
    });

    // Prepare conversation history for OpenAI
    const conversationHistory = chat.messages.map(msg => ({
      role: msg.role === 'bot' ? 'assistant' : 'user',
      content: msg.content
    }));

    // Get AI response from OpenAI
    const aiResponse = await getAIResponse(conversationHistory);
    
    // Add AI's response to chat
    chat.messages.push({
      role: 'bot',
      content: aiResponse,
      timestamp: new Date()
    });

    // Save chat to database
    await chat.save();

    // Send both messages back to frontend
    res.json({
      userMessage: chat.messages[chat.messages.length - 2],
      botMessage: chat.messages[chat.messages.length - 1]
    });
  } catch (error) {
    console.error('Error in chat:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// END SESSION - End current chat session (for "New Chat" button)
router.post('/end-session', auth, async (req, res) => {
  try {
    // Mark current session as inactive
    await Chat.updateOne(
      { user: req.userId, isActive: true },
      { isActive: false }
    );

    res.json({ message: 'Chat session ended' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// FUNCTION: Get AI Response from OpenAI
async function getAIResponse(conversationHistory) {
  try {
    // System prompt - tells AI how to behave
    const systemPrompt = {
      role: 'system',
      content: `You are a helpful and empathetic AI health assistant. Your role is to:

1. Provide general health information and guidance
2. Help users understand their symptoms
3. Offer home remedies and self-care tips
4. Recognize when professional medical attention is needed
5. Be supportive and reassuring

IMPORTANT GUIDELINES:
- Always be clear that you're providing general information, not medical diagnosis
- For serious symptoms, advise seeking immediate medical attention
- Be empathetic and understanding
- Keep responses concise but informative
- Use bullet points for clarity when listing recommendations
- Never prescribe medications
- Encourage users to consult healthcare professionals for proper diagnosis

EMERGENCY SITUATIONS:
If the user mentions any of these, immediately advise calling emergency services:
- Chest pain or pressure
- Difficulty breathing
- Severe bleeding
- Loss of consciousness
- Severe allergic reactions
- Stroke symptoms (face drooping, arm weakness, speech difficulty)
- Severe head injury

Format your responses in a friendly, easy-to-read manner.`
    };

    // Call OpenAI API
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [systemPrompt, ...conversationHistory],
      temperature: 0.7, // Controls creativity (0-1)
      max_tokens: 500 // Maximum response length
    });

    // Return AI's response
    return completion.choices[0].message.content;
    
  } catch (error) {
    console.error('OpenAI API Error:', error);
    
    // Fallback response if OpenAI fails
    return 'I apologize, but I\'m having trouble processing your request right now. Please try again in a moment. If you\'re experiencing a medical emergency, please call 911 or visit your nearest emergency room immediately.';
  }
}

module.exports = router;