const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());

// Serve static files from public/
app.use(express.static(path.join(__dirname, 'public')));

// API route placeholders (replace with real logic or forward to Railway backend)
app.get('/api/links/:code', (req, res) => {
  res.status(404).json({ error: 'Not implemented yet' });
});

app.post('/api/verify/send', (req, res) => {
  res.status(501).json({ error: 'Backend not wired yet' });
});

// SPA fallback: all other routes return the corresponding HTML
app.get('*', (req, res) => {
  const page = req.path === '/' ? 'admin.html' : req.path.slice(1);
  res.sendFile(path.join(__dirname, 'public', page), (err) => {
    if (err) res.sendFile(path.join(__dirname, 'public', 'admin.html'));
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});
