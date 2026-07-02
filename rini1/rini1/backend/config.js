// Configuration for different environments
const config = {
  development: {
    mongoUri: process.env.MONGO_URI || 'mongodb://localhost:27017/placement',
    port: process.env.PORT || 5000,
    corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:8080',
    jwtSecret: process.env.JWT_SECRET || 'dev-secret-key',
  },
  production: {
    mongoUri: process.env.MONGO_URI,
    port: process.env.PORT || 5000,
    corsOrigin: process.env.CORS_ORIGIN,
    jwtSecret: process.env.JWT_SECRET,
  },
};

const env = process.env.NODE_ENV || 'development';
module.exports = config[env];
