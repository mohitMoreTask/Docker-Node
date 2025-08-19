const express = require('express');
const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

// Health check route
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', service: 'service2' });
});

// Sample data endpoint
app.get('/api/data', (req, res) => {
  res.json({
    message: 'Hello from Service 2',
    timestamp: new Date()
  });
});

app.listen(PORT, () => {
  console.log(`Service 2 is running on port ${PORT}`);
});
