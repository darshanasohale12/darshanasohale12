import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Title,
  Text,
  Button,
  Loader,
  Center,
  Card,
  Badge,
  Divider,
  Image,
  Table
} from '@mantine/core';
import { fetchProductById } from '../services/productService';
import useApi from '../hooks/useApi';

const ProductDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  // Use our custom hook for API calls
  const {
    data: product,
    loading,
    error,
    execute: loadProduct
  } = useApi(fetchProductById);

  useEffect(() => {
    if (id) {
      loadProduct(parseInt(id, 10));
    }
  }, [id, loadProduct]);

  const handleBackClick = () => {
    navigate('/');
  };

  if (loading) {
    return (
      <Container size="md" py="xl">
        <Center my="xl">
          <Loader size="lg" />
        </Center>
      </Container>
    );
  }

  if (error || !product) {
    return (
      <Container size="md" py="xl">
        <Button variant="outline" onClick={handleBackClick} mb="lg">
          Back to Products
        </Button>
        <Card withBorder p="xl" radius="md">
          <Text c="red" size="lg" ta="center">
            {error || 'Product not found'}
          </Text>
        </Card>
      </Container>
    );
  }

  return (
    <Container size="xl" py="xl" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ width: '100%', maxWidth: '900px', display: 'flex', justifyContent: 'flex-start' }}>
        <Button variant="filled" color="blue" onClick={handleBackClick} mb="lg" size="md" style={{ fontWeight: 'bold' }}>
          Back to Products
        </Button>
      </div>

      <Card withBorder p="xl" radius="md" bg="#f9f9f9" style={{ maxWidth: '900px', width: '100%' }}>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          background: 'linear-gradient(to right, #e6f2ff, #f0f8ff)',
          padding: '15px',
          borderRadius: '8px',
          marginBottom: '20px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <Title order={2} mb="md" style={{
            textAlign: 'center',
            color: '#003366',
            fontWeight: 'bold',
            textShadow: '1px 1px 2px rgba(0,0,0,0.1)'
          }}>{product.title}</Title>
          <Badge size="lg" color={product.stock > 0 ? 'green' : 'red'} mb="md" style={{ fontSize: '1rem' }}>
            {product.stock > 0 ? `In Stock: ${product.stock}` : 'Out of Stock'}
          </Badge>
          <Divider mb="xl" style={{ width: '100%' }} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', gap: '20px', justifyContent: 'space-between' }}>
          <div style={{ flex: '1', minWidth: '300px', display: 'flex', justifyContent: 'flex-start' }}>
            {product.thumbnail && (
              <Card withBorder p="md" radius="md" bg="white" mb="md" shadow="sm" style={{ width: '100%' }}>
                <Center>
                  <Image
                    src={product.thumbnail}
                    alt={product.title}
                    height={300}
                    style={{ objectFit: 'contain' }}
                  />
                </Center>
              </Card>
            )}
          </div>

          <div style={{ flex: '1', minWidth: '300px', display: 'flex', justifyContent: 'flex-end' }}>
            <Card withBorder p="md" radius="md" bg="white" mb="md" shadow="sm" style={{ width: '100%' }}>
              <Title order={4} mb="md" style={{
                textAlign: 'center',
                background: 'linear-gradient(to right, #e6f2ff, #f0f8ff)',
                padding: '10px',
                borderRadius: '5px',
                color: '#003366',
                fontWeight: 'bold',
                boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
              }}>Product Information</Title>
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <Table striped highlightOnHover withTableBorder withColumnBorders style={{ width: '100%' }}>
                  <Table.Tbody>
                    <Table.Tr>
                      <Table.Td fw={700} w={150}>Price</Table.Td>
                      <Table.Td>${product.price.toFixed(2)}</Table.Td>
                    </Table.Tr>
                    {product.discountPercentage > 0 && (
                      <Table.Tr>
                        <Table.Td fw={700}>Discount</Table.Td>
                        <Table.Td c="green">{product.discountPercentage}% off</Table.Td>
                      </Table.Tr>
                    )}
                    <Table.Tr>
                      <Table.Td fw={700}>Brand</Table.Td>
                      <Table.Td>{product.brand}</Table.Td>
                    </Table.Tr>
                    <Table.Tr>
                      <Table.Td fw={700}>Category</Table.Td>
                      <Table.Td>{product.category}</Table.Td>
                    </Table.Tr>
                    <Table.Tr>
                      <Table.Td fw={700}>Rating</Table.Td>
                      <Table.Td>{product.rating} / 5</Table.Td>
                    </Table.Tr>
                    <Table.Tr>
                      <Table.Td fw={700}>Stock</Table.Td>
                      <Table.Td>{product.stock} units</Table.Td>
                    </Table.Tr>
                    <Table.Tr>
                      <Table.Td fw={700}>Description</Table.Td>
                      <Table.Td style={{ maxWidth: '300px', whiteSpace: 'normal', wordWrap: 'break-word' }}>
                        {product.description}
                      </Table.Td>
                    </Table.Tr>
                  </Table.Tbody>
                </Table>
              </div>
            </Card>
          </div>

          {product.images && product.images.length > 0 && (
            <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
              <Card withBorder p="md" radius="md" bg="white" shadow="sm" style={{ width: '100%' }}>
                <Title order={4} mb="md" style={{
                  textAlign: 'center',
                  background: 'linear-gradient(to right, #e6f2ff, #f0f8ff)',
                  padding: '10px',
                  borderRadius: '5px',
                  color: '#003366',
                  fontWeight: 'bold',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                }}>Product Images</Title>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
                  {product.images.map((image, index) => (
                    <div key={index} style={{ flex: '0 0 calc(25% - 10px)', minWidth: '120px' }}>
                      <Image
                        src={image}
                        alt={`${product.title} - Image ${index + 1}`}
                        height={120}
                        style={{ objectFit: 'cover' }}
                        radius="md"
                      />
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}
        </div>
      </Card>
    </Container>
  );
};

export default ProductDetailsPage;