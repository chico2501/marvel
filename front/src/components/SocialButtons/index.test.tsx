import React from 'react';
import { render, screen } from '@testing-library/react';

import SocialButtons from '.';

describe('SocialButtons', () => {
  it.each([
    ['Fazer login com o Google', 'google'],
    ['Fazer login com a Microsoft', 'microsoft'],
  ])('"%s" aponta para a rota da API', (name, provider) => {
    render(<SocialButtons />);

    expect(screen.getByRole('link', { name })).toHaveAttribute(
      'href',
      `${process.env.REACT_APP_API_URL}/auth/${provider}`
    );
  });
});
