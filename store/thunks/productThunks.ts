import { createAsyncThunk } from '@reduxjs/toolkit';
import { ApiService } from '../../services/api';
import { CommonFunction } from '../../utils/CommonFunction';

export const fetchProducts = createAsyncThunk(
  'product/fetchProducts',
  async (_, { rejectWithValue }) => {
    try {
      CommonFunction.printLogs('Fetch products thunk started');
      const products = await ApiService.fetchProducts();
      return products;
    } catch (error: any) {
      CommonFunction.printError('Fetch products thunk failed', error);
      return rejectWithValue(error.message || 'Failed to fetch products');
    }
  }
);

export const fetchProductById = createAsyncThunk(
  'product/fetchProductById',
  async (id: number, { rejectWithValue }) => {
    try {
      CommonFunction.printLogs('Fetch product by ID thunk started', { id });
      const product = await ApiService.fetchProductById(id);
      return product;
    } catch (error: any) {
      CommonFunction.printError('Fetch product by ID thunk failed', error);
      return rejectWithValue(error.message || 'Failed to fetch product details');
    }
  }
);

export const fetchProductsByCategory = createAsyncThunk(
  'product/fetchProductsByCategory',
  async (category: string, { rejectWithValue }) => {
    try {
      CommonFunction.printLogs('Fetch products by category thunk started', { category });
      const products = await ApiService.fetchProductsByCategory(category);
      return products;
    } catch (error: any) {
      CommonFunction.printError('Fetch products by category thunk failed', error);
      return rejectWithValue(error.message || 'Failed to fetch products by category');
    }
  }
);
