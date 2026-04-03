import React from 'react';
import { Modal, Text } from '@mantine/core';
import ProductForm from './ProductForm';
import { Product } from '../types/product';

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
    <Modal opened={opened} onClose={onClose} title={<Text fw={600}>{title}</Text>} size="lg">
      <ProductForm
        initialValues={initialValues}
        onSubmit={handleSubmit}
        onCancel={onClose}
      />
    </Modal>
  );
};

export default ProductFormModal;