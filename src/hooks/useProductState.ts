import { useState, useCallback } from 'react';
import { Product } from '../types/product';
import useApi from './useApi';
import { fetchProducts, addProduct, updateProduct } from '../services/productService';

/**
 * Custom hook for managing product state and operations
 * Centralizes product-related logic for better code organization and reuse
 */
export function useProductState() {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Use our API hook for product operations
  const { 
    loading, 
    error, 
    execute: fetchProductsApi 
  } = useApi(fetchProducts);
  
  const { 
    loading: addLoading, 
    error: addError, 
    execute: addProductApi 
  } = useApi(addProduct);
  
  const { 
    loading: updateLoading, 
    error: updateError, 
    execute: updateProductApi 
  } = useApi(updateProduct);

  // Load products with optional search term
  const loadProducts = useCallback(async (searchTerm: string = '') => {
    const result = await fetchProductsApi(searchTerm);
    if (result) {
      setProducts(result.products);
    }
    return result;
  }, [fetchProductsApi]);

  // Handle adding a new product
  const handleAddProduct = useCallback(async (productData: Omit<Product, 'id'>) => {
    const result = await addProductApi(productData);
    if (result) {
      // Refresh the product list after adding
      await loadProducts();
    }
    return result;
  }, [addProductApi, loadProducts]);

  // Handle updating an existing product
  const handleUpdateProduct = useCallback(async (id: number, productData: Partial<Product>) => {
    const result = await updateProductApi(id, productData);
    if (result) {
      // Refresh the product list after updating
      await loadProducts();
    }
    return result;
  }, [updateProductApi, loadProducts]);

  // Select a product for editing
  const selectProduct = useCallback((product: Product | null) => {
    setSelectedProduct(product);
  }, []);

  return {
    products,
    selectedProduct,
    loading: loading || addLoading || updateLoading,
    error: error || addError || updateError,
    loadProducts,
    handleAddProduct,
    handleUpdateProduct,
    selectProduct
  };
}

export default useProductState;