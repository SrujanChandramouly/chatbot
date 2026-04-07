# AI Chatbot Assistant with Ollama 🤖

A modern, sleek chatbot interface built with HTML, CSS, and JavaScript that integrates with **Ollama** for local AI inference on your machine.

## Features ✨

- **Ollama Integration**: Run AI models locally without API keys or external dependencies
- **Modern UI Design**: Clean and responsive interface with smooth animations
- **Dark Mode**: Toggle between light and dark themes
- **Typing Indicators**: Realistic typing animation while waiting for responses
- **Message History**: Keep track of conversation with auto-scrolling
- **Clear Chat**: Reset conversation with one click
- **Responsive Design**: Works perfectly on desktop and mobile devices
- **Localhost Hosting**: Run everything locally on your machine

## 📁 Project Structure

```
chatbot/
├── index.html      # Main HTML structure
├── style.css       # Complete styling with dark mode support
├── script.js       # JavaScript functionality and Ollama integration
├── server.js       # Node.js server for hosting the app
└── README.md       # This file
```

## 🚀 Getting Started

### Prerequisites

1. **Ollama** installed on your machine
   - Download from: https://ollama.ai
   - Install and run Ollama

2. **Node.js** (optional, for running the server)
   - Download from: https://nodejs.org
   - Or use Python's built-in HTTP server instead

### Setup Instructions

#### Step 1: Install and Run Ollama

1. Download Ollama from https://ollama.ai
2. Install it on your machine
3. Run Ollama:
   ```bash
   ollama serve
   ```
   This starts Ollama on `http://localhost:11434/`

#### Step 2: Pull a Model

Open a new terminal and pull a model (Ollama will download it):

```bash
ollama pull llama2
```

Popular models:
- `llama2` - Meta's Llama 2 (7B)
- `mistral` - Mistral 7B
- `neural-chat` - Intel's Neural Chat
- `dolphin-mixtral` - Dolphin Mixtral

#### Step 3: Run the Chatbot Server

Choose one of the following methods:

**Option A: Using Node.js (Recommended)**
```bash
node server.js
```
Then open http://localhost:3000 in your browser

**Option B: Using Python**
```bash
python -m http.server 3000
```
Then open http://localhost:3000 in your browser

**Option C: Using Python 3**
```bash
python3 -m http.server 3000
```

**Option D: Direct Browser**
Simply open `index.html` directly in your browser (may have CORS issues)

## 🎨 Configuration

### Change the AI Model

Edit [script.js](script.js) and modify the `model` variable:

```javascript
const model = 'mistral'; // Change to any installed model
```

### Change the Ollama Server URL

If Ollama is running on a different host/port, edit [script.js](script.js):

```javascript
const ollamaUrl = 'http://your-server:11434/api/generate';
```

## 🔧 Troubleshooting

| Issue | Solution |
|-------|----------|
| "Make sure Ollama is running" error | Run `ollama serve` in a terminal |
| Model not found error | Run `ollama pull llama2` (or your chosen model) |
| CORS errors | Use the Node.js server (`node server.js`) instead of opening HTML directly |
| Slow responses | Try a smaller model like `neural-chat` or check your system resources |

## 📝 API Details

The chatbot uses Ollama's `/api/generate` endpoint:

```
POST http://localhost:11434/api/generate
Content-Type: application/json

{
  "model": "llama2",
  "prompt": "Your prompt here",
  "stream": false
}
```

Response:
```json
{
  "response": "The AI's response here",
  "done": true
}
```

## 🎓 Learn More

- **Ollama Documentation**: https://github.com/jmorganca/ollama
- **Available Models**: https://ollama.ai/library

## 📄 License

This project is open source and available for personal and commercial use.


In `script.js`, find the `getAIResponse()` method and replace the response generation with:

```javascript
async getAIResponse(userMessage) {
    this.hideTypingIndicator();

    try {
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer YOUR_API_KEY'
            },
            body: JSON.stringify({
                model: 'gpt-3.5-turbo',
                messages: [{ role: 'user', content: userMessage }],
                temperature: 0.7
            })
        });

        if (!response.ok) {
            throw new Error('API request failed');
        }

        const data = await response.json();
        const aiResponse = data.choices[0].message.content;
        
        this.addMessage(aiResponse, 'bot');
    } catch (error) {
        console.error('Error:', error);
        this.addMessage('Sorry, I encountered an error. Please try again.', 'bot');
    }
}
```

**Note**: Never expose your API key in frontend code. Use a backend server to handle API calls in production.

### Other AI Services

- **Google Gemini API**: Similar structure, different endpoint
- **HuggingFace**: Use Hugging Face Inference API
- **Local LLMs**: Connect to Ollama or LLaMA.cpp running locally
- **Custom Backend**: Create your own backend server

## 🎯 Customization

### Change Color Scheme

Edit the CSS variables in `style.css`:

```css
:root {
    --primary-color: #6366f1;      /* Main color */
    --secondary-color: #ec4899;    /* Accent color */
    --user-bg: #6366f1;            /* User message background */
    --bot-bg: #e0e7ff;             /* Bot message background */
}
```

### Modify Bot Avatar

In `script.js`, change the emoji in `addMessage()`:

```javascript
messageDiv.innerHTML = `
    <div class="message-avatar">🎯</div>  <!-- Change emoji here -->
    ...
`;
```

### Add Custom Commands

Extend the `generateResponse()` method to handle more keywords:

```javascript
const responses = {
    'your keyword': 'Your custom response',
    // Add more as needed
};
```

## 📦 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔐 Security Tips

1. **Never expose API keys** in frontend code
2. **Use CORS proxy** if needed for cross-origin requests
3. **Validate user input** on the backend
4. **Rate limit** API calls to prevent abuse
5. **Sanitize messages** to prevent XSS (already done with `escapeHtml()`)

## 🎓 Next Steps

1. Set up your preferred AI API
2. Create a backend server to handle API calls securely
3. Customize colors and styling to match your brand
4. Add message persistence with localStorage or a database
5. Deploy to a hosting service (Vercel, Netlify, GitHub Pages, etc.)

## 📝 License

Free to use and modify for your projects!

---

**Happy coding! 🚀**
