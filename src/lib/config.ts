// Environment configuration validation
export const config = {
  mongodb: {
    uri: process.env.MONGODB_URI,
    required: true
  },
  newsapi: {
    key: process.env.NEWS_API_KEY,
    required: true
  },
  genai: {
    key: process.env.GOOGLE_API_KEY,
    required: true
  },
  app: {
    nodeEnv: process.env.NODE_ENV || 'development',
    appUrl: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
  }
};

// Validate required environment variables
export function validateEnvironment() {
  const missing: string[] = [];

  if (config.mongodb.required && !config.mongodb.uri) {
    missing.push('MONGODB_URI');
  }

  if (config.newsapi.required && !config.newsapi.key) {
    missing.push('NEWS_API_KEY');
  }

  if (config.genai.required && !config.genai.key) {
    missing.push('GOOGLE_API_KEY');
  }

  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
  }

  return true;
}

// Export validated config
export default config;
