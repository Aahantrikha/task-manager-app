// Simple test to verify the API is working
const axios = require('axios');

async function testAPI() {
  try {
    console.log('Testing Task Manager API...');
    
    // Test login with existing user
    console.log('\n1. Testing user login...');
    const loginResponse = await axios.post('http://localhost:5000/auth/login', {
      email: 'test@example.com',
      password: 'password123'
    });
    console.log('✅ Login successful');
    
    const { accessToken } = loginResponse.data;
    
    // Test creating a task
    console.log('\n2. Testing task creation...');
    const taskResponse = await axios.post('http://localhost:5000/tasks', {
      title: `Test Task ${Date.now()}`
    }, {
      headers: { Authorization: `Bearer ${accessToken}` }
    });
    console.log('✅ Task created:', taskResponse.data);
    
    // Test getting tasks
    console.log('\n3. Testing task retrieval...');
    const tasksResponse = await axios.get('http://localhost:5000/tasks', {
      headers: { Authorization: `Bearer ${accessToken}` }
    });
    console.log('✅ Tasks retrieved:', tasksResponse.data);
    
    console.log('\n🎉 All API tests passed! The backend is working correctly.');
    
  } catch (error) {
    console.error('❌ API test failed:', error.response?.data || error.message);
  }
}

testAPI();