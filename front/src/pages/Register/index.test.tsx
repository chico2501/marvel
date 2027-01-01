import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route } from 'react-router-dom';

import Register from '.';
import { useAuth } from '../../context/AuthContext';
import { buildAuth, buildUser } from '../../test/auth';
import { buildAxiosError } from '../../test/errors';

jest.mock('../../context/AuthContext', () => ({ useAuth: jest.fn() }));

const mockedUseAuth = useAuth as jest.Mock;

const renderRegister = (auth = buildAuth()) => {
  mockedUseAuth.mockReturnValue(auth);
  render(
    <MemoryRouter initialEntries={['/register']}>
      <Route path="/register" component={Register} />
      <Route path="/" exact>
        Página inicial
      </Route>
    </MemoryRouter>
  );
};

const fillAndSubmit = () => {
  userEvent.type(screen.getByLabelText('Nome'), 'Ahri');
  userEvent.type(screen.getByLabelText('Email'), 'ahri@exemplo.com');
  userEvent.type(screen.getByLabelText(/^Senha/), '12345678');
  userEvent.click(screen.getByRole('button', { name: 'Criar conta' }));
};

describe('Register', () => {
  it('envia os dados e bloqueia o botão durante o envio', () => {
    const register = jest.fn(() => new Promise<void>(() => undefined));
    renderRegister(buildAuth({ register }));

    fillAndSubmit();

    expect(register).toHaveBeenCalledWith(
      'Ahri',
      'ahri@exemplo.com',
      '12345678'
    );
    expect(
      screen.getByRole('button', { name: 'Criando conta...' })
    ).toBeDisabled();
  });

  it('mostra o erro da API e libera o botão', async () => {
    const register = jest
      .fn()
      .mockRejectedValue(
        buildAxiosError(409, { error: 'E-mail já cadastrado' })
      );
    renderRegister(buildAuth({ register }));

    fillAndSubmit();

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'E-mail já cadastrado'
    );
    expect(screen.getByRole('button', { name: 'Criar conta' })).toBeEnabled();
  });

  // O jsdom não valida minLength no envio, então o teste confere os atributos.
  it('exige o tamanho mínimo de nome e senha', () => {
    renderRegister();

    expect(screen.getByLabelText('Nome')).toHaveAttribute('minlength', '2');
    expect(screen.getByLabelText(/^Senha/)).toHaveAttribute('minlength', '8');
  });

  it('redireciona para a home quem já está logado', () => {
    renderRegister(buildAuth({ user: buildUser() }));

    expect(screen.getByText('Página inicial')).toBeInTheDocument();
  });
});
