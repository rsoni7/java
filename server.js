// server.js
const express = require('express');
const cors = require('cors');
// Use node-fetch for older Node.js versions, or built-in fetch for newer versions
let fetch;
try {
  // Try to use built-in fetch (Node.js 18+)
  fetch = globalThis.fetch;
} catch (error) {
  // Fallback to node-fetch for older versions
  fetch = require('node-fetch');
}

const app = express();
const port = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// API Key (replace with your actual API key)
const apiKey = "AIzaSyBqsYztXUPBY-vealAtmkpZnd2aK8gcvtc";
const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;

app.post('/api/chat', async (req, res) => {
    const userMessage = req.body.message;
    if (!userMessage) {
        return res.status(400).json({ error: 'Message is required.' });
    }

    try {
        const systemPrompt = "Hello! I am GIA, an assistant for Green Bank. My purpose is to provide quick support and answer user questions related to banking services, accounts, and eco-friendly banking practices. Please provide concise and helpful answers. If a question is not related to banking or eco-friendly topics, politely state that you can only help with those specific areas.";

        const chatHistory = [{
            role: "user",
            parts: [{ text: systemPrompt + " " + userMessage }]
        }];
        const payload = { contents: chatHistory };

        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        const result = await response.json();
        const aiResponse = result.candidates?.[0]?.content?.parts?.[0]?.text;

        if (aiResponse) {
            res.json({ text: aiResponse });
        } else {
            res.status(500).json({ error: 'Failed to get a response from the AI.' });
        }
    } catch (error) {
        console.error("API call failed:", error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

app.listen(port, () => {
    console.log(`Server listening on http://localhost:${port}`);
});


