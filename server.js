const express = require('express');
const app = express();
app.get('/health', (req, res) => res.json({status: 'ok', service: 'express-frontend'}));
app.get('/', (req, res) => res.type('html').send('<h1>Flask + Express CI/CD</h1><p>Deployed with Jenkins on EC2. Release webhook-v1.</p><a href="/api/health">Backend health</a>'));
app.get('/api/health', async (req, res) => {
  try {
    const response = await fetch((process.env.BACKEND_URL || 'http://127.0.0.1:5000') + '/api/health', {signal: AbortSignal.timeout(5000)});
    res.status(response.status).json(await response.json());
  } catch { res.status(502).json({status: 'backend unavailable'}); }
});
if (require.main === module) app.listen(3000, '0.0.0.0');
module.exports = app;
