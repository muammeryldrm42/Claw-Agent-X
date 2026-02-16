# 🚀 Deployment Kılavuzu

OpenClaw Simple Agent'ı Vercel'e deploy etmek için adım adım rehber.

## 🎯 Hızlı Deploy (3 Dakika)

### 1. GitHub'a Yükle

```bash
# Yeni repo oluştur (GitHub'da)
# Sonra:

git init
git add .
git commit -m "Initial commit: OpenClaw Simple Agent"
git branch -M main
git remote add origin https://github.com/KULLANICI_ADINIZ/openclaw-simple-agent.git
git push -u origin main
```

### 2. Vercel'e Deploy

**Seçenek A: Tek Tıkla Deploy**

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/KULLANICI_ADINIZ/openclaw-simple-agent)

**Seçenek B: Manuel Deploy**

1. https://vercel.com adresine git
2. "Add New Project" tıkla
3. GitHub repo'nuzu bul ve seç
4. "Deploy" tıkla
5. Bitti! 🎉

## 📋 Detaylı Adımlar

### Adım 1: Projeyi Hazırla

```bash
# Projeyi indir veya klonla
cd openclaw-simple-agent

# Bağımlılıkları kontrol et
cat package.json
```

### Adım 2: GitHub Repository Oluştur

1. https://github.com/new adresine git
2. Repository adı: `openclaw-simple-agent`
3. Public veya Private seç
4. **README ekleme** - Hayır (zaten var)
5. "Create repository"

### Adım 3: Kodu GitHub'a Push'la

```bash
git init
git add .
git commit -m "🦞 Initial commit"
git branch -M main
git remote add origin https://github.com/KULLANICI_ADINIZ/openclaw-simple-agent.git
git push -u origin main
```

### Adım 4: Vercel ile Deploy

#### Vercel CLI (Gelişmiş)

```bash
# Vercel CLI kur
npm install -g vercel

# Login
vercel login

# Deploy
vercel

# Production deploy
vercel --prod
```

#### Vercel Dashboard (Önerilen)

1. https://vercel.com/login
2. "Add New" > "Project"
3. "Import Git Repository"
4. GitHub repo'nuzu seç
5. Configure:
   - **Framework Preset:** Other
   - **Build Command:** (boş bırak)
   - **Output Directory:** (boş bırak)
6. "Deploy" tıkla

### Adım 5: Domain Ayarla (Opsiyonel)

1. Vercel Dashboard > Project
2. "Settings" > "Domains"
3. Custom domain ekle veya `*.vercel.app` kullan

## 🔧 Yapılandırma

### Environment Variables (Opsiyonel)

Vercel Dashboard > Settings > Environment Variables:

```
NODE_ENV=production
```

GitHub token eklemek isterseniz (rate limit artışı için):

```
GITHUB_TOKEN=ghp_your_token_here
```

### vercel.json Ayarları

Projede zaten mevcut, değiştirmenize gerek yok:

```json
{
  "version": 2,
  "builds": [
    {
      "src": "api/**/*.js",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "/api/$1"
    },
    {
      "src": "/(.*)",
      "dest": "/api/index.js"
    }
  ]
}
```

## ✅ Deploy Sonrası Kontrol

### 1. API Testi

```bash
# Ana endpoint
curl https://your-app.vercel.app/api

# Health check
curl https://your-app.vercel.app/api/health

# Chat test
curl -X POST https://your-app.vercel.app/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Merhaba!"}'

# GitHub test
curl "https://your-app.vercel.app/api/github?url=https://github.com/openclaw/openclaw"
```

### 2. Web UI Testi

Tarayıcıda:
- `https://your-app.vercel.app`
- Chat demo'yu dene
- API linklerini kontrol et

### 3. Logs Kontrolü

Vercel Dashboard > Deployments > [Son deployment] > "View Function Logs"

## 🐛 Sorun Giderme

### Deploy Başarısız

**Hata:** "Build failed"

```bash
# Lokal test
npm install
npm run dev

# package.json kontrol
cat package.json
```

**Hata:** "Serverless Function Timeout"

vercel.json'a ekle:

```json
{
  "functions": {
    "api/**/*.js": {
      "maxDuration": 10
    }
  }
}
```

### API Çalışmıyor

**CORS Hatası:**

API dosyalarında CORS headers var mı kontrol et:

```javascript
res.setHeader('Access-Control-Allow-Origin', '*');
```

**404 Hatası:**

vercel.json routes kontrol et:

```json
"routes": [
  {
    "src": "/api/(.*)",
    "dest": "/api/$1"
  }
]
```

### GitHub API Rate Limit

**Hata:** "API rate limit exceeded"

GitHub token ekle (Adım 4'e bak):

```bash
# Vercel Dashboard > Environment Variables
GITHUB_TOKEN=ghp_your_token_here
```

## 🔄 Güncelleme

```bash
# Kod değişiklikleri yap
git add .
git commit -m "Update: ..."
git push

# Vercel otomatik deploy eder!
```

## 📊 Monitoring

### Vercel Analytics

1. Dashboard > Project > Analytics
2. Request counts, response times
3. Error rates

### Logs

```bash
# Vercel CLI ile
vercel logs

# Dashboard'da
Deployments > Logs
```

## 🎨 Özelleştirme

### 1. Custom Domain

```bash
# Vercel CLI
vercel domains add your-domain.com

# veya Dashboard'da
Settings > Domains > Add
```

### 2. API Endpoint Değiştir

`api/` klasöründe yeni dosya oluştur:

```javascript
// api/custom.js
export default async function handler(req, res) {
  res.json({ message: 'Custom endpoint!' });
}
```

### 3. Web UI Özelleştir

`public/index.html` düzenle:

```html
<style>
  /* Kendi stilinizi ekleyin */
</style>
```

## 📈 Production Best Practices

1. **Environment Variables:** Hassas bilgileri env'de tut
2. **Error Handling:** Tüm endpoint'lerde try-catch
3. **Rate Limiting:** Vercel otomatik sağlar
4. **Monitoring:** Vercel Analytics kullan
5. **Caching:** Vercel Edge Cache otomatik

## 🔗 Yararlı Linkler

- [Vercel Docs](https://vercel.com/docs)
- [Serverless Functions](https://vercel.com/docs/concepts/functions/serverless-functions)
- [Environment Variables](https://vercel.com/docs/concepts/projects/environment-variables)
- [Custom Domains](https://vercel.com/docs/concepts/projects/domains)

## 💡 İpuçları

1. **Free Tier:** 100GB bandwidth, sınırsız request
2. **Deploy Time:** ~30 saniye
3. **Auto Deploy:** Git push ile otomatik
4. **Preview URLs:** Her branch için ayrı URL
5. **Rollback:** Önceki versiyona dön (1 tık)

## ✨ Deploy Başarılı!

Tebrikler! 🎉 Artık OpenClaw Simple Agent'ınız yayında:

```
https://your-app.vercel.app
```

API'yi test et:
```bash
curl https://your-app.vercel.app/api/health
```

---

**Sorun mu var?** GitHub Issues'da paylaş!
