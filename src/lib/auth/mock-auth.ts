// Mock authentication system for development when Supabase is unavailable
// This should only be used in development mode

export interface MockUser {
  id: string;
  email: string;
  created_at: string;
}

export interface MockSession {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  user: MockUser;
}

export class MockAuth {
  private static readonly STORAGE_KEY = 'yima_mock_auth';
  
  static isDevMode(): boolean {
    return process.env.NODE_ENV === 'development';
  }

  static saveSession(email: string): MockSession {
    if (!this.isDevMode()) {
      throw new Error('Mock auth is only available in development');
    }

    const mockUser: MockUser = {
      id: `mock-${Date.now()}`,
      email: email,
      created_at: new Date().toISOString()
    };

    const mockSession: MockSession = {
      access_token: `mock-token-${Date.now()}`,
      refresh_token: `mock-refresh-${Date.now()}`,
      expires_in: 3600,
      user: mockUser
    };

    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(mockSession));
    return mockSession;
  }

  static getSession(): MockSession | null {
    if (!this.isDevMode()) {
      return null;
    }

    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  }

  static clearSession(): void {
    if (this.isDevMode()) {
      localStorage.removeItem(this.STORAGE_KEY);
    }
  }

  static async mockSignUp(email: string, password: string): Promise<{ data?: { user: MockUser }, error?: string }> {
    if (!this.isDevMode()) {
      return { error: 'Mock auth not available in production' };
    }

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (!email || !password) {
      return { error: 'Email and password are required' };
    }

    const user: MockUser = {
      id: `mock-${Date.now()}`,
      email: email,
      created_at: new Date().toISOString()
    };

    this.saveSession(email);
    return { data: { user } };
  }

  static async mockSignIn(email: string, password: string): Promise<{ data?: { user: MockUser }, error?: string }> {
    if (!this.isDevMode()) {
      return { error: 'Mock auth not available in production' };
    }

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));

    if (!email || !password) {
      return { error: 'Email and password are required' };
    }

    const user: MockUser = {
      id: `mock-existing-${email.replace('@', '-').replace('.', '-')}`,
      email: email,
      created_at: new Date().toISOString()
    };

    this.saveSession(email);
    return { data: { user } };
  }
}