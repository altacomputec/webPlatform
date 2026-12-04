import 'dotenv/config';
import http from 'node:http';

// Ensure live cPanel production serves the built dist/ bundle even if NODE_ENV wasn't configured in the panel.
if (!process.env.NODE_ENV) {
  process.env.NODE_ENV = 'production';
}

// cPanel assigns an application port through PORT. The app currently requests
// port 3000 directly, so adapt that listen call to the port cPanel's proxy uses.
const cpanelPort = Number.parseInt(process.env.PORT ?? '', 10);
if (Number.isInteger(cpanelPort) && cpanelPort > 0) {
  const listen = http.Server.prototype.listen;
  http.Server.prototype.listen = function (port, ...args) {
    return listen.call(this, typeof port === 'number' ? cpanelPort : port, ...args);
  };
}

await import('./server.ts');
