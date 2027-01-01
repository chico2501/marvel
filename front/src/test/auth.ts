import type { useAuth, User } from '../context/AuthContext';

type Auth = ReturnType<typeof useAuth>;

export function buildUser(overrides: Partial<User> = {}): User {
  return {
    id: '1',
    name: 'Ahri',
    email: 'ahri@exemplo.com',
    avatarUrl: null,
    emailVerified: true,
    ...overrides,
  };
}

// Valor do AuthContext para os testes que simulam o useAuth.
export function buildAuth(overrides: Partial<Auth> = {}): Auth {
  return {
    user: null,
    loading: false,
    login: jest.fn().mockResolvedValue(undefined),
    register: jest.fn().mockResolvedValue(undefined),
    logout: jest.fn().mockResolvedValue(undefined),
    ...overrides,
  };
}
