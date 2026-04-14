import React, { useState, useEffect, useCallback } from 'react';
import {
  Container,
  Title,
  TextInput,
  Button,
  Text,
  Loader,
  Center
} from '@mantine/core';
import { useNavigate } from 'react-router-dom';
import { fetchProducts, addProduct, updateProduct, deleteProduct } from '../services/productService';
import { Product } from '../types/product';
import ProductFormModal from '../components/ProductFormModal';
import ProductCard from '../components/ProductCard';
import useDebounce from '../hooks/useDebounce';

const ProductListingPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [opened, setOpened] = useState(false);
  const [modalTitle, setModalTitle] = useState<string>('');
  
  const open = useCallback(() => setOpened(true), []);
  const close = useCallback(() => setOpened(false), []);
  const navigate = useNavigate();

  // Fetch products
  const loadProducts = useCallback(async (search: string = '') => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchProducts(search);
      setProducts(data.products);
    } catch (err) {
      setError('Failed to load products. Please try again later.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial load
  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  // Debounce search term to avoid excessive API calls
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  
  // Effect to handle search when debounced term changes
  useEffect(() => {
    if (debouncedSearchTerm !== undefined) {
      loadProducts(debouncedSearchTerm);
    }
  }, [debouncedSearchTerm, loadProducts]);

  // Open add product modal
  const handleAddProduct = useCallback(() => {
    setSelectedProduct(null);
    setModalTitle('Add New Product');
    open();
  }, [open]);

  // Open edit product modal
  const handleEditProduct = useCallback((product: Product) => {
    setSelectedProduct(product);
    setModalTitle('Edit Product');
    open();
  }, [open]);

  // Handle product form submission
  const handleSubmitProduct = useCallback(async (values: Partial<Product>) => {
    try {
      setLoading(true);
      if (selectedProduct) {
        // Update existing product
        await updateProduct(selectedProduct.id, values);
      } else {
        // Add new product
        await addProduct(values as Omit<Product, 'id'>);
      }
      // Reload products
      loadProducts(searchTerm);
    } catch (err) {
      setError('Failed to save product. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [selectedProduct, loadProducts, searchTerm]);

  // Handle product deletion
  const handleDeleteProduct = useCallback(async (id: number) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        setLoading(true);
        await deleteProduct(id);
        // Reload products
        loadProducts(searchTerm);
      } catch (err) {
        setError('Failed to delete product. Please try again.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
  }, [loadProducts, searchTerm]);

  // Navigate to product details
  const handleProductClick = useCallback((id: number) => {
    navigate(`/product/${id}`);
  }, [navigate]);

  // Render product cards in a 3x3 grid layout with row separators
  const renderProductGrid = () => {
    // Group products into rows of 3
    const rows = [];
    for (let i = 0; i < products.length; i += 3) {
      rows.push(products.slice(i, i + 3));
    }

    return (
      <div>
        {rows.map((row, rowIndex) => (
          <div key={`row-${rowIndex}`}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '20px',
              width: '100%',
              marginBottom: '20px'
            }}>
              {row.map((product) => (
                <div key={product.id} style={{ width: '100%' }}>
                  <ProductCard
                    product={product}
                    onProductClick={handleProductClick}
                    onEditClick={handleEditProduct}
                    onDeleteClick={handleDeleteProduct}
                  />
                </div>
              ))}
            </div>
            {rowIndex < rows.length - 1 && (
              <div style={{
                height: '1px',
                background: 'linear-gradient(to right, transparent, #ddd, transparent)',
                margin: '30px 0',
                width: '100%'
              }} />
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <Container size="xl" py="xl">
      <div style={{
        background: 'linear-gradient(to right, #e6f2ff, #f0f8ff)',
        padding: '15px 20px',
        borderRadius: '8px',
        marginBottom: '20px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <Title order={1} mb="md" style={{
          color: '#003366',
          fontWeight: 'bold',
          textShadow: '1px 1px 2px rgba(0,0,0,0.1)'
        }}>Product Catalog</Title>
      </div>
      
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: 'linear-gradient(to right, #f5f5f5, #ffffff)',
        padding: '20px',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        marginBottom: '20px'
      }}>
        <div style={{ flex: '1', maxWidth: '400px' }}>
          <TextInput
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.currentTarget.value)}
            size="md"
            leftSection={<span style={{ fontSize: '16px' }}>🔍</span>}
            styles={{
              input: {
                border: '2px solid #e0e0e0',
                borderRadius: '6px',
                padding: '10px 12px',
                fontSize: '16px',
                transition: 'all 0.2s ease',
                '&:focus': {
                  borderColor: '#4dabf7',
                  boxShadow: '0 0 0 3px rgba(77, 171, 247, 0.2)'
                }
              }
            }}
          />
        </div>
        <Button
          onClick={handleAddProduct}
          color="blue"
          variant="filled"
          size="md"
          style={{
            fontWeight: 'bold',
            padding: '0 20px',
            height: '42px',
            fontSize: '16px',
            borderRadius: '6px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            background: 'linear-gradient(to right, #1c7ed6, #339af0)',
            transition: 'all 0.2s ease',
            marginLeft: '20px'
          }}
        >
          ➕ Add Product
        </Button>
      </div>

      {loading && (
        <Center my="xl">
          <Loader size="lg" />
        </Center>
      )}

      {error && (
        <Text c="red" my="md">{error}</Text>
      )}

      {!loading && !error && products.length === 0 && (
        <Text my="xl" ta="center" size="lg">No products found. Try a different search or add a new product.</Text>
      )}

      {!loading && !error && products.length > 0 && renderProductGrid()}

      <ProductFormModal
        opened={opened}
        onClose={close}
        onSubmit={handleSubmitProduct}
        initialValues={selectedProduct || undefined}
        title={modalTitle}
      />
    </Container>
  );
};

export default ProductListingPage;