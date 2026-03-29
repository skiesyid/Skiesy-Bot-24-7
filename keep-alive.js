const express = require('express');
const app = express();

app.listen(3000, () => {
  console.log('🌐 Keep-alive server running on port 3000');
});

// Endpoint untuk Uptime Robot / cron job ping
app.get('/', (req, res) => {
  res.send('✅ Bot masih aktif!');
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

// Export untuk dipanggil di index.js
module.exports = app;
