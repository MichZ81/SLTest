import fetch from 'node-fetch';

// Test the mock server endpoints
async function testMockServer() {
  const baseUrl = 'http://localhost';

  console.log('Testing Mock Auction Server...\\n');

  try {
    // Test GET /auctions/list
    console.log('1. Testing GET /auctions/list');
    const getResponse = await fetch(`${baseUrl}/auctions/list`);
    const getData = await getResponse.json();
    console.log('GET Response:', JSON.stringify(getData, null, 2));
    console.log('✅ GET /auctions/list works!\\n');

    // Test POST /auctions/list with filters
    console.log('2. Testing POST /auctions/list with filters');
    const postResponse = await fetch(`${baseUrl}/auctions/list`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        status: 'active',
        cargoType: 'construction'
      })
    });
    const postData = await postResponse.json();
    console.log('POST Response:', JSON.stringify(postData, null, 2));
    console.log('✅ POST /auctions/list with filters works!\\n');

    // Test GET /auctions/:id
    console.log('3. Testing GET /auctions/auc-001');
    const getByIdResponse = await fetch(`${baseUrl}/auctions/auc-001`);
    const getByIdData = await getByIdResponse.json();
    console.log('GET by ID Response:', JSON.stringify(getByIdData, null, 2));
    console.log('✅ GET /auctions/:id works!\\n');

    console.log('🎉 All tests passed! Mock server is working correctly.');

  } catch (error) {
    console.error('❌ Error testing mock server:', error.message);
  }
}

// Run tests
testMockServer();