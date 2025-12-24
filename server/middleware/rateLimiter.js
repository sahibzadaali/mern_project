const rateLimit = require("express-rate-limit");

// General API limiter
exports.apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per window
  message: {
    error: "Too many requests, please try again later."
  },
  standardHeaders: true, // Return rate limit info in headers
  legacyHeaders: false
});

// Login-specific limiter (strict)
exports.loginLimiter = rateLimit({
  windowMs: 10 * 60 * 1000, // 10 minutes
  max: 5, // 5 login attempts
  message: {
    error: "Too many login attempts. Try again after 10 minutes."
  }
});
