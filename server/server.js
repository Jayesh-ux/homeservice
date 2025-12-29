const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ status: 'Server OK', port: PORT }));
app.get('/api/test', (req, res) => res.json({ message: 'HomeService API running!' }));

console.log('Starting server without MongoDB...');

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
