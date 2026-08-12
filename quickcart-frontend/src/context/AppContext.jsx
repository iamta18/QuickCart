import React, { createContext, useContext, useState, useEffect } from 'react';
import { CATEGORIES } from '../data/initialData';
import { api } from '../api';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // App View State ('storefront' | 'admin' | 'search_results' | 'wishlist' | 'orders')
  const [view, setView] = useState('storefront');

  // Core Data
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('quickcart_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('quickcart_wishlist');
    return saved ? JSON.parse(saved) : [];
  });
  
  useEffect(() => {
    localStorage.setItem('quickcart_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('quickcart_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);
  const [searchResults, setSearchResults] = useState([]);
  
  const [isLoading, setIsLoading] = useState(true);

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
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState('popular');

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

  // Fetch Data on Load
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const fetchedProducts = await api.getProducts();
        setProducts(fetchedProducts);

        if (isLoggedIn) {
          const fetchedOrders = await api.getOrders();
          setOrders(fetchedOrders);
        }
      } catch (error) {
        console.error("Failed to fetch initial data:", error);
        addToast("Error connecting to server. Is the backend running?", "error");
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [isLoggedIn]);

  // Wishlist Operations
  const toggleWishlist = (product) => {
    const isFavorited = wishlist.some(p => p.id === product.id);
    if (isFavorited) {
      addToast('Removed from wishlist', 'info');
      setWishlist(prev => prev.filter(p => p.id !== product.id));
    } else {
      addToast('Added to wishlist!', 'success');
      setWishlist(prev => [...prev, product]);
    }
  };

  // Search Operations
  const performSearch = async (query) => {
    try {
      setIsLoading(true);
      const results = await api.searchProducts(query);
      setSearchResults(results);
      setView('search_results');
    } catch (error) {
      addToast("Failed to search products", "error");
    } finally {
      setIsLoading(false);
    }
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

  // Product CRUD
  const addProduct = async (newProdData) => {
    try {
      const newProduct = await api.addProduct({
        ...newProdData,
        price: parseFloat(newProdData.price),
        stock: parseInt(newProdData.stock, 10)
      });
      setProducts((prev) => [newProduct, ...prev]);
      addToast(`Product created successfully!`, 'success');
    } catch (error) {
      addToast(error.message || 'Failed to create product', 'error');
    }
  };

  const updateProduct = async (updatedProd) => {
    try {
      const res = await api.updateProduct(updatedProd.id, {
        ...updatedProd,
        price: parseFloat(updatedProd.price),
        stock: parseInt(updatedProd.stock, 10)
      });
      setProducts((prev) =>
        prev.map((p) => (p.id === res.id ? res : p))
      );
      addToast(`Updated product "${updatedProd.title}"`, 'success');
    } catch (error) {
      addToast(error.message || 'Failed to update product', 'error');
    }
  };

  const deleteProduct = async (productId) => {
    try {
      await api.deleteProduct(productId);
      setProducts((prev) => prev.filter((p) => p.id !== productId));
      addToast(`Deleted product`, 'warning');
    } catch (error) {
      addToast(error.message || 'Failed to delete product', 'error');
    }
  };

  // Order Operations
  const createOrder = async (orderData) => {
    try {
      const res = await api.createOrder(orderData);
      
      // Optionally re-fetch orders, or push a mock order object for the UI until next fetch
      setOrders(prev => [{
        id: res.orderId,
        totalAmount: orderData.total,
        status: 'PENDING',
        createdAt: new Date().toISOString(),
        items: []
      }, ...prev]);
      
      clearCart();
      addToast(`Order placed successfully!`, 'success');
      return res;
    } catch (error) {
      addToast('Failed to place order', 'error');
      throw error;
    }
  };

  // Calculate cart subtotal, tax, shipping, total
  const cartSubtotal = cart.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );
  const cartTax = cartSubtotal * 0.08;
  const cartShipping = cartSubtotal >= 1000 || cartSubtotal === 0 ? 0 : 12.00;
  const cartTotal = cartSubtotal + cartTax + cartShipping;
  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <AppContext.Provider
      value={{
        view, setView,
        products,
        orders,
        cart,
        wishlist, toggleWishlist,
        searchResults, performSearch,
        isLoading,
        user, isLoggedIn,
        searchQuery, setSearchQuery,
        selectedCategory, setSelectedCategory,
        selectedCategories, setSelectedCategories,
        priceRange, setPriceRange,
        inStockOnly, setInStockOnly,
        sortBy, setSortBy,
        isCartOpen, setIsCartOpen,
        isAuthModalOpen, setIsAuthModalOpen,
        isCheckoutOpen, setIsCheckoutOpen,
        isAddProductOpen, setIsAddProductOpen,
        editingProduct, setEditingProduct,
        selectedProductDetail, setSelectedProductDetail,
        deleteConfirmationProduct, setDeleteConfirmationProduct,
        toasts, addToast, removeToast,
        addToCart, updateCartQty, removeFromCart, clearCart,
        addProduct, updateProduct, deleteProduct,
        createOrder,
        cartSubtotal, cartTax, cartShipping, cartTotal, cartItemsCount,
        categories: CATEGORIES
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
