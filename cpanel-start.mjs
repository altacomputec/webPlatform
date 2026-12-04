import http from 'node:http';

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
