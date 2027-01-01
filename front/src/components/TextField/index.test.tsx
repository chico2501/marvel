import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import TextField from '.';

describe('TextField', () => {
  it('associa o label ao campo e repassa os atributos', () => {
    render(
      <TextField
        id="password"
        label="Senha"
        type="password"
        autoComplete="new-password"
        minLength={8}
        maxLength={72}
        value="segredo"
        onChange={jest.fn()}
      />
    );

    const input = screen.getByLabelText('Senha');
    expect(input).toBeRequired();
    expect(input).toHaveValue('segredo');
    expect(input).toHaveAttribute('type', 'password');
    expect(input).toHaveAttribute('autocomplete', 'new-password');
    expect(input).toHaveAttribute('minlength', '8');
    expect(input).toHaveAttribute('maxlength', '72');
  });

  it('chama onChange com o texto, e não com o evento', () => {
    const onChange = jest.fn();
    render(
      <TextField
        id="name"
        label="Nome"
        type="text"
        autoComplete="name"
        value=""
        onChange={onChange}
      />
    );

    userEvent.type(screen.getByLabelText('Nome'), 'A');

    expect(onChange).toHaveBeenCalledWith('A');
  });
});
