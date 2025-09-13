const mongoose = require('mongoose');
require('dotenv').config({ path: '.env.local' });

async function debugArticles() {
  console.log('🔍 Debugging article validation issues...\n');
  
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB Atlas\n');
    
    const db = mongoose.connection.db;
    
    // Check current articles count
    const currentCount = await db.collection('articles').countDocuments();
    console.log(`📊 Current articles in database: ${currentCount}`);
    
    // Get validation rules
    const collections = await db.listCollections({ name: 'articles' }).toArray();
    if (collections.length > 0) {
      console.log('✅ Articles collection exists');
      
      // Try to insert a test article to see what validation fails
      const testArticle = {
        title: "Test Article Title",
        coverImage: "https://example.com/image.jpg",
        publisherName: "Test Publisher",
        publisherLogo: "https://example.com/logo.jpg",
        authorName: "Test Author",
        datePosted: new Date(),
        quickSummary: "This is a test quick summary that should be long enough to pass validation.",
        detailedSummary: "This is a detailed summary that should be long enough to pass validation. It needs to be at least 50 characters long to meet the database requirements. This should be sufficient length for the validation to pass.",
        whyItMatters: "This is a why it matters section that should be long enough to pass validation. It needs to be at least 50 characters long.",
        sourceUrl: "https://example.com/test-article",
        category: "Technology",
        createdAt: new Date(),
        updatedAt: new Date()
      };
      
      try {
        await db.collection('articles').insertOne(testArticle);
        console.log('✅ Test article inserted successfully');
        await db.collection('articles').deleteOne({ sourceUrl: "https://example.com/test-article" });
        console.log('✅ Test article cleaned up');
      } catch (error) {
        console.log('❌ Test article validation failed:', error.message);
      }
    }
    
    // Check if there are any existing articles and their structure
    const existingArticles = await db.collection('articles').find({}).limit(1).toArray();
    if (existingArticles.length > 0) {
      console.log('\n📄 Sample existing article structure:');
      const article = existingArticles[0];
      console.log(`  Title: ${article.title}`);
      console.log(`  Title length: ${article.title?.length || 0}`);
      console.log(`  Quick Summary: ${article.quickSummary}`);
      console.log(`  Quick Summary length: ${article.quickSummary?.length || 0}`);
      console.log(`  Detailed Summary: ${article.detailedSummary}`);
      console.log(`  Detailed Summary length: ${article.detailedSummary?.length || 0}`);
      console.log(`  Why It Matters: ${article.whyItMatters}`);
      console.log(`  Why It Matters length: ${article.whyItMatters?.length || 0}`);
      console.log(`  Category: ${article.category}`);
      console.log(`  Source URL: ${article.sourceUrl}`);
    }
    
  } catch (error) {
    console.error('❌ Debug failed:', error.message);
  } finally {
    if (mongoose.connection.readyState === 1) {
      await mongoose.disconnect();
      console.log('\n🔌 MongoDB connection closed.');
    }
  }
}

debugArticles();
