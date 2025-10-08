import { createAsyncThunk } from '@reduxjs/toolkit';
import { MockAuthService } from '../../services/api';
import { CommonFunction } from '../../utils/CommonFunction';

export const loginUser = createAsyncThunk(
  'auth/login',
  async ({ username, password }: { username: string; password: string }, { rejectWithValue }) => {
    try {
      CommonFunction.printLogs('Login thunk started', { username });
      const response = await MockAuthService.login(username, password);
      return response;
    } catch (error: any) {
      CommonFunction.printError('Login thunk failed', error);
      return rejectWithValue(error.message || 'Login failed');
    }
  }
);

export const registerUser = createAsyncThunk(
  'auth/register',
  async ({ username, email, password }: { username: string; email: string; password: string }, { rejectWithValue }) => {
    try {
      CommonFunction.printLogs('Register thunk started', { username, email });
      const response = await MockAuthService.register(username, email, password);
      return response;
    } catch (error: any) {
      CommonFunction.printError('Register thunk failed', error);
      return rejectWithValue(error.message || 'Registration failed');
    }
  }
);
