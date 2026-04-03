#!/usr/bin/env node

const axios = require('axios');

const API_URL = 'http://localhost:8081';

async function testAuth() {
  console.log('🧪 Test API Authentication\n');

  // Test 1: Register
  console.log('1️⃣  Testing Register...');
  try {
    const registerRes = await axios.post(`${API_URL}/api/auth/register`, {
      email: 'test@example.com',
      password: 'password123',
      fullName: 'Test User',
      phone: '0123456789'
    });

    console.log('✅ Register Success:');
    console.log('   Token:', registerRes.data.data.token.substring(0, 30) + '...');
    console.log('   User ID:', registerRes.data.data.userId);
    console.log('   Email:', registerRes.data.data.email);
    console.log('   Full Name:', registerRes.data.data.fullName);
    console.log('');

    // Test 2: Login with same credentials
    console.log('2️⃣  Testing Login...');
    const loginRes = await axios.post(`${API_URL}/api/auth/login`, {
      email: 'test@example.com',
      password: 'password123'
    });

    console.log('✅ Login Success:');
    console.log('   Token:', loginRes.data.data.token.substring(0, 30) + '...');
    console.log('   User ID:', loginRes.data.data.userId);
    console.log('   Email:', loginRes.data.data.email);
    console.log('   Full Name:', loginRes.data.data.fullName);
    console.log('');

    // Test 3: Use token to access protected endpoint
    console.log('3️⃣  Testing Protected Endpoint with Token...');
    const token = loginRes.data.data.token;
    const protectedRes = await axios.get(`${API_URL}/api/admin/health`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    console.log('✅ Protected Endpoint Success:');
    console.log('   Response:', protectedRes.data);
    console.log('');

    console.log('✅ All tests passed!');

  } catch (error) {
    console.log('❌ Error:', error.response?.data || error.message);
    console.log('   Status:', error.response?.status);
  }
}

testAuth();
