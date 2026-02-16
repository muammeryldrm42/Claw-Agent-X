/**
 * Text Analysis API Endpoint
 * POST /api/analyze
 */

export default async function handler(req, res) {
  // CORS
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { text, filename } = req.body;

    if (!text) {
      return res.status(400).json({
        error: 'Bad Request',
        message: 'text parametresi gerekli'
      });
    }

    const lines = text.split('\n');
    const words = text.split(/\s+/).filter(Boolean);
    const chars = text.length;

    const analysis = {
      filename: filename || 'text',
      stats: {
        lines: lines.length,
        words: words.length,
        chars: chars,
        avgLineLength: (chars / lines.length).toFixed(2),
        avgWordLength: (chars / words.length).toFixed(2)
      },
      preview: lines.slice(0, 10).join('\n'),
      timestamp: new Date().toISOString()
    };

    return res.status(200).json({
      success: true,
      analysis
    });

  } catch (error) {
    console.error('Analyze error:', error);
    return res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
}
