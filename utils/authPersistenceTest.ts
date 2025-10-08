import { AuthPersistenceService } from '../services/authPersistence';
import { CommonFunction } from '../utils/CommonFunction';

/**
 * Test function to verify auth persistence works correctly
 * This can be called from the app to test the functionality
 */
export class AuthPersistenceTest {
  static async testAuthPersistence(): Promise<void> {
    try {
      CommonFunction.printLogs('Starting auth persistence test');

      // Test data
      const testAuthData = {
        isAuthenticated: true,
        isGuest: false,
        user: {
          id: 'test-123',
          username: 'testuser',
          email: 'test@example.com',
          firstName: 'Test',
          lastName: 'User',
        },
        token: 'test-token-123',
      };

      // Test saving
      CommonFunction.printLogs('Testing save functionality');
      await AuthPersistenceService.saveAuthData(testAuthData);
      CommonFunction.printLogs('Save test passed');

      // Test loading
      CommonFunction.printLogs('Testing load functionality');
      const loadedData = await AuthPersistenceService.loadAuthData();
      
      if (loadedData && 
          loadedData.isAuthenticated === testAuthData.isAuthenticated &&
          loadedData.user?.username === testAuthData.user.username &&
          loadedData.token === testAuthData.token) {
        CommonFunction.printLogs('Load test passed');
      } else {
        CommonFunction.printError('Load test failed - data mismatch');
        return;
      }

      // Test clearing
      CommonFunction.printLogs('Testing clear functionality');
      await AuthPersistenceService.clearAuthData();
      
      const clearedData = await AuthPersistenceService.loadAuthData();
      if (clearedData === null) {
        CommonFunction.printLogs('Clear test passed');
      } else {
        CommonFunction.printError('Clear test failed - data still exists');
        return;
      }

      CommonFunction.printLogs('All auth persistence tests passed! ✅');

    } catch (error) {
      CommonFunction.printError('Auth persistence test failed', error);
    }
  }
}
