import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route } from 'react-router-dom';

import AuthCallback from '.';
import { useAuth } from '../../context/AuthContext';
import { buildAuth, buildUser } from '../../test/auth';

jest.mock('../../context/AuthContext', () => ({ useAuth: jest.fn() }));

const mockedUseAuth = useAuth as jest.Mock;

const renderCallback = (auth: ReturnType<typeof buildAuth>) => {
  mockedUseAuth.mockReturnValue(auth);
  render(
    <MemoryRouter initialEntries={['/auth/callback']}>
      <Route path="/auth/callback" component={AuthCallback} />
      <Route
        render={({ location }) => (
          <p data-testid="url">{location.pathname + location.search}</p>
        )}
      />
    </MemoryRouter>
  );
};

describe('AuthCallback', () => {
  it('mostra "Entrando..." enquanto a sessão carrega', () => {
    renderCallback(buildAuth({ loading: true }));

    expect(screen.getByRole('status')).toHaveTextContent('Entrando...');
    expect(screen.getByTestId('url')).toHaveTextContent('/auth/callback');
  });

  it('vai para a home quando o login deu certo', () => {
    renderCallback(buildAuth({ user: buildUser() }));

    expect(screen.getByTestId('url').textContent).toBe('/');
  });

  it('volta ao login com erro quando não há sessão', () => {
    renderCallback(buildAuth());

    expect(screen.getByTestId('url').textContent).toBe('/login?erro=sessao');
  });
});
