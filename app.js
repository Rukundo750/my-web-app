const http = require('http');

function handler(req, res) {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello from Jenkins CI/CD!\n');
}

if (require.main === module) {
  http.createServer(handler).listen(3000, () => console.log('Server running on port 3000'));
}

module.exports = { handler };