import { env } from 'cloudflare:workers';
import { httpServerHandler } from 'cloudflare:node';
import { initialState } from '../backend/app.js';
import { createExpressApp } from '../backend/routes.js';
import html from '../public/index.html';
import js from '../public/app.js';
import css from '../public/style.css';

const database = env.DB;
const selectState = 'SELECT version,data FROM app_state WHERE id=1';

const store = {
  async read() {
    let row = await database.prepare(selectState).first();
    if (!row) {
      const state = await initialState();
      await database.prepare('INSERT OR IGNORE INTO app_state (id,version,data) VALUES(1,0,?)')
        .bind(JSON.stringify(state)).run();
      row = await database.prepare(selectState).first();
    }
    return { version: row.version, data: JSON.parse(row.data) };
  },

  async write(data, version) {
    const result = await database.prepare('UPDATE app_state SET data=?,version=version+1 WHERE id=1 AND version=?')
      .bind(JSON.stringify(data), version).run();
    return result.meta.changes === 1;
  },
};

const app = createExpressApp(store, req => req.get('x-clientflow-request-origin'));
app.use((req, res) => {
  const [body, type] = req.path === '/app.js' ? [js, 'text/javascript']
    : req.path === '/style.css' ? [css, 'text/css'] : [html, 'text/html'];
  res.set('X-Content-Type-Options', 'nosniff');
  res.set('Cache-Control', 'no-cache');
  res.type(type).send(body);
});

const port = 3000;
app.listen(port);
const handler = httpServerHandler({ port });

export default {
  fetch(request, env, ctx) {
    const headers = new Headers(request.headers);
    headers.set('x-clientflow-request-origin', new URL(request.url).origin);
    return handler.fetch(new Request(request, { headers }), env, ctx);
  },
};
