import React, { useState } from 'react';
import { SidebarMenu } from './SidebarMenu';
import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<typeof SidebarMenu> = {
  title: 'Components/SidebarMenu',
  component: SidebarMenu,
  tags: ['autodocs'],
};

export default meta;

const sampleItems = [
  { label: 'Dashboard' },
  {
    label: 'Settings',
    children: [
      { label: 'Profile' },
      { label: 'Security' },
    ],
  },
  {
    label: 'Help',
    children: [
      { label: 'Docs' },
      { label: 'Community' },
    ],
  },
];

export const Default: StoryObj<typeof SidebarMenu> = {
  render: () => {
    const [open, setOpen] = useState(true);
    return <SidebarMenu isOpen={open} items={sampleItems} onClose={() => setOpen(false)} />;
  },
};