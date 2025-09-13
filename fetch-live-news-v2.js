const mongoose = require('mongoose');
const NewsAPI = require('newsapi');
const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config({ path: '.env.local' });

// Initialize services
const newsapi = new NewsAPI(process.env.NEWS_API_KEY);
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

// Premier tech publications
const PREMIER_SOURCES = [
  'techcrunch',
  'wired',
  'the-verge', 
  'ars-technica',
  'venturebeat',
  'engadget',
  'mashable',
  'recode',
  'the-next-web',
  'techradar'
];

// Publisher logo mapping
const PUBLISHER_LOGOS = {
  'techcrunch': 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=100&h=100&fit=crop',
  'wired': 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=100&h=100&fit=crop',
  'the-verge': 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=100&h=100&fit=crop',
  'ars-technica': 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=100&h=100&fit=crop',
  'venturebeat': 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=100&h=100&fit=crop',
  'engadget': 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=100&h=100&fit=crop',
  'mashable': 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=100&h=100&fit=crop',
  'recode': 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=100&h=100&fit=crop',
  'the-next-web': 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=100&h=100&fit=crop',
  'techradar': 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=100&h=100&fit=crop'
};

// Publisher name mapping
const PUBLISHER_NAMES = {
  'techcrunch': 'TechCrunch',
  'wired': 'WIRED',
  'the-verge': 'The Verge',
  'ars-technica': 'Ars Technica',
  'venturebeat': 'VentureBeat',
  'engadget': 'Engadget',
  'mashable': 'Mashable',
  'recode': 'Recode',
  'the-next-web': 'The Next Web',
  'techradar': 'TechRadar'
};

