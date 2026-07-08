const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const config = require('./config');
const routes = require('./routes');
const { globalLimiter } = require('./middleware/rateLimiter');
const errorHandler = require('./middleware/errorHandler');
const AppError = require('./utils/AppError');

const app = express();

// Security headers (XSS, clickjacking, MIME sniffing, etc.)
app.use(helmet());

// CORS — only allow configured origins
app.use(
  cors({
    origin: config.cors.origin,
    methods: ['GET', 'POST', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// Request logging
if (config.nodeEnv === 'development') {
  app.use(morgan('dev'));
}

// Rate limiting on all routes
app.use(globalLimiter);

// Parse JSON bodies (with size limit to prevent payload abuse)
app.use(express.json({ limit: '100kb' }));

// API routes
app.use('/api/v1', routes);

// 404 handler
app.use((req, res, next) => {
  next(new AppError(`Route ${req.method} ${req.originalUrl} not found`, 404));
});

// Centralized error handler (must be last)
app.use(errorHandler);

module.exports = app;
