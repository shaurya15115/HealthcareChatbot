# AI Health Consultation Chatbot

A real AI-powered health chatbot using OpenAI's GPT-3.5-turbo that provides intelligent health guidance.

## Features

- 🤖 Real OpenAI GPT-3.5-turbo integration
- 💬 Context-aware conversations
- 🔐 Secure JWT authentication
- 💾 MongoDB data persistence
- ⚡ Instant AI responses
- 🚨 Emergency detection

## Tech Stack

**Frontend:** React 18, Vite, React Router, Axios  
**Backend:** Node.js, Express, MongoDB, OpenAI API, JWT, Bcrypt

## Installation

### Prerequisites
- Node.js (v16+)
- MongoDB (local or Atlas)
- OpenAI API Key

### Setup

1. **Install dependencies:**
```bash
# Backend
cd backend
npm install

# Frontend
cd frontend
npm install
```

2. **Configure environment:**

Edit `backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/health-chatbot
JWT_SECRET=your_secure_jwt_secret
OPENAI_API_KEY=your_openai_api_key
```

3. **Run the application:**

```bash
# Backend (terminal 1)
cd backend
npm run dev

# Frontend (terminal 2)
cd frontend
npm run dev
```

## Access

- **Frontend:** http://localhost:5173
- **Backend:** http://localhost:5000

## Usage

1. Register/Login
2. Chat with AI assistant
3. Get intelligent health guidance
4. Click "New Chat" for fresh conversation

## API Endpoints

- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/chat/session` - Get chat session
- `POST /api/chat/message` - Send message to AI
- `POST /api/chat/end-session` - End session

## Database Reset

To clear all data:
```bash
cd backend
npm run reset-db
```

## Important Disclaimer

⚠️ This AI provides general health information only. Not a substitute for professional medical advice. For emergencies, call 911.

## License

MIT License