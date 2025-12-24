import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import axios from 'axios'

const ChatRoom = () => {
  const [messages, setMessages] = useState([])
  const [newMessage, setNewMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [chatId, setChatId] = useState(null)
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const messagesEndRef = useRef(null)

  useEffect(() => {
    fetchChatSession()
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const fetchChatSession = async () => {
    try {
      const response = await axios.get('/api/chat/session')
      setChatId(response.data._id)
      setMessages(response.data.messages)
    } catch (error) {
      console.error('Error fetching chat:', error)
    }
  }

  const handleSendMessage = async (e) => {
    e.preventDefault()
    if (!newMessage.trim() || loading) return

    const userMsg = newMessage
    setNewMessage('')
    setLoading(true)

    // Add user message immediately
    const tempUserMsg = {
      role: 'user',
      content: userMsg,
      timestamp: new Date()
    }
    setMessages(prev => [...prev, tempUserMsg])

    try {
      const response = await axios.post('/api/chat/message', {
        message: userMsg
      })

      // Replace temp message with actual messages from server
      setMessages(prev => {
        const withoutTemp = prev.slice(0, -1)
        return [...withoutTemp, response.data.userMessage, response.data.botMessage]
      })
    } catch (error) {
      console.error('Error sending message:', error)
      setMessages(prev => [...prev, {
        role: 'bot',
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date()
      }])
    } finally {
      setLoading(false)
    }
  }

  const handleNewChat = async () => {
    try {
      // Clear current messages
      setMessages([])
      // Fetch new session
      await fetchChatSession()
    } catch (error) {
      console.error('Error starting new chat:', error)
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="container">
      <div className="chat-room">
        <div className="chat-header">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
            <div>
              <h2 style={{ margin: 0 }}>🏥 AI Health Assistant</h2>
              <p style={{ margin: '5px 0 0 0', color: '#666', fontSize: '14px' }}>
                Welcome, {user?.name}
              </p>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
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

        <div className="chat-messages">
          {messages.map((message, index) => (
            <div 
              key={index} 
              className={message.role === 'user' ? 'message sent' : 'message received'}
              style={{
                whiteSpace: 'pre-line'
              }}
            >
              <div className="message-sender">
                {message.role === 'user' ? 'You' : '🤖 AI Assistant'}
              </div>
              <div>{message.content}</div>
              <div className="message-time">
                {new Date(message.timestamp).toLocaleTimeString()}
              </div>
            </div>
          ))}
          {loading && (
            <div className="message received">
              <div className="message-sender">🤖 AI Assistant</div>
              <div>Typing...</div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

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

        <div style={{ 
          padding: '10px', 
          textAlign: 'center', 
          fontSize: '12px', 
          color: '#999',
          borderTop: '1px solid #f0f0f0'
        }}>
          ⚠️ This AI provides general health information only. For medical emergencies, call 911 or visit a doctor.
          <br />
          💡 Each login starts a fresh conversation. Previous chats are not saved.
        </div>
      </div>
    </div>
  )
}

export default ChatRoom