const mongoose = require('mongoose');
const NewsAPI = require('newsapi');
const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config({ path: '.env.local' });

async function testConnections() {
  console.log('🔍 Testing external service connections...\n');
  
  const results = {
    mongodb: { connected: false, error: null },
    newsapi: { connected: false, error: null },
    genai: { connected: false, error: null }
  };

  // Test MongoDB Connection
  console.log('📊 Testing MongoDB connection...');
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error('MONGODB_URI environment variable not set');
    }
    
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB connected successfully');
    results.mongodb.connected = true;
  } catch (error) {
    console.log('❌ MongoDB connection failed:', error.message);
    results.mongodb.error = error.message;
  }

  // Test News API Connection
  console.log('\n📰 Testing News API connection...');
  try {
    if (!process.env.NEWS_API_KEY) {
      throw new Error('NEWS_API_KEY environment variable not set');
    }
    
    const newsapi = new NewsAPI(process.env.NEWS_API_KEY);
    const response = await newsapi.v2.topHeadlines({
      category: 'technology',
      language: 'en',
      pageSize: 1
    });
    
    if (response.status === 'ok') {
      console.log('✅ News API connected successfully');
      results.newsapi.connected = true;
    } else {
      throw new Error('News API returned error status');
    }
  } catch (error) {
    console.log('❌ News API connection failed:', error.message);
    results.newsapi.error = error.message;
  }

  // Test Google GenAI Connection
  console.log('\n🤖 Testing Google GenAI connection...');
  try {
    if (!process.env.GOOGLE_API_KEY) {
      throw new Error('GOOGLE_API_KEY environment variable not set');
    }
    
    const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const result = await model.generateContent('Hello, this is a test message.');
    const response = await result.response;
    
    if (response.text().length > 0) {
      console.log('✅ Google GenAI connected successfully');
      results.genai.connected = true;
    } else {
      throw new Error('GenAI returned empty response');
    }
  } catch (error) {
    console.log('❌ Google GenAI connection failed:', error.message);
    results.genai.error = error.message;
  }

  // Summary
  console.log('\n📋 Connection Test Summary:');
  console.log('========================');
  console.log(`MongoDB: ${results.mongodb.connected ? '✅ Connected' : '❌ Failed'}`);
  console.log(`News API: ${results.newsapi.connected ? '✅ Connected' : '❌ Failed'}`);
  console.log(`Google GenAI: ${results.genai.connected ? '✅ Connected' : '❌ Failed'}`);
  
  const allConnected = results.mongodb.connected && results.newsapi.connected && results.genai.connected;
  
  if (allConnected) {
    console.log('\n🎉 All services connected successfully! Phase 2 setup is complete.');
  } else {
    console.log('\n⚠️  Some services failed to connect. Please check the error messages above.');
  }

  // Close MongoDB connection
  if (results.mongodb.connected) {
    await mongoose.disconnect();
  }

  return allConnected;
}

// Run the test
testConnections()
  .then((success) => {
    process.exit(success ? 0 : 1);
  })
  .catch((error) => {
    console.error('Test script failed:', error);
    process.exit(1);
  });
