const BASE_URL = 'http://localhost:3000/api';

const getHeaders = () => ({
  'Content-Type': 'application/json',
  'Authorization': 'Bearer DEV_MOCK_TOKEN'
});

export const api = {
  // Catalog
  getProducts: async () => {
    const res = await fetch(`${BASE_URL}/catalog`);
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || err.message || 'Failed to fetch products');
    }
    return res.json();
  },
  
  // Search
  searchProducts: async (query) => {
    const res = await fetch(`${BASE_URL}/search?q=${encodeURIComponent(query)}`);
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || err.message || 'Failed to search products');
    }
    return res.json();
  },

  // Orders
  getOrders: async () => {
    const res = await fetch(`${BASE_URL}/orders`, { headers: getHeaders() });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || err.message || 'Failed to fetch orders');
    }
    return res.json();
  },
  
  createOrder: async (orderData) => {
    const res = await fetch(`${BASE_URL}/orders/checkout`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(orderData)
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || err.message || 'Failed to create order');
    }
    return res.json();
  },

  // Admin
  addProduct: async (productData) => {
    const res = await fetch(`${BASE_URL}/admin/products`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(productData)
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || err.message || 'Failed to add product');
    }
    return res.json();
  },
  
  updateProduct: async (id, productData) => {
    const res = await fetch(`${BASE_URL}/admin/products/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(productData)
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || err.message || 'Failed to update product');
    }
    return res.json();
  },
  
  uploadImage: async (file) => {
    const formData = new FormData();
    formData.append('image', file);
    
    const headers = getHeaders();
    delete headers['Content-Type']; // Let the browser set the boundary for multipart/form-data
    
    const res = await fetch(`${BASE_URL}/admin/upload`, {
      method: 'POST',
      headers,
      body: formData
    });
    
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || err.message || 'Failed to upload image');
    }
    return res.json();
  },
  
  deleteProduct: async (id) => {
    const res = await fetch(`${BASE_URL}/admin/products/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || err.message || 'Failed to delete product');
    }
    return res.json();
  }
};
