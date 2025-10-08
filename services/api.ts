import { Product } from '../store/slices/productSlice';
import { CommonFunction } from '../utils/CommonFunction';

const BASE_URL = 'https://fakestoreapi.com';

export class ApiService {
  static async fetchProducts(): Promise<Product[]> {
    try {
      CommonFunction.printLogs('Fetching products from API');
      const response = await fetch(`${BASE_URL}/products`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      CommonFunction.printLogs('Products fetched successfully from API', { count: data.length });
      return data;
    } catch (error) {
      CommonFunction.printError('Error fetching products from API', error);
      throw error;
    }
  }

  static async fetchProductById(id: number): Promise<Product> {
    try {
      CommonFunction.printLogs('Fetching product by ID from API', { id });
      const response = await fetch(`${BASE_URL}/products/${id}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      CommonFunction.printLogs('Product fetched successfully from API', { id: data.id });
      return data;
    } catch (error) {
      CommonFunction.printError('Error fetching product by ID from API', error);
      throw error;
    }
  }

  static async fetchProductsByCategory(category: string): Promise<Product[]> {
    try {
      CommonFunction.printLogs('Fetching products by category from API', { category });
      const response = await fetch(`${BASE_URL}/products/category/${category}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      CommonFunction.printLogs('Products by category fetched successfully from API', { category, count: data.length });
      return data;
    } catch (error) {
      CommonFunction.printError('Error fetching products by category from API', error);
      throw error;
    }
  }

  static async fetchCategories(): Promise<string[]> {
    try {
      CommonFunction.printLogs('Fetching categories from API');
      const response = await fetch(`${BASE_URL}/products/categories`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      CommonFunction.printLogs('Categories fetched successfully from API', { categories: data });
      return data;
    } catch (error) {
      CommonFunction.printError('Error fetching categories from API', error);
      throw error;
    }
  }
}

// Mock authentication service (since FakeStoreAPI doesn't have auth)
export class MockAuthService {
  static async login(username: string, password: string): Promise<{ user: any; token: string }> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (username && password) {
          const user = {
            id: '1',
            username,
            email: `${username}@example.com`,
            firstName: username,
            lastName: 'User',
          };
          const token = 'mock-jwt-token-' + Date.now();
          CommonFunction.printLogs('Mock login successful', { username });
          resolve({ user, token });
        } else {
          const error = 'Invalid credentials';
          CommonFunction.printError('Mock login failed', error);
          reject(new Error(error));
        }
      }, 1000); // Simulate network delay
    });
  }

  static async register(username: string, email: string, password: string): Promise<{ user: any; token: string }> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (username && email && password) {
          const user = {
            id: Date.now().toString(),
            username,
            email,
            firstName: username,
            lastName: 'User',
          };
          const token = 'mock-jwt-token-' + Date.now();
          CommonFunction.printLogs('Mock registration successful', { username, email });
          resolve({ user, token });
        } else {
          const error = 'Invalid registration data';
          CommonFunction.printError('Mock registration failed', error);
          reject(new Error(error));
        }
      }, 1000); // Simulate network delay
    });
  }
}
