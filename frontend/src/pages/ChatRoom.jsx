import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import axios from 'axios'

const ChatRoom = () => {
  // State variables
  const [messages, setMessages] = useState([]) // All chat messages
  const [newMessage, setNewMessage] = useState('') // Current input
  const [loading, setLoading] = useState(false) // AI is thinking
  const [chatId, setChatId] = useState(null) // Current chat session ID
  
  // Hooks
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const messagesEndRef = useRef(null) // For auto-scroll

  // On component load, get chat session
  useEffect(() => {
    fetchChatSession()
  }, [])

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Scroll to bottom of chat
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  // Get or create chat session
  const fetchChatSession = async () => {
    try {
      const response = await axios.get('/api/chat/session')
      setChatId(response.data._id)
      setMessages(response.data.messages)
    } catch (error) {
      console.error('Error fetching chat:', error)
    }
  }

  // Send message to AI
  const handleSendMessage = async (e) => {
    e.preventDefault() // Prevent page reload
    
    // Don't send empty messages
    if (!newMessage.trim() || loading) return

    const userMsg = newMessage
    setNewMessage('') // Clear input immediately
    setLoading(true) // Show "typing..." indicator

    // Add user message to chat immediately
    const tempUserMsg = {
      role: 'user',
      content: userMsg,
      timestamp: new Date()
    }
    setMessages(prev => [...prev, tempUserMsg])

    try {
      // Send message to backend and get AI response
      const response = await axios.post('/api/chat/message', {
        message: userMsg
      })

      // Replace temp message with actual messages from server
      setMessages(prev => {
        const withoutTemp = prev.slice(0, -1) // Remove temp message
        return [...withoutTemp, response.data.userMessage, response.data.botMessage]
      })
    } catch (error) {
      console.error('Error sending message:', error)
      
      // Show error message
      setMessages(prev => [...prev, {
        role: 'bot',
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date()
      }])
    } finally {
      setLoading(false) // Hide "typing..." indicator
    }
  }

  // Start new chat session
  const handleNewChat = async () => {
    try {
      await axios.post('/api/chat/end-session')
      await fetchChatSession() // Get new session
    } catch (error) {
      console.error('Error starting new chat:', error)
    }
  }

  // Logout user
  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="container">
      <div className="chat-room">
        {/* Header */}
        <div className="chat-header">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
            <div>
              <h2 style={{ margin: 0 }}>🏥 AI Health Assistant</h2>
              <p style={{ margin: '5px 0 0 0', color: '#666', fontSize: '14px' }}>
                Welcome, {user?.name}
              </p>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              {/* New Chat button */}
              <button 
                onClick={handleNewChat}
                style={{ 
                  padding: '8px 16px', 
                  background: '#667eea', 
                  color: 'white', 
                  border: 'none', 
                  borderRadius: '6px', 
                  cursor: 'pointer',
                  fontWeight: '600'
                }}
              >
                New Chat
              </button>
              
              {/* Logout button */}
              <button 
                onClick={handleLogout}
                className="btn-secondary"
                style={{ padding: '8px 16px' }}
              >
                Logout
              </button>
            </div>
          </div>
        </div>

        {/* Messages area */}
        <div className="chat-messages">
          {messages.map((message, index) => (
            <div 
              key={index} 
              className={message.role === 'user' ? 'message sent' : 'message received'}
              style={{ whiteSpace: 'pre-line' }}
            >
              {/* Sender name */}
              <div className="message-sender">
                {message.role === 'user' ? 'You' : '🤖 AI Assistant'}
              </div>
              
              {/* Message content */}
              <div>{message.content}</div>
              
              {/* Timestamp */}
              <div className="message-time">
                {new Date(message.timestamp).toLocaleTimeString()}
              </div>
            </div>
          ))}
          
          {/* Show "typing..." when AI is thinking */}
          {loading && (
            <div className="message received">
              <div className="message-sender">🤖 AI Assistant</div>
              <div>Typing...</div>
            </div>
          )}
          
          {/* Auto-scroll anchor */}
          <div ref={messagesEndRef} />
        </div>

        {/* Input area */}
        <form onSubmit={handleSendMessage} className="chat-input">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Describe your symptoms or ask a health question..."
            disabled={loading}
          />
          <button type="submit" disabled={loading || !newMessage.trim()}>
            {loading ? 'Sending...' : 'Send'}
          </button>
        </form>

        {/* Disclaimer */}
        <div style={{ 
          padding: '10px', 
          textAlign: 'center', 
          fontSize: '12px', 
          color: '#999',
          borderTop: '1px solid #f0f0f0'
        }}>
          ⚠️ This AI provides general health information only. For medical emergencies, call 911 or visit a doctor.
        </div>
      </div>
    </div>
  )
}

export default ChatRoom