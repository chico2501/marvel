import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import Home from '.';
import api from '../../services/api';
import { buildComic } from '../../test/comics';

jest.mock('../../services/api', () => ({
  __esModule: true,
  default: { get: jest.fn() },
}));

const mockedGet = api.get as jest.Mock;
const comics = [buildComic(1, 'Ahri'), buildComic(2, 'Zed')];

const renderHome = async () => {
  // "comics" devolve a lista; "comics/:id", só o item pedido.
  mockedGet.mockImplementation(async (url: string) => {
    const id = url.split('/')[1];
    const results = id ? comics.filter((c) => c.id === Number(id)) : comics;
    return { status: 200, data: { data: { results } } };
  });
  render(<Home />);
  await screen.findByText('Ahri');
};

describe('Home', () => {
  it('lista os itens da API', async () => {
    await renderHome();

    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(
      screen.queryByText('Nenhum comic encontrado.')
    ).not.toBeInTheDocument();
  });

  it('filtra pelo título', async () => {
    await renderHome();

    userEvent.type(
      screen.getByPlaceholderText('Pesquise por título...'),
      'zed'
    );

    expect(screen.getAllByRole('listitem')).toHaveLength(1);
    expect(screen.getByText('Zed')).toBeInTheDocument();
  });

  it('avisa quando a busca não encontra nada', async () => {
    await renderHome();

    userEvent.type(
      screen.getByPlaceholderText('Pesquise por título...'),
      'xyz'
    );

    expect(screen.getByText('Nenhum comic encontrado.')).toBeInTheDocument();
    expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
  });

  it('seleciona e desmarca um item', async () => {
    await renderHome();
    const [firstSelect] = screen.getAllByText('Selecione');
    const [firstItem] = screen.getAllByRole('listitem');

    userEvent.click(firstSelect);
    await waitFor(() => expect(firstItem).toHaveClass('border-brand'));
    expect(mockedGet).toHaveBeenCalledWith('comics/1', expect.anything());

    userEvent.click(firstSelect);
    await waitFor(() => expect(firstItem).not.toHaveClass('border-brand'));
    // A lista é recarregada a cada mudança de seleção.
    await waitFor(() =>
      expect(
        mockedGet.mock.calls.filter(([url]) => url === 'comics')
      ).toHaveLength(3)
    );
  });
});
