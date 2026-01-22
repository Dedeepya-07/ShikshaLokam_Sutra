// Simple test script for the AI Refine API
// Run with: node test-api.js

const testAPI = async () => {
  const testData = {
    sectionType: "outcome",
    userText: "Improve education quality",
    ngoContext: {
      domain: "Education",
      geography: "Rural Kenya",
      scale: "Community"
    }
  };

  try {
    console.log('Testing AI Refine API...');
    console.log('Request:', JSON.stringify(testData, null, 2));

    const response = await fetch('http://localhost:3001/api/ai/refine', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testData)
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    console.log('\n✅ API Response:');
    console.log(JSON.stringify(result, null, 2));

    // Test health endpoint
    const healthResponse = await fetch('http://localhost:3001/api/health');
    const healthData = await healthResponse.json();
    console.log('\n✅ Health Check:', healthData);

  } catch (error) {
    console.error('\n❌ Error:', error.message);
    console.log('\nMake sure the API server is running with: npm run dev:api');
  }
};

testAPI();
