import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Input, TextArea, Select } from './Input';

describe('Input Component', () => {
  describe('Rendering', () => {
    it('renders with default props', () => {
      render(<Input />);
      const input = screen.getByRole('textbox');
      expect(input).toBeInTheDocument();
    });

    it('renders with label', () => {
      render(<Input label="Email" />);
      const label = screen.getByLabelText('Email');
      expect(label).toBeInTheDocument();
    });

    it('renders with placeholder', () => {
      render(<Input placeholder="Enter email" />);
      const input = screen.getByPlaceholderText('Enter email');
      expect(input).toBeInTheDocument();
    });
  });

  describe('Sizes', () => {
    it('renders with different sizes', () => {
      const { rerender } = render(<Input size="sm" label="Small" />);
      let input = screen.getByRole('textbox');
      expect(input).toHaveClass('text-sm');

      rerender(<Input size="md" label="Medium" />);
      input = screen.getByRole('textbox');
      expect(input).toHaveClass('text-base');

      rerender(<Input size="lg" label="Large" />);
      input = screen.getByRole('textbox');
      expect(input).toHaveClass('text-lg');
    });
  });

  describe('Touch Friendly', () => {
    it('has minimum 44px height for mobile touch targets', () => {
      render(<Input size="md" />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveClass('min-h-[44px]');
    });
  });

  describe('Validation', () => {
    it('displays error message', () => {
      render(<Input label="Email" error="Invalid email" />);
      expect(screen.getByText('Invalid email')).toBeInTheDocument();
    });

    it('applies error styles', () => {
      render(<Input error="Error" />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveClass('border-red-500');
    });

    it('displays helper text', () => {
      render(<Input helperText="Enter a valid email" />);
      expect(screen.getByText('Enter a valid email')).toBeInTheDocument();
    });

    it('does not show helper text when error exists', () => {
      render(<Input helperText="Helper" error="Error" />);
      expect(screen.getByText('Error')).toBeInTheDocument();
      expect(screen.queryByText('Helper')).not.toBeInTheDocument();
    });
  });

  describe('Icon Support', () => {
    it('renders with icon', () => {
      const { container } = render(
        <Input icon={<svg data-testid="input-icon" />} />
      );
      expect(screen.getByTestId('input-icon')).toBeInTheDocument();
    });

    it('applies padding for icon', () => {
      render(<Input icon={<svg data-testid="input-icon" />} />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveClass('pl-10');
    });
  });

  describe('Full Width', () => {
    it('applies full width class', () => {
      const { container } = render(<Input fullWidth />);
      const wrapper = container.querySelector('div');
      expect(wrapper).toHaveClass('w-full');
    });
  });

  describe('Dark Mode', () => {
    it('applies dark mode styles', () => {
      render(<Input />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveClass('dark:bg-gray-800');
      expect(input).toHaveClass('dark:text-white');
      expect(input).toHaveClass('dark:border-gray-700');
    });
  });

  describe('Disabled State', () => {
    it('renders disabled input', () => {
      render(<Input disabled />);
      const input = screen.getByRole('textbox');
      expect(input).toBeDisabled();
    });

    it('applies disabled styles', () => {
      render(<Input disabled />);
      const input = screen.getByRole('textbox');
      expect(input).toHaveClass('disabled:bg-gray-100');
    });
  });
});

describe('TextArea Component', () => {
  describe('Rendering', () => {
    it('renders textarea with label', () => {
      render(<TextArea label="Message" />);
      const label = screen.getByLabelText('Message');
      expect(label).toBeInTheDocument();
    });

    it('renders with custom rows', () => {
      render(<TextArea rows={5} />);
      const textarea = screen.getByRole('textbox');
      expect(textarea).toHaveAttribute('rows', '5');
    });
  });

  describe('Validation', () => {
    it('displays error message', () => {
      render(<TextArea error="This field is required" />);
      expect(screen.getByText('This field is required')).toBeInTheDocument();
    });

    it('applies error styles', () => {
      render(<TextArea error="Error" />);
      const textarea = screen.getByRole('textbox');
      expect(textarea).toHaveClass('border-red-500');
    });
  });

  describe('Dark Mode', () => {
    it('applies dark mode styles', () => {
      render(<TextArea />);
      const textarea = screen.getByRole('textbox');
      expect(textarea).toHaveClass('dark:bg-gray-800');
      expect(textarea).toHaveClass('dark:text-white');
    });
  });
});

describe('Select Component', () => {
  const options = [
    { value: 'opt1', label: 'Option 1' },
    { value: 'opt2', label: 'Option 2' },
    { value: 'opt3', label: 'Option 3' },
  ];

  describe('Rendering', () => {
    it('renders select with options', () => {
      render(<Select options={options} />);
      const select = screen.getByRole('combobox');
      expect(select).toBeInTheDocument();
    });

    it('renders all options', () => {
      render(<Select options={options} />);
      expect(screen.getByText('Option 1')).toBeInTheDocument();
      expect(screen.getByText('Option 2')).toBeInTheDocument();
      expect(screen.getByText('Option 3')).toBeInTheDocument();
    });

    it('renders with label', () => {
      render(<Select label="Choose" options={options} />);
      const label = screen.getByLabelText('Choose');
      expect(label).toBeInTheDocument();
    });
  });

  describe('Validation', () => {
    it('displays error message', () => {
      render(<Select options={options} error="Invalid selection" />);
      expect(screen.getByText('Invalid selection')).toBeInTheDocument();
    });

    it('applies error styles', () => {
      render(<Select options={options} error="Error" />);
      const select = screen.getByRole('combobox');
      expect(select).toHaveClass('border-red-500');
    });
  });

  describe('Dark Mode', () => {
    it('applies dark mode styles', () => {
      render(<Select options={options} />);
      const select = screen.getByRole('combobox');
      expect(select).toHaveClass('dark:bg-gray-800');
      expect(select).toHaveClass('dark:text-white');
    });
  });

  describe('Accessibility', () => {
    it('meets minimum touch target size', () => {
      render(<Select options={options} />);
      const select = screen.getByRole('combobox');
      expect(select).toHaveClass('min-h-[44px]');
    });
  });
});
