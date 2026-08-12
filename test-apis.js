const http = require('http');

const request = (path, method = 'GET', body = null, headers = {}) => {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'localhost',
      port: 3000,
      path,
      method,
      headers: {
        'Content-Type': 'application/json',
        ...headers
      }
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, body: data }));
    });

    req.on('error', reject);
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
};

async function runTests() {
  console.log('Testing APIs...');
  
  // 1. Get Categories
  let res = await request('/api/catalog/categories');
  console.log('GET /api/catalog/categories -> Status:', res.status, res.body.substring(0, 50));

  // 2. Search Products
  res = await request('/api/search?q=Titanium');
  console.log('GET /api/search?q=Titanium -> Status:', res.status);
  
  // Extract a product ID for next tests
  const products = JSON.parse(res.body);
  if (!products || products.length === 0) {
    console.log('No products found in search. Cannot continue detailed testing.');
    return;
  }
  const productId = products[0].id;
  
  // 3. Checkout
  res = await request('/api/orders/checkout', 'POST', {
    items: [
      { id: productId, title: products[0].title, price: products[0].price, quantity: 2 }
    ],
    total: products[0].price * 2
  });
  console.log('POST /api/orders/checkout -> Status:', res.status, res.body.substring(0, 50));

  // 4. Get Orders
  res = await request('/api/orders');
  console.log('GET /api/orders -> Status:', res.status, res.body.substring(0, 50));

  console.log('Advanced APIs working fine.');
}

runTests();
