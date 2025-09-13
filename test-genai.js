const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config({ path: '.env.local' });

async function testGenAI() {
  console.log('🤖 Testing Google GenAI functionality...\n');
  
  try {
    if (!process.env.GOOGLE_API_KEY) {
      throw new Error('GOOGLE_API_KEY environment variable not set');
    }
    
    const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    
    // Test basic generation
    console.log('📝 Testing basic text generation...');
    const result = await model.generateContent('Write a brief summary of artificial intelligence in 2 sentences.');
    const response = await result.response;
    const text = response.text();
    
    console.log('✅ Basic generation successful!');
    console.log('📄 Generated text:');
    console.log(text);
    console.log('\n');
    
    // Test article summary generation
    console.log('📰 Testing article summary generation...');
    const articleContent = "OpenAI has released GPT-4, a new language model that demonstrates human-level performance on various professional and academic benchmarks. The model shows significant improvements in reasoning, creativity, and problem-solving capabilities compared to previous versions.";
    const title = "OpenAI Releases GPT-4 with Enhanced Capabilities";
    
    const summaryPrompt = `Generate a brief, engaging summary (2-3 sentences) for this news article. Focus on the key points and make it accessible to AI enthusiasts and learners.

Title: ${title}
Content: ${articleContent}

Summary:`;

    const summaryResult = await model.generateContent(summaryPrompt);
    const summaryResponse = await summaryResult.response;
    const summary = summaryResponse.text();
    
    console.log('✅ Article summary generation successful!');
    console.log('📄 Generated summary:');
    console.log(summary);
    console.log('\n');
    
    // Test "Why it Matters" generation
    console.log('💡 Testing "Why it Matters" generation...');
    const whyItMattersPrompt = `Generate a "Why it Matters" section for this news article. Write a single paragraph that explains the significance and implications in a way that resonates with AI enthusiasts and learners. Focus on the broader impact and future implications.

Title: ${title}
Content: ${articleContent}

Why it Matters:`;

    const whyResult = await model.generateContent(whyItMattersPrompt);
    const whyResponse = await whyResult.response;
    const whyItMatters = whyResponse.text();
    
    console.log('✅ "Why it Matters" generation successful!');
    console.log('📄 Generated "Why it Matters":');
    console.log(whyItMatters);
    console.log('\n');
    
    console.log('🎉 All Google GenAI tests passed successfully!');
    console.log('✅ The GenAI integration is working perfectly for:');
    console.log('   - Basic text generation');
    console.log('   - Article summary generation');
    console.log('   - "Why it Matters" section generation');
    
  } catch (error) {
    console.error('❌ Google GenAI test failed:', error.message);
    process.exit(1);
  }
}

testGenAI();
