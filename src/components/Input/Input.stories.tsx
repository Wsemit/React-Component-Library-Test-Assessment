import React from 'react';
import { Input } from './Input';
import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: { type: 'select' },
      options: ['text', 'password', 'number'],
    },
    placeholder: { control: 'text' },
    clearable: { control: 'boolean' },
  },
};

export default meta;

export const Text: StoryObj<typeof Input> = {
  args: {
    type: 'text',
    placeholder: 'Enter text...'
  },
};

export const Password: StoryObj<typeof Input> = {
  args: {
    type: 'password',
    placeholder: 'Enter password...'
  },
};

export const Clearable: StoryObj<typeof Input> = {
  args: {
    type: 'text',
    placeholder: 'Clearable input',
    clearable: true,
  },
};

export const PasswordWithClearable: StoryObj<typeof Input> = {
  args: {
    type: 'password',
    placeholder: 'Password with clear',
    clearable: true,
  },
};