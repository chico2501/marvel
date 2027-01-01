import React from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import ComicList from '.';
import { buildComic } from '../../test/comics';

const comics = [buildComic(1, 'Ahri'), buildComic(2, 'Zed')];

// Cobre também o Card, que só é usado dentro da lista.
describe('ComicList', () => {
  const renderList = (selectedComics: typeof comics = []) => {
    const handleComic = jest.fn();
    render(
      <ComicList
        searchResults={comics}
        selectedComics={selectedComics}
        handleComic={handleComic}
      />
    );
    return { handleComic, items: screen.getAllByRole('listitem') };
  };

  it('mostra um card com título e imagem para cada item', () => {
    const { items } = renderList();

    expect(items).toHaveLength(2);
    expect(within(items[0]).getByText('Ahri')).toBeInTheDocument();
    expect(within(items[0]).getByAltText('Ahri')).toHaveAttribute(
      'src',
      'http://img.test/1.jpg'
    );
  });

  it('seleciona o item pelo botão', () => {
    const { items, handleComic } = renderList();

    userEvent.click(within(items[1]).getByText('Selecione'));

    expect(handleComic).toHaveBeenCalledWith(2);
  });

  it('destaca apenas os itens selecionados', () => {
    const { items } = renderList([comics[1]]);

    expect(items[0]).not.toHaveClass('border-brand');
    expect(items[1]).toHaveClass('border-brand');
  });
});
