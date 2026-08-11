import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Drawer } from '../ui/Drawer';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Package, Image as ImageIcon, Tag, DollarSign, Layers } from 'lucide-react';

export const AddEditProductModal = () => {
  const {
    isAddProductOpen,
    setIsAddProductOpen,
    editingProduct,
    setEditingProduct,
    addProduct,
    updateProduct,
    categories
  } = useApp();

  const [title, setTitle] = useState('');
  const [sku, setSku] = useState('');
  const [category, setCategory] = useState('Electronics');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [image, setImage] = useState('');
  const [description, setDescription] = useState('');
  const [badge, setBadge] = useState('New');

  useEffect(() => {
    if (editingProduct) {
      setTitle(editingProduct.title || '');
      setSku(editingProduct.sku || '');
      setCategory(editingProduct.category || 'Electronics');
      setPrice(editingProduct.price?.toString() || '');
      setStock(editingProduct.stock?.toString() || '');
      setImage(editingProduct.image || '');
      setDescription(editingProduct.description || '');
      setBadge(editingProduct.badge || 'New');
    } else {
      // Reset form defaults for New Product
      setTitle('');
      setSku(`SKU-${Math.floor(100 + Math.random() * 900)}`);
      setCategory('Electronics');
      setPrice('');
      setStock('25');
      setImage('https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80');
      setDescription('');
      setBadge('New');
    }
  }, [editingProduct, isAddProductOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const productPayload = {
      title,
      sku,
      category,
      price: parseFloat(price) || 0,
      stock: parseInt(stock, 10) || 0,
      image: image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
      description,
      badge
    };

    if (editingProduct) {
      updateProduct({
        ...editingProduct,
        ...productPayload
      });
    } else {
      addProduct(productPayload);
    }

    setIsAddProductOpen(false);
    setEditingProduct(null);
  };

  return (
    <Drawer
      isOpen={isAddProductOpen}
      onClose={() => {
        setIsAddProductOpen(false);
        setEditingProduct(null);
      }}
      title={editingProduct ? 'Edit Catalog Product' : 'Add New Product'}
      width="max-w-lg"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <Input
          label="Product Title"
          icon={Package}
          placeholder="e.g. Apex Pro Noise Cancelling Headphones"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="SKU Code"
            icon={Tag}
            placeholder="AUD-APX-01"
            value={sku}
            onChange={(e) => setSku(e.target.value)}
            required
          />

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full text-sm bg-white border border-slate-300 rounded-lg p-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium cursor-pointer"
            >
              {categories
                .filter((c) => c !== 'All Categories')
                .map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Price ($ USD)"
            type="number"
            step="0.01"
            icon={DollarSign}
            placeholder="199.99"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />

          <Input
            label="Stock Quantity"
            type="number"
            icon={Layers}
            placeholder="15"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            required
          />
        </div>

        {/* Image URL & Live Preview */}
        <div className="space-y-2">
          <Input
            label="Image URL"
            icon={ImageIcon}
            placeholder="https://images.unsplash.com/..."
            value={image}
            onChange={(e) => setImage(e.target.value)}
            required
          />

          {image && (
            <div className="mt-2 bg-slate-50 p-2 rounded-xl border border-slate-200 flex items-center gap-3">
              <img
                src={image}
                alt="Preview"
                className="w-12 h-12 rounded-lg object-cover bg-white shrink-0"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80';
                }}
              />
              <div className="text-xs text-slate-500 font-medium truncate">
                <span className="font-bold text-slate-700 block">Image Live Preview</span>
                {image}
              </div>
            </div>
          )}
        </div>

        {/* Description */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
            Product Description
          </label>
          <textarea
            rows="3"
            placeholder="Write a clear product description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full text-sm bg-white border border-slate-300 rounded-lg p-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full py-3 shadow-lg shadow-blue-600/30"
        >
          {editingProduct ? 'Save Product Changes' : 'Create Product'}
        </Button>
      </form>
    </Drawer>
  );
};
