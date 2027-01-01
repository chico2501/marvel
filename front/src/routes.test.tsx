import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

import { useAuth } from './context/AuthContext';
import Routes from './routes';
import { buildAuth, buildUser } from './test/auth';

jest.mock('./context/AuthContext', () => ({ useAuth: jest.fn() }));
// As páginas têm testes próprios; aqui importa só qual delas é escolhida.
jest.mock('./pages/Home', () => () => 'Página Home');
jest.mock('./pages/Login', () => () => 'Página Login');
jest.mock('./pages/Register', () => () => 'Página Register');
jest.mock('./pages/Profile', () => () => 'Página Profile');
jest.mock('./pages/AuthCallback', () => () => 'Página AuthCallback');

const mockedUseAuth = useAuth as jest.Mock;

const renderAt = (url: string, user = false) => {
  mockedUseAuth.mockReturnValue(buildAuth({ user: user ? buildUser() : null }));
  render(
    <MemoryRouter initialEntries={[url]}>
      <Routes />
    </MemoryRouter>
  );
};

describe('Routes', () => {
  it.each([
    ['/login', 'Página Login'],
    ['/register', 'Página Register'],
    ['/auth/callback', 'Página AuthCallback'],
  ])('%s é pública', (url, page) => {
    renderAt(url);

    expect(screen.getByText(page)).toBeInTheDocument();
  });

  it.each(['/', '/profile'])('%s exige login', (url) => {
    renderAt(url);

    expect(screen.getByText('Página Login')).toBeInTheDocument();
  });

  it.each([
    ['/', 'Página Home'],
    ['/profile', 'Página Profile'],
  ])('%s abre para o usuário logado', (url, page) => {
    renderAt(url, true);

    expect(screen.getByText(page)).toBeInTheDocument();
  });
});
