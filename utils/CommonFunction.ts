export class CommonFunction {
  static printLogs(message: string, data?: any) {
    if (__DEV__) {
      if (data) {
        console.debug(`[${new Date().toISOString()}] ${message}`, data);
      } else {
        console.debug(`[${new Date().toISOString()}] ${message}`);
      }
    }
  }

  static printWarn(message: string, data?: any) {
    if (__DEV__) {
      if (data) {
        console.warn(`[${new Date().toISOString()}] ${message}`, data);
      } else {
        console.warn(`[${new Date().toISOString()}] ${message}`);
      }
    }
  }

  static printError(message: string, error?: any) {
    if (__DEV__) {
      if (error) {
        console.error(`[${new Date().toISOString()}] ${message}`, error);
      } else {
        console.error(`[${new Date().toISOString()}] ${message}`);
      }
    }
  }

  static getGreeting(): string {
    const hour = new Date().getHours();
    if (hour < 12) {
      return 'Good morning';
    } else if (hour < 17) {
      return 'Good afternoon';
    } else {
      return 'Good evening';
    }
  }

  static formatPrice(price: number): string {
    return `$${price.toFixed(2)}`;
  }

  static truncateText(text: string, maxLength: number): string {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  }

  static validateEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  static validatePassword(password: string): boolean {
    return password.length >= 6;
  }
}