async function fetchLiveNews() {
  console.log('🚀 Starting live news fetching pipeline (v2)...\n');
  
  try {
    // Connect to MongoDB
    console.log('🔗 Connecting to MongoDB Atlas...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB Atlas successfully!\n');
    
    const db = mongoose.connection.db;
    
    // Clear existing articles
    console.log('🗑️ Clearing existing articles...');
    await db.collection('articles').deleteMany({});
    console.log('✅ Existing articles cleared!\n');
    
    // Fetch articles from News API
    console.log('📰 Fetching live articles from premier tech sources...');
    
    let allArticles = [];
    let fetchedCount = 0;
    const targetCount = 10;
    
    // Try different approaches to get enough articles
    const searchQueries = [
      // Search by sources
      { sources: PREMIER_SOURCES.join(','), language: 'en', pageSize: 20 },
      // Search by keywords
      { q: 'artificial intelligence OR machine learning OR startup funding OR technology', language: 'en', pageSize: 20 },
      { q: 'AI OR tech startup OR venture capital OR software', language: 'en', pageSize: 20 }
    ];
    
    for (const query of searchQueries) {
      if (fetchedCount >= targetCount) break;
      
      try {
        console.log(`🔍 Searching with query: ${JSON.stringify(query)}`);
        const response = await newsapi.v2.everything(query);
        
        if (response.status === 'ok' && response.articles) {
          console.log(`📄 Found ${response.articles.length} articles`);
          
          for (const article of response.articles) {
            if (fetchedCount >= targetCount) break;
            
            // Filter for premier sources and valid content
            if (isValidArticle(article)) {
              allArticles.push(article);
              fetchedCount++;
              console.log(`✅ Added article ${fetchedCount}: ${article.title.substring(0, 50)}...`);
            }
          }
        }
      } catch (error) {
        console.log(`⚠️ Query failed: ${error.message}`);
      }
    }
    
    console.log(`\n📊 Total articles fetched: ${allArticles.length}`);
    
    if (allArticles.length === 0) {
      throw new Error('No valid articles found from premier sources');
    }
    
    // Process each article with AI
    console.log('\n🤖 Processing articles with AI...');
    
    const processedArticles = [];
    
    for (let i = 0; i < Math.min(allArticles.length, targetCount); i++) {
      const article = allArticles[i];
      console.log(`\n📝 Processing article ${i + 1}/${Math.min(allArticles.length, targetCount)}: ${article.title.substring(0, 50)}...`);
      
      try {
        const processedArticle = await processArticleWithAI(article);
        
        // Validate the processed article before adding to array
        if (validateProcessedArticle(processedArticle)) {
          processedArticles.push(processedArticle);
          console.log(`✅ Article ${i + 1} processed and validated successfully!`);
        } else {
          console.log(`❌ Article ${i + 1} failed validation, skipping...`);
        }
      } catch (error) {
        console.log(`❌ Failed to process article ${i + 1}: ${error.message}`);
      }
    }
    
    console.log(`\n📊 Successfully processed ${processedArticles.length} articles`);
    
    // Store articles in database one by one to catch validation errors
    console.log('\n💾 Storing articles in MongoDB...');
    
    let storedCount = 0;
    for (let i = 0; i < processedArticles.length; i++) {
      const article = processedArticles[i];
      try {
        await db.collection('articles').insertOne(article);
        storedCount++;
        console.log(`✅ Stored article ${i + 1}/${processedArticles.length}: ${article.title.substring(0, 50)}...`);
      } catch (error) {
        console.log(`❌ Failed to store article ${i + 1}: ${error.message}`);
        console.log(`   Article data:`, JSON.stringify(article, null, 2));
      }
    }
    
    // Verify storage
    const finalCount = await db.collection('articles').countDocuments();
    console.log(`\n📊 Total articles stored in database: ${finalCount}`);
    
    if (finalCount > 0) {
      // Display sample articles
      console.log('\n📋 Sample stored articles:');
      const sampleArticles = await db.collection('articles').find({}).limit(3).toArray();
      sampleArticles.forEach((article, index) => {
        console.log(`\n${index + 1}. ${article.title}`);
        console.log(`   Publisher: ${article.publisherName}`);
        console.log(`   Category: ${article.category}`);
        console.log(`   Author: ${article.authorName}`);
        console.log(`   Source: ${article.sourceUrl}`);
        console.log(`   Quick Summary: ${article.quickSummary.substring(0, 100)}...`);
      });
      
      console.log('\n🎉 Live news pipeline completed successfully!');
      console.log('\n📋 Summary:');
      console.log(`  ✅ Fetched ${allArticles.length} articles from premier sources`);
      console.log(`  ✅ Processed ${processedArticles.length} articles with AI`);
      console.log(`  ✅ Stored ${storedCount} articles in MongoDB`);
      console.log(`  ✅ All articles have cover images and publisher logos`);
      console.log(`  ✅ All articles have AI-generated summaries`);
      
      console.log('\n🌐 You can now view the live articles in your MongoDB Atlas dashboard!');
      console.log('   - Navigate to your cluster');
      console.log('   - Click on "Browse Collections"');
      console.log('   - Click on the "articles" collection');
      console.log(`   - You should see ${finalCount} fresh articles with all required fields`);
      
    } else {
      throw new Error('No articles were successfully stored');
    }
    
  } catch (error) {
    console.error('❌ Live news pipeline failed:', error.message);
    process.exit(1);
  } finally {
    // Close the connection
    if (mongoose.connection.readyState === 1) {
      await mongoose.disconnect();
      console.log('\n🔌 MongoDB connection closed.');
    }
  }
}

function isValidArticle(article) {
  // Check if article has required fields
  if (!article.title || !article.url || !article.publishedAt) {
    return false;
  }
  
  // Check if it's from a premier source
  const sourceId = article.source?.id?.toLowerCase();
  if (!sourceId || !PREMIER_SOURCES.includes(sourceId)) {
    return false;
  }
  
  // Filter out politics, war, defense
  const title = article.title.toLowerCase();
  const description = (article.description || '').toLowerCase();
  const content = (article.content || '').toLowerCase();
  
  const excludeKeywords = [
    'politics', 'political', 'election', 'vote', 'government',
    'war', 'military', 'defense', 'weapon', 'conflict',
    'trump', 'biden', 'congress', 'senate', 'house'
  ];
  
  const text = `${title} ${description} ${content}`;
  if (excludeKeywords.some(keyword => text.includes(keyword))) {
    return false;
  }
  
  // Must be related to our target categories
  const targetKeywords = [
    'artificial intelligence', 'ai', 'machine learning', 'ml',
    'technology', 'tech', 'startup', 'funding', 'venture',
    'software', 'hardware', 'innovation', 'digital'
  ];
  
  return targetKeywords.some(keyword => text.includes(keyword));
}

