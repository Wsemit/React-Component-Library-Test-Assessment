import React from 'react';
import { render } from '@testing-library/react';
import { Input } from './Input';

describe('Input component', () => {
  it('matches snapshot with default props', () => {
    const { container } = render(<Input placeholder="Type here..." />);
    expect(container).toMatchSnapshot();
  });

  it('matches snapshot with password type and clearable', () => {
    const { container } = render(<Input type="password" clearable placeholder="Password" />);
    expect(container).toMatchSnapshot();
  });
});
