import React from 'react';
import { render } from '@testing-library/react';
import { Toast } from './Toast';

describe('Toast component', () => {
  it('matches snapshot for success toast', () => {
    const { container } = render(<Toast message="Success!" type="success" />);
    expect(container).toMatchSnapshot();
  });
});
