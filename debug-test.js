// Debugging test
const BASE_URL = 'http://localhost:3000';

async function debugTest() {
  try {
    console.log('Testing API endpoints...\n');

    // Test 1: Register vendor
    console.log('1. Registering vendor...');
    const vendorEmail = `debug${Date.now()}@test.com`;
    const vendorRes = await fetch(`${BASE_URL}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: vendorEmail,
        password: 'Password123',
        firstName: 'Debug',
        lastName: 'Vendor',
        role: 'vendor'
      })
    });

    console.log('Response status:', vendorRes.status);
    const vendorData = await vendorRes.json();
    console.log('Response:', JSON.stringify(vendorData, null, 2));

    if (vendorData.token) {
      console.log('\n2. Attempting to delete vendor...');
      const deleteRes = await fetch(`${BASE_URL}/api/users/delete-account`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${vendorData.token}` }
      });

      console.log('Delete response status:', deleteRes.status);
      const deleteData = await deleteRes.json();
      console.log('Delete response:', JSON.stringify(deleteData, null, 2));
    }

    console.log('\n3. Testing admin protection...');
    const adminRes = await fetch(`${BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'admin@shopnepal.com',
        password: 'AdminPassword123'
      })
    });

    console.log('Admin login status:', adminRes.status);
    const adminData = await adminRes.json();
    
    if (adminData.token) {
      console.log('Admin logged in successfully');
      const deleteAdminRes = await fetch(`${BASE_URL}/api/users/delete-account`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${adminData.token}` }
      });

      console.log('Admin delete attempt status:', deleteAdminRes.status);
      const deleteAdminData = await deleteAdminRes.json();
      console.log('Admin delete response:', JSON.stringify(deleteAdminData, null, 2));
    } else {
      console.log('Admin login failed:', adminData);
    }
  } catch (error) {
    console.error('Error:', error.message);
  }
}

debugTest();
