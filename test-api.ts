// test-api.js
async function testAPI() {
  const testData = {
    conversationId: 'test_' + Date.now(),
    messages: [
      { role: 'user', content: 'Bonjour, je veux une formation B0' }
    ],
    quoteData: {}
  };
  
  console.log('Testing API with:', testData.conversationId);
  
  try {
    const response = await fetch('http://localhost:4321/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(testData)
    });
    
    console.log('Response status:', response.status);
    const data = await response.json();
    console.log('Response data:', {
      messageLength: data.message?.length,
      nextState: data.nextState,
      conversationId: data.conversationId
    });
    
  } catch (error) {
    console.error('Test failed:', error);
  }
}

testAPI();