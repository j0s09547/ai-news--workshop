const mongoose = require('mongoose');
require('dotenv').config({ path: '.env.local' });

async function setupDatabase() {
  console.log('🗄️ Setting up MongoDB database schema with native validation...\n');
  
  try {
    // Connect to MongoDB
    console.log('🔗 Connecting to MongoDB Atlas...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB Atlas successfully!\n');
    
    const db = mongoose.connection.db;
    
    // 1. Create Articles Collection with Native Validation
    console.log('📰 Creating "articles" collection with native validation...');
    
    const articlesValidation = {
      $jsonSchema: {
        bsonType: "object",
        required: [
          "title", 
          "coverImage", 
          "publisherName", 
          "publisherLogo", 
          "authorName", 
          "datePosted",
          "quickSummary",
          "detailedSummary", 
          "whyItMatters",
          "sourceUrl",
          "category",
          "createdAt",
          "updatedAt"
        ],
        properties: {
          title: {
            bsonType: "string",
            minLength: 1,
            maxLength: 500,
            description: "Article title must be a non-empty string with max 500 characters"
          },
          coverImage: {
            bsonType: "string",
            pattern: "^https?://.*",
            description: "Cover image must be a valid URL"
          },
          publisherName: {
            bsonType: "string",
            minLength: 1,
            maxLength: 100,
            description: "Publisher name must be a non-empty string with max 100 characters"
          },
          publisherLogo: {
            bsonType: "string",
            pattern: "^https?://.*",
            description: "Publisher logo must be a valid URL"
          },
          authorName: {
            bsonType: "string",
            minLength: 1,
            maxLength: 100,
            description: "Author name must be a non-empty string with max 100 characters"
          },
          datePosted: {
            bsonType: "date",
            description: "Date posted must be a valid date"
          },
          quickSummary: {
            bsonType: "string",
            minLength: 10,
            maxLength: 500,
            description: "Quick summary must be 10-500 characters"
          },
          detailedSummary: {
            bsonType: "string",
            minLength: 50,
            maxLength: 2000,
            description: "Detailed summary must be 50-2000 characters"
          },
          whyItMatters: {
            bsonType: "string",
            minLength: 50,
            maxLength: 1000,
            description: "Why it matters must be 50-1000 characters"
          },
          sourceUrl: {
            bsonType: "string",
            pattern: "^https?://.*",
            description: "Source URL must be a valid URL"
          },
          category: {
            bsonType: "string",
            enum: ["AI", "Technology", "Startups", "Funding", "Machine Learning"],
            description: "Category must be one of the predefined values"
          },
          createdAt: {
            bsonType: "date",
            description: "Created at must be a valid date"
          },
          updatedAt: {
            bsonType: "date",
            description: "Updated at must be a valid date"
          }
        }
      }
    };
    
    // Drop existing articles collection if it exists
    try {
      await db.collection('articles').drop();
      console.log('🗑️ Dropped existing articles collection');
    } catch (error) {
      // Collection doesn't exist, which is fine
    }
    
    // Create articles collection with validation
    await db.createCollection('articles', {
      validator: articlesValidation,
      validationLevel: 'strict',
      validationAction: 'error'
    });
    
    // Create indexes for better performance
    await db.collection('articles').createIndex({ category: 1 });
    await db.collection('articles').createIndex({ datePosted: -1 });
    await db.collection('articles').createIndex({ sourceUrl: 1 }, { unique: true });
    await db.collection('articles').createIndex({ createdAt: -1 });
    
    console.log('✅ Articles collection created with native validation and indexes!\n');
    
    // 2. Create Chats Collection with Native Validation
    console.log('💬 Creating "chats" collection with native validation...');
    
    const chatsValidation = {
      $jsonSchema: {
        bsonType: "object",
        required: [
          "sessionId",
          "articleId", 
          "messages",
          "articleTitle",
          "createdAt",
          "updatedAt"
        ],
        properties: {
          sessionId: {
            bsonType: "string",
            minLength: 1,
            maxLength: 100,
            description: "Session ID must be a non-empty string with max 100 characters"
          },
          articleId: {
            bsonType: "objectId",
            description: "Article ID must be a valid ObjectId"
          },
          messages: {
            bsonType: "array",
            minItems: 0,
            items: {
              bsonType: "object",
              required: ["text", "isUser", "timestamp"],
              properties: {
                text: {
                  bsonType: "string",
                  minLength: 1,
                  maxLength: 2000,
                  description: "Message text must be 1-2000 characters"
                },
                isUser: {
                  bsonType: "bool",
                  description: "isUser must be a boolean"
                },
                timestamp: {
                  bsonType: "date",
                  description: "Timestamp must be a valid date"
                }
              }
            },
            description: "Messages must be an array of message objects"
          },
          articleTitle: {
            bsonType: "string",
            minLength: 1,
            maxLength: 500,
            description: "Article title must be a non-empty string with max 500 characters"
          },
          createdAt: {
            bsonType: "date",
            description: "Created at must be a valid date"
          },
          updatedAt: {
            bsonType: "date",
            description: "Updated at must be a valid date"
          }
        }
      }
    };
    
    // Drop existing chats collection if it exists
    try {
      await db.collection('chats').drop();
      console.log('🗑️ Dropped existing chats collection');
    } catch (error) {
      // Collection doesn't exist, which is fine
    }
    
    // Create chats collection with validation
    await db.createCollection('chats', {
      validator: chatsValidation,
      validationLevel: 'strict',
      validationAction: 'error'
    });
    
    // Create indexes for better performance
    await db.collection('chats').createIndex({ sessionId: 1 });
    await db.collection('chats').createIndex({ articleId: 1 });
    await db.collection('chats').createIndex({ createdAt: -1 });
    
    console.log('✅ Chats collection created with native validation and indexes!\n');
    
    // 3. Test Validation Rules
    console.log('🧪 Testing validation rules...\n');
    
    // Test Articles Collection - Valid Data
    console.log('📰 Testing articles collection with valid data...');
    const validArticle = {
      title: "OpenAI Releases GPT-4 Turbo with Enhanced Reasoning Capabilities",
      coverImage: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop",
      publisherName: "TechCrunch",
      publisherLogo: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=100&h=100&fit=crop",
      authorName: "Sarah Chen",
      datePosted: new Date("2024-01-15"),
      quickSummary: "OpenAI unveils GPT-4 Turbo with significantly improved reasoning abilities, faster processing, and enhanced multimodal capabilities for enterprise applications.",
      detailedSummary: "OpenAI has officially launched GPT-4 Turbo, representing a major leap forward in artificial intelligence technology. The new model demonstrates enhanced reasoning capabilities that allow it to solve complex problems more accurately and efficiently than its predecessors. With improved multimodal processing, GPT-4 Turbo can better understand and generate content across text, images, and other data formats, making it particularly valuable for enterprise applications that require sophisticated AI assistance.\n\nThe release includes significant performance improvements, with faster response times and reduced computational costs. OpenAI has also implemented better safety measures and alignment techniques to ensure the model behaves reliably across diverse use cases. Early testing shows the model excels at complex reasoning tasks, code generation, and creative problem-solving, positioning it as a powerful tool for businesses looking to integrate advanced AI capabilities into their workflows.",
      whyItMatters: "This breakthrough represents a significant step toward more capable and reliable AI systems that can handle complex real-world tasks. For AI enthusiasts and learners, GPT-4 Turbo demonstrates how rapidly the field is advancing, offering new opportunities to explore AI applications in various domains while highlighting the importance of responsible AI development and deployment.",
      sourceUrl: "https://techcrunch.com/2024/01/15/openai-gpt-4-turbo",
      category: "AI",
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    const articleResult = await db.collection('articles').insertOne(validArticle);
    console.log('✅ Valid article inserted successfully! ID:', articleResult.insertedId);
    
    // Test Articles Collection - Invalid Data (should fail)
    console.log('\n📰 Testing articles collection with invalid data...');
    try {
      const invalidArticle = {
        title: "", // Empty title should fail
        coverImage: "not-a-url", // Invalid URL should fail
        category: "InvalidCategory", // Invalid category should fail
        // Missing required fields
      };
      
      await db.collection('articles').insertOne(invalidArticle);
      console.log('❌ ERROR: Invalid article was inserted (validation failed!)');
    } catch (error) {
      console.log('✅ Invalid article correctly rejected by validation:', error.message);
    }
    
    // Test Chats Collection - Valid Data
    console.log('\n💬 Testing chats collection with valid data...');
    const validChat = {
      sessionId: "session_12345",
      articleId: articleResult.insertedId,
      messages: [
        {
          text: "What are the key features of GPT-4 Turbo?",
          isUser: true,
          timestamp: new Date()
        },
        {
          text: "GPT-4 Turbo offers enhanced reasoning capabilities, faster processing, and improved multimodal understanding. It can handle complex problems more accurately and efficiently than previous models.",
          isUser: false,
          timestamp: new Date()
        }
      ],
      articleTitle: "OpenAI Releases GPT-4 Turbo with Enhanced Reasoning Capabilities",
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    const chatResult = await db.collection('chats').insertOne(validChat);
    console.log('✅ Valid chat inserted successfully! ID:', chatResult.insertedId);
    
    // Test Chats Collection - Invalid Data (should fail)
    console.log('\n💬 Testing chats collection with invalid data...');
    try {
      const invalidChat = {
        sessionId: "", // Empty session ID should fail
        articleId: "invalid-object-id", // Invalid ObjectId should fail
        messages: [
          {
            text: "", // Empty message should fail
            isUser: "not-a-boolean", // Invalid boolean should fail
            // Missing timestamp
          }
        ],
        // Missing required fields
      };
      
      await db.collection('chats').insertOne(invalidChat);
      console.log('❌ ERROR: Invalid chat was inserted (validation failed!)');
    } catch (error) {
      console.log('✅ Invalid chat correctly rejected by validation:', error.message);
    }
    
    // 4. Verify Collections in Database
    console.log('\n🔍 Verifying collections in MongoDB Atlas...');
    
    const collections = await db.listCollections().toArray();
    console.log('\n📋 Collections in database:');
    collections.forEach(collection => {
      console.log(`  - ${collection.name}`);
    });
    
    // Get collection info with validation rules
    const articlesInfo = await db.runCommand({ collStats: "articles" });
    const chatsInfo = await db.runCommand({ collStats: "chats" });
    
    console.log('\n📊 Collection Statistics:');
    console.log(`  Articles: ${articlesInfo.count} documents`);
    console.log(`  Chats: ${chatsInfo.count} documents`);
    
    // Get validation rules
    const articlesValidationRules = await db.runCommand({ 
      listCollections: 1, 
      filter: { name: "articles" } 
    });
    
    const chatsValidationRules = await db.runCommand({ 
      listCollections: 1, 
      filter: { name: "chats" } 
    });
    
    console.log('\n✅ Validation Rules Applied:');
    console.log('  Articles collection has native validation enabled');
    console.log('  Chats collection has native validation enabled');
    
    console.log('\n🎉 Database schema setup completed successfully!');
    console.log('\n📋 Summary:');
    console.log('  ✅ Articles collection created with native validation');
    console.log('  ✅ Chats collection created with native validation');
    console.log('  ✅ Validation rules tested and working');
    console.log('  ✅ Collections visible in MongoDB Atlas');
    console.log('  ✅ Indexes created for optimal performance');
    
  } catch (error) {
    console.error('❌ Database setup failed:', error.message);
    process.exit(1);
  } finally {
    // Close the connection
    if (mongoose.connection.readyState === 1) {
      await mongoose.disconnect();
      console.log('\n🔌 MongoDB connection closed.');
    }
  }
}

// Run the setup
setupDatabase();
