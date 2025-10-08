import { AppDispatch } from '../store';
import { restoreAuthState, setAuthLoading } from '../store/slices/authSlice';
import { CommonFunction } from '../utils/CommonFunction';
import { AuthPersistenceService } from './authPersistence';

export class AuthInitializationService {
  /**
   * Initialize authentication state on app startup
   */
  static async initializeAuth(dispatch: AppDispatch): Promise<void> {
    try {
      CommonFunction.printLogs('Initializing authentication state');
      
      // Set loading state
      dispatch(setAuthLoading(true));
      
      // Load auth data from storage
      const authData = await AuthPersistenceService.loadAuthData();
      
      if (authData && authData.isAuthenticated && authData.user && authData.token) {
        // Restore authenticated state
        dispatch(restoreAuthState({
          user: authData.user,
          token: authData.token,
          isAuthenticated: true,
          isGuest: false,
        }));
        
        CommonFunction.printLogs('User authentication restored', { 
          username: authData.user.username 
        });
      } else {
        // Set guest state
        dispatch(restoreAuthState({
          user: null,
          token: null,
          isAuthenticated: false,
          isGuest: true,
        }));
        
        CommonFunction.printLogs('No valid auth data found, starting as guest');
      }
      
    } catch (error) {
      CommonFunction.printError('Failed to initialize auth state', error);
      
      // Fallback to guest state on error
      dispatch(restoreAuthState({
        user: null,
        token: null,
        isAuthenticated: false,
        isGuest: true,
      }));
    }
  }

  /**
   * Check if user should be redirected to authenticated area
   */
  static shouldRedirectToAuthenticated(isAuthenticated: boolean, isLoading: boolean): boolean {
    return !isLoading && isAuthenticated;
  }

  /**
   * Check if user should be redirected to guest area
   */
  static shouldRedirectToGuest(isAuthenticated: boolean, isLoading: boolean): boolean {
    return !isLoading && !isAuthenticated;
  }
}
