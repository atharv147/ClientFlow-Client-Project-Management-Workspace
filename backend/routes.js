import express from 'express';
import { api } from './app.js';

export function createExpressApp(store, requestOrigin) {
  const app = express();
  app.disable('x-powered-by');

  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', application: 'ClientFlow', backend: 'Express' });
  });

  app.use('/api', express.text({ type: 'application/json', limit: '30kb' }), async (req, res) => {
    const method = req.method;
    const origin = requestOrigin(req);
    const request = new Request(new URL(req.originalUrl, origin), {
      method,
      headers: req.headers,
      body: ['GET', 'HEAD'].includes(method) ? undefined : req.body || '{}',
    });
    const result = await api(request, store);
    res.status(result.status);
    result.headers.forEach((value, key) => res.setHeader(key, value));
    res.send(await result.text());
  });

  app.use('/api', (error, req, res, next) => {
    res.status(error.status === 413 ? 413 : 500).json({
      error: error.status === 413 ? 'Request too large.' : 'Server error.',
    });
  });
  return app;
}
