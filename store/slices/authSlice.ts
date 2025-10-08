import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AuthPersistenceService } from '../../services/authPersistence';
import { CommonFunction } from '../../utils/CommonFunction';
import { loginUser, registerUser } from '../thunks/authThunks';

export interface User {
  id: string;
  username: string;
  email: string;
  firstName?: string;
  lastName?: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isGuest: boolean;
  isLoading: boolean;
  error: string | null;
  token: string | null;
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isGuest: true, // Start as guest by default
  isLoading: false,
  error: null,
  token: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.isAuthenticated = false;
      state.isGuest = true;
      state.user = null;
      state.token = null;
      state.error = null;
      state.isLoading = false;
      CommonFunction.printLogs('User logged out, switched to guest mode');
      
      // Clear auth data from persistent storage
      AuthPersistenceService.clearAuthData().catch(error => {
        CommonFunction.printError('Failed to clear auth data after logout', error);
      });
    },
    enterGuestMode: (state) => {
      state.isAuthenticated = false;
      state.isGuest = true;
      state.user = null;
      state.token = null;
      state.error = null;
      state.isLoading = false;
      CommonFunction.printLogs('Entered guest mode');
    },
    clearError: (state) => {
      state.error = null;
    },
    updateUser: (state, action: PayloadAction<Partial<User>>) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
        CommonFunction.printLogs('User updated', action.payload);
      }
    },
    restoreAuthState: (state, action: PayloadAction<{ user: User | null; token: string | null; isAuthenticated: boolean; isGuest: boolean }>) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = action.payload.isAuthenticated;
      state.isGuest = action.payload.isGuest;
      state.isLoading = false;
      state.error = null;
      CommonFunction.printLogs('Auth state restored', { 
        isAuthenticated: action.payload.isAuthenticated,
        username: action.payload.user?.username 
      });
    },
    setAuthLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        CommonFunction.printLogs('Login started');
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.isGuest = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.error = null;
        CommonFunction.printLogs('Login successful', { username: action.payload.user.username });
        
        // Save auth data to persistent storage
        AuthPersistenceService.saveAuthData({
          isAuthenticated: true,
          isGuest: false,
          user: action.payload.user,
          token: action.payload.token,
        }).catch(error => {
          CommonFunction.printError('Failed to save auth data after login', error);
        });
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.isGuest = true;
        state.user = null;
        state.token = null;
        state.error = action.payload as string;
        CommonFunction.printError('Login failed', action.payload);
      })
      // Register
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        CommonFunction.printLogs('Registration started');
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.isGuest = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.error = null;
        CommonFunction.printLogs('Registration successful', { username: action.payload.user.username });
        
        // Save auth data to persistent storage
        AuthPersistenceService.saveAuthData({
          isAuthenticated: true,
          isGuest: false,
          user: action.payload.user,
          token: action.payload.token,
        }).catch(error => {
          CommonFunction.printError('Failed to save auth data after registration', error);
        });
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.user = null;
        state.token = null;
        state.error = action.payload as string;
        CommonFunction.printError('Registration failed', action.payload);
      });
  },
});

export const {
  logout,
  enterGuestMode,
  clearError,
  updateUser,
  restoreAuthState,
  setAuthLoading,
} = authSlice.actions;

export default authSlice.reducer;
