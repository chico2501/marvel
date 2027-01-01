import React, { ComponentProps } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import AuthLayout from '.';

const renderLayout = (
  props: Partial<ComponentProps<typeof AuthLayout>> = {}
) => {
  const onSubmit = jest.fn((event) => event.preventDefault());
  render(
    <AuthLayout
      title="Título"
      error=""
      buttonText="Enviar"
      disabled={false}
      onSubmit={onSubmit}
      footer="Rodapé"
      {...props}
    >
      <p>Campos</p>
    </AuthLayout>
  );
  return onSubmit;
};

describe('AuthLayout', () => {
  it('mostra título, campos e rodapé, sem alerta', () => {
    renderLayout();

    expect(screen.getByRole('heading', { name: 'Título' })).toBeInTheDocument();
    expect(screen.getByText('Campos')).toBeInTheDocument();
    expect(screen.getByText('Rodapé')).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('mostra o erro em um alerta', () => {
    renderLayout({ error: 'Credenciais inválidas' });

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Credenciais inválidas'
    );
  });

  it('chama onSubmit ao enviar', () => {
    const onSubmit = renderLayout();

    userEvent.click(screen.getByRole('button', { name: 'Enviar' }));

    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it('não envia quando está desabilitado', () => {
    const onSubmit = renderLayout({ disabled: true });

    userEvent.click(screen.getByRole('button', { name: 'Enviar' }));

    expect(onSubmit).not.toHaveBeenCalled();
  });
});
