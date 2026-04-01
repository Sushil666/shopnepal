// Quick test for vendor and admin
const BASE_URL = 'http://localhost:3000';

async function quickTest() {
  // Test vendor deletion
  console.log('\nTesting Vendor Deletion...');
  const vendorEmail = `vendor${Date.now()}@test.com`;
  
  const vendorRes = await fetch(`${BASE_URL}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: vendorEmail,
      password: 'VendorPass123',
      firstName: 'Test',
      lastName: 'Vendor',
      role: 'vendor'
    })
  });

  const vendorData = await vendorRes.json();
  
  if (vendorData.token) {
    console.log('✓ Vendor created');
    const deleteRes = await fetch(`${BASE_URL}/api/users/delete-account`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${vendorData.token}` }
    });
    console.log(deleteRes.status === 200 ? '✓ Vendor deleted successfully' : '✗ Vendor deletion failed');
  }

  // Test admin protection
  console.log('\nTesting Admin Protection...');
  const adminRes = await fetch(`${BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: 'admin@shopnepal.com',
      password: 'AdminPassword123'
    })
  });

  if (adminRes.status === 200) {
    const adminData = await adminRes.json();
    const adminToken = adminData.token;
    
    const deleteAdminRes = await fetch(`${BASE_URL}/api/users/delete-account`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${adminToken}` }
    });

    const deleteRes = await deleteAdminRes.json();
    console.log(deleteAdminRes.status === 403 ? '✓ Admin protected from deletion' : '✗ Admin not protected');
    console.log(`  Status: ${deleteAdminRes.status}, Message: ${deleteRes.error}`);
  }
}

quickTest();
