import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Loader, LoadingSkeleton } from './Loader';

describe('Loader Component', () => {
  describe('Rendering', () => {
    it('renders loader with default props', () => {
      const { container } = render(<Loader />);
      const loader = container.querySelector('[role="status"]');
      expect(loader).toBeInTheDocument();
    });
  });

  describe('Sizes', () => {
    it('renders with different sizes', () => {
      const { rerender, container } = render(<Loader size="sm" />);
      let loader = container.querySelector('[role="status"]');
      expect(loader).toHaveClass('w-4');

      rerender(<Loader size="md" />);
      loader = container.querySelector('[role="status"]');
      expect(loader).toHaveClass('w-8');

      rerender(<Loader size="lg" />);
      loader = container.querySelector('[role="status"]');
      expect(loader).toHaveClass('w-12');
    });
  });

  describe('Variants', () => {
    it('renders spinner variant', () => {
      const { container } = render(<Loader variant="spinner" />);
      const spinner = container.querySelector('.animate-spin');
      expect(spinner).toBeInTheDocument();
    });

    it('renders dots variant', () => {
      const { container } = render(<Loader variant="dots" />);
      const dots = container.querySelectorAll('.animate-bounce');
      expect(dots.length).toBe(3);
    });

    it('renders bar variant', () => {
      const { container } = render(<Loader variant="bar" />);
      const bar = container.querySelector('.animate-pulse');
      expect(bar).toBeInTheDocument();
    });
  });

  describe('Colors', () => {
    it('renders with primary color', () => {
      const { container } = render(<Loader color="primary" />);
      const loader = container.querySelector('[role="status"]');
      expect(loader).toHaveClass('border-indigo-600');
    });

    it('renders with secondary color', () => {
      const { container } = render(<Loader color="secondary" />);
      const loader = container.querySelector('[role="status"]');
      expect(loader).toHaveClass('border-purple-600');
    });

    it('renders with white color', () => {
      const { container } = render(<Loader color="white" />);
      const loader = container.querySelector('[role="status"]');
      expect(loader).toHaveClass('border-white');
    });
  });

  describe('Message', () => {
    it('renders with message', () => {
      render(<Loader message="Loading data..." />);
      expect(screen.getByText('Loading data...')).toBeInTheDocument();
    });

    it('does not render message when not provided', () => {
      render(<Loader />);
      expect(screen.queryByText(/Loading/)).not.toBeInTheDocument();
    });
  });

  describe('Full Screen', () => {
    it('renders full screen overlay', () => {
      const { container } = render(<Loader fullScreen={true} />);
      const overlay = container.querySelector('.fixed');
      expect(overlay).toBeInTheDocument();
      expect(overlay).toHaveClass('inset-0');
    });

    it('applies backdrop styles', () => {
      const { container } = render(<Loader fullScreen={true} />);
      const backdrop = container.querySelector('.bg-white/80');
      expect(backdrop).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('has role status for spinner', () => {
      const { container } = render(<Loader variant="spinner" />);
      const loader = container.querySelector('[role="status"]');
      expect(loader).toHaveAttribute('aria-label', 'Loading');
    });

    it('has role status for dots', () => {
      const { container } = render(<Loader variant="dots" />);
      const loader = container.querySelector('[role="status"]');
      expect(loader).toHaveAttribute('aria-label', 'Loading');
    });

    it('has role status for bar', () => {
      const { container } = render(<Loader variant="bar" />);
      const loader = container.querySelector('[role="status"]');
      expect(loader).toHaveAttribute('aria-label', 'Loading');
    });
  });

  describe('Dark Mode', () => {
    it('applies dark mode styles', () => {
      const { container } = render(<Loader color="primary" />);
      const loader = container.querySelector('[role="status"]');
      expect(loader).toHaveClass('dark:border-indigo-400');
    });
  });
});

describe('LoadingSkeleton Component', () => {
  describe('Rendering', () => {
    it('renders single skeleton by default', () => {
      const { container } = render(<LoadingSkeleton />);
      const skeletons = container.querySelectorAll('.animate-pulse');
      expect(skeletons.length).toBe(1);
    });

    it('renders multiple skeletons with count prop', () => {
      const { container } = render(<LoadingSkeleton count={3} />);
      const skeletons = container.querySelectorAll('.animate-pulse');
      expect(skeletons.length).toBe(3);
    });
  });

  describe('Height', () => {
    it('renders with default height', () => {
      const { container } = render(<LoadingSkeleton />);
      const skeleton = container.querySelector('.animate-pulse');
      expect(skeleton).toHaveClass('h-12');
    });

    it('renders with custom height', () => {
      const { container } = render(<LoadingSkeleton height="h-20" />);
      const skeleton = container.querySelector('.animate-pulse');
      expect(skeleton).toHaveClass('h-20');
    });
  });

  describe('Spacing', () => {
    it('applies spacing between skeletons', () => {
      const { container } = render(<LoadingSkeleton count={2} />);
      const wrapper = container.querySelector('.space-y-3');
      expect(wrapper).toBeInTheDocument();
    });
  });

  describe('Dark Mode', () => {
    it('applies dark mode gradient', () => {
      const { container } = render(<LoadingSkeleton />);
      const skeleton = container.querySelector('.animate-pulse');
      expect(skeleton).toHaveClass('dark:from-gray-800');
      expect(skeleton).toHaveClass('dark:via-gray-700');
      expect(skeleton).toHaveClass('dark:to-gray-800');
    });
  });

  describe('Custom Classes', () => {
    it('accepts custom className', () => {
      const { container } = render(
        <LoadingSkeleton className="custom-class" />
      );
      const wrapper = container.querySelector('.custom-class');
      expect(wrapper).toBeInTheDocument();
    });
  });

  describe('Edge Cases', () => {
    it('renders with zero count', () => {
      const { container } = render(<LoadingSkeleton count={0} />);
      const skeletons = container.querySelectorAll('.animate-pulse');
      expect(skeletons.length).toBe(0);
    });

    it('renders with large count', () => {
      const { container } = render(<LoadingSkeleton count={10} />);
      const skeletons = container.querySelectorAll('.animate-pulse');
      expect(skeletons.length).toBe(10);
    });
  });
});
