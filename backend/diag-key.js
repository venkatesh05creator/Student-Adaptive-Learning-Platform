const https = require('https');

const apiKey = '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';

const options = {
  hostname: 'openrouter.ai',
  port: 443,
  path: '/api/v1/auth/key',
  method: 'GET',
  headers: {
    'Authorization': `Bearer ${apiKey}`
  }
};

const req = https.request(options, res =\u003e {
  console.log(`Status: ${res.statusCode}`);
  res.on('data', d =\u003e {
    process.stdout.write(d);
  });
});

req.on('error', error =\u003e {
  console.error(error);
});

req.end();
