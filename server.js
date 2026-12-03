require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
app.disable('x-powered-by');
app.use(express.json({ limit: '20kb' }));
app.use(express.static(path.join(__dirname, 'public'), { extensions: ['html'] }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'zoo-hotel' });
});

// Booking and account APIs will be enabled after Supabase Auth and RLS are wired
// to the actual project schema. Do not expose service-role credentials to browsers.
app.all('/api/bookings', (_req, res) => {
  res.status(503).json({
    success: false,
    message: 'Сохранение бронирований временно отключено до завершения безопасного подключения Supabase Auth.'
  });
});

app.listen(PORT, () => {
  console.log(`Zoo Hotel is running at http://localhost:${PORT}`);
});
