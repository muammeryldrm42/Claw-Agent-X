# 🦞 OpenClaw Simple Agent

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/openclaw-simple-agent)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**OpenClaw'dan esinlenerek hazırlanmış serverless AI agent. API key gerektirmez!**

## ✨ Özellikler

- ✅ **API Key Gerektirmez** - Tamamen ücretsiz
- 🚀 **Vercel Ready** - Tek tıkla deploy
- 🔍 **GitHub Entegrasyonu** - Public repoları analiz et
- 💬 **Chat API** - Serverless endpoint'ler
- 📊 **Metin Analizi** - İstatistikler ve önizleme
- 🌐 **CORS Uyumlu** - Her yerden erişim

## 🚀 Hızlı Başlangıç

### Vercel ile Deploy

1. Bu repo'yu fork edin
2. Vercel'e git: https://vercel.com
3. "New Project" > GitHub repo'nuzu seçin
4. Deploy! 🎉

Ya da tek tıkla:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/openclaw-simple-agent)

### Lokal Geliştirme

```bash
# Bağımlılıkları yükle
npm install

# Vercel dev server başlat
npm run dev

# Tarayıcıda aç
open http://localhost:3000
```

## 📡 API Endpoints

### 1. Ana Endpoint
```bash
GET /api
```

Yanıt:
```json
{
  "name": "🦞 OpenClaw Simple Agent",
  "version": "1.0.0",
  "status": "running",
  "endpoints": {
    "chat": "/api/chat",
    "github": "/api/github",
    "analyze": "/api/analyze",
    "health": "/api/health"
  }
}
```

### 2. Chat API
```bash
POST /api/chat
Content-Type: application/json

{
  "message": "Merhaba!",
  "context": {}
}
```

Yanıt:
```json
{
  "success": true,
  "response": "\"Merhaba!\" hakkında size nasıl yardımcı olabilirim? 🦞",
  "timestamp": "2026-02-16T14:00:00.000Z"
}
```

### 3. GitHub Analizi
```bash
GET /api/github?url=https://github.com/openclaw/openclaw
```

Yanıt:
```json
{
  "success": true,
  "url": "https://github.com/openclaw/openclaw",
  "analysis": "🔍 GitHub Repo Analizi\n\n📦 openclaw/openclaw\n...",
  "timestamp": "2026-02-16T14:00:00.000Z"
}
```

### 4. Metin Analizi
```bash
POST /api/analyze
Content-Type: application/json

{
  "text": "const x = 1;",
  "filename": "code.js"
}
```

Yanıt:
```json
{
  "success": true,
  "analysis": {
    "filename": "code.js",
    "stats": {
      "lines": 1,
      "words": 3,
      "chars": 12
    }
  }
}
```

### 5. Health Check
```bash
GET /api/health
```

Yanıt:
```json
{
  "status": "healthy",
  "timestamp": "2026-02-16T14:00:00.000Z"
}
```

## 💻 Kullanım Örnekleri

### JavaScript/Node.js

```javascript
// Chat
const response = await fetch('https://your-app.vercel.app/api/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ message: 'Merhaba!' })
});
const data = await response.json();
console.log(data.response);

// GitHub analizi
const ghResponse = await fetch(
  'https://your-app.vercel.app/api/github?url=https://github.com/openclaw/openclaw'
);
const ghData = await ghResponse.json();
console.log(ghData.analysis);
```

### cURL

```bash
# Chat
curl -X POST https://your-app.vercel.app/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "TODO app yaz"}'

# GitHub
curl "https://your-app.vercel.app/api/github?url=https://github.com/openclaw/openclaw"

# Analiz
curl -X POST https://your-app.vercel.app/api/analyze \
  -H "Content-Type: application/json" \
  -d '{"text": "const x = 1;", "filename": "code.js"}'
```

### Python

```python
import requests

# Chat
response = requests.post(
    'https://your-app.vercel.app/api/chat',
    json={'message': 'Merhaba!'}
)
print(response.json()['response'])

# GitHub
response = requests.get(
    'https://your-app.vercel.app/api/github',
    params={'url': 'https://github.com/openclaw/openclaw'}
)
print(response.json()['analysis'])
```

## 🔧 Yapılandırma

