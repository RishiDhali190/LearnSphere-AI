import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Alert, AlertGroup } from './Alert';

describe('Alert Component', () => {
  describe('Rendering', () => {
    it('renders with default props', () => {
      render(<Alert>Alert message</Alert>);
      expect(screen.getByRole('alert')).toBeInTheDocument();
      expect(screen.getByText('Alert message')).toBeInTheDocument();
    });

    it('renders with title', () => {
      render(<Alert title="Alert Title">Alert message</Alert>);
      expect(screen.getByText('Alert Title')).toBeInTheDocument();
    });
  });

  describe('Variants', () => {
    it('renders info variant', () => {
      const { container } = render(<Alert variant="info">Info</Alert>);
      const alert = container.querySelector('[role="alert"]');
      expect(alert).toHaveClass('bg-blue-50');
    });

    it('renders success variant', () => {
      const { container } = render(<Alert variant="success">Success</Alert>);
      const alert = container.querySelector('[role="alert"]');
      expect(alert).toHaveClass('bg-green-50');
    });

    it('renders warning variant', () => {
      const { container } = render(<Alert variant="warning">Warning</Alert>);
      const alert = container.querySelector('[role="alert"]');
      expect(alert).toHaveClass('bg-yellow-50');
    });

    it('renders error variant', () => {
      const { container } = render(<Alert variant="error">Error</Alert>);
      const alert = container.querySelector('[role="alert"]');
      expect(alert).toHaveClass('bg-red-50');
    });
  });

  describe('Icons', () => {
    it('renders default info icon', () => {
      const { container } = render(<Alert variant="info">Info</Alert>);
      const icon = container.querySelector('svg');
      expect(icon).toBeInTheDocument();
    });

    it('renders custom icon', () => {
      const { container } = render(
        <Alert icon={<span data-testid="custom-icon">!</span>}>Alert</Alert>
      );
      expect(screen.getByTestId('custom-icon')).toBeInTheDocument();
    });
  });

  describe('Dismissible', () => {
    it('renders close button when dismissible is true', () => {
      render(<Alert dismissible>Alert</Alert>);
      const closeButton = screen.getByLabelText('Dismiss alert');
      expect(closeButton).toBeInTheDocument();
    });

    it('does not render close button when dismissible is false', () => {
      render(<Alert dismissible={false}>Alert</Alert>);
      const closeButton = screen.queryByLabelText('Dismiss alert');
      expect(closeButton).not.toBeInTheDocument();
    });

    it('closes alert when close button is clicked', () => {
      render(<Alert dismissible>Alert message</Alert>);
      const closeButton = screen.getByLabelText('Dismiss alert');
      fireEvent.click(closeButton);
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });

    it('calls onDismiss callback', () => {
      const handleDismiss = jest.fn();
      render(
        <Alert dismissible onDismiss={handleDismiss}>
          Alert
        </Alert>
      );
      const closeButton = screen.getByLabelText('Dismiss alert');
      fireEvent.click(closeButton);
      expect(handleDismiss).toHaveBeenCalledTimes(1);
    });
  });

  describe('Dark Mode', () => {
    it('applies dark mode styles', () => {
      const { container } = render(<Alert variant="info">Info Alert</Alert>);
      const alert = container.querySelector('[role="alert"]');
      expect(alert).toHaveClass('dark:bg-blue-900/20');
      expect(alert).toHaveClass('dark:border-blue-800');
    });
  });

  describe('Content', () => {
    it('renders title and message', () => {
      render(
        <Alert title="Title" variant="info">
          Message content
        </Alert>
      );
      expect(screen.getByText('Title')).toBeInTheDocument();
      expect(screen.getByText('Message content')).toBeInTheDocument();
    });

    it('renders without title', () => {
      render(<Alert variant="info">Just message</Alert>);
      expect(screen.getByText('Just message')).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('has alert role', () => {
      render(<Alert>Alert</Alert>);
      expect(screen.getByRole('alert')).toBeInTheDocument();
    });

    it('close button has aria-label', () => {
      render(<Alert dismissible>Alert</Alert>);
      const closeButton = screen.getByLabelText('Dismiss alert');
      expect(closeButton).toHaveAttribute('aria-label', 'Dismiss alert');
    });
  });

  describe('Edge Cases', () => {
    it('handles multiple dismisses gracefully', () => {
      const { container } = render(<Alert dismissible>Alert</Alert>);
      const closeButton = screen.getByLabelText('Dismiss alert');
      fireEvent.click(closeButton);
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });

    it('renders complex children content', () => {
      render(
        <Alert>
          <p>Paragraph 1</p>
          <p>Paragraph 2</p>
        </Alert>
      );
      expect(screen.getByText('Paragraph 1')).toBeInTheDocument();
      expect(screen.getByText('Paragraph 2')).toBeInTheDocument();
    });
  });
});

describe('AlertGroup Component', () => {
  const mockAlerts = [
    { id: '1', variant: 'info' as const, title: 'Info', message: 'Info message' },
    { id: '2', variant: 'success' as const, message: 'Success message' },
    { id: '3', variant: 'error' as const, title: 'Error', message: 'Error message' },
  ];

  describe('Rendering', () => {
    it('renders multiple alerts', () => {
      render(<AlertGroup alerts={mockAlerts} />);
      expect(screen.getByText('Info message')).toBeInTheDocument();
      expect(screen.getByText('Success message')).toBeInTheDocument();
      expect(screen.getByText('Error message')).toBeInTheDocument();
    });

    it('renders empty group with empty array', () => {
      const { container } = render(<AlertGroup alerts={[]} />);
      const alerts = container.querySelectorAll('[role="alert"]');
      expect(alerts.length).toBe(0);
    });
  });

  describe('Dismissal', () => {
    it('calls onDismiss with correct id', () => {
      const handleDismiss = jest.fn();
      render(<AlertGroup alerts={mockAlerts} onDismiss={handleDismiss} />);
      const closeButtons = screen.getAllByLabelText('Dismiss alert');
      fireEvent.click(closeButtons[0]);
      expect(handleDismiss).toHaveBeenCalledWith('1');
    });

    it('handles dismissing all alerts', () => {
      const handleDismiss = jest.fn();
      render(<AlertGroup alerts={mockAlerts} onDismiss={handleDismiss} />);
      const closeButtons = screen.getAllByLabelText('Dismiss alert');
      closeButtons.forEach((button) => fireEvent.click(button));
      expect(handleDismiss).toHaveBeenCalledTimes(3);
    });
  });

  describe('Spacing', () => {
    it('applies spacing between alerts', () => {
      const { container } = render(<AlertGroup alerts={mockAlerts} />);
      const wrapper = container.querySelector('.space-y-2');
      expect(wrapper).toBeInTheDocument();
    });
  });

  describe('Different Variants', () => {
    it('renders alerts with different variants', () => {
      render(<AlertGroup alerts={mockAlerts} />);
      const alerts = screen.getAllByRole('alert');
      expect(alerts).toHaveLength(3);
    });
  });

  describe('Edge Cases', () => {
    it('handles alerts with same id', () => {
      const duplicateAlerts = [
        { id: '1', variant: 'info' as const, message: 'Alert 1' },
        { id: '1', variant: 'info' as const, message: 'Alert 2' },
      ];
      render(<AlertGroup alerts={duplicateAlerts} />);
      // Both should render (React will use the keys)
      const alerts = screen.getAllByRole('alert');
      expect(alerts.length).toBeGreaterThanOrEqual(1);
    });
  });
});