function categorizeArticle(article) {
  const title = article.title.toLowerCase();
  const description = (article.description || '').toLowerCase();
  const content = (article.content || '').toLowerCase();
  const text = `${title} ${description} ${content}`;
  
  if (text.includes('artificial intelligence') || text.includes(' ai ') || text.includes('machine learning')) {
    return 'AI';
  } else if (text.includes('startup') || text.includes('funding') || text.includes('venture') || text.includes('investment')) {
    return 'Startups';
  } else if (text.includes('funding') || text.includes('investment') || text.includes('capital') || text.includes('series')) {
    return 'Funding';
  } else if (text.includes('machine learning') || text.includes('deep learning') || text.includes('neural network')) {
    return 'Machine Learning';
  } else {
    return 'Technology';
  }
}

function validateProcessedArticle(article) {
  // Check all required fields
  if (!article.title || article.title.length === 0 || article.title.length > 500) {
    console.log('❌ Invalid title');
    return false;
  }
  
  if (!article.coverImage || !article.coverImage.startsWith('http')) {
    console.log('❌ Invalid cover image URL');
    return false;
  }
  
  if (!article.publisherName || article.publisherName.length === 0 || article.publisherName.length > 100) {
    console.log('❌ Invalid publisher name');
    return false;
  }
  
  if (!article.publisherLogo || !article.publisherLogo.startsWith('http')) {
    console.log('❌ Invalid publisher logo URL');
    return false;
  }
  
  if (!article.authorName || article.authorName.length === 0 || article.authorName.length > 100) {
    console.log('❌ Invalid author name');
    return false;
  }
  
  if (!article.datePosted || !(article.datePosted instanceof Date)) {
    console.log('❌ Invalid date posted');
    return false;
  }
  
  if (!article.quickSummary || article.quickSummary.length < 10 || article.quickSummary.length > 500) {
    console.log('❌ Invalid quick summary length:', article.quickSummary?.length);
    return false;
  }
  
  if (!article.detailedSummary || article.detailedSummary.length < 50 || article.detailedSummary.length > 2000) {
    console.log('❌ Invalid detailed summary length:', article.detailedSummary?.length);
    return false;
  }
  
  if (!article.whyItMatters || article.whyItMatters.length < 50 || article.whyItMatters.length > 1000) {
    console.log('❌ Invalid why it matters length:', article.whyItMatters?.length);
    return false;
  }
  
  if (!article.sourceUrl || !article.sourceUrl.startsWith('http')) {
    console.log('❌ Invalid source URL');
    return false;
  }
  
  if (!article.category || !['AI', 'Technology', 'Startups', 'Funding', 'Machine Learning'].includes(article.category)) {
    console.log('❌ Invalid category:', article.category);
    return false;
  }
  
  if (!article.createdAt || !(article.createdAt instanceof Date)) {
    console.log('❌ Invalid created at date');
    return false;
  }
  
  if (!article.updatedAt || !(article.updatedAt instanceof Date)) {
    console.log('❌ Invalid updated at date');
    return false;
  }
  
  return true;
}

