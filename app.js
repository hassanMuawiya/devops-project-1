const express = require('express');
const client = require('prom-client');

const app = express();

// Default metrics collect karo (CPU, memory, etc.)
const collectDefaultMetrics = client.collectDefaultMetrics;
collectDefaultMetrics();

// Custom metric — kitni requests aayi
const httpRequestCounter = new client.Counter({
  name: 'http_requests_total',
  help: 'Total number of HTTP requests',
  labelNames: ['method', 'route']
});

app.use(express.json());

app.get('/', (req, res) => {
  httpRequestCounter.inc({ method: 'GET', route: '/' });
  res.json({ 
    status: 'OK',
    message: 'DevOps Project 1 is Running!',
    version: '1.0.0'
  });
});

app.get('/health', (req, res) => {
  httpRequestCounter.inc({ method: 'GET', route: '/health' });
  res.json({ health: 'healthy' });
});

// Yeh naya endpoint hai — Prometheus yahan se data uthayega
app.get('/metrics', async (req, res) => {
  res.set('Content-Type', client.register.contentType);
  res.end(await client.register.metrics());
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
