import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';

import Header from '.';
import { useAuth } from '../../context/AuthContext';
import { buildAuth, buildUser } from '../../test/auth';

jest.mock('../../context/AuthContext', () => ({ useAuth: jest.fn() }));

const mockedUseAuth = useAuth as jest.Mock;

const renderHeader = (auth = buildAuth()) => {
  mockedUseAuth.mockReturnValue(auth);
  return render(<Header />, { wrapper: MemoryRouter });
};

describe('Header', () => {
  it('mostra só o logo para quem não está logado', () => {
    renderHeader();

    expect(screen.getByRole('link', { name: 'Projeto LOL' })).toHaveAttribute(
      'href',
      '/'
    );
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('mostra o link do perfil com o nome do usuário', () => {
    renderHeader(buildAuth({ user: buildUser() }));

    expect(
      screen.getByRole('link', { name: 'Perfil de Ahri' })
    ).toHaveAttribute('href', '/profile');
  });

  it('usa o e-mail quando o usuário não tem nome', () => {
    renderHeader(buildAuth({ user: buildUser({ name: '' }) }));

    expect(
      screen.getByRole('link', { name: 'Perfil de ahri@exemplo.com' })
    ).toBeInTheDocument();
  });

  it('desabilita o botão enquanto o logout está em andamento', async () => {
    let finishLogout: () => void = () => undefined;
    const logout = jest.fn(
      () =>
        new Promise<void>((resolve) => {
          finishLogout = resolve;
        })
    );
    renderHeader(buildAuth({ user: buildUser(), logout }));
    const button = screen.getByRole('button', { name: 'Sair' });

    userEvent.click(button);
    expect(logout).toHaveBeenCalledTimes(1);
    expect(button).toBeDisabled();

    finishLogout();
    await waitFor(() => expect(button).toBeEnabled());
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('avisa quando o logout falha e permite tentar de novo', async () => {
    const logout = jest.fn().mockRejectedValue(new Error('500'));
    renderHeader(buildAuth({ user: buildUser(), logout }));

    userEvent.click(screen.getByRole('button', { name: 'Sair' }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Não foi possível sair. Tente novamente.'
    );
    await waitFor(() =>
      expect(screen.getByRole('button', { name: 'Sair' })).toBeEnabled()
    );
  });
});