### Vercel Ortam Değişkenleri (Opsiyonel)

Vercel dashboard > Settings > Environment Variables:

```
NODE_ENV=production
```

### vercel.json

```json
{
  "version": 2,
  "builds": [
    {
      "src": "api/**/*.js",
      "use": "@vercel/node"
    }
  ]
}
```

## 📂 Proje Yapısı

```
openclaw-simple-agent/
├── api/                    # Serverless endpoints
│   ├── index.js           # Ana endpoint
│   ├── chat.js            # Chat API
│   ├── github.js          # GitHub analizi
│   └── analyze.js         # Metin analizi
├── lib/                    # Kütüphaneler
│   ├── agent.js           # Agent mantığı
│   └── github.js          # GitHub araçları
├── public/                 # Statik dosyalar
│   └── index.html         # Web UI
├── vercel.json            # Vercel config
├── package.json
└── README.md
```

## 🌐 Web UI (Opsiyonel)

`public/index.html` dosyasını oluşturarak basit bir web arayüzü ekleyebilirsiniz:

```html
<!DOCTYPE html>
<html>
<head>
  <title>🦞 OpenClaw Simple Agent</title>
</head>
<body>
  <h1>🦞 OpenClaw Simple Agent</h1>
  <p>API Endpoints:</p>
  <ul>
    <li><a href="/api">/api</a></li>
    <li><a href="/api/health">/api/health</a></li>
  </ul>
</body>
</html>
```

## 🎯 Kullanım Senaryoları

### 1. GitHub Bot
Webhook ile repo değişikliklerini takip edin:

```javascript
// Webhook handler
app.post('/webhook/github', async (req, res) => {
  const event = req.body;
  
  // Analiz et
  const analysis = await analyzeRepo(event.repository.url);
  
  // Slack/Discord'a gönder
  await sendNotification(analysis);
});
```

### 2. Slack Bot
Slack slash command ile entegre edin:

```javascript
// /openclaw analiz https://github.com/owner/repo
app.post('/slack/command', async (req, res) => {
  const { text } = req.body;
  
  const response = await fetch('/api/chat', {
    method: 'POST',
    body: JSON.stringify({ message: text })
  });
  
  return res.json(await response.json());
});
```

### 3. Chrome Extension
Tarayıcı eklentisi oluşturun:

```javascript
// background.js
chrome.runtime.onMessage.addListener(async (request, sender, sendResponse) => {
  if (request.action === 'analyze') {
    const response = await fetch('https://your-app.vercel.app/api/github', {
      method: 'GET',
      params: { url: request.url }
    });
    sendResponse(await response.json());
  }
});
```

## 🚨 Rate Limiting

GitHub Public API limitleri:
- **60 istek/saat** (authentication olmadan)
- **5000 istek/saat** (GitHub token ile - opsiyonel)

Token eklemek için (opsiyonel):

```javascript
// lib/github.js içinde
headers: {
  'Authorization': `token ${process.env.GITHUB_TOKEN}`
}
```

## 🤝 Katkıda Bulunma

1. Fork edin
2. Feature branch oluşturun (`git checkout -b feature/amazing`)
3. Commit edin (`git commit -m 'Add amazing feature'`)
4. Push edin (`git push origin feature/amazing`)
5. Pull Request açın

## 📝 Notlar

- Bu proje **eğitim amaçlıdır**
- OpenClaw'ın basitleştirilmiş serverless versiyonudur
- API key gerektirmez, tamamen ücretsiz
- Vercel free tier limitleri geçerlidir
- GitHub Public API kullanır

## 📄 Lisans

MIT - Detaylar için [LICENSE](LICENSE) dosyasına bakın

## 🙏 Teşekkürler

- [OpenClaw](https://github.com/openclaw/openclaw) - İlham kaynağı
- [Vercel](https://vercel.com) - Serverless platform
- [GitHub API](https://docs.github.com/en/rest) - Public API

## 🔗 Bağlantılar

- [OpenClaw Docs](https://docs.openclaw.ai)
- [Vercel Docs](https://vercel.com/docs)
- [GitHub API Docs](https://docs.github.com/en/rest)

---

**Deploy ve kullanmaya başlayın! 🚀**

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/openclaw-simple-agent)
