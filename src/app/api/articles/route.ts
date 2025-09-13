import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';

export async function GET() {
  try {
    // Connect to MongoDB
    await connectDB();
    
    // Import mongoose after connection
    const mongoose = require('mongoose');
    const db = mongoose.connection.db;
    
    // Fetch all articles from the database
    const articles = await db.collection('articles')
      .find({})
      .sort({ datePosted: -1 }) // Sort by date posted, newest first
      .toArray();
    
    // Convert ObjectId to string for JSON serialization
    const serializedArticles = articles.map(article => ({
      ...article,
      _id: article._id.toString(),
      datePosted: article.datePosted.toISOString(),
      createdAt: article.createdAt.toISOString(),
      updatedAt: article.updatedAt.toISOString()
    }));
    
    return NextResponse.json({
      success: true,
      count: serializedArticles.length,
      articles: serializedArticles
    });
    
  } catch (error) {
    console.error('Error fetching articles:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch articles',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
