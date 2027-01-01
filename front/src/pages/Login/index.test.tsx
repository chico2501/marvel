import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route } from 'react-router-dom';

import Login from '.';
import { useAuth } from '../../context/AuthContext';
import { buildAuth, buildUser } from '../../test/auth';
import { buildAxiosError } from '../../test/errors';

jest.mock('../../context/AuthContext', () => ({ useAuth: jest.fn() }));

const mockedUseAuth = useAuth as jest.Mock;

const renderLogin = (auth = buildAuth(), url = '/login') => {
  mockedUseAuth.mockReturnValue(auth);
  render(
    <MemoryRouter initialEntries={[url]}>
      <Route path="/login" component={Login} />
      <Route path="/" exact>
        Página inicial
      </Route>
    </MemoryRouter>
  );
};

const fillAndSubmit = () => {
  userEvent.type(screen.getByLabelText('E-mail'), 'ahri@exemplo.com');
  userEvent.type(screen.getByLabelText('Senha'), '12345678');
  userEvent.click(screen.getByRole('button', { name: 'Entrar' }));
};

describe('Login', () => {
  it('envia e-mail e senha e bloqueia o botão durante o envio', () => {
    const login = jest.fn(() => new Promise<void>(() => undefined));
    renderLogin(buildAuth({ login }));

    fillAndSubmit();

    expect(login).toHaveBeenCalledWith('ahri@exemplo.com', '12345678');
    expect(screen.getByRole('button', { name: 'Entrando...' })).toBeDisabled();
  });

  it('mostra o erro da API e libera o botão', async () => {
    const login = jest
      .fn()
      .mockRejectedValue(
        buildAxiosError(401, { error: 'Credenciais inválidas' })
      );
    renderLogin(buildAuth({ login }));

    fillAndSubmit();

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Credenciais inválidas'
    );
    expect(screen.getByRole('button', { name: 'Entrar' })).toBeEnabled();
  });

  it.each([
    ['google', 'Não foi possível entrar com o Google. Tente novamente.'],
    ['microsoft', 'Não foi possível entrar com a Microsoft. Tente novamente.'],
    ['sessao', 'Não foi possível concluir o login. Tente novamente.'],
  ])('mostra o erro de SSO "%s" vindo da URL', (code, message) => {
    renderLogin(buildAuth(), `/login?erro=${code}`);

    expect(screen.getByRole('alert')).toHaveTextContent(message);
  });

  it('ignora códigos de erro desconhecidos', () => {
    renderLogin(buildAuth(), '/login?erro=outro');

    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('desabilita o botão enquanto a sessão carrega', () => {
    renderLogin(buildAuth({ loading: true }));

    expect(screen.getByRole('button', { name: 'Entrar' })).toBeDisabled();
  });

  it('redireciona para a home quem já está logado', () => {
    renderLogin(buildAuth({ user: buildUser() }));

    expect(screen.getByText('Página inicial')).toBeInTheDocument();
  });
});
