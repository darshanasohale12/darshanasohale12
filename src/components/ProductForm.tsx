import React from 'react';
import { useForm } from '@mantine/form';
import { TextInput, NumberInput, Textarea, Button, Group, Box } from '@mantine/core';
import { Product } from '../types/product';

interface ProductFormProps {
  initialValues?: Partial<Product>;
  onSubmit: (values: Partial<Product>) => void;
  onCancel: () => void;
}

const ProductForm: React.FC<ProductFormProps> = ({ 
  initialValues = {
    title: '',
    description: '',
    price: 0,
    discountPercentage: 0,
    rating: 0,
    stock: 0,
    brand: '',
    category: ''
  }, 
  onSubmit, 
  onCancel 
}) => {
  const form = useForm({
    initialValues,
    validate: {
      title: (value?: string) => {
        if (!value || value.trim().length === 0) {
          return 'Title is required';
        }
        return null;
      },
      stock: (value?: number) => {
        if (value === undefined) {
          return 'Stock is required';
        }
        if (!Number.isInteger(value)) {
          return 'Stock must be a number';
        }
        if (value < 0) {
          return 'Stock cannot be negative';
        }
        return null;
      },
    },
  });

  return (
    <Box mx="auto">
      <form onSubmit={form.onSubmit(onSubmit)}>
        <TextInput
          withAsterisk
          label="Title"
          placeholder="Product title"
          description="Title is required"
          {...form.getInputProps('title')}
          mb="md"
        />

        <Textarea
          label="Description"
          placeholder="Product description"
          {...form.getInputProps('description')}
          mb="md"
        />

        <Group grow mb="md">
          <NumberInput
            label="Price"
            placeholder="0.00"
            min={0}
            step={0.01}
            decimalScale={2}
            {...form.getInputProps('price')}
          />

          <NumberInput
            label="Discount Percentage"
            placeholder="0.00"
            min={0}
            max={100}
            step={0.01}
            decimalScale={2}
            {...form.getInputProps('discountPercentage')}
          />
        </Group>

        <Group grow mb="md">
          <NumberInput
            label="Rating"
            placeholder="0.0"
            min={0}
            max={5}
            step={0.1}
            decimalScale={1}
            {...form.getInputProps('rating')}
          />

          <NumberInput
            withAsterisk
            label="Stock"
            placeholder="0"
            description="Numbers only"
            min={0}
            hideControls={false}
            {...form.getInputProps('stock')}
          />
        </Group>

        <Group grow mb="md">
          <TextInput
            label="Brand"
            placeholder="Product brand"
            {...form.getInputProps('brand')}
          />

          <TextInput
            label="Category"
            placeholder="Product category"
            {...form.getInputProps('category')}
          />
        </Group>

        <Group justify="flex-end" mt="xl" style={{ marginTop: '30px' }}>
          <Button
            variant="outline"
            onClick={onCancel}
            size="md"
            style={{
              fontWeight: 'bold',
              padding: '0 20px',
              height: '42px',
              fontSize: '16px',
              borderRadius: '6px'
            }}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            size="md"
            style={{
              fontWeight: 'bold',
              padding: '0 20px',
              height: '42px',
              fontSize: '16px',
              borderRadius: '6px',
              background: 'linear-gradient(to right, #1c7ed6, #339af0)',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}
          >
            Submit
          </Button>
        </Group>
      </form>
    </Box>
  );
};

export default ProductForm;