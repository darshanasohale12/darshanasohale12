import React from 'react';
import { Card, Image, Text, Badge, Button, Group, Stack } from '@mantine/core';
import { Product } from '../types/product';

interface ProductCardProps {
  product: Product;
  onProductClick: (id: number) => void;
  onEditClick: (product: Product) => void;
  onDeleteClick: (id: number) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onProductClick,
  onEditClick,
  onDeleteClick
}) => {
  return (
    <Card
      shadow="md"
      padding="xl"
      radius="md"
      withBorder
      h="100%"
      display="flex"
      style={{
        flexDirection: 'column',
        background: 'linear-gradient(to right, #e6f2ff, #f0f8ff)',
        transition: 'transform 0.2s, box-shadow 0.2s',
        cursor: 'pointer',
        border: '1px solid #d0e1f9'
      }}
      onClick={() => onProductClick(product.id)}
      onMouseOver={(e) => {
        e.currentTarget.style.transform = 'translateY(-5px)';
        e.currentTarget.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '';
      }}
    >
      <Card.Section>
        <Image
          src={product.thumbnail || 'https://placehold.co/400x300?text=No+Image'}
          height={200}
          alt={product.title}
          style={{ objectFit: 'cover' }}
        />
      </Card.Section>

      <Stack mt="lg" mb="xs" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Text
          fw={700}
          size="lg"
          lineClamp={1}
          style={{
            marginBottom: '10px',
            color: '#003366',
            fontFamily: 'Arial, sans-serif',
            fontWeight: 'bold'
          }}
        >
          {product.title}
        </Text>
        
        <Group justify="space-between" mb="md">
          <Badge color={product.stock > 0 ? 'green' : 'red'} size="lg">
            {product.stock > 0 ? `In Stock: ${product.stock}` : 'Out of Stock'}
          </Badge>
          <Text fw={700} size="xl" c="blue">${product.price.toFixed(2)}</Text>
        </Group>
        
        <div style={{
          padding: '12px',
          backgroundColor: 'white',
          borderRadius: '8px',
          marginBottom: '15px',
          boxShadow: 'inset 0 0 5px rgba(0,0,0,0.05)',
          border: '1px solid #e0e0e0'
        }}>
          <Text size="sm" style={{
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            lineHeight: '1.5',
            color: '#555'
          }}>
            {product.description}
          </Text>
        </div>
        
        <div style={{ marginTop: 'auto' }}>
          <div style={{
            padding: '8px 0',
            borderTop: '1px solid #eee',
            borderBottom: '1px solid #eee',
            marginBottom: '10px',
            display: 'flex',
            alignItems: 'center'
          }}>
            <Text size="sm" fw={500} style={{ marginRight: '8px' }}>{product.brand}</Text>
            <Text size="sm" c="dimmed" style={{ margin: '0 8px' }}>•</Text>
            <Text size="sm" c="dimmed">{product.category}</Text>
          </div>
          
          <Group justify="space-between" mt="md">
            <Badge size="md" variant="light" color="yellow">
              Rating: {product.rating}/5
            </Badge>
            <Group gap="xs">
              <Button
                variant="filled"
                color="red"
                size="sm"
                style={{
                  background: 'linear-gradient(to right, #e03131, #fa5252)',
                  fontWeight: 'bold',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteClick(product.id);
                }}
              >
                🗑️ Delete
              </Button>
              <Button
                variant="filled"
                color="blue"
                size="sm"
                style={{
                  background: 'linear-gradient(to right, #1c7ed6, #339af0)',
                  fontWeight: 'bold',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  onEditClick(product);
                }}
              >
                ✏️ Edit
              </Button>
            </Group>
          </Group>
        </div>
      </Stack>
    </Card>
  );
};

export default ProductCard;