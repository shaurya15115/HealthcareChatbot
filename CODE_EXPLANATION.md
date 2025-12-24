# Code Explanation - Simple Guide

This document explains what each file does in simple terms.

## 📁 Backend Files

### `backend/server.js`
**What it does:** Starts the server and connects to database
- Loads environment variables (.env file)
- Connects to MongoDB
- Sets up API routes
- Starts server on port 5000

### `backend/models/User.js`
**What it does:** Defines how user data is stored
- Stores: name, email, password, profile info
- Automatically encrypts passwords
- Has method to check if password is correct

### `backend/models/Chat.js`
**What it does:** Defines how chat data is stored
- Stores: user ID, messages array, active status
- Each message has: role (user/bot), content, timestamp

### `backend/middleware/auth.js`
**What it does:** Checks if user is logged in
- Gets token from request
- Verifies token is valid
- Adds user ID to request
- Used to protect routes

### `backend/routes/auth.js`
**What it does:** Handles login and registration
- **POST /api/auth/register** - Creates new user account
- **POST /api/auth/login** - Logs in existing user
- Returns JWT token for authentication

### `backend/routes/chat.js`
**What it does:** Handles chat and OpenAI integration
- **GET /api/chat/session** - Gets or creates chat session
- **POST /api/chat/message** - Sends message to OpenAI and gets response
- **POST /api/chat/end-session** - Ends current chat (for "New Chat")
- Contains `getAIResponse()` function that calls OpenAI API

---

## 📁 Frontend Files

### `frontend/src/main.jsx`
**What it does:** Entry point of React app
- Renders the App component
- Mounts it to the DOM

### `frontend/src/App.jsx`
**What it does:** Main app component with routing
- Sets up routes: /login, /register, /chat
- Wraps app with AuthProvider
- Protects /chat route (requires login)

### `frontend/src/context/AuthContext.jsx`
**What it does:** Manages user authentication state
- Stores current user
- Provides login() function
- Provides register() function
- Provides logout() function
- Saves token to localStorage

### `frontend/src/pages/Login.jsx`
**What it does:** Login page
- Form with email and password
- Calls login() function
- Redirects to /chat on success
- Shows error if login fails

### `frontend/src/pages/Register.jsx`
**What it does:** Registration page
- Form with name, email, password, profile info
- Calls register() function
- Redirects to /chat on success
- Shows error if registration fails

### `frontend/src/pages/ChatRoom.jsx`
**What it does:** Main chat interface
- Displays all messages
- Input box to send messages
- Calls OpenAI API through backend
- Shows "typing..." while AI thinks
- Has "New Chat" and "Logout" buttons

### `frontend/src/index.css`
**What it does:** All styling for the app
- Styles for forms, buttons, chat messages
- Purple gradient theme
- Responsive design

---

## 🔄 How It All Works Together

### 1. User Registration Flow
```
User fills form → Register.jsx → POST /api/auth/register → 
Creates user in MongoDB → Returns token → Saves to localStorage → 
Redirects to /chat
```

### 2. User Login Flow
```
User enters credentials → Login.jsx → POST /api/auth/login → 
Checks password → Returns token → Saves to localStorage → 
Redirects to /chat
```

### 3. Chat Flow
```
User opens /chat → ChatRoom.jsx → GET /api/chat/session → 
Creates new chat in MongoDB → Shows welcome message

User types message → POST /api/chat/message → 
Saves user message → Calls OpenAI API → 
Gets AI response → Saves bot message → 
Returns both messages → Displays in chat
```

### 4. Authentication Flow
```
Every API request → auth middleware → 
Checks token → Verifies with JWT_SECRET → 
Adds userId to request → Continues to route
```

---

## 🔑 Key Concepts

### JWT Token
- Created when user logs in
- Stored in localStorage
- Sent with every API request
- Used to identify user

### MongoDB Collections
- **users** - Stores all user accounts
- **chats** - Stores all chat sessions and messages

### OpenAI Integration
- Uses GPT-3.5-turbo model
- Sends conversation history
- Gets intelligent response
- System prompt tells AI how to behave

### React State
- `useState` - Stores component data
- `useEffect` - Runs code on component load
- `useContext` - Shares data across components

---

## 📝 Important Variables

### Environment Variables (.env)
- `PORT` - Server port (5000)
- `MONGODB_URI` - Database connection
- `JWT_SECRET` - Secret key for tokens
- `OPENAI_API_KEY` - OpenAI API key

### localStorage
- `token` - JWT authentication token
- `user` - User data (name, email, profile)

---

## 🎯 Main Functions

### Backend
- `register()` - Creates new user
- `login()` - Authenticates user
- `getAIResponse()` - Calls OpenAI API
- `auth()` - Verifies JWT token

### Frontend
- `login()` - Logs in user
- `register()` - Registers user
- `logout()` - Logs out user
- `handleSendMessage()` - Sends message to AI
- `fetchChatSession()` - Gets chat session

---

## 🔒 Security Features

1. **Password Encryption** - bcrypt hashes passwords
2. **JWT Tokens** - Secure authentication
3. **Protected Routes** - auth middleware checks login
4. **API Key Hidden** - .env file not uploaded to GitHub
5. **Input Validation** - express-validator checks data

---

## 💡 Tips for Understanding

1. **Start with server.js** - See how everything connects
2. **Follow the flow** - User action → Frontend → Backend → Database
3. **Read comments** - Each file has detailed comments
4. **Test features** - Try login, chat, logout to see how it works
5. **Check console** - Backend logs show what's happening

---

This is a complete, production-ready application with:
- ✅ User authentication
- ✅ Real AI integration
- ✅ Database persistence
- ✅ Clean, commented code
- ✅ Security best practices