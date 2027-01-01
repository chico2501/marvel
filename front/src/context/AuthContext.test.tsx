import React, { useState } from 'react';
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import api, {
  refreshSession,
  setAccessToken,
  setOnSessionExpired,
} from '../services/api';
import { buildUser } from '../test/auth';
import { AuthProvider, useAuth } from './AuthContext';

jest.mock('../services/api', () => ({
  __esModule: true,
  default: { post: jest.fn() },
  refreshSession: jest.fn(),
  setAccessToken: jest.fn(),
  setOnSessionExpired: jest.fn(),
}));

const mockedPost = api.post as jest.Mock;
const mockedRefresh = refreshSession as jest.Mock;
const mockedSetOnSessionExpired = setOnSessionExpired as jest.Mock;

const user = buildUser();

function Consumer() {
  const auth = useAuth();
  const [failed, setFailed] = useState(false);

  const run = (action: () => Promise<void>) => () =>
    action().catch(() => setFailed(true));

  return (
    <>
      <p>{auth.loading ? 'carregando' : auth.user?.name ?? 'deslogado'}</p>
      {failed && <p>falhou</p>}
      <button
        type="button"
        onClick={run(() => auth.login('ahri@exemplo.com', '12345678'))}
      >
        login
      </button>
      <button
        type="button"
        onClick={run(() =>
          auth.register('Ahri', 'ahri@exemplo.com', '12345678')
        )}
      >
        register
      </button>
      <button type="button" onClick={run(auth.logout)}>
        logout
      </button>
    </>
  );
}

const renderProvider = () =>
  render(
    <AuthProvider>
      <Consumer />
    </AuthProvider>
  );

describe('AuthProvider', () => {
  it('restaura a sessão ao montar', async () => {
    mockedRefresh.mockResolvedValue(user);
    renderProvider();

    expect(screen.getByText('carregando')).toBeInTheDocument();
    expect(await screen.findByText('Ahri')).toBeInTheDocument();
  });

  it('fica deslogado quando não há sessão para restaurar', async () => {
    mockedRefresh.mockRejectedValue(new Error('401'));
    renderProvider();

    expect(await screen.findByText('deslogado')).toBeInTheDocument();
  });

  it('faz login e guarda o token', async () => {
    mockedRefresh.mockRejectedValue(new Error('401'));
    mockedPost.mockResolvedValue({ data: { accessToken: 'abc', user } });
    renderProvider();
    await screen.findByText('deslogado');

    userEvent.click(screen.getByText('login'));

    expect(await screen.findByText('Ahri')).toBeInTheDocument();
    expect(mockedPost).toHaveBeenCalledWith('/auth/login', {
      email: 'ahri@exemplo.com',
      password: '12345678',
    });
    expect(setAccessToken).toHaveBeenCalledWith('abc');
  });

  it('cadastra e entra em seguida', async () => {
    mockedRefresh.mockRejectedValue(new Error('401'));
    mockedPost.mockResolvedValue({ data: { accessToken: 'abc', user } });
    renderProvider();
    await screen.findByText('deslogado');

    userEvent.click(screen.getByText('register'));

    expect(await screen.findByText('Ahri')).toBeInTheDocument();
    expect(mockedPost.mock.calls).toEqual([
      [
        '/auth/register',
        { name: 'Ahri', email: 'ahri@exemplo.com', password: '12345678' },
      ],
      ['/auth/login', { email: 'ahri@exemplo.com', password: '12345678' }],
    ]);
  });

  it('não tenta entrar quando o cadastro falha', async () => {
    mockedRefresh.mockRejectedValue(new Error('401'));
    mockedPost.mockRejectedValue(new Error('409'));
    renderProvider();
    await screen.findByText('deslogado');

    userEvent.click(screen.getByText('register'));

    expect(await screen.findByText('falhou')).toBeInTheDocument();
    expect(mockedPost).toHaveBeenCalledTimes(1);
    expect(screen.getByText('deslogado')).toBeInTheDocument();
  });

  it('limpa o usuário e o token no logout', async () => {
    mockedRefresh.mockResolvedValue(user);
    mockedPost.mockResolvedValue({});
    renderProvider();
    await screen.findByText('Ahri');

    userEvent.click(screen.getByText('logout'));

    expect(await screen.findByText('deslogado')).toBeInTheDocument();
    expect(setAccessToken).toHaveBeenCalledWith(null);
  });

  it('mantém o usuário quando o logout falha', async () => {
    mockedRefresh.mockResolvedValue(user);
    mockedPost.mockRejectedValue(new Error('500'));
    renderProvider();
    await screen.findByText('Ahri');

    userEvent.click(screen.getByText('logout'));

    expect(await screen.findByText('falhou')).toBeInTheDocument();
    expect(screen.getByText('Ahri')).toBeInTheDocument();
    expect(setAccessToken).not.toHaveBeenCalled();
  });

  it('desloga quando a sessão expira', async () => {
    mockedRefresh.mockResolvedValue(user);
    renderProvider();
    await screen.findByText('Ahri');

    const onSessionExpired = mockedSetOnSessionExpired.mock.calls[0][0];
    act(() => onSessionExpired());

    expect(screen.getByText('deslogado')).toBeInTheDocument();
  });

  it('remove o callback de sessão expirada ao desmontar', async () => {
    mockedRefresh.mockResolvedValue(user);
    const { unmount } = renderProvider();
    await screen.findByText('Ahri');

    unmount();

    expect(setOnSessionExpired).toHaveBeenLastCalledWith(null);
  });
});

it('useAuth lança erro fora do AuthProvider', () => {
  // O React registra no console o erro lançado durante a renderização.
  const consoleError = jest.spyOn(console, 'error').mockImplementation();

  expect(() => render(<Consumer />)).toThrow(
    'useAuth precisa ser usado dentro de um AuthProvider'
  );

  consoleError.mockRestore();
});
