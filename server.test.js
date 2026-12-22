const {test} = require('node:test');
const assert = require('node:assert/strict');
const app = require('./server');
test('frontend health endpoint', async () => {
  const server = app.listen(0);
  try {
    const response = await fetch(`http://127.0.0.1:${server.address().port}/health`);
    assert.equal(response.status, 200);
    assert.equal((await response.json()).status, 'ok');
  } finally { server.closeAllConnections(); server.close(); }
});
