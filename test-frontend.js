const puppeteer = require('puppeteer');

async function testFrontend() {
  console.log('🧪 Testing frontend integration...\n');
  
  try {
    // Launch browser
    const browser = await puppeteer.launch({ 
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    const page = await browser.newPage();
    
    // Navigate to the page
    console.log('🌐 Navigating to http://localhost:3000...');
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
    
    // Wait for content to load
    console.log('⏳ Waiting for content to load...');
    await page.waitForTimeout(5000);
    
    // Check if articles are loaded
    const articlesLoaded = await page.evaluate(() => {
      const loadingElement = document.querySelector('p:contains("Loading latest news")');
      const articlesElement = document.querySelector('p:contains("articles loaded")');
      const errorElement = document.querySelector('p:contains("Error loading articles")');
      
      return {
        loading: loadingElement ? true : false,
        articles: articlesElement ? true : false,
        error: errorElement ? true : false,
        bodyText: document.body.innerText.substring(0, 500)
      };
    });
    
    console.log('📊 Frontend Status:');
    console.log(`  Loading: ${articlesLoaded.loading}`);
    console.log(`  Articles Loaded: ${articlesLoaded.articles}`);
    console.log(`  Error: ${articlesLoaded.error}`);
    console.log(`  Body Text Preview: ${articlesLoaded.bodyText.substring(0, 200)}...`);
    
    // Check for any console errors
    const consoleErrors = await page.evaluate(() => {
      return window.consoleErrors || [];
    });
    
    if (consoleErrors.length > 0) {
      console.log('\n❌ Console Errors:');
      consoleErrors.forEach(error => console.log(`  ${error}`));
    }
    
    // Check if API is accessible from browser
    const apiResponse = await page.evaluate(async () => {
      try {
        const response = await fetch('/api/articles');
        const data = await response.json();
        return { success: true, count: data.count, error: null };
      } catch (error) {
        return { success: false, count: 0, error: error.message };
      }
    });
    
    console.log('\n🔌 API Test from Browser:');
    console.log(`  Success: ${apiResponse.success}`);
    console.log(`  Count: ${apiResponse.count}`);
    if (apiResponse.error) {
      console.log(`  Error: ${apiResponse.error}`);
    }
    
    await browser.close();
    
    if (articlesLoaded.articles) {
      console.log('\n✅ Frontend integration test PASSED!');
      console.log('   Articles are loading successfully from the API');
    } else if (articlesLoaded.error) {
      console.log('\n❌ Frontend integration test FAILED!');
      console.log('   Error loading articles');
    } else {
      console.log('\n⚠️ Frontend integration test INCONCLUSIVE');
      console.log('   Still loading or unknown state');
    }
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

testFrontend();
