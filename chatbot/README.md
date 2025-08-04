# 🌱 EcoBot - Eco-Friendly Chatbot

An intelligent AI chatbot ready to answer questions and help you make eco-friendly choices. Built with Node.js, Express, and Socket.IO for real-time interactions.

![EcoBot Interface](https://img.shields.io/badge/EcoBot-Eco--Friendly%20Assistant-green?style=for-the-badge&logo=leaf)

## ✨ Features

- **🌍 Comprehensive Eco Knowledge**: Covers carbon footprint, waste reduction, renewable energy, sustainable transportation, water conservation, and more
- **💬 Real-time Chat**: Powered by Socket.IO for instant responses
- **🎯 Smart Suggestions**: Context-aware suggestions based on conversation topics
- **💡 Eco Tips**: Regular environmental tips to help users adopt sustainable practices
- **📱 Responsive Design**: Beautiful, modern interface that works on all devices
- **🔄 Session Management**: Maintains conversation context and user preferences
- **🚀 RESTful API**: Both Socket.IO and REST API endpoints available

## 🏗️ Architecture

```
chatbot/
├── server.js              # Main Express server with Socket.IO
├── src/
│   └── ecoBot.js          # Core chatbot logic and knowledge base
├── public/
│   └── index.html         # Web interface
├── package.json           # Dependencies and scripts
└── README.md             # This file
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Navigate to the chatbot directory:**
   ```bash
   cd chatbot
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   npm start
   ```

4. **Open your browser and visit:**
   ```
   http://localhost:3000
   ```

### Development Mode

For development with auto-restart:
```bash
npm run dev
```

## 🎮 Usage

### Web Interface

1. Open `http://localhost:3000` in your browser
2. Start chatting with EcoBot by typing in the input field
3. Click on suggestion buttons for quick queries
4. Receive personalized eco-tips every few messages

### Example Conversations

**Carbon Footprint:**
```
User: How can I reduce my carbon footprint?
EcoBot: Your carbon footprint is the total amount of greenhouse gases you produce. Here are key ways to reduce it: 1) Use public transport, bike, or walk instead of driving 2) Switch to renewable energy 3) Eat less meat and more plant-based foods 4) Buy local and seasonal produce 5) Reduce, reuse, and recycle.
```

**Waste Reduction:**
```
User: Tell me about recycling
EcoBot: The 5 R's of waste reduction: Refuse (say no to unnecessary items), Reduce (minimize consumption), Reuse (find new purposes), Recycle (process materials), and Rot (compost organic waste).
```

### REST API

**Send a message:**
```bash
POST /api/chat
Content-Type: application/json

{
  "message": "How to save energy at home?",
  "sessionId": "optional-session-id"
}
```

**Response:**
```json
{
  "response": "Simple energy-saving tips: Use LED bulbs (use 75% less energy), unplug devices when not in use, adjust thermostat by 2°F, use cold water for washing clothes.",
  "suggestions": [
    "How much do solar panels cost?",
    "Best energy-efficient appliances",
    "How to make my home more energy efficient?"
  ],
  "ecoTip": "🌱 Tip: Switching to LED bulbs can reduce your lighting energy use by 75%!",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

**Health check:**
```bash
GET /api/health
```

## 🧠 Knowledge Base

EcoBot covers these environmental topics:

### 🌡️ Carbon Footprint & Climate Change
- Carbon emission reduction strategies
- Climate change impact and solutions
- Transportation emissions

### ♻️ Waste Reduction & Recycling
- The 5 R's: Refuse, Reduce, Reuse, Recycle, Rot
- Plastic alternatives
- Composting guidance

### ⚡ Energy & Efficiency
- Renewable energy options (solar, wind, hydro)
- Energy-saving tips
- Smart home technologies

### 🥬 Sustainable Food & Agriculture
- Local and organic food benefits
- Plant-based diet advantages
- Seasonal eating

### 💧 Water Conservation
- Water-saving techniques
- Greywater systems
- Drought-resistant gardening

### 🚗 Sustainable Transportation
- Electric vehicles
- Public transportation
- Biking and walking benefits

### 🏠 Green Building & Home
- Eco-friendly home improvements
- Indoor air quality
- Sustainable materials

## 🛠️ Customization

### Adding New Topics

Edit `src/ecoBot.js` and add to the `ecoKnowledge` object:

```javascript
newTopic: {
  keywords: ['keyword1', 'keyword2'],
  responses: [
    "Response option 1",
    "Response option 2"
  ],
  suggestions: [
    "Related question 1",
    "Related question 2"
  ]
}
```

### Adding Eco Tips

Add new tips to the `ecoTips` array in `src/ecoBot.js`:

```javascript
"🌱 Tip: Your new eco-friendly tip here!"
```

### Styling

Modify the CSS in `public/index.html` to customize the appearance.

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the chatbot directory:

```env
PORT=3000
NODE_ENV=production
```

### Server Configuration

The server runs on port 3000 by default. Change this in `server.js` or set the `PORT` environment variable.

## 📝 API Documentation

### Socket.IO Events

**Client → Server:**
- `user-message`: Send a message to the bot
  ```javascript
  socket.emit('user-message', {
    message: "Your message",
    sessionId: "optional-session-id"
  });
  ```

**Server → Client:**
- `bot-message`: Receive bot response
  ```javascript
  socket.on('bot-message', (data) => {
    // data contains: text, suggestions, ecoTip, timestamp
  });
  ```

### REST Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Serve web interface |
| GET | `/api/health` | Health check |
| POST | `/api/chat` | Send message via REST |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes
4. Commit: `git commit -am 'Add new feature'`
5. Push: `git push origin feature-name`
6. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🌟 Future Enhancements

- [ ] Integration with external APIs (weather, air quality)
- [ ] User profiles and personalized recommendations
- [ ] Multi-language support
- [ ] Voice interface
- [ ] Mobile app
- [ ] AI-powered natural language understanding
- [ ] Integration with smart home devices
- [ ] Carbon footprint calculator
- [ ] Eco-friendly product recommendations

## 📞 Support

For questions or support, please open an issue in the repository or contact the development team.

---

**🌍 Together, let's make the world more sustainable! 🌱**