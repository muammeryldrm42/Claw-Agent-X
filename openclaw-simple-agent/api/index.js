/**
 * OpenClaw Simple Agent - Vercel Serverless API
 * API key gerektirmez, tamamen ücretsiz!
 */

export default async function handler(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  const { pathname } = new URL(req.url, `http://${req.headers.host}`);

  // Ana sayfa
  if (pathname === '/' || pathname === '/api') {
    return res.status(200).json({
      name: '🦞 OpenClaw Simple Agent',
      version: '1.0.0',
      status: 'running',
      endpoints: {
        chat: '/api/chat',
        github: '/api/github',
        analyze: '/api/analyze',
        health: '/api/health'
      },
      message: 'API key gerektirmez! Tamamen ücretsiz.',
      docs: 'https://github.com/yourusername/openclaw-simple-agent'
    });
  }

  // Health check
  if (pathname === '/api/health') {
    return res.status(200).json({
      status: 'healthy',
      timestamp: new Date().toISOString()
    });
  }

  // 404
  return res.status(404).json({
    error: 'Not Found',
    message: 'Endpoint bulunamadı',
    availableEndpoints: ['/api', '/api/chat', '/api/github', '/api/analyze', '/api/health']
  });
}
