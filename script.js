class ChatBot {
    constructor() {
        this.messagesContainer = document.getElementById('chatMessages');
        this.messageInput = document.getElementById('messageInput');
        this.chatForm = document.getElementById('chatForm');
        this.clearBtn = document.getElementById('clearBtn');
        this.darkModeBtn = document.getElementById('darkModeBtn');
        this.darkMode = localStorage.getItem('darkMode') === 'true';

        this.initEventListeners();
        this.loadDarkMode();
    }

    initEventListeners() {
        this.chatForm.addEventListener('submit', (e) => this.handleSendMessage(e));
        this.clearBtn.addEventListener('click', () => this.clearChat());
        this.darkModeBtn.addEventListener('click', () => this.toggleDarkMode());
    }

    handleSendMessage(e) {
        e.preventDefault();
        const message = this.messageInput.value.trim();

        if (!message) return;

        // Add user message
        this.addMessage(message, 'user');
        this.messageInput.value = '';

        // Show typing indicator
        this.showTypingIndicator();

        // Simulate API call with delay
        setTimeout(() => {
            this.getAIResponse(message);
        }, 500);
    }

    addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message');

        if (sender === 'user') {
            messageDiv.classList.add('user-message');
            messageDiv.innerHTML = `
                <div class="message-avatar">👤</div>
                <div class="message-content">
                    <p>${this.escapeHtml(text)}</p>
                </div>
            `;
        } else {
            messageDiv.classList.add('bot-message');
            messageDiv.innerHTML = `
                <div class="message-avatar">🤖</div>
                <div class="message-content">
                    <p>${this.escapeHtml(text)}</p>
                </div>
            `;
        }

        this.messagesContainer.appendChild(messageDiv);
        this.scrollToBottom();
    }

    async getAIResponse(userMessage) {
        try {
            // ============================================
            // Ollama API Integration
            // ============================================
            const ollamaUrl = 'http://localhost:11434/api/generate';
            const model = 'tinyllama'; // You can change this to any model you have installed

            const response = await fetch(ollamaUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    model: model,
                    prompt: userMessage,
                    stream: false,
                    num_predict: 100, // Limit output to 256 tokens (adjust as needed)
                })
            });

            if (!response.ok) {
                throw new Error(`Ollama API error: ${response.statusText}. Make sure Ollama is running on localhost:11434`);
            }

            const data = await response.json();
            const aiResponse = data.response.trim();

            // Hide loading animation only after response is received
            this.hideTypingIndicator();
            this.addMessage(aiResponse, 'bot');
        } catch (error) {
            console.error('Error:', error);
            // Hide loading animation before showing error
            this.hideTypingIndicator();
            this.addMessage(`Error: ${error.message}. Make sure Ollama is running on http://localhost:11434`, 'bot');
        }
    }

    generateResponse(userMessage) {
        // Simple response generator - replace with actual AI API
        const lowerMessage = userMessage.toLowerCase();

        const responses = {
            'hello': 'Hi there! How can I assist you today?',
            'hi': 'Hey! What can I help you with?',
            'how are you': 'I\'m doing great, thanks for asking! How about you?',
            'what is your name': 'I\'m your AI Assistant, here to help with anything you need!',
            'help': 'I can assist you with various tasks. Feel free to ask me questions!',
            'bye': 'Goodbye! Have a great day!',
            'thanks': 'You\'re welcome! Let me know if you need anything else.',
            'thank you': 'Happy to help! Feel free to ask me anything.',
        };

        // Check for keyword matches
        for (const [key, value] of Object.entries(responses)) {
            if (lowerMessage.includes(key)) {
                return value;
            }
        }

        // Default responses based on message type
        if (userMessage.endsWith('?')) {
            return 'That\'s an interesting question! I\'m still learning, but I\'d be happy to discuss this further. Could you provide more details?';
        }

        return 'I appreciate your message! I\'m designed to help you with various tasks. If you have a specific question or task, I\'ll do my best to assist.';
    }

    showTypingIndicator() {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', 'bot-message', 'typing-message');
        messageDiv.innerHTML = `
            <div class="message-avatar">🤖</div>
            <div class="message-content">
                <div class="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        `;
        this.messagesContainer.appendChild(messageDiv);
        this.scrollToBottom();
    }

    hideTypingIndicator() {
        const typingMessages = this.messagesContainer.querySelectorAll('.typing-message');
        typingMessages.forEach(msg => msg.remove());
    }

    clearChat() {
        if (confirm('Are you sure you want to clear the chat?')) {
            this.messagesContainer.innerHTML = `
                <div class="message bot-message">
                    <div class="message-avatar">🤖</div>
                    <div class="message-content">
                        <p>Hello! I'm your AI Assistant. How can I help you today?</p>
                    </div>
                </div>
            `;
        }
    }

    toggleDarkMode() {
        this.darkMode = !this.darkMode;
        document.body.classList.toggle('dark-mode');
        localStorage.setItem('darkMode', this.darkMode);
    }

    loadDarkMode() {
        if (this.darkMode) {
            document.body.classList.add('dark-mode');
        }
    }

    scrollToBottom() {
        this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize chatbot when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ChatBot();
});
