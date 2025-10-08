import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CommonFunction } from '../../utils/CommonFunction';
import { fetchProductById, fetchProducts, fetchProductsByCategory } from '../thunks/productThunks';

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

interface ProductState {
  products: Product[];
  featuredProducts: Product[];
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  filteredProducts: Product[];
  selectedProduct: Product | null;
}

const initialState: ProductState = {
  products: [],
  featuredProducts: [],
  isLoading: false,
  error: null,
  searchQuery: '',
  filteredProducts: [],
  selectedProduct: null,
};

const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
      if (action.payload.trim() === '') {
        state.filteredProducts = state.products;
      } else {
        state.filteredProducts = state.products.filter(product =>
          product.title.toLowerCase().includes(action.payload.toLowerCase()) ||
          product.category.toLowerCase().includes(action.payload.toLowerCase()) ||
          product.description.toLowerCase().includes(action.payload.toLowerCase())
        );
      }
      CommonFunction.printLogs('Search query updated', { query: action.payload, results: state.filteredProducts.length });
    },
    clearSearch: (state) => {
      state.searchQuery = '';
      state.filteredProducts = state.products;
      CommonFunction.printLogs('Search cleared');
    },
    clearSelectedProduct: (state) => {
      state.selectedProduct = null;
      CommonFunction.printLogs('Selected product cleared');
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Products
      .addCase(fetchProducts.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        CommonFunction.printLogs('Fetching products started');
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.products = action.payload;
        state.featuredProducts = action.payload.slice(0, 6); // First 6 products as featured
        state.filteredProducts = action.payload;
        state.error = null;
        CommonFunction.printLogs('Products fetched successfully', { count: action.payload.length });
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
        CommonFunction.printError('Failed to fetch products', action.payload);
      })
      // Fetch Product By ID
      .addCase(fetchProductById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        CommonFunction.printLogs('Fetching product details started');
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectedProduct = action.payload;
        state.error = null;
        CommonFunction.printLogs('Product details fetched successfully', { id: action.payload.id });
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
        CommonFunction.printError('Failed to fetch product details', action.payload);
      })
      // Fetch Products By Category
      .addCase(fetchProductsByCategory.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        CommonFunction.printLogs('Fetching products by category started');
      })
      .addCase(fetchProductsByCategory.fulfilled, (state, action) => {
        state.isLoading = false;
        state.products = action.payload;
        state.featuredProducts = action.payload.slice(0, 6);
        state.filteredProducts = action.payload;
        state.error = null;
        CommonFunction.printLogs('Products by category fetched successfully', { count: action.payload.length });
      })
      .addCase(fetchProductsByCategory.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
        CommonFunction.printError('Failed to fetch products by category', action.payload);
      });
  },
});

export const {
  setSearchQuery,
  clearSearch,
  clearSelectedProduct,
  clearError,
} = productSlice.actions;

export default productSlice.reducer;