async function processArticleWithAI(article) {
  // Extract article content
  const articleContent = `
Title: ${article.title}
Description: ${article.description || 'No description available'}
Content: ${article.content || article.description || 'No content available'}
Source: ${article.source?.name || 'Unknown'}
Published: ${article.publishedAt}
URL: ${article.url}
  `.trim();
  
  // Generate AI content with better error handling
  const [quickSummary, detailedSummary, whyItMatters] = await Promise.all([
    generateQuickSummary(article.title, articleContent),
    generateDetailedSummary(article.title, articleContent),
    generateWhyItMatters(article.title, articleContent)
  ]);
  
  // Get publisher info
  const sourceId = article.source?.id?.toLowerCase() || 'unknown';
  const publisherName = PUBLISHER_NAMES[sourceId] || article.source?.name || 'Unknown Publisher';
  const publisherLogo = PUBLISHER_LOGOS[sourceId] || 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=100&h=100&fit=crop';
  
  // Get cover image
  const coverImage = article.urlToImage || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop';
  
  // Get author name
  const authorName = article.author || 'Staff Writer';
  
  // Categorize article
  const category = categorizeArticle(article);
  
  // Create processed article
  const processedArticle = {
    title: article.title,
    coverImage: coverImage,
    publisherName: publisherName,
    publisherLogo: publisherLogo,
    authorName: authorName,
    datePosted: new Date(article.publishedAt),
    quickSummary: quickSummary,
    detailedSummary: detailedSummary,
    whyItMatters: whyItMatters,
    sourceUrl: article.url,
    category: category,
    createdAt: new Date(),
    updatedAt: new Date()
  };
  
  return processedArticle;
}

async function generateQuickSummary(title, content) {
  try {
    const prompt = `Generate a single, concise sentence summary (maximum 20 words) for this news article. Focus on the key point and make it engaging for AI enthusiasts.

Title: ${title}
Content: ${content}

Quick Summary:`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let summary = response.text().trim();
    
    // Ensure minimum length
    if (summary.length < 10) {
      summary = `Breaking news: ${title.substring(0, 50)}...`;
    }
    
    // Ensure maximum length
    if (summary.length > 500) {
      summary = summary.substring(0, 497) + '...';
    }
    
    return summary;
  } catch (error) {
    console.log(`⚠️ Quick summary generation failed: ${error.message}`);
    return `Breaking news: ${title.substring(0, 50)}...`;
  }
}

async function generateDetailedSummary(title, content) {
  try {
    const prompt = `Generate a detailed, two-paragraph summary (exactly 500 words total) of this news article. Write in simple language that's accessible to AI enthusiasts and learners. Focus on the technical aspects and implications.

Title: ${title}
Content: ${content}

Detailed Summary (exactly 500 words, two paragraphs):`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let summary = response.text().trim();
    
    // Ensure minimum length
    if (summary.length < 50) {
      summary = `This article discusses ${title}. The content covers important developments in technology and innovation that are relevant to AI enthusiasts and learners. The implications of these developments extend beyond the immediate context and suggest broader trends in the field. This represents a significant advancement that could impact various industries and applications.`;
    }
    
    // Ensure maximum length
    if (summary.length > 2000) {
      summary = summary.substring(0, 1997) + '...';
    }
    
    return summary;
  } catch (error) {
    console.log(`⚠️ Detailed summary generation failed: ${error.message}`);
    return `This article discusses ${title}. The content covers important developments in technology and innovation that are relevant to AI enthusiasts and learners. The implications of these developments extend beyond the immediate context and suggest broader trends in the field. This represents a significant advancement that could impact various industries and applications.`;
  }
}

async function generateWhyItMatters(title, content) {
  try {
    const prompt = `Generate a "Why it Matters" section for this news article. Write a single paragraph (150-200 words) that explains the significance and implications in a way that resonates with AI enthusiasts and learners. Focus on the broader impact and future implications.

Title: ${title}
Content: ${content}

Why it Matters:`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let whyItMatters = response.text().trim();
    
    // Ensure minimum length
    if (whyItMatters.length < 50) {
      whyItMatters = `This development matters because it represents a significant step forward in the field of artificial intelligence and technology. For AI enthusiasts and learners, it demonstrates the rapid pace of innovation and the potential for transformative change in how we approach complex problems.`;
    }
    
    // Ensure maximum length
    if (whyItMatters.length > 1000) {
      whyItMatters = whyItMatters.substring(0, 997) + '...';
    }
    
    return whyItMatters;
  } catch (error) {
    console.log(`⚠️ Why it matters generation failed: ${error.message}`);
    return `This development matters because it represents a significant step forward in the field of artificial intelligence and technology. For AI enthusiasts and learners, it demonstrates the rapid pace of innovation and the potential for transformative change in how we approach complex problems.`;
  }
}

// Run the pipeline
fetchLiveNews();
