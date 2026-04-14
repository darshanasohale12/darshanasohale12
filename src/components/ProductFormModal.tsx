import React from 'react';
import ProductForm from './ProductForm';
import { Product } from '../types/product';
import SimpleModal from './SimpleModal';

interface ProductFormModalProps {
  opened: boolean;
  onClose: () => void;
  onSubmit: (values: Partial<Product>) => void;
  initialValues?: Partial<Product>;
  title: string;
}

const ProductFormModal: React.FC<ProductFormModalProps> = ({
  opened,
  onClose,
  onSubmit,
  initialValues,
  title
}) => {
  const handleSubmit = (values: Partial<Product>) => {
    onSubmit(values);
    onClose();
  };

  return (
    <SimpleModal
      isOpen={opened}
      onClose={onClose}
      title={title}
    >
      <ProductForm
        initialValues={initialValues}
        onSubmit={handleSubmit}
        onCancel={onClose}
      />
    </SimpleModal>
  );
};

export default ProductFormModal;