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
      title: (value) => (value.trim().length > 0 ? null : 'Title is required'),
      stock: (value) => (Number.isInteger(value) && value >= 0 ? null : 'Stock must be a positive number'),
    },
  });

  return (
    <Box mx="auto">
      <form onSubmit={form.onSubmit(onSubmit)}>
        <TextInput
          withAsterisk
          label="Title"
          placeholder="Product title"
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
            precision={2}
            min={0}
            step={0.01}
            {...form.getInputProps('price')}
          />

          <NumberInput
            label="Discount Percentage"
            placeholder="0.00"
            precision={2}
            min={0}
            max={100}
            step={0.01}
            {...form.getInputProps('discountPercentage')}
          />
        </Group>

        <Group grow mb="md">
          <NumberInput
            label="Rating"
            placeholder="0.0"
            precision={1}
            min={0}
            max={5}
            step={0.1}
            {...form.getInputProps('rating')}
          />

          <NumberInput
            withAsterisk
            label="Stock"
            placeholder="0"
            min={0}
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

        <Group position="right" mt="md">
          <Button variant="outline" onClick={onCancel}>Cancel</Button>
          <Button type="submit">Submit</Button>
        </Group>
      </form>
    </Box>
  );
};

export default ProductForm;