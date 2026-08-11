import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_PRODUCTS, INITIAL_ORDERS, CATEGORIES } from '../data/initialData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // App View State ('storefront' | 'admin')
  const [view, setView] = useState('storefront');

  // Core Data
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [cart, setCart] = useState([]);

  // Auth User State (Firebase Auth Mock)
  const [user, setUser] = useState({
    name: 'Alex Morgan',
    email: 'alex.morgan@example.com',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    role: 'Admin'
  });
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  // Storefront Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState('popular'); // 'popular' | 'price-low' | 'price-high' | 'newest'

  // Modals & Drawers States
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [selectedProductDetail, setSelectedProductDetail] = useState(null);
  const [deleteConfirmationProduct, setDeleteConfirmationProduct] = useState(null);

  // Toasts
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Cart Operations
  const addToCart = (product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    addToast(`Added "${product.title}" to cart`, 'success');
  };

  const updateCartQty = (productId, delta) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
    addToast('Item removed from cart', 'info');
  };

  const clearCart = () => {
    setCart([]);
  };

  // Product CRUD (Admin & General)
  const addProduct = (newProdData) => {
    const id = `prod-${Date.now().toString().slice(-4)}`;
    const newProduct = {
      id,
      rating: 5.0,
      reviewsCount: 0,
      badge: newProdData.stock < 10 ? 'Low Stock' : 'New',
      ...newProdData,
      price: parseFloat(newProdData.price),
      stock: parseInt(newProdData.stock, 10)
    };
    setProducts((prev) => [newProduct, ...prev]);
    addToast(`Product "${newProduct.title}" created successfully!`, 'success');
  };

  const updateProduct = (updatedProd) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === updatedProd.id ? updatedProd : p))
    );
    addToast(`Updated product "${updatedProd.title}"`, 'success');
  };

  const deleteProduct = (productId) => {
    const prod = products.find((p) => p.id === productId);
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    addToast(`Deleted product "${prod ? prod.title : productId}"`, 'warning');
  };

  // Order Operations
  const updateOrderStatus = (orderId, newFulfillmentStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId
          ? { ...order, fulfillmentStatus: newFulfillmentStatus }
          : order
      )
    );
    addToast(`Order ${orderId} updated to ${newFulfillmentStatus}`, 'success');
  };

  const createOrder = (orderData) => {
    const orderId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder = {
      id: orderId,
      date: new Date().toISOString().replace('T', ' ').slice(0, 16),
      paymentStatus: 'paid',
      fulfillmentStatus: 'Pending',
      ...orderData
    };
    setOrders((prev) => [newOrder, ...prev]);
    
    // Deduct stock for items
    setProducts((prevProducts) =>
      prevProducts.map((p) => {
        const cartItem = orderData.items.find((item) => item.id === p.id);
        if (cartItem) {
          const newStock = Math.max(0, p.stock - cartItem.quantity);
          return {
            ...p,
            stock: newStock,
            badge: newStock < 10 ? (newStock === 0 ? 'Out of Stock' : 'Low Stock') : p.badge
          };
        }
        return p;
      })
    );

    clearCart();
    addToast(`Order ${orderId} placed successfully!`, 'success');
    return newOrder;
  };

  // Auth Operations (Mock)
  const login = (email, password) => {
    setIsLoggedIn(true);
    setUser({
      name: email.split('@')[0] || 'User',
      email: email,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      role: 'Customer'
    });
    setIsAuthModalOpen(false);
    addToast('Signed in successfully', 'success');
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUser(null);
    addToast('Signed out', 'info');
  };

  // Calculate cart subtotal, tax, shipping, total
  const cartSubtotal = cart.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );
  const cartTax = cartSubtotal * 0.08;
  const cartShipping = cartSubtotal >= 100 || cartSubtotal === 0 ? 0 : 12.00;
  const cartTotal = cartSubtotal + cartTax + cartShipping;
  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <AppContext.Provider
      value={{
        view,
        setView,
        products,
        orders,
        cart,
        user,
        isLoggedIn,
        searchQuery,
        setSearchQuery,
        selectedCategories,
        setSelectedCategories,
        priceRange,
        setPriceRange,
        inStockOnly,
        setInStockOnly,
        sortBy,
        setSortBy,
        isCartOpen,
        setIsCartOpen,
        isAuthModalOpen,
        setIsAuthModalOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        isAddProductOpen,
        setIsAddProductOpen,
        editingProduct,
        setEditingProduct,
        selectedProductDetail,
        setSelectedProductDetail,
        deleteConfirmationProduct,
        setDeleteConfirmationProduct,
        toasts,
        addToast,
        removeToast,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        addProduct,
        updateProduct,
        deleteProduct,
        updateOrderStatus,
        createOrder,
        login,
        logout,
        cartSubtotal,
        cartTax,
        cartShipping,
        cartTotal,
        cartItemsCount,
        categories: CATEGORIES
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
