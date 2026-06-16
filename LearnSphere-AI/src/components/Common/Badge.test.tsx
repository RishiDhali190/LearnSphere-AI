import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Badge, StatusBadge } from './Badge';

describe('Badge Component', () => {
  describe('Rendering', () => {
    it('renders with text content', () => {
      render(<Badge>New</Badge>);
      expect(screen.getByText('New')).toBeInTheDocument();
    });

    it('renders with icon', () => {
      render(
        <Badge icon={<span data-testid="icon">*</span>}>
          Badge
        </Badge>
      );
      expect(screen.getByTestId('icon')).toBeInTheDocument();
    });
  });

  describe('Variants', () => {
    it('renders with different variants', () => {
      const { rerender } = render(<Badge variant="default">Default</Badge>);
      let badge = screen.getByText('Default');
      expect(badge).toHaveClass('bg-gray-200');

      rerender(<Badge variant="success">Success</Badge>);
      badge = screen.getByText('Success');
      expect(badge).toHaveClass('bg-green-100');

      rerender(<Badge variant="warning">Warning</Badge>);
      badge = screen.getByText('Warning');
      expect(badge).toHaveClass('bg-yellow-100');

      rerender(<Badge variant="error">Error</Badge>);
      badge = screen.getByText('Error');
      expect(badge).toHaveClass('bg-red-100');

      rerender(<Badge variant="info">Info</Badge>);
      badge = screen.getByText('Info');
      expect(badge).toHaveClass('bg-blue-100');
    });
  });

  describe('Sizes', () => {
    it('renders with different sizes', () => {
      const { rerender } = render(<Badge size="sm">Small</Badge>);
      let badge = screen.getByText('Small');
      expect(badge).toHaveClass('text-xs');

      rerender(<Badge size="md">Medium</Badge>);
      badge = screen.getByText('Medium');
      expect(badge).toHaveClass('text-sm');

      rerender(<Badge size="lg">Large</Badge>);
      badge = screen.getByText('Large');
      expect(badge).toHaveClass('text-base');
    });
  });

  describe('Dark Mode', () => {
    it('applies dark mode styles', () => {
      render(<Badge variant="success">Success Badge</Badge>);
      const badge = screen.getByText('Success Badge');
      expect(badge).toHaveClass('dark:bg-green-900');
      expect(badge).toHaveClass('dark:text-green-200');
    });
  });

  describe('Custom Classes', () => {
    it('accepts custom className', () => {
      const { container } = render(
        <Badge className="custom-class">Custom</Badge>
      );
      const badge = container.querySelector('span');
      expect(badge).toHaveClass('custom-class');
    });
  });
});

describe('StatusBadge Component', () => {
  describe('Active Status', () => {
    it('renders active status', () => {
      render(<StatusBadge status="active" />);
      expect(screen.getByText('Active')).toBeInTheDocument();
    });

    it('displays pulsing indicator for active', () => {
      const { container } = render(<StatusBadge status="active" />);
      const indicator = container.querySelector('.animate-pulse');
      expect(indicator).toBeInTheDocument();
    });
  });

  describe('Inactive Status', () => {
    it('renders inactive status', () => {
      render(<StatusBadge status="inactive" />);
      expect(screen.getByText('Inactive')).toBeInTheDocument();
    });
  });

  describe('Pending Status', () => {
    it('renders pending status', () => {
      render(<StatusBadge status="pending" />);
      expect(screen.getByText('Pending')).toBeInTheDocument();
    });

    it('uses warning variant for pending', () => {
      render(<StatusBadge status="pending" />);
      const badge = screen.getByText('Pending');
      expect(badge).toHaveClass('bg-yellow-100');
    });
  });

  describe('Completed Status', () => {
    it('renders completed status', () => {
      render(<StatusBadge status="completed" />);
      expect(screen.getByText('Completed')).toBeInTheDocument();
    });

    it('displays checkmark icon for completed', () => {
      const { container } = render(<StatusBadge status="completed" />);
      const svg = container.querySelector('svg');
      expect(svg).toBeInTheDocument();
    });
  });

  describe('Failed Status', () => {
    it('renders failed status', () => {
      render(<StatusBadge status="failed" />);
      expect(screen.getByText('Failed')).toBeInTheDocument();
    });

    it('uses error variant for failed', () => {
      render(<StatusBadge status="failed" />);
      const badge = screen.getByText('Failed');
      expect(badge).toHaveClass('bg-red-100');
    });

    it('displays error icon for failed', () => {
      const { container } = render(<StatusBadge status="failed" />);
      const svg = container.querySelector('svg');
      expect(svg).toBeInTheDocument();
    });
  });

  describe('Custom Text', () => {
    it('renders custom children text', () => {
      render(<StatusBadge status="active">Custom Text</StatusBadge>);
      expect(screen.getByText('Custom Text')).toBeInTheDocument();
      expect(screen.queryByText('Active')).not.toBeInTheDocument();
    });
  });

  describe('All Status States', () => {
    const statuses = ['active', 'inactive', 'pending', 'completed', 'failed'] as const;

    it('renders all status variants correctly', () => {
      statuses.forEach((status) => {
        const { unmount } = render(<StatusBadge status={status} />);
        const badge = screen.getByRole('status', { hidden: true });
        expect(badge).toBeInTheDocument();
        unmount();
      });
    });
  });
});
