import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';

export async function GET() {
  try {
    console.log('Testing MongoDB connection...');
    
    // Connect to MongoDB
    await connectDB();
    console.log('MongoDB connected successfully');
    
    // Import mongoose after connection
    const mongoose = require('mongoose');
    const db = mongoose.connection.db;
    
    // Test a simple query
    const count = await db.collection('articles').countDocuments();
    console.log(`Found ${count} articles`);
    
    return NextResponse.json({
      success: true,
      message: 'MongoDB connection successful',
      articleCount: count,
      timestamp: new Date().toISOString()
    });
    
  } catch (error) {
    console.error('MongoDB test error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'MongoDB connection failed',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
