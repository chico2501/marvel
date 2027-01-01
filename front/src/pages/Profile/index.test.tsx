import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import Profile from '.';
import api from '../../services/api';
import { buildUser } from '../../test/auth';
import { buildAxiosError } from '../../test/errors';

jest.mock('../../services/api', () => ({
  __esModule: true,
  default: { get: jest.fn(), post: jest.fn() },
}));

const mockedGet = api.get as jest.Mock;
const mockedPost = api.post as jest.Mock;

const renderProfile = async (hasPassword: boolean, providers: string[]) => {
  mockedGet.mockResolvedValue({
    data: { user: { ...buildUser(), hasPassword, providers } },
  });
  render(<Profile />);
  await screen.findByRole('heading', { name: 'Meu perfil' });
};

const submitPassword = (password: string, confirmation: string) => {
  userEvent.type(screen.getByLabelText(/^Nova senha/), password);
  userEvent.type(screen.getByLabelText('Repita a senha'), confirmation);
  userEvent.click(screen.getByRole('button', { name: 'Definir senha' }));
};

const loginMethods = () =>
  screen.getAllByRole('listitem').map((item) => item.textContent);

describe('Profile', () => {
  it('mostra o carregamento e depois os dados do usuário', async () => {
    mockedGet.mockResolvedValue({
      data: { user: { ...buildUser(), hasPassword: true, providers: [] } },
    });
    render(<Profile />);

    expect(screen.getByRole('status')).toHaveTextContent('Carregando...');
    expect(await screen.findByText('Ahri')).toBeInTheDocument();
    expect(screen.getByText('ahri@exemplo.com')).toBeInTheDocument();
    expect(mockedGet).toHaveBeenCalledWith('/auth/me');
  });

  it('mostra o erro quando o perfil não carrega', async () => {
    mockedGet.mockRejectedValue(buildAxiosError());
    render(<Profile />);

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Não foi possível conectar ao servidor'
    );
  });

  it('mostra quais formas de login estão ativas', async () => {
    await renderProfile(true, ['google']);

    expect(loginMethods()).toEqual([
      'E-mail e senhaAtivo',
      'GoogleAtivo',
      'MicrosoftNão ativado',
    ]);
  });

  it('esconde o formulário para quem já tem senha', async () => {
    await renderProfile(true, []);

    expect(screen.queryByLabelText('Repita a senha')).not.toBeInTheDocument();
  });

  it('não envia quando as senhas são diferentes', async () => {
    await renderProfile(false, ['google']);

    submitPassword('12345678', '87654321');

    expect(screen.getByRole('alert')).toHaveTextContent(
      'As senhas não são iguais'
    );
    expect(mockedPost).not.toHaveBeenCalled();
  });

  it('define a senha e atualiza as formas de login', async () => {
    mockedPost.mockResolvedValue({});
    await renderProfile(false, ['google']);

    submitPassword('12345678', '12345678');

    expect(await screen.findByRole('status')).toHaveTextContent(
      'Senha definida. Agora você pode entrar com e-mail e senha.'
    );
    expect(mockedPost).toHaveBeenCalledWith('auth/password', {
      password: '12345678',
    });
    expect(loginMethods()[0]).toBe('E-mail e senhaAtivo');
    expect(screen.queryByLabelText('Repita a senha')).not.toBeInTheDocument();
  });

  it('mostra o erro da API e mantém o formulário', async () => {
    mockedPost.mockRejectedValue(
      buildAxiosError(400, { error: 'Senha inválida' })
    );
    await renderProfile(false, ['google']);

    submitPassword('12345678', '12345678');

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Senha inválida'
    );
    expect(
      await screen.findByRole('button', { name: 'Definir senha' })
    ).toBeEnabled();
  });
});
