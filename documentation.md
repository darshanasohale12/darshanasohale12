# Product Listing App Documentation

## Overview

The Product Listing App is a React application built with TypeScript that allows users to view, add, edit, and delete products. The application uses the dummyjson.com API for data management and features a responsive UI built with Mantine components.

## Features Implemented

### 1. Add/Edit Popup (Common Component)

A common modal component has been implemented that serves both for adding new products and editing existing ones. The modal uses:
- A custom SimpleModal component for the popup UI
- ProductForm component for the form fields
- Form validation for required fields

### 2. Form Validation

Validation has been implemented on the following fields:
- **Title Field**: Mandatory field validation
  - Shows error message "Title is required" when empty
  - Marked with an asterisk to indicate it's required
  
- **Stock Field**: Numbers-only validation
  - Shows error message "Stock must be a number" for non-numeric values
  - Prevents negative values with the error "Stock cannot be negative"
  - Marked with an asterisk to indicate it's required

### 3. CRUD Operations

The application supports all CRUD operations:
- **GET ALL PRODUCTS**: Fetches and displays all products on the Product Listing Page
- **ADD PRODUCT**: Allows adding new products via the Add Product form
- **UPDATE PRODUCT**: Enables editing existing products via the Edit Product form
- **DELETE PRODUCT**: Provides functionality to remove products with confirmation
- **PRODUCT BY ID**: Supports viewing detailed information about a specific product

## Implementation Details

### Components Structure

1. **App.tsx**: Main application component with routing setup
2. **ProductListingPage.tsx**: Displays the list of products with search and add functionality
3. **ProductDetailsPage.tsx**: Shows detailed information about a single product
4. **ProductCard.tsx**: Card component for displaying product information in the listing
5. **ProductForm.tsx**: Form component with validation for adding/editing products
6. **ProductFormModal.tsx**: Modal wrapper for the product form
7. **SimpleModal.tsx**: Custom modal implementation using React portals

### API Integration

The application integrates with the dummyjson.com API for:
- Fetching all products
- Fetching a single product by ID
- Adding new products
- Updating existing products
- Deleting products

### Routing

React Router is used for navigation between:
- Product listing page (home route)
- Product details page (product/:id route)

## Screenshots

### Product Listing Page
![Product Listing Page](screenshots/product_listing.png)

### Product Details Page
![Product Details Page](screenshots/product_details.png)

### Add Product Form
![Add Product Form](screenshots/add_product.png)

### Edit Product Form
![Edit Product Form](screenshots/edit_product.png)

### Form Validation
![Form Validation](screenshots/form_validation.png)

## Code Highlights

### Form Validation Implementation

```typescript
// src/components/ProductForm.tsx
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
```

### Delete Product Implementation

```typescript
// src/services/productService.ts
export const deleteProduct = async (id: number): Promise<Product> => {
  try {
    const response = await fetch(`${API_URL}/products/${id}`, {
      method: 'DELETE',
    });
    
    if (!response.ok) {
      throw new Error(`Error deleting product: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error(`Error deleting product with id ${id}:`, error);
    throw error;
  }
};

// src/pages/ProductListingPage.tsx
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
```

## Conclusion

The Product Listing App provides a complete product management system with proper validation, ensuring data integrity while providing a smooth user experience. The application demonstrates the use of React with TypeScript, form validation, modal dialogs, and RESTful API integration.