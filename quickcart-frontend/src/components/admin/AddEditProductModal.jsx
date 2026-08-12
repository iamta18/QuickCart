import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Drawer } from '../ui/Drawer';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Package, Image as ImageIcon, Tag, DollarSign, Layers, UploadCloud, X } from 'lucide-react';
import { api } from '../../api';

export const AddEditProductModal = () => {
  const {
    isAddProductOpen,
    setIsAddProductOpen,
    editingProduct,
    setEditingProduct,
    addProduct,
    updateProduct,
    categories,
    addToast
  } = useApp();

  const [title, setTitle] = useState('');
  const [sku, setSku] = useState('');
  const [category, setCategory] = useState('Electronics');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [image, setImage] = useState('');
  const [description, setDescription] = useState('');
  const [badge, setBadge] = useState('New');
  
  // File upload state
  const [selectedFile, setSelectedFile] = useState(null);
  const [filePreview, setFilePreview] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    if (editingProduct) {
      setTitle(editingProduct.title || '');
      setSku(editingProduct.sku || '');
      setCategory((typeof editingProduct.category === 'object' ? editingProduct.category?.name : editingProduct.category) || 'Electronics');
      setPrice(editingProduct.price?.toString() || '');
      setStock(editingProduct.stock?.toString() || '');
      setImage(editingProduct.image || '');
      setDescription(editingProduct.description || '');
      setBadge(editingProduct.badge || 'New');
      setSelectedFile(null);
      setFilePreview(null);
    } else {
      // Reset form defaults for New Product
      setTitle('');
      setSku(`SKU-${Math.floor(100 + Math.random() * 900)}`);
      setCategory('Electronics');
      setPrice('');
      setStock('25');
      setImage('');
      setDescription('');
      setBadge('New');
      setSelectedFile(null);
      setFilePreview(null);
    }
  }, [editingProduct, isAddProductOpen]);

  const handleFileChange = (file) => {
    if (!file) return;
    
    // Validate file type
    const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      addToast('Please upload a JPG, PNG, or WEBP image', 'error');
      return;
    }
    
    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      addToast('Image must be less than 5MB', 'error');
      return;
    }

    setSelectedFile(file);
    setFilePreview(URL.createObjectURL(file));
  };

  const onDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const onDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  const clearSelectedFile = () => {
    setSelectedFile(null);
    setFilePreview(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!image && !selectedFile && !editingProduct) {
      addToast('Please provide an image URL or upload an image', 'error');
      return;
    }

    setIsUploading(true);
    let finalImageUrl = image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80';

    try {
      if (selectedFile) {
        const uploadRes = await api.uploadImage(selectedFile);
        finalImageUrl = uploadRes.url;
      }

      const productPayload = {
        title,
        sku,
        categoryId: category,
        price: parseFloat(price) || 0,
        stock: parseInt(stock, 10) || 0,
        image: finalImageUrl,
        description,
        badge
      };

      if (editingProduct) {
        await updateProduct({
          ...editingProduct,
          ...productPayload
        });
      } else {
        await addProduct(productPayload);
      }

      setIsAddProductOpen(false);
      setEditingProduct(null);
    } catch (error) {
      addToast(error.message || 'Operation failed', 'error');
    } finally {
      setIsUploading(false);
    }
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
            label="Price (₹ INR)"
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

        {/* Image Input Section */}
        <div className="space-y-4 pt-2">
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
            Product Image
          </label>
          
          <div className="grid grid-cols-1 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
            {/* Drag & Drop Upload */}
            <div
              className={`relative border-2 border-dashed rounded-xl p-6 text-center transition-colors cursor-pointer
                ${isDragging ? 'border-blue-500 bg-blue-50' : 'border-slate-300 hover:border-slate-400 bg-white'}
                ${selectedFile ? 'hidden' : 'block'}
              `}
              onDragOver={onDragOver}
              onDragLeave={onDragLeave}
              onDrop={onDrop}
              onClick={() => document.getElementById('file-upload').click()}
            >
              <UploadCloud className="w-8 h-8 text-slate-400 mx-auto mb-2" />
              <p className="text-sm font-medium text-slate-700">
                Drag & Drop Image Here
              </p>
              <p className="text-xs text-slate-500 mt-1">or click to browse (JPG, PNG, WEBP)</p>
              <input
                id="file-upload"
                type="file"
                className="hidden"
                accept="image/jpeg, image/png, image/webp"
                onChange={(e) => {
                  if (e.target.files?.[0]) handleFileChange(e.target.files[0]);
                }}
              />
            </div>

            {/* File Selected State */}
            {selectedFile && (
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 flex items-center justify-between">
                <div className="flex items-center gap-3 overflow-hidden">
                  <img src={filePreview} alt="Preview" className="w-12 h-12 rounded-lg object-cover bg-white" />
                  <div className="truncate">
                    <p className="text-xs font-bold text-blue-900 truncate">{selectedFile.name}</p>
                    <p className="text-[10px] text-blue-700 mt-0.5">Uploaded image will be used instead of the Image URL.</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    clearSelectedFile();
                  }}
                  className="p-1.5 text-blue-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {!selectedFile && (
              <>
                <div className="flex items-center gap-3">
                  <div className="h-px bg-slate-300 flex-1"></div>
                  <span className="text-xs font-bold text-slate-400 uppercase">OR</span>
                  <div className="h-px bg-slate-300 flex-1"></div>
                </div>

                <div className="space-y-2">
                  <Input
                    label="Existing Image URL"
                    icon={ImageIcon}
                    placeholder="https://images.unsplash.com/..."
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    required={!selectedFile && !editingProduct}
                  />

                  {image && (
                    <div className="mt-2 bg-white p-2 rounded-xl border border-slate-200 flex items-center gap-3">
                      <img
                        src={image}
                        alt="Preview"
                        className="w-12 h-12 rounded-lg object-cover bg-slate-50 shrink-0"
                        onError={(e) => {
                          e.target.src = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80';
                        }}
                      />
                      <div className="text-xs text-slate-500 font-medium truncate">
                        <span className="font-bold text-slate-700 block">URL Live Preview</span>
                        {image}
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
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
          disabled={isUploading}
          className="w-full py-3 shadow-lg shadow-blue-600/30 disabled:opacity-70"
        >
          {isUploading ? 'Uploading & Saving...' : editingProduct ? 'Save Product Changes' : 'Create Product'}
        </Button>
      </form>
    </Drawer>
  );
};
