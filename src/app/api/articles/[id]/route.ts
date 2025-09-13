import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import mongoose from 'mongoose';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Await the params to handle dynamic routes correctly
    const { id } = await params;
    
    // Validate ObjectId format
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Invalid article ID format' 
        },
        { status: 400 }
      );
    }
    
    // Connect to MongoDB
    await connectDB();
    
    const db = mongoose.connection.db;
    
    // Fetch the specific article by ID
    const article = await db.collection('articles')
      .findOne({ _id: new mongoose.Types.ObjectId(id) });
    
    if (!article) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Article not found' 
        },
        { status: 404 }
      );
    }
    
    // Convert ObjectId to string and dates to ISO strings for JSON serialization
    const serializedArticle = {
      ...article,
      _id: article._id.toString(),
      datePosted: article.datePosted.toISOString(),
      createdAt: article.createdAt.toISOString(),
      updatedAt: article.updatedAt.toISOString()
    };
    
    return NextResponse.json({
      success: true,
      article: serializedArticle
    });
    
  } catch (error) {
    console.error('Error fetching article:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch article',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
