/**
 * GitHub Analysis API Endpoint
 * GET /api/github?url=https://github.com/owner/repo
 */

import { GitHubTool } from '../lib/github.js';

export default async function handler(req, res) {
  // CORS
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { url } = req.query;

    if (!url) {
      return res.status(400).json({
        error: 'Bad Request',
        message: 'url parametresi gerekli',
        example: '/api/github?url=https://github.com/openclaw/openclaw'
      });
    }

    const githubTool = new GitHubTool();
    const analysis = await githubTool.analyzeRepository(url);

    return res.status(200).json({
      success: true,
      url,
      analysis,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('GitHub error:', error);
    return res.status(500).json({
      error: 'Internal Server Error',
      message: error.message
    });
  }
}
