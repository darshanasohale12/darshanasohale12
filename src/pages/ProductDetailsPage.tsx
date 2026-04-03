import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Title,
  Text,
  Group,
  Button,
  Loader,
  Center,
  Card,
  Grid,
  Badge,
  Divider,
  Image,
  Stack
} from '@mantine/core';
import { fetchProductById } from '../services/productService';
import { Product } from '../types/product';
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
          <Text color="red" size="lg" align="center">
            {error || 'Product not found'}
          </Text>
        </Card>
      </Container>
    );
  }

  return (
    <Container size="md" py="xl">
      <Button variant="outline" onClick={handleBackClick} mb="lg">
        Back to Products
      </Button>

      <Card withBorder p="xl" radius="md">
        <Grid>
          <Grid.Col span={12}>
            <Group position="apart" mb="md">
              <Title order={2}>{product.title}</Title>
              <Badge size="lg" color={product.stock > 0 ? 'green' : 'red'}>
                {product.stock > 0 ? `In Stock: ${product.stock}` : 'Out of Stock'}
              </Badge>
            </Group>
            <Divider mb="md" />
          </Grid.Col>

          {product.thumbnail && (
            <Grid.Col span={{ base: 12, md: 6 }}>
              <Image
                src={product.thumbnail}
                alt={product.title}
                height={300}
                fit="contain"
                withPlaceholder
              />
            </Grid.Col>
          )}

          <Grid.Col span={{ base: 12, md: product.thumbnail ? 6 : 12 }}>
            <Stack spacing="md">
              <div>
                <Text size="sm" color="dimmed">Description</Text>
                <Text>{product.description}</Text>
              </div>

              <Group grow>
                <div>
                  <Text size="sm" color="dimmed">Brand</Text>
                  <Text fw={500}>{product.brand}</Text>
                </div>
                <div>
                  <Text size="sm" color="dimmed">Category</Text>
                  <Text fw={500}>{product.category}</Text>
                </div>
              </Group>

              <Group grow>
                <div>
                  <Text size="sm" color="dimmed">Price</Text>
                  <Text fw={700} size="lg">${product.price.toFixed(2)}</Text>
                </div>
                {product.discountPercentage > 0 && (
                  <div>
                    <Text size="sm" color="dimmed">Discount</Text>
                    <Text fw={500} color="green">{product.discountPercentage}% off</Text>
                  </div>
                )}
              </Group>

              <div>
                <Text size="sm" color="dimmed">Rating</Text>
                <Text fw={500}>{product.rating} / 5</Text>
              </div>
            </Stack>
          </Grid.Col>

          {product.images && product.images.length > 0 && (
            <Grid.Col span={12} mt="md">
              <Text size="sm" color="dimmed" mb="xs">Product Images</Text>
              <Grid>
                {product.images.map((image, index) => (
                  <Grid.Col key={index} span={{ base: 6, sm: 4, md: 3 }}>
                    <Image
                      src={image}
                      alt={`${product.title} - Image ${index + 1}`}
                      height={120}
                      fit="cover"
                      radius="md"
                      withPlaceholder
                    />
                  </Grid.Col>
                ))}
              </Grid>
            </Grid.Col>
          )}
        </Grid>
      </Card>
    </Container>
  );
};

export default ProductDetailsPage;