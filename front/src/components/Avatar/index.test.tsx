import React from 'react';
import { render, screen } from '@testing-library/react';

import Avatar from '.';

describe('Avatar', () => {
  it('mostra a foto quando há url', () => {
    const { container } = render(
      <Avatar name="Ahri" url="http://img.test/ahri.png" />
    );

    expect(container.querySelector('img')).toHaveAttribute(
      'src',
      'http://img.test/ahri.png'
    );
    expect(screen.queryByText('A')).not.toBeInTheDocument();
  });

  it('mostra a inicial do nome quando não há url', () => {
    const { container } = render(<Avatar name="Ahri" url={null} />);

    expect(screen.getByText('A')).toBeInTheDocument();
    expect(container.querySelector('img')).not.toBeInTheDocument();
  });
});
