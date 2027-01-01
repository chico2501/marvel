import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route } from 'react-router-dom';

import PrivateRoute from '.';
import { useAuth } from '../../context/AuthContext';
import { buildAuth, buildUser } from '../../test/auth';

jest.mock('../../context/AuthContext', () => ({ useAuth: jest.fn() }));

const mockedUseAuth = useAuth as jest.Mock;

const renderRoute = (auth: ReturnType<typeof buildAuth>) => {
  mockedUseAuth.mockReturnValue(auth);
  render(
    <MemoryRouter initialEntries={['/secreta']}>
      <PrivateRoute path="/secreta" component={() => <p>Conteúdo</p>} />
      <Route path="/login">Tela de login</Route>
    </MemoryRouter>
  );
};

describe('PrivateRoute', () => {
  it('espera a sessão carregar antes de decidir', () => {
    renderRoute(buildAuth({ loading: true }));

    expect(screen.getByRole('status')).toHaveTextContent('Carregando...');
    expect(screen.queryByText('Tela de login')).not.toBeInTheDocument();
  });

  it('redireciona para o login sem usuário', () => {
    renderRoute(buildAuth());

    expect(screen.getByText('Tela de login')).toBeInTheDocument();
    expect(screen.queryByText('Conteúdo')).not.toBeInTheDocument();
  });

  it('mostra a página para o usuário logado', () => {
    renderRoute(buildAuth({ user: buildUser() }));

    expect(screen.getByText('Conteúdo')).toBeInTheDocument();
  });
});
