# Project Structure

```
health-consultation-chatbot/
│
├── backend/                      # Backend server
│   ├── middleware/
│   │   └── auth.js              # JWT authentication middleware
│   ├── models/
│   │   ├── User.js              # User model (patients)
│   │   └── Chat.js              # Chat session model
│   ├── routes/
│   │   ├── auth.js              # Login/Register routes
│   │   └── chat.js              # Chat + OpenAI integration
│   ├── .env                     # Environment variables (API keys)
│   ├── server.js                # Express server
│   ├── reset-database.js        # Database reset utility
│   └── package.json
│
├── frontend/                     # React frontend
│   ├── src/
│   │   ├── context/
│   │   │   └── AuthContext.jsx  # Authentication context
│   │   ├── pages/
│   │   │   ├── Login.jsx        # Login page
│   │   │   ├── Register.jsx     # Registration page
│   │   │   └── ChatRoom.jsx     # Main chat interface
│   │   ├── App.jsx              # Main app component
│   │   ├── main.jsx             # Entry point
│   │   └── index.css            # Global styles
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── .gitignore
├── package.json                  # Root package (for running both)
└── README.md                     # Documentation
```

## Essential Files Only

All documentation files removed. Only functional code remains.

## Key Components

**Backend:**
- Authentication (JWT)
- OpenAI integration
- MongoDB models
- API routes

**Frontend:**
- React pages
- Auth context
- Chat interface
- Styling

**Utilities:**
- Database reset script
- Environment configuration