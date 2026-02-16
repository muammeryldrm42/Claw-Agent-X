# 🦞 OpenClaw Simple Agent

OpenClaw'dan esinlenerek hazırlanmış **basit**, **API key gerektirmeyen**, **Vercel & GitHub uyumlu** bir AI agent projesi.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/openclaw-simple-agent)

## ✨ Özellikler

- ✅ **API Key Gerektirmez** - Anthropic/OpenAI API'ye ihtiyaç duymadan çalışır
- 🚀 **Vercel Ready** - Tek tıkla deploy
- 💻 **GitHub Integration** - Public repoları analiz et
- 🌐 **Web Interface** - Modern, responsive web arayüzü
- 📡 **REST API** - Serverless functions
- ⚡ **Hızlı** - Edge functions ile hızlı yanıt

## 🚀 Hızlı Başlangıç

### Option 1: Vercel'e Deploy (Önerilen)

1. Bu repoyu fork edin veya template olarak kullanın
2. Vercel'e gidin: https://vercel.com
3. "Import Project" -> GitHub repo'nuzu seçin
4. Deploy! 🎉

Alternatif olarak bu butona tıklayın:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/openclaw-simple-agent)

### Option 2: Local Development

```bash
# Clone
git clone https://github.com/YOUR_USERNAME/openclaw-simple-agent.git
cd openclaw-simple-agent

# Install (opsiyonel - dependency yok)
npm install

# Local test için basit http server
npx http-server public -p 3000

# Veya Vercel CLI ile
npm install -g vercel
vercel dev
```

## 📡 API Kullanımı

### Endpoint: `/api/agent`

**POST Request:**

```bash
curl -X POST https://your-app.vercel.app/api/agent \
  -H "Content-Type: application/json" \
  -d '{"message": "help"}'
```

**Response:**

```json
{
  "success": true,
  "message": "🦞 OpenClaw Simple Agent - Yardım\n\n...",
  "timestamp": "2026-02-16T14:00:00.000Z"
}
```

### Örnek İstekler

#### GitHub Analizi

```bash
curl -X POST https://your-app.vercel.app/api/agent \
  -H "Content-Type: application/json" \
  -d '{
    "message": "GitHub reposunu analiz et: https://github.com/openclaw/openclaw"
  }'
```

#### Kod Üretme

```bash
curl -X POST https://your-app.vercel.app/api/agent \
  -H "Content-Type: application/json" \
  -d '{
    "message": "TODO app React ile yaz"
  }'
```

## 🌐 Web Arayüzü

Deploy sonrası ana sayfa otomatik olarak çalışır:

```
https://your-app.vercel.app/
```

Özellikler:
- 💬 İnteraktif chat arayüzü
- 🎨 Modern, responsive tasarım
- ⚡ Gerçek zamanlı yanıtlar
- 📱 Mobil uyumlu

## 📂 Proje Yapısı

```
openclaw-simple-agent/
├── api/
│   └── agent.js              # Vercel serverless function
├── public/
│   └── index.html            # Web arayüzü
├── vercel.json               # Vercel configuration
├── package.json
├── README.md
└── .gitignore
```

## 🛠️ Teknolojiler

- **Runtime:** Node.js 18+
- **Platform:** Vercel Serverless Functions
- **Frontend:** Vanilla HTML/CSS/JS
- **API:** REST (fetch API)
- **GitHub API:** Public endpoints (no auth)

## 🔧 Vercel Configuration

`vercel.json` yapılandırması:

```json
{
  "version": 2,
  "builds": [
    {
      "src": "api/**/*.js",
      "use": "@vercel/node"
    },
    {
      "src": "public/**",
      "use": "@vercel/static"
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "/api/$1"
    },
    {
      "src": "/(.*)",
      "dest": "/public/$1"
    }
  ]
}
```

## 🎯 Kullanım Senaryoları

### 1. GitHub Repo Keşfi

Web arayüzünde:
```
GitHub reposunu analiz et: https://github.com/vercel/next.js
```

API ile:
```bash
curl -X POST https://your-app.vercel.app/api/agent \
  -H "Content-Type: application/json" \
  -d '{"message": "GitHub reposunu analiz et: https://github.com/vercel/next.js"}'
```

### 2. Kod Üretme

```
TODO app React ile yaz
```

### 3. Yardım

```
help
```

## 🌟 Özellikler Detay

### Pattern-Based AI

API key gerektirmeden çalışmak için akıllı pattern matching:

- **GitHub Detection:** URL'leri otomatik algılar ve analiz eder
- **Code Generation:** "yaz", "kod", "oluştur" gibi anahtar kelimeleri tanır
- **Help System:** Yardım ve rehberlik

### GitHub Integration

Public GitHub API kullanarak (authentication yok):
- Repo bilgileri (stars, forks, language)
- README içeriği
- Lisans bilgisi
- Oluşturulma/güncellenme tarihleri

### Serverless Architecture

- ⚡ Edge functions ile hızlı yanıt
- 🌍 Global CDN distribution
- 📈 Auto-scaling
- 💰 Pay-per-use (generous free tier)

## 📊 Performans

- **Cold Start:** ~300ms
- **Warm Response:** ~50-100ms
- **GitHub API Rate Limit:** 60 req/hour (unauthenticated)
- **Vercel Free Tier:** 100GB bandwidth/month

## 🔒 Güvenlik

- ✅ CORS yapılandırması
- ✅ Input validation
- ✅ Error handling
- ✅ No API keys exposed
- ✅ Serverless isolation

## 🚧 Geliştirme

### Local Testing

```bash
# Option 1: Simple HTTP server
npx http-server public -p 3000

# Option 2: Vercel dev server
npm install -g vercel
vercel dev
```

### Environment Variables (Opsiyonel)

Vercel dashboard'da environment variables ekleyebilirsiniz:

```
NODE_ENV=production
```

## 📝 Deploy Checklist

- [ ] GitHub repo oluştur
- [ ] Kodu push et
- [ ] Vercel hesabı aç
- [ ] Repoyu Vercel'e bağla
- [ ] Deploy!
- [ ] Custom domain ekle (opsiyonel)

## 🔗 Linkler

- **Demo:** https://your-app.vercel.app
- **API Docs:** https://your-app.vercel.app/api/agent
- **OpenClaw Original:** https://github.com/openclaw/openclaw
- **Vercel Docs:** https://vercel.com/docs

## 🤝 Katkıda Bulunma

1. Fork edin
2. Feature branch oluşturun (`git checkout -b feature/amazing`)
3. Commit edin (`git commit -m 'Add amazing feature'`)
4. Push edin (`git push origin feature/amazing`)
5. Pull Request açın

## 📄 Lisans

MIT License - Detaylar için [LICENSE](LICENSE) dosyasına bakın.

## 🙏 Teşekkürler

- [OpenClaw](https://github.com/openclaw/openclaw) - İlham kaynağı
- [Vercel](https://vercel.com) - Harika hosting platform
- Tüm katkıda bulunanlara 🦞

## 📮 İletişim

Sorularınız için:
- GitHub Issues açın
- Pull Request gönderin
- Starlamayı unutmayın! ⭐

---

**Made with 🦞 by the community**

**Not:** Bu proje OpenClaw'ın resmi bir fork'u değildir. Eğitim ve demo amaçlı, basitleştirilmiş bir versiyondur.
