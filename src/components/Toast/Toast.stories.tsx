import React, { useState } from 'react';
import { Toast } from './Toast';
import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<typeof Toast> = {
  title: 'Components/Toast',
  component: Toast,
  tags: ['autodocs'],
};

export default meta;

export const Success: StoryObj<typeof Toast> = {
  render: () => <Toast message="Operation successful!" type="success" />,
};

export const Error: StoryObj<typeof Toast> = {
  render: () => <Toast message="Something went wrong." type="error" />,
};

export const Info: StoryObj<typeof Toast> = {
  render: () => <Toast message="This is some information." type="info" />,
};

export const Warning: StoryObj<typeof Toast> = {
  render: () => <Toast message="This is a warning!" type="warning" />,
};