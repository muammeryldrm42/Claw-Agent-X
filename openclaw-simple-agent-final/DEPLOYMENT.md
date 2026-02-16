# 🚀 Deployment Guide

OpenClaw Simple Agent'ı Vercel'e deploy etme rehberi.

## Hızlı Deploy (5 Dakika)

### 1. GitHub'a Push

```bash
# Repo oluştur
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/openclaw-simple-agent.git
git push -u origin main
```

### 2. Vercel'e Bağla

1. https://vercel.com adresine git
2. GitHub ile giriş yap
3. "New Project" tıkla
4. Repo'nu seç: `openclaw-simple-agent`
5. "Deploy" tıkla

**İşte bu kadar! 🎉**

URL: `https://your-project.vercel.app`

## Detaylı Adımlar

### GitHub Repository Oluşturma

1. https://github.com/new adresine git
2. Repository name: `openclaw-simple-agent`
3. Public veya Private seç
4. "Create repository" tıkla

### Local'den Push

```bash
cd openclaw-simple-agent

# Git init (eğer henüz yapmadıysanız)
git init

# Dosyaları ekle
git add .

# Commit
git commit -m "🦞 OpenClaw Simple Agent - Initial commit"

# Remote ekle
git remote add origin https://github.com/YOUR_USERNAME/openclaw-simple-agent.git

# Push
git branch -M main
git push -u origin main
```

### Vercel Dashboard

1. **Sign Up/Login**
   - https://vercel.com
   - GitHub ile giriş yap

2. **Import Project**
   - "Add New..." -> "Project"
   - "Import Git Repository"
   - Repo'nuzu seçin

3. **Configure Project**
   - Project Name: `openclaw-simple-agent` (veya istediğiniz)
   - Framework Preset: "Other"
   - Root Directory: `./`
   - Build Command: (boş bırak)
   - Output Directory: `public`
   - Install Command: (boş bırak)

4. **Environment Variables** (Opsiyonel)
   - Şimdilik gerekmiyor
   - İleride ekleyebilirsiniz

5. **Deploy**
   - "Deploy" butonuna tıkla
   - 30-60 saniye bekle
   - 🎉 Deploy tamamlandı!

## Deploy Sonrası

### URL'inizi Bulma

Deploy tamamlandıktan sonra:

```
https://openclaw-simple-agent.vercel.app
# veya
https://openclaw-simple-agent-YOUR_USERNAME.vercel.app
```

### Test Etme

**Web Arayüzü:**
```
https://your-app.vercel.app/
```

**API Endpoint:**
```bash
curl -X POST https://your-app.vercel.app/api/agent \
  -H "Content-Type: application/json" \
  -d '{"message": "help"}'
```

**GitHub Analizi:**
```bash
curl -X POST https://your-app.vercel.app/api/agent \
  -H "Content-Type: application/json" \
  -d '{"message": "GitHub reposunu analiz et: https://github.com/vercel/next.js"}'
```

## Custom Domain (Opsiyonel)

### Vercel Domain Ekleme

1. Vercel Dashboard -> Project Settings
2. "Domains" tab
3. Domain ekle: `myclaw.com`
4. DNS ayarlarını yap:

```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

5. Verify et
6. 🎉 Custom domain hazır!

## Otomatik Deployment

Her `git push` sonrası otomatik deploy:

```bash
# Kod değişikliği yap
vim api/agent.js

# Commit & push
git add .
git commit -m "Update agent logic"
git push

