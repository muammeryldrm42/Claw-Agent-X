/**
 * OpenClaw Simple Agent - Library
 * Vercel serverless için optimize edilmiş
 */

export class SimpleAgent {
  constructor(options = {}) {
    this.name = options.name || 'SimpleClaw';
  }

  async process(message, context = {}) {
    try {
      const response = await this.generateResponse(message, context);
      return response;
    } catch (error) {
      console.error('Process error:', error);
      return 'Üzgünüm, bir hata oluştu.';
    }
  }

  async generateResponse(message, context) {
    const lowerMessage = message.toLowerCase();

    // GitHub pattern
    if (lowerMessage.includes('github') && lowerMessage.includes('http')) {
      const urlMatch = message.match(/https?:\/\/github\.com\/[^\s]+/);
      if (urlMatch) {
        return this.analyzeGitHubRepo(urlMatch[0]);
      }
    }

    // Analiz pattern
    if (lowerMessage.includes('analiz') || lowerMessage.includes('analyze')) {
      return this.getAnalysisHelp();
    }

    // Kod üretme pattern
    if (lowerMessage.includes('kod') || lowerMessage.includes('yaz') || lowerMessage.includes('oluştur')) {
      return this.generateCode(message);
    }

    // Yardım pattern
    if (lowerMessage.includes('yardım') || lowerMessage.includes('help')) {
      return this.getHelp();
    }

    // Default yanıt
    return this.getDefaultResponse(message);
  }

  analyzeGitHubRepo(url) {
    const match = url.match(/github\.com\/([^/]+)\/([^/]+)/);
    if (!match) {
      return '❌ Geçersiz GitHub URL formatı';
    }

    const [, owner, repo] = match;
    const cleanRepo = repo.replace(/\.git$/, '');

    return `
🔍 GitHub Repo Analizi: ${owner}/${cleanRepo}

📦 Repo: https://github.com/${owner}/${cleanRepo}
👤 Sahip: ${owner}
📁 Proje: ${cleanRepo}

💡 API Endpoint Kullanın:
GET /api/github?url=${encodeURIComponent(url)}

Bu endpoint detaylı analiz sağlar:
- Star/Fork sayıları
- Dil ve lisans bilgisi
- Son commit'ler
- README önizleme
    `.trim();
  }

  getAnalysisHelp() {
    return `
📊 Analiz için API endpoint'i kullanın:

POST /api/analyze
{
  "text": "analiz edilecek metin",
  "filename": "dosya.txt"
}

Dönen bilgiler:
- Satır sayısı
- Kelime sayısı
- Karakter sayısı
- İçerik önizleme
    `.trim();
  }

  generateCode(request) {
    const lowerRequest = request.toLowerCase();

    if (lowerRequest.includes('todo') || lowerRequest.includes('yapılacak')) {
      return `
\`\`\`javascript
// Basit TODO uygulaması

class TodoApp {
  constructor() {
    this.todos = [];
  }

  add(task) {
    this.todos.push({
      id: Date.now(),
      task,
      completed: false,
      createdAt: new Date()
    });
    return this.todos[this.todos.length - 1];
  }

  complete(id) {
    const todo = this.todos.find(t => t.id === id);
    if (todo) {
      todo.completed = true;
      return true;
    }
    return false;
  }

  remove(id) {
    const index = this.todos.findIndex(t => t.id === id);
    if (index !== -1) {
      this.todos.splice(index, 1);
      return true;
    }
    return false;
  }

  list() {
    return this.todos;
  }

  pending() {
    return this.todos.filter(t => !t.completed);
  }

  completed() {
    return this.todos.filter(t => t.completed);
  }
}

// Kullanım
const app = new TodoApp();
app.add('OpenClaw projesini incele');
app.add('Vercel\'e deploy et');
console.log(app.list());
\`\`\`
      `.trim();
    }

    if (lowerRequest.includes('react') || lowerRequest.includes('component')) {
      return `
\`\`\`jsx
import React, { useState, useEffect } from 'react';

function ChatApp() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!message.trim()) return;

    setLoading(true);
    const userMsg = message;
    setMessage('');

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg })
      });

      const data = await response.json();
      
      setMessages([
        ...messages,
        { role: 'user', content: userMsg },
        { role: 'assistant', content: data.response }
      ]);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chat-app">
      <h1>🦞 OpenClaw Chat</h1>
      
      <div className="messages">
        {messages.map((msg, i) => (
          <div key={i} className={msg.role}>
            <strong>{msg.role === 'user' ? 'Sen' : 'AI'}:</strong>
            <p>{msg.content}</p>
          </div>
        ))}
      </div>

      <div className="input-area">
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
          placeholder="Mesajınızı yazın..."
          disabled={loading}
        />
        <button onClick={sendMessage} disabled={loading}>
          {loading ? 'Gönderiliyor...' : 'Gönder'}
        </button>
      </div>
    </div>
  );
}

export default ChatApp;
\`\`\`
      `.trim();
    }

    if (lowerRequest.includes('api') || lowerRequest.includes('fetch')) {
      return `
\`\`\`javascript
// OpenClaw Simple Agent API Kullanımı

// 1. Chat endpoint
async function sendChat(message) {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message })
  });
  return response.json();
}

// 2. GitHub analizi
async function analyzeGitHub(url) {
  const response = await fetch(\`/api/github?url=\${encodeURIComponent(url)}\`);
  return response.json();
}

// 3. Metin analizi
async function analyzeText(text, filename) {
  const response = await fetch('/api/analyze', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, filename })
  });
  return response.json();
}

// Kullanım
sendChat('Merhaba!')
  .then(data => console.log(data.response));

analyzeGitHub('https://github.com/openclaw/openclaw')
  .then(data => console.log(data.analysis));

analyzeText('const x = 1;', 'code.js')
  .then(data => console.log(data.analysis));
\`\`\`
      `.trim();
    }

    return '💡 Ne tür bir kod oluşturmamı istersiniz? (örn: "TODO app", "React component", "API kullanımı")';
  }

  getHelp() {
    return `
🦞 OpenClaw Simple Agent - Yardım

📋 API Endpoints:

🗣️ Chat:
   POST /api/chat
   Body: { "message": "Merhaba!" }

🔍 GitHub Analizi:
   GET /api/github?url=https://github.com/owner/repo

📄 Metin Analizi:
   POST /api/analyze
   Body: { "text": "içerik", "filename": "dosya.txt" }

❤️ Health Check:
   GET /api/health

💡 Örnek Kullanım:
   curl -X POST https://your-app.vercel.app/api/chat \\
     -H "Content-Type: application/json" \\
     -d '{"message": "Merhaba!"}'

🚀 Özellikler:
- API key gerektirmez
- Tamamen ücretsiz
- Vercel'de çalışır
- GitHub uyumlu

📚 Daha fazla bilgi:
   https://github.com/yourusername/openclaw-simple-agent
    `.trim();
  }

  getDefaultResponse(message) {
    const responses = [
      `"${message}" hakkında size nasıl yardımcı olabilirim? 🦞`,
      `İlginç! "${message}" konusunda ne yapmamı istersiniz?`,
      `"${message}" - Daha spesifik olabilir misiniz?`,
      `Anlıyorum: "${message}". API endpoint'lerini kullanabilirsiniz:\n- POST /api/chat\n- GET /api/github\n- POST /api/analyze`,
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }
}
