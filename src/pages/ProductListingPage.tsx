import React, { useState, useEffect, useCallback } from 'react';
import {
  Container,
  Title,
  Table,
  TextInput,
  Group,
  Button,
  Text,
  Loader,
  Center
} from '@mantine/core';
import { useNavigate } from 'react-router-dom';
import { useDisclosure } from '@mantine/hooks';
import { fetchProducts, addProduct, updateProduct } from '../services/productService';
import { Product } from '../types/product';
import ProductFormModal from '../components/ProductFormModal';
import ProductTableRow from '../components/ProductTableRow';
import useDebounce from '../hooks/useDebounce';

const ProductListingPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [opened, { open, close }] = useDisclosure(false);
  const [modalTitle, setModalTitle] = useState<string>('');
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

  // Navigate to product details
  const handleProductClick = useCallback((id: number) => {
    navigate(`/product/${id}`);
  }, [navigate]);

  // Render product rows using the memoized component
  const renderProductRows = () => {
    return products.map((product) => (
      <ProductTableRow
        key={product.id}
        product={product}
        onProductClick={handleProductClick}
        onEditClick={handleEditProduct}
      />
    ));
  };

  return (
    <Container size="xl" py="xl">
      <Title order={1} mb="lg">Product Listing</Title>
      
      <Group position="apart" mb="md">
        <Group>
          <TextInput
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.currentTarget.value)}
            style={{ width: '300px' }}
          />
        </Group>
        <Button onClick={handleAddProduct}>Add Product</Button>
      </Group>

      {loading && (
        <Center my="xl">
          <Loader size="lg" />
        </Center>
      )}

      {error && (
        <Text color="red" my="md">{error}</Text>
      )}

      {!loading && !error && products.length === 0 && (
        <Text my="xl" align="center" size="lg">No products found. Try a different search or add a new product.</Text>
      )}

      {!loading && !error && products.length > 0 && (
        <Table striped highlightOnHover>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Title</Table.Th>
              <Table.Th>Brand</Table.Th>
              <Table.Th>Category</Table.Th>
              <Table.Th>Price</Table.Th>
              <Table.Th>Stock</Table.Th>
              <Table.Th>Rating</Table.Th>
              <Table.Th>Actions</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>{renderProductRows()}</Table.Tbody>
        </Table>
      )}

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