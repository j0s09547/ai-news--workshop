import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import { newsAPIClient } from '@/lib/newsapi';
import { genAIClient } from '@/lib/genai';

export async function GET() {
  const results = {
    timestamp: new Date().toISOString(),
    services: {
      mongodb: { connected: false, error: null },
      newsapi: { connected: false, error: null },
      genai: { connected: false, error: null }
    },
    environment: {
      mongodb_uri: process.env.MONGODB_URI ? 'Set' : 'Not Set',
      news_api_key: process.env.NEWS_API_KEY ? 'Set' : 'Not Set',
      google_api_key: process.env.GOOGLE_API_KEY ? 'Set' : 'Not Set'
    }
  };

  // Test MongoDB Connection
  try {
    await connectDB();
    results.services.mongodb.connected = true;
  } catch (error) {
    results.services.mongodb.error = error instanceof Error ? error.message : 'Unknown error';
  }

  // Test News API Connection
  try {
    const isConnected = await newsAPIClient.testConnection();
    results.services.newsapi.connected = isConnected;
  } catch (error) {
    results.services.newsapi.error = error instanceof Error ? error.message : 'Unknown error';
  }

  // Test Google GenAI Connection
  try {
    const isConnected = await genAIClient.testConnection();
    results.services.genai.connected = isConnected;
  } catch (error) {
    results.services.genai.error = error instanceof Error ? error.message : 'Unknown error';
  }

  // Determine overall status
  const allConnected = results.services.mongodb.connected && 
                      results.services.newsapi.connected && 
                      results.services.genai.connected;

  return NextResponse.json({
    ...results,
    status: allConnected ? 'SUCCESS' : 'PARTIAL_FAILURE',
    message: allConnected 
      ? 'All services connected successfully!' 
      : 'Some services failed to connect. Check the error details.'
  }, {
    status: allConnected ? 200 : 207 // 207 Multi-Status for partial success
  });
}