# Vercel otomatik deploy eder!
# URL'de değişiklik göreceksiniz
```

### Preview Deployments

Her Pull Request için önizleme:

1. Yeni branch oluştur
```bash
git checkout -b feature/new-feature
```

2. Değişiklik yap ve push et
```bash
git push origin feature/new-feature
```

3. GitHub'da PR aç

4. Vercel otomatik preview URL oluşturur:
```
https://openclaw-simple-agent-git-feature-new-feature-username.vercel.app
```

## Environment Variables

### Vercel Dashboard'da Ekleme

1. Project Settings -> Environment Variables
2. "Add" tıkla
3. Örnek:

```
Name: NODE_ENV
Value: production
Environment: Production
```

### Code'da Kullanma

```javascript
// api/agent.js
const isDev = process.env.NODE_ENV === 'development';
```

## Monitoring & Logs

### Real-time Logs

1. Vercel Dashboard -> Project
2. "Deployments" tab
3. Son deployment'ı tıkla
4. "Functions" tab -> Log'ları gör

### Analytics

1. Project Settings -> Analytics
2. Enable Analytics
3. Traffic, performance, errors görüntüle

## Troubleshooting

### Build Failed

**Error:** Module not found

**Çözüm:** `package.json` kontrol et

```json
{
  "type": "module"
}
```

### 404 Error

**Error:** Function not found

**Çözüm:** `vercel.json` routes kontrol et

```json
{
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "/api/$1"
    }
  ]
}
```

### CORS Error

**Error:** CORS policy blocked

**Çözüm:** Headers ekle (`api/agent.js`)

```javascript
res.setHeader('Access-Control-Allow-Origin', '*');
```

### Cold Start Slow

**Problem:** İlk istek yavaş

**Çözüm:** Normal - serverless cold start (~300ms)

**Optimization:** Edge functions kullan (Pro plan)

## Performance Optimization

### Edge Functions (Pro)

1. Vercel Dashboard -> Settings
2. "Functions" tab
3. Enable Edge Functions
4. Deploy again

### Caching

```javascript
// api/agent.js
export const config = {
  runtime: 'edge',
};

// Add cache headers
res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate');
```

### Image Optimization

```html
<!-- public/index.html -->
<img src="logo.png" loading="lazy" />
```

## Security

### Rate Limiting (Gelişmiş)

```javascript
// api/agent.js
import { rateLimit } from '@vercel/edge';

const limiter = rateLimit({
  interval: '1m',
  uniqueTokenPerInterval: 500,
});

export default async function handler(req, res) {
  await limiter.check(res, 10, 'CACHE_TOKEN'); // 10 req/min
  // ...
}
```

### API Key Protection (İsteğe bağlı)

```javascript
// api/agent.js
const apiKey = req.headers['x-api-key'];
if (apiKey !== process.env.API_KEY) {
  return res.status(401).json({ error: 'Unauthorized' });
}
```

## Backup & Rollback

### Previous Deployment'a Dön

1. Vercel Dashboard -> Deployments
2. Önceki deployment'ı bul
3. "..." -> "Promote to Production"
4. 🎉 Rollback tamamlandı!

### GitHub'dan Rollback

```bash
git revert HEAD
git push
```

## CI/CD (GitHub Actions)

`.github/workflows/ci.yml` otomatik çalışır:

- ✅ Her push'ta test
- ✅ JSON validation
- ✅ File structure check
- ✅ PR preview

## Costs

### Vercel Free Tier

- ✅ 100GB bandwidth/month
- ✅ 100 deployments/day
- ✅ Unlimited preview deployments
- ✅ SSL certificates
- ✅ Edge Network

**OpenClaw Simple Agent için yeterli!**

### Pro Plan (Opsiyonel)

- $20/month/member
- Edge Functions
- Advanced Analytics
- Team collaboration

## Support

### Vercel Support

- Community: https://github.com/vercel/vercel/discussions
- Docs: https://vercel.com/docs
- Twitter: @vercel

### Project Issues

- GitHub Issues: https://github.com/YOUR_USERNAME/openclaw-simple-agent/issues

## Checklist

Deployment öncesi:

- [ ] `vercel.json` mevcut
- [ ] `api/agent.js` mevcut
- [ ] `public/index.html` mevcut
- [ ] `.gitignore` mevcut
- [ ] README güncel
- [ ] GitHub'a push edildi
- [ ] Vercel'e bağlandı
- [ ] Deploy tamamlandı
- [ ] Test edildi
- [ ] URL çalışıyor

## 🎉 Tebrikler!

OpenClaw Simple Agent'ınız artık canlıda!

**Next Steps:**
1. Custom domain ekle
2. Analytics enable et
3. Social media'da paylaş
4. Star'lamayı unutma ⭐

---

**Sorun mu var?** GitHub Issues aç veya Vercel support'a ulaş!
