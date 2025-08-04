const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

// Import the eco-friendly knowledge base
const EcoBot = require('./src/ecoBot');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Initialize the eco bot
const ecoBot = new EcoBot();

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'Eco-Friendly Chatbot is running!', timestamp: new Date().toISOString() });
});

// REST API endpoint for chat
app.post('/api/chat', async (req, res) => {
  try {
    const { message, sessionId } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const response = await ecoBot.processMessage(message, sessionId || uuidv4());
    
    res.json({
      response: response.text,
      suggestions: response.suggestions,
      ecoTip: response.ecoTip,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error processing message:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Socket.IO for real-time chat
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);
  
  // Send welcome message
  socket.emit('bot-message', {
    text: "🌱 Hello! I'm GIA for your assistant. I'm here to help you make sustainable choices and answer questions about environmental topics. How can I help you today?",
    timestamp: new Date().toISOString(),
    suggestions: [
      "How can I reduce my carbon footprint?",
      "What are eco-friendly alternatives to plastic bags?",
      "Tell me about renewable energy options",
      "How to start composting at home?"
    ]
  });

  socket.on('user-message', async (data) => {
    try {
      const { message, sessionId } = data;
      const response = await ecoBot.processMessage(message, sessionId || socket.id);
      
      socket.emit('bot-message', {
        text: response.text,
        suggestions: response.suggestions,
        ecoTip: response.ecoTip,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error('Error processing socket message:', error);
      socket.emit('bot-message', {
        text: "I'm sorry, I encountered an error. Please try again.",
        timestamp: new Date().toISOString()
      });
    }
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

server.listen(PORT, () => {
  console.log(`🌱 Eco-Friendly Chatbot server running on port ${PORT}`);
  console.log(`Open http://localhost:${PORT} to start chatting!`);
});