/**
 * Vercel Serverless Function - Agent API
 * Endpoint: /api/agent
 */

export default async function handler(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle OPTIONS request
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  // Only allow POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { message, context = {} } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Simple agent logic (pattern matching)
    const response = await processMessage(message, context);

    return res.status(200).json({
      success: true,
      message: response,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Agent error:', error);
    return res.status(500).json({
      success: false,
      error: error.message
    });
  }
}

/**
 * Process message with pattern matching
 */
async function processMessage(message, context) {
  const lowerMessage = message.toLowerCase();

  // GitHub pattern
  if (lowerMessage.includes('github') && lowerMessage.includes('http')) {
    const urlMatch = message.match(/https?:\/\/github\.com\/([^/]+)\/([^/\s]+)/);
    if (urlMatch) {
      return await analyzeGitHub(urlMatch[1], urlMatch[2]);
    }
  }

  // Help pattern
  if (lowerMessage.includes('help') || lowerMessage.includes('yardım')) {
    return getHelp();
  }

  // Code generation pattern
  if (lowerMessage.includes('kod') || lowerMessage.includes('yaz') || lowerMessage.includes('code')) {
    return generateCode(message);
  }

  // Default response
  return `Anladım: "${message}". Size nasıl yardımcı olabilirim? 🦞\n\nDeneyebileceğiniz komutlar:\n- GitHub reposunu analiz et: https://github.com/owner/repo\n- TODO app React ile yaz\n- help`;
}

/**
 * Analyze GitHub repository
 */
async function analyzeGitHub(owner, repo) {
  try {
    const response = await fetch(`https://api.github.com/repos/${owner}/${repo}`);
    
    if (!response.ok) {
      return `❌ GitHub repo bulunamadı: ${owner}/${repo}`;
    }

    const data = await response.json();

    return `
🔍 GitHub Repo Analizi

📦 **${data.full_name}**
${data.description || 'Açıklama yok'}

📊 İstatistikler:
⭐ Yıldız: ${data.stargazers_count.toLocaleString()}
🔱 Fork: ${data.forks_count.toLocaleString()}
📝 Dil: ${data.language || 'Belirtilmemiş'}
📜 Lisans: ${data.license?.name || 'Belirtilmemiş'}

📅 Tarihler:
Oluşturulma: ${new Date(data.created_at).toLocaleDateString('tr-TR')}
Son Güncelleme: ${new Date(data.updated_at).toLocaleDateString('tr-TR')}

🔗 Link: https://github.com/${owner}/${repo}
    `.trim();
  } catch (error) {
    return `❌ GitHub analiz hatası: ${error.message}`;
  }
}

/**
 * Generate code
 */
function generateCode(request) {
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
  }

  complete(id) {
    const todo = this.todos.find(t => t.id === id);
    if (todo) todo.completed = true;
  }

  remove(id) {
    this.todos = this.todos.filter(t => t.id !== id);
  }

  list() {
    return this.todos;
  }
}

// Kullanım
const app = new TodoApp();
app.add('OpenClaw projesini incele');
app.add('Kod yazmaya başla');
console.log(app.list());
\`\`\`
    `.trim();
  }

  if (lowerRequest.includes('react')) {
    return `
\`\`\`jsx
import React, { useState } from 'react';

function App() {
  const [message, setMessage] = useState('');
  const [responses, setResponses] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setResponses([...responses, { user: message, ai: 'Merhaba! 🦞' }]);
    setMessage('');
  };

  return (
    <div className="app">
      <h1>🦞 Simple Claw Chat</h1>
      <div className="messages">
        {responses.map((r, i) => (
          <div key={i}>
            <p><strong>Sen:</strong> {r.user}</p>
            <p><strong>AI:</strong> {r.ai}</p>
          </div>
        ))}
      </div>
      <form onSubmit={handleSubmit}>
        <input 
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Mesajınızı yazın..."
        />
        <button type="submit">Gönder</button>
      </form>
    </div>
  );
}

export default App;
\`\`\`
    `.trim();
  }

  return '💡 Ne tür bir kod oluşturmamı istersiniz? (örn: "TODO app React ile")';
}

/**
 * Get help message
 */
function getHelp() {
  return `
🦞 OpenClaw Simple Agent - Yardım

📋 Kullanılabilir Komutlar:

🔍 GitHub Analizi:
   POST /api/agent
   { "message": "GitHub reposunu analiz et: https://github.com/owner/repo" }

💻 Kod Üretme:
   POST /api/agent
   { "message": "TODO app React ile yaz" }

❓ Yardım:
   POST /api/agent
   { "message": "help" }

🌐 Web Arayüzü:
   Ana sayfa: /

💡 Örnek Kullanım:
   curl -X POST https://your-app.vercel.app/api/agent \\
     -H "Content-Type: application/json" \\
     -d '{"message": "help"}'
  `.trim();
}
