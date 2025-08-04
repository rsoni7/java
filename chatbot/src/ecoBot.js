const axios = require('axios');

class EcoBot {
  constructor() {
    this.sessions = new Map();
    this.ecoKnowledge = this.initializeEcoKnowledge();
    this.ecoTips = this.initializeEcoTips();
    
    // Gemini API configuration
    this.apiKey = "AIzaSyBqsYztXUPBY-vealAtmkpZnd2aK8gcvtc";
    this.apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${this.apiKey}`;
    
    // System prompt for eco-friendly responses
    this.systemPrompt = `You are EcoBot, an intelligent AI chatbot specialized in environmental sustainability and eco-friendly choices. Your mission is to help users make environmentally conscious decisions and provide practical advice for sustainable living.

Key areas of expertise:
- Carbon footprint reduction
- Renewable energy solutions
- Waste reduction and recycling
- Sustainable transportation
- Water conservation
- Green building and home improvements
- Eco-friendly food choices and sustainable agriculture
- Climate change mitigation

Guidelines:
- Always provide practical, actionable advice
- Include specific tips and real-world examples
- Be encouraging and positive about environmental action
- Suggest follow-up questions or related topics
- Keep responses focused on environmental topics
- If asked about non-environmental topics, gently redirect to eco-friendly alternatives

Response format:
- Provide a helpful, detailed response
- Include 2-3 practical suggestions at the end
- Occasionally include an interesting eco-fact or tip

Remember: Every small action towards sustainability makes a difference!`;
  }

  initializeEcoKnowledge() {
    return {
      // Carbon footprint and climate change
      carbon: {
        keywords: ['carbon', 'footprint', 'emissions', 'co2', 'climate', 'greenhouse'],
        responses: [
          "Your carbon footprint is the total amount of greenhouse gases you produce. Here are key ways to reduce it: 1) Use public transport, bike, or walk instead of driving 2) Switch to renewable energy 3) Eat less meat and more plant-based foods 4) Buy local and seasonal produce 5) Reduce, reuse, and recycle.",
          "Climate change is largely driven by human activities. You can help by: reducing energy consumption, supporting renewable energy, choosing sustainable transportation, and making conscious consumer choices.",
          "Transportation accounts for about 16% of global greenhouse gas emissions. Consider carpooling, using electric vehicles, or taking public transport to significantly reduce your impact."
        ],
        suggestions: [
          "How to calculate my carbon footprint?",
          "What are renewable energy options for homes?",
          "Best electric vehicles in 2024"
        ]
      },

      // Waste reduction and recycling
      waste: {
        keywords: ['waste', 'recycle', 'plastic', 'trash', 'garbage', 'reduce', 'reuse'],
        responses: [
          "The 5 R's of waste reduction: Refuse (say no to unnecessary items), Reduce (minimize consumption), Reuse (find new purposes), Recycle (process materials), and Rot (compost organic waste).",
          "Plastic alternatives: Use reusable bags, glass or stainless steel water bottles, bamboo utensils, and beeswax wraps instead of plastic wrap.",
          "Composting reduces waste by 30% and creates nutrient-rich soil. You can compost fruit peels, vegetable scraps, coffee grounds, and yard waste."
        ],
        suggestions: [
          "How to start composting at home?",
          "Zero waste lifestyle tips",
          "Plastic-free alternatives for daily use"
        ]
      },

      // Energy and efficiency
      energy: {
        keywords: ['energy', 'electricity', 'solar', 'wind', 'renewable', 'efficiency', 'power'],
        responses: [
          "Renewable energy sources include solar, wind, hydroelectric, and geothermal power. Installing solar panels can reduce your electricity bills by 70-90%.",
          "Simple energy-saving tips: Use LED bulbs (use 75% less energy), unplug devices when not in use, adjust thermostat by 2°F, use cold water for washing clothes.",
          "Smart home technologies like programmable thermostats, energy-efficient appliances, and LED lighting can reduce your energy consumption by up to 30%."
        ],
        suggestions: [
          "How much do solar panels cost?",
          "Best energy-efficient appliances",
          "How to make my home more energy efficient?"
        ]
      },

      // Sustainable food and agriculture
      food: {
        keywords: ['food', 'organic', 'local', 'meat', 'vegetarian', 'vegan', 'agriculture', 'farming'],
        responses: [
          "Eating locally reduces transportation emissions and supports local farmers. Choose seasonal produce and visit farmers markets when possible.",
          "Plant-based diets have a lower environmental impact. Even reducing meat consumption by one day per week can make a significant difference.",
          "Organic farming uses fewer synthetic chemicals and promotes biodiversity. Look for certified organic labels when shopping."
        ],
        suggestions: [
          "Benefits of eating plant-based meals",
          "How to find local farmers markets",
          "Seasonal eating guide for my area"
        ]
      },

      // Water conservation
      water: {
        keywords: ['water', 'conservation', 'saving', 'drought', 'irrigation'],
        responses: [
          "Water conservation tips: Take shorter showers, fix leaks promptly, use efficient irrigation systems, collect rainwater, and choose drought-resistant plants.",
          "The average person uses 80-100 gallons of water per day. Simple changes like turning off the tap while brushing teeth can save 8 gallons per day.",
          "Greywater systems reuse water from sinks, showers, and washing machines for irrigation, reducing water consumption by up to 50%."
        ],
        suggestions: [
          "How to set up rainwater collection?",
          "Drought-resistant plants for my garden",
          "Water-efficient appliances"
        ]
      },

      // Sustainable transportation
      transport: {
        keywords: ['transport', 'car', 'bike', 'electric', 'public', 'commute', 'travel'],
        responses: [
          "Sustainable transportation options: walking, biking, public transit, carpooling, electric vehicles, and hybrid cars. Each has different benefits for different situations.",
          "Electric vehicles produce zero direct emissions and are becoming more affordable. Many cities offer incentives for EV purchases.",
          "Biking for short trips is great exercise and produces zero emissions. Many cities are expanding bike lane infrastructure."
        ],
        suggestions: [
          "Best electric bikes for commuting",
          "Public transit options in my area",
          "How to find carpooling partners"
        ]
      },

      // Green building and home
      home: {
        keywords: ['home', 'building', 'insulation', 'green', 'sustainable', 'eco-friendly', 'house'],
        responses: [
          "Green building features: proper insulation, energy-efficient windows, sustainable materials, renewable energy systems, and water-efficient fixtures.",
          "Eco-friendly home improvements: weatherstripping, programmable thermostats, low-flow fixtures, native landscaping, and energy-efficient appliances.",
          "Indoor air quality can be improved with houseplants, proper ventilation, and avoiding toxic cleaning products and furnishings."
        ],
        suggestions: [
          "Best plants for indoor air quality",
          "How to improve home insulation",
          "Eco-friendly cleaning products"
        ]
      }
    };
  }

  initializeEcoTips() {
    return [
      "🌱 Tip: Switching to LED bulbs can reduce your lighting energy use by 75%!",
      "🌍 Tip: Eating one less meat meal per week is equivalent to taking your car off the road for 320 miles!",
      "💧 Tip: A 5-minute shower uses about 10-25 gallons of water. Try to keep it under 4 minutes!",
      "♻️ Tip: Recycling one aluminum can saves enough energy to power a TV for 3 hours!",
      "🚲 Tip: Biking 10 miles per week instead of driving saves about 500 pounds of CO2 per year!",
      "🌿 Tip: Growing your own herbs and vegetables reduces packaging waste and food miles!",
      "🏠 Tip: Unplugging electronics when not in use can reduce your electricity bill by 5-10%!",
      "🌳 Tip: Trees can reduce air conditioning costs by 30% when strategically planted around your home!",
      "🛍️ Tip: Bringing reusable bags to the grocery store prevents hundreds of plastic bags from entering landfills!",
      "☀️ Tip: Solar panels typically pay for themselves in 6-10 years through energy savings!"
    ];
  }

  async processMessage(message, sessionId) {
    const lowerMessage = message.toLowerCase();
    
    // Initialize session if it doesn't exist
    if (!this.sessions.has(sessionId)) {
      this.sessions.set(sessionId, {
        messageCount: 0,
        topics: [],
        lastEcoTipIndex: -1,
        conversationHistory: []
      });
    }

    const session = this.sessions.get(sessionId);
    session.messageCount++;

    try {
      // Try to get response from Gemini API first
      const aiResponse = await this.getGeminiResponse(message, session);
      
      if (aiResponse) {
        // Add to conversation history
        session.conversationHistory.push({
          user: message,
          bot: aiResponse.text,
          timestamp: new Date()
        });

        // Keep conversation history manageable (last 10 exchanges)
        if (session.conversationHistory.length > 10) {
          session.conversationHistory = session.conversationHistory.slice(-10);
        }

        // Add eco tip every few messages
        let ecoTip = null;
        if (session.messageCount % 3 === 0) {
          ecoTip = this.getRandomEcoTip(session);
        }

        return {
          text: aiResponse.text,
          suggestions: aiResponse.suggestions || this.getContextualSuggestions(message),
          ecoTip: ecoTip
        };
      }
    } catch (error) {
      console.error('Gemini API error:', error);
      // Fall back to local knowledge base
    }

    // Fallback to local knowledge base if API fails
    return this.getFallbackResponse(message, session);
  }

  findMatchingTopics(message) {
    const matches = [];
    
    for (const [topic, data] of Object.entries(this.ecoKnowledge)) {
      const matchCount = data.keywords.filter(keyword => 
        message.includes(keyword)
      ).length;
      
      if (matchCount > 0) {
        matches.push({ topic, score: matchCount });
      }
    }

    // Sort by match score (most relevant first)
    return matches
      .sort((a, b) => b.score - a.score)
      .map(match => match.topic);
  }

  handleGeneralQuery(message) {
    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
      return "Hello! 🌱 I'm here to help you make eco-friendly choices. You can ask me about reducing your carbon footprint, sustainable living tips, renewable energy, waste reduction, and much more!";
    }
    
    if (message.includes('help') || message.includes('what can you do')) {
      return "I can help you with:\n• Reducing your carbon footprint\n• Sustainable transportation options\n• Energy-efficient home improvements\n• Waste reduction and recycling\n• Eco-friendly food choices\n• Water conservation\n• Green building practices\n\nWhat specific eco-friendly topic interests you?";
    }

    if (message.includes('thank')) {
      return "You're welcome! 🌍 Every small action towards sustainability makes a difference. Keep up the great work protecting our planet!";
    }

    // Default response for unrecognized queries
    return "I'd love to help you with eco-friendly choices! Could you ask me about a specific environmental topic? For example, you could ask about reducing waste, saving energy, sustainable transportation, or green living tips.";
  }

  getGeneralSuggestions() {
    return [
      "How can I reduce my carbon footprint?",
      "What are some easy ways to save energy at home?",
      "Tell me about sustainable transportation",
      "How to reduce waste and recycle better?"
    ];
  }

  getRandomResponse(responses) {
    return responses[Math.floor(Math.random() * responses.length)];
  }

  getRandomEcoTip(session) {
    let tipIndex;
    do {
      tipIndex = Math.floor(Math.random() * this.ecoTips.length);
    } while (tipIndex === session.lastEcoTipIndex && this.ecoTips.length > 1);
    
    session.lastEcoTipIndex = tipIndex;
    return this.ecoTips[tipIndex];
  }

  async getGeminiResponse(message, session) {
    try {
      // Build conversation context
      let conversationContext = "";
      if (session.conversationHistory.length > 0) {
        const recentHistory = session.conversationHistory.slice(-3); // Last 3 exchanges
        conversationContext = recentHistory.map(exchange => 
          `User: ${exchange.user}\nEcoBot: ${exchange.bot}`
        ).join('\n\n');
        conversationContext += '\n\n';
      }

      const requestPayload = {
        contents: [{
          parts: [{
            text: `${this.systemPrompt}

Previous conversation context:
${conversationContext}

User's current message: ${message}

Please respond as EcoBot with practical, eco-friendly advice. Keep the response concise but helpful (2-3 paragraphs max).`
          }]
        }],
        generationConfig: {
          temperature: 0.7,
          topP: 0.8,
          topK: 40,
          maxOutputTokens: 500,
        }
      };

      console.log('Making Gemini API request...');
      const response = await axios.post(this.apiUrl, requestPayload, {
        headers: {
          'Content-Type': 'application/json',
        },
        timeout: 10000 // 10 second timeout
      });

      if (response.data && response.data.candidates && response.data.candidates[0]) {
        const text = response.data.candidates[0].content.parts[0].text;
        console.log('Gemini API response received');
        
        return {
          text: text,
          suggestions: this.getContextualSuggestions(message)
        };
      }

      return null;
    } catch (error) {
      console.error('Gemini API error details:', error.message);
      if (error.response) {
        console.error('API response status:', error.response.status);
        console.error('API response data:', error.response.data);
      }
      return null;
    }
  }

  getFallbackResponse(message, session) {
    const lowerMessage = message.toLowerCase();
    
    // Find matching eco topics
    const matchedTopics = this.findMatchingTopics(lowerMessage);
    
    let response;
    let suggestions = [];
    let ecoTip = null;

    if (matchedTopics.length > 0) {
      // Get response from the best matching topic
      const bestMatch = matchedTopics[0];
      const topicData = this.ecoKnowledge[bestMatch];
      
      response = this.getRandomResponse(topicData.responses);
      suggestions = topicData.suggestions;
      
      // Track topics user is interested in
      if (!session.topics.includes(bestMatch)) {
        session.topics.push(bestMatch);
      }
    } else {
      // Handle general queries or provide guidance
      response = this.handleGeneralQuery(lowerMessage);
      suggestions = this.getGeneralSuggestions();
    }

    // Add eco tip every few messages
    if (session.messageCount % 3 === 0) {
      ecoTip = this.getRandomEcoTip(session);
    }

    return {
      text: response + " (Note: Using offline knowledge base - for more detailed advice, please ensure internet connectivity)",
      suggestions: suggestions,
      ecoTip: ecoTip
    };
  }

  getContextualSuggestions(message) {
    const lowerMessage = message.toLowerCase();
    
    // Return contextual suggestions based on keywords
    if (lowerMessage.includes('carbon') || lowerMessage.includes('footprint') || lowerMessage.includes('emissions')) {
      return [
        "How to calculate my personal carbon footprint?",
        "What are the biggest sources of carbon emissions?",
        "Best carbon offset programs to support"
      ];
    }
    
    if (lowerMessage.includes('energy') || lowerMessage.includes('electricity') || lowerMessage.includes('solar')) {
      return [
        "How much can I save with solar panels?",
        "Best energy-efficient appliances for 2024",
        "How to do a home energy audit"
      ];
    }
    
    if (lowerMessage.includes('transport') || lowerMessage.includes('car') || lowerMessage.includes('driving')) {
      return [
        "Electric vs hybrid vehicles comparison",
        "Best public transportation apps",
        "How to find carpooling options in my area"
      ];
    }
    
    if (lowerMessage.includes('waste') || lowerMessage.includes('recycle') || lowerMessage.includes('plastic')) {
      return [
        "How to start zero waste living?",
        "Best compostable alternatives to plastic",
        "Local recycling centers near me"
      ];
    }
    
    if (lowerMessage.includes('food') || lowerMessage.includes('eat') || lowerMessage.includes('diet')) {
      return [
        "Plant-based meal planning for beginners",
        "How to find local farmers markets",
        "Seasonal eating guide for my region"
      ];
    }
    
    // Default suggestions
    return [
      "What's the easiest way to start living more sustainably?",
      "How can I make my home more eco-friendly?",
      "Tell me about renewable energy options"
    ];
  }
}

module.exports = EcoBot;