import React from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { AlertTriangle } from 'lucide-react';

export const DeleteConfirmModal = () => {
  const {
    deleteConfirmationProduct,
    setDeleteConfirmationProduct,
    deleteProduct
  } = useApp();

  if (!deleteConfirmationProduct) return null;

  const handleConfirmDelete = () => {
    deleteProduct(deleteConfirmationProduct.id);
    setDeleteConfirmationProduct(null);
  };

  return (
    <Modal
      isOpen={!!deleteConfirmationProduct}
      onClose={() => setDeleteConfirmationProduct(null)}
      title="Confirm Product Deletion"
      maxWidth="max-w-md"
    >
      <div className="space-y-5 text-center py-2">
        <div className="w-14 h-14 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto shadow-md">
          <AlertTriangle className="w-7 h-7" />
        </div>

        <div>
          <h4 className="text-base font-bold text-slate-900">
            Delete "{deleteConfirmationProduct.title}"?
          </h4>
          <p className="text-xs text-slate-500 mt-1">
            This action cannot be undone. The product will be permanently removed from the storefront catalog and inventory table.
          </p>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <Button
            variant="outline"
            size="md"
            className="flex-1"
            onClick={() => setDeleteConfirmationProduct(null)}
          >
            Cancel
          </Button>
          <Button
            variant="danger"
            size="md"
            className="flex-1 shadow-lg shadow-rose-600/30"
            onClick={handleConfirmDelete}
          >
            Delete Product
          </Button>
        </div>
      </div>
    </Modal>
  );
};
