import React, { memo } from 'react';
import { Table, Text, Button } from '@mantine/core';
import { Product } from '../types/product';

interface ProductTableRowProps {
  product: Product;
  onProductClick: (id: number) => void;
  onEditClick: (product: Product) => void;
}

/**
 * Memoized component for rendering a single product row
 * Only re-renders when the product data or handlers change
 */
const ProductTableRow: React.FC<ProductTableRowProps> = ({ 
  product, 
  onProductClick, 
  onEditClick 
}) => {
  return (
    <Table.Tr>
      <Table.Td>
        <Text 
          style={{ cursor: 'pointer', textDecoration: 'underline' }}
          onClick={() => onProductClick(product.id)}
        >
          {product.title}
        </Text>
      </Table.Td>
      <Table.Td>{product.brand}</Table.Td>
      <Table.Td>{product.category}</Table.Td>
      <Table.Td>${product.price.toFixed(2)}</Table.Td>
      <Table.Td>{product.stock}</Table.Td>
      <Table.Td>{product.rating}</Table.Td>
      <Table.Td>
        <Button 
          variant="outline" 
          size="xs"
          onClick={(e) => {
            e.stopPropagation();
            onEditClick(product);
          }}
        >
          Edit
        </Button>
      </Table.Td>
    </Table.Tr>
  );
};

// Use React.memo to prevent unnecessary re-renders
export default memo(ProductTableRow);