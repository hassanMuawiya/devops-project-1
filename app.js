const express = require('express');
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ 
    status: 'OK',
    message: 'DevOps Project 1 is Running!',
    version: '1.0.0'
  });
});

app.get('/health', (req, res) => {
  res.json({ health: 'healthy' });
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
