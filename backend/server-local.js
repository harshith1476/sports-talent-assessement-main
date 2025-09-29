const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');
const rateLimit = require('express-rate-limit');
const nodemailer = require('nodemailer');
require('dotenv').config();

// Import local database
const localDB = require('./database/localDB');

// Import routes
const authRoutes = require('./routes/authLocal');

// Import middleware
const logger = require('./utils/logger');

const app = express();

// Email transporter setup
const emailTransporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Verify email connection
emailTransporter.verify((error, success) => {
  if (error) {
    console.error('❌ Email server connection failed:', error);
    logger.error('Email server connection failed:', error);
  } else {
    console.log('✅ Email server is ready to send messages');
    logger.info('Email server is ready to send messages');
  }
});

// Security middleware
app.use(helmet());
app.use(cors({
  origin: [process.env.FRONTEND_URL || 'http://localhost:3000', 'http://localhost:3000'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Origin', 'X-Requested-With', 'Accept']
}));

// Rate limiting
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: 'Too many requests from this IP, please try again later.',
  standardHeaders: true,
  legacyHeaders: false,
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: 'Too many authentication attempts, please try again later.',
  standardHeaders: true,
  legacyHeaders: false,
});

app.use('/api/', generalLimiter);
app.use('/api/auth', authLimiter);

// Body parsing middleware
app.use(compression());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Logging middleware
if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('combined', { stream: { write: message => logger.info(message.trim()) } }));
}

// Health check endpoint
app.get('/health', (req, res) => {
  const stats = localDB.getUserStats();
  const healthCheck = {
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV,
    database: 'Local JSON Database - Connected',
    userStats: stats,
    memory: process.memoryUsage(),
    version: process.version
  };
  res.status(200).json(healthCheck);
});

// API routes
app.use('/api/auth', authRoutes);

// OTP Storage (in-memory for demo)
const otpStorage = new Map();

// Generate OTP endpoint
app.post('/api/auth/send-otp', async (req, res) => {
  try {
    const { email, purpose = 'password-reset' } = req.body;

    if (!email || !email.includes('@')) {
      return res.status(400).json({
        success: false,
        message: 'Valid email is required'
      });
    }

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    // Store OTP
    otpStorage.set(email, { otp, expiresAt, purpose, attempts: 0 });

    // Send OTP email
    const mailOptions = {
      from: `"SAI Sports Platform" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Your Verification Code - SAI Sports Platform',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 10px;">
          <div style="text-align: center; margin-bottom: 20px;">
            <h2 style="color: #667eea; margin: 0;">SAI Sports Talent Assessment</h2>
            <p style="color: #666; margin: 5px 0;">AI-Powered Sports Talent Identification</p>
          </div>
          
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 20px; border-radius: 8px; text-align: center; margin: 20px 0;">
            <p style="color: white; margin: 0 0 15px 0; font-size: 16px;">Your verification code is:</p>
            <div style="background: white; padding: 15px; border-radius: 8px; display: inline-block;">
              <h1 style="margin: 0; color: #667eea; letter-spacing: 8px; font-size: 32px;">${otp}</h1>
            </div>
          </div>
          
          <p style="color: #666; line-height: 1.6;">
            This verification code will expire in <strong>10 minutes</strong>. 
            Please do not share this code with anyone for security reasons.
          </p>
        </div>
      `,
    };

    await emailTransporter.sendMail(mailOptions);

    console.log(`OTP sent to ${email}: ${otp}`);
    logger.info(`OTP sent to ${email} for ${purpose}`);

    res.json({
      success: true,
      message: 'Verification code sent successfully',
      ...(process.env.NODE_ENV === 'development' && { debug_otp: otp })
    });

  } catch (error) {
    console.error('OTP sending error:', error);
    logger.error('OTP sending error:', error);
    
    res.status(500).json({
      success: false,
      message: 'Failed to send verification code. Please try again later.'
    });
  }
});

// Verify OTP endpoint
app.post('/api/auth/verify-otp', async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        message: 'Email and verification code are required'
      });
    }

    const otpData = otpStorage.get(email);
    
    if (!otpData) {
      return res.status(400).json({
        success: false,
        message: 'No verification code found for this email'
      });
    }

    if (new Date() > otpData.expiresAt) {
      otpStorage.delete(email);
      return res.status(400).json({
        success: false,
        message: 'Verification code has expired'
      });
    }

    if (otpData.otp !== otp) {
      otpData.attempts += 1;
      
      if (otpData.attempts >= 3) {
        otpStorage.delete(email);
        return res.status(400).json({
          success: false,
          message: 'Too many failed attempts. Please request a new verification code.'
        });
      }
      
      return res.status(400).json({
        success: false,
        message: 'Invalid verification code',
        attemptsRemaining: 3 - otpData.attempts
      });
    }

    otpStorage.delete(email);

    res.json({
      success: true,
      message: 'Verification code verified successfully'
    });

  } catch (error) {
    console.error('OTP verification error:', error);
    logger.error('OTP verification error:', error);
    
    res.status(500).json({
      success: false,
      message: 'Failed to verify code. Please try again later.'
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  logger.error('Unhandled error:', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    path: req.originalUrl
  });
});

// Start server
const PORT = process.env.PORT || 5001;

const startServer = async () => {
  try {
    console.log('🔄 Initializing Local Database...');
    
    // Initialize local database
    const stats = localDB.getUserStats();
    console.log('✅ Local Database Connected Successfully!');
    console.log(`📊 Current Users: ${stats.total} (Athletes: ${stats.athletes}, Coaches: ${stats.coaches}, Officials: ${stats.officials})`);
    
    const server = app.listen(PORT, () => {
      console.log('\n🚀 SERVER STARTED SUCCESSFULLY!');
      console.log('='.repeat(50));
      console.log(`🌐 Server URL: http://localhost:${PORT}`);
      console.log(`🔧 Environment: ${process.env.NODE_ENV || 'development'}`);
      console.log(`📡 Port: ${PORT}`);
      console.log(`💾 Database: Local JSON Database`);
      console.log(`📧 Email: ${process.env.EMAIL_USER}`);
      console.log(`🏥 Health Check: http://localhost:${PORT}/health`);
      console.log(`🔗 API Base URL: http://localhost:${PORT}/api`);
      console.log('='.repeat(50));
      logger.info(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
    });

    // Graceful shutdown
    const gracefulShutdown = (signal) => {
      logger.info(`${signal} received`);
      console.log(`\n${signal} received, shutting down gracefully...`);
      
      server.close(() => {
        logger.info('HTTP server closed');
        process.exit(0);
      });
      
      setTimeout(() => {
        logger.error('Could not close connections in time, forcefully shutting down');
        process.exit(1);
      }, 10000);
    };

    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
    process.on('SIGINT', () => gracefulShutdown('SIGINT'));
    
  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

module.exports = app;
