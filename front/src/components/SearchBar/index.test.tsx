import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import SearchBar from '.';

describe('SearchBar', () => {
  it('mostra o termo e avisa quando o usuário digita', () => {
    const searchComic = jest.fn();
    render(
      <SearchBar
        searchStatus={false}
        searchTerm="ahr"
        searchComic={searchComic}
      />
    );
    const input = screen.getByPlaceholderText('Pesquise por título...');

    expect(input).toHaveValue('ahr');
    userEvent.type(input, 'i');
    expect(searchComic).toHaveBeenCalledTimes(1);
  });

  it.each([true, false])(
    'com searchStatus=%s, controla o aviso de busca vazia',
    (searchStatus) => {
      render(
        <SearchBar
          searchStatus={searchStatus}
          searchTerm=""
          searchComic={jest.fn()}
        />
      );

      expect(screen.queryAllByText('Nenhum comic encontrado.')).toHaveLength(
        searchStatus ? 1 : 0
      );
    }
  );
});
