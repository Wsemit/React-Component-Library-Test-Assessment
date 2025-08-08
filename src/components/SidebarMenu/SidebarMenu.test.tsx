import React from 'react';
import { render } from '@testing-library/react';
import { SidebarMenu } from './SidebarMenu';

const sampleItems = [
  { label: 'Dashboard' },
  {
    label: 'Settings',
    children: [
      { label: 'Profile' },
      { label: 'Security' },
    ],
  },
];

describe('SidebarMenu component', () => {
  it('matches snapshot when open with nested items', () => {
    const { container } = render(
      <SidebarMenu isOpen={true} items={sampleItems} onClose={() => {}} />
    );
    expect(container).toMatchSnapshot();
  });
});
