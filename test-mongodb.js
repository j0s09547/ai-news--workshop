const mongoose = require('mongoose');
require('dotenv').config({ path: '.env.local' });

async function testMongoDB() {
  console.log('📊 Testing MongoDB connection and functionality...\n');
  
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error('MONGODB_URI environment variable not set');
    }
    
    console.log('🔗 Connecting to MongoDB Atlas...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB connected successfully!');
    
    // Test database operations
    console.log('\n📝 Testing database operations...');
    
    // Create a test schema
    const testSchema = new mongoose.Schema({
      name: String,
      message: String,
      timestamp: { type: Date, default: Date.now }
    });
    
    const TestModel = mongoose.model('Test', testSchema);
    
    // Test create operation
    console.log('📤 Testing document creation...');
    const testDoc = new TestModel({
      name: 'AI News Hub Test',
      message: 'This is a test document to verify MongoDB functionality'
    });
    
    const savedDoc = await testDoc.save();
    console.log('✅ Document created successfully!');
    console.log('📄 Document ID:', savedDoc._id);
    
    // Test read operation
    console.log('\n📥 Testing document retrieval...');
    const retrievedDoc = await TestModel.findById(savedDoc._id);
    if (retrievedDoc) {
      console.log('✅ Document retrieved successfully!');
      console.log('📄 Document data:', {
        name: retrievedDoc.name,
        message: retrievedDoc.message,
        timestamp: retrievedDoc.timestamp
      });
    }
    
    // Test update operation
    console.log('\n✏️ Testing document update...');
    retrievedDoc.message = 'Updated message - MongoDB is working perfectly!';
    await retrievedDoc.save();
    console.log('✅ Document updated successfully!');
    
    // Test delete operation
    console.log('\n🗑️ Testing document deletion...');
    await TestModel.findByIdAndDelete(savedDoc._id);
    console.log('✅ Document deleted successfully!');
    
    // Test collection operations
    console.log('\n📊 Testing collection operations...');
    const count = await TestModel.countDocuments();
    console.log('✅ Collection count operation successful!');
    console.log('📄 Total documents in test collection:', count);
    
    console.log('\n🎉 All MongoDB operations completed successfully!');
    console.log('✅ MongoDB is fully functional and ready for Phase 3!');
    console.log('\n📋 Verified Operations:');
    console.log('   - Database connection');
    console.log('   - Document creation (CREATE)');
    console.log('   - Document retrieval (READ)');
    console.log('   - Document update (UPDATE)');
    console.log('   - Document deletion (DELETE)');
    console.log('   - Collection operations');
    
  } catch (error) {
    console.error('❌ MongoDB test failed:', error.message);
    process.exit(1);
  } finally {
    // Close the connection
    if (mongoose.connection.readyState === 1) {
      await mongoose.disconnect();
      console.log('\n🔌 MongoDB connection closed.');
    }
  }
}

testMongoDB();

