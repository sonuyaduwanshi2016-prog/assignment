import AsyncStorage from '@react-native-async-storage/async-storage';
import { CommonFunction } from '../utils/CommonFunction';

const AUTH_STORAGE_KEY = '@auth_data';
const USER_STORAGE_KEY = '@user_data';
const TOKEN_STORAGE_KEY = '@auth_token';

export interface AuthPersistenceData {
  isAuthenticated: boolean;
  isGuest: boolean;
  token: string | null;
  user: {
    id: string;
    username: string;
    email: string;
    firstName?: string;
    lastName?: string;
  } | null;
}

export class AuthPersistenceService {
  /**
   * Save authentication data to persistent storage
   */
  static async saveAuthData(authData: AuthPersistenceData): Promise<void> {
    try {
      CommonFunction.printLogs('Saving auth data to storage', { 
        isAuthenticated: authData.isAuthenticated,
        username: authData.user?.username 
      });
      
      await AsyncStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authData));
      
      // Also save individual pieces for easier access
      if (authData.user) {
        await AsyncStorage.setItem(USER_STORAGE_KEY, JSON.stringify(authData.user));
      }
      
      if (authData.token) {
        await AsyncStorage.setItem(TOKEN_STORAGE_KEY, authData.token);
      }
      
      CommonFunction.printLogs('Auth data saved successfully');
    } catch (error) {
      CommonFunction.printError('Failed to save auth data', error);
      throw error;
    }
  }

  /**
   * Load authentication data from persistent storage
   */
  static async loadAuthData(): Promise<AuthPersistenceData | null> {
    try {
      CommonFunction.printLogs('Loading auth data from storage');
      
      const authDataString = await AsyncStorage.getItem(AUTH_STORAGE_KEY);
      
      if (!authDataString) {
        CommonFunction.printLogs('No auth data found in storage');
        return null;
      }
      
      const authData: AuthPersistenceData = JSON.parse(authDataString);
      
      // Validate the loaded data
      if (authData.isAuthenticated && (!authData.user || !authData.token)) {
        CommonFunction.printWarn('Invalid auth data found, clearing storage');
        await this.clearAuthData();
        return null;
      }
      
      CommonFunction.printLogs('Auth data loaded successfully', { 
        isAuthenticated: authData.isAuthenticated,
        username: authData.user?.username 
      });
      
      return authData;
    } catch (error) {
      CommonFunction.printError('Failed to load auth data', error);
      return null;
    }
  }

  /**
   * Clear authentication data from persistent storage
   */
  static async clearAuthData(): Promise<void> {
    try {
      CommonFunction.printLogs('Clearing auth data from storage');
      
      await AsyncStorage.multiRemove([AUTH_STORAGE_KEY, USER_STORAGE_KEY, TOKEN_STORAGE_KEY]);
      
      CommonFunction.printLogs('Auth data cleared successfully');
    } catch (error) {
      CommonFunction.printError('Failed to clear auth data', error);
      throw error;
    }
  }

  /**
   * Check if user has valid stored authentication
   */
  static async hasValidAuth(): Promise<boolean> {
    try {
      const authData = await this.loadAuthData();
      return authData?.isAuthenticated === true && !!authData.user && !!authData.token;
    } catch (error) {
      CommonFunction.printError('Failed to check auth validity', error);
      return false;
    }
  }

  /**
   * Get stored token
   */
  static async getStoredToken(): Promise<string | null> {
    try {
      return await AsyncStorage.getItem(TOKEN_STORAGE_KEY);
    } catch (error) {
      CommonFunction.printError('Failed to get stored token', error);
      return null;
    }
  }

  /**
   * Get stored user data
   */
  static async getStoredUser(): Promise<any | null> {
    try {
      const userString = await AsyncStorage.getItem(USER_STORAGE_KEY);
      return userString ? JSON.parse(userString) : null;
    } catch (error) {
      CommonFunction.printError('Failed to get stored user', error);
      return null;
    }
  }
}
