import React, { useState } from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Modal } from './Modal';

const ModalWrapper = ({ initialOpen = true }: { initialOpen?: boolean }) => {
  const [isOpen, setIsOpen] = useState(initialOpen);
  return (
    <>
      <button onClick={() => setIsOpen(true)}>Open</button>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Test Modal">
        Modal Content
      </Modal>
    </>
  );
};

describe('Modal Component', () => {
  describe('Rendering', () => {
    it('renders when isOpen is true', () => {
      render(<Modal isOpen={true} onClose={() => {}} title="Test">Content</Modal>);
      expect(screen.getByRole('dialog')).toBeInTheDocument();
      expect(screen.getByText('Content')).toBeInTheDocument();
    });

    it('does not render when isOpen is false', () => {
      render(<Modal isOpen={false} onClose={() => {}} title="Test">Content</Modal>);
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('renders with title', () => {
      render(
        <Modal isOpen={true} onClose={() => {}} title="Modal Title">
          Content
        </Modal>
      );
      expect(screen.getByText('Modal Title')).toBeInTheDocument();
    });

    it('renders without title', () => {
      render(<Modal isOpen={true} onClose={() => {}} title="">Content</Modal>);
      expect(screen.getByRole('dialog')).toBeInTheDocument();
      expect(screen.getByText('Content')).toBeInTheDocument();
    });
  });

  describe('Close Button', () => {
    it('shows close button by default', () => {
      render(<Modal isOpen={true} onClose={() => {}} title="Test">Content</Modal>);
      const closeButton = screen.getByLabelText('Close modal');
      expect(closeButton).toBeInTheDocument();
    });

    it('hides close button when closeButton is false', () => {
      render(
        <Modal isOpen={true} onClose={() => {}} title="Test" closeButton={false}>
          Content
        </Modal>
      );
      const closeButton = screen.queryByLabelText('Close modal');
      expect(closeButton).not.toBeInTheDocument();
    });

    it('calls onClose when close button is clicked', () => {
      const handleClose = jest.fn();
      render(
        <Modal isOpen={true} onClose={handleClose} title="Test">
          Content
        </Modal>
      );
      const closeButton = screen.getByLabelText('Close modal');
      fireEvent.click(closeButton);
      expect(handleClose).toHaveBeenCalledTimes(1);
    });
  });

  describe('Backdrop', () => {
    it('closes modal when backdrop is clicked', () => {
      const handleClose = jest.fn();
      const { container } = render(
        <Modal isOpen={true} onClose={handleClose} title="Test">
          Content
        </Modal>
      );
      const backdrop = container.querySelector('.bg-black/50');
      if (backdrop) {
        fireEvent.click(backdrop);
      }
      expect(handleClose).toHaveBeenCalledTimes(1);
    });
  });

  describe('Keyboard Interaction', () => {
    it('closes modal on Escape key press', async () => {
      const handleClose = jest.fn();
      render(
        <Modal isOpen={true} onClose={handleClose} title="Test">
          Content
        </Modal>
      );

      fireEvent.keyDown(document, { key: 'Escape', code: 'Escape' });

      await waitFor(() => {
        expect(handleClose).toHaveBeenCalledTimes(1);
      });
    });

    it('does not close on other keys', () => {
      const handleClose = jest.fn();
      render(
        <Modal isOpen={true} onClose={handleClose} title="Test">
          Content
        </Modal>
      );

      fireEvent.keyDown(document, { key: 'Enter', code: 'Enter' });
      expect(handleClose).not.toHaveBeenCalled();
    });
  });

  describe('Sizes', () => {
    it('renders with different sizes', () => {
      const { rerender, container } = render(
        <Modal isOpen={true} onClose={() => {}} size="sm" title="Test">
          Content
        </Modal>
      );
      let dialog = container.querySelector('[role="dialog"]');
      expect(dialog).toHaveClass('max-w-sm');

      rerender(
        <Modal isOpen={true} onClose={() => {}} size="md" title="Test">
          Content
        </Modal>
      );
      dialog = container.querySelector('[role="dialog"]');
      expect(dialog).toHaveClass('max-w-md');

      rerender(
        <Modal isOpen={true} onClose={() => {}} size="lg" title="Test">
          Content
        </Modal>
      );
      dialog = container.querySelector('[role="dialog"]');
      expect(dialog).toHaveClass('max-w-2xl');
    });
  });

  describe('Footer', () => {
    it('renders footer when provided', () => {
      render(
        <Modal
          isOpen={true}
          onClose={() => {}}
          title="Test"
          footer={<button>Action</button>}
        >
          Content
        </Modal>
      );
      expect(screen.getByText('Action')).toBeInTheDocument();
    });

    it('does not render footer when not provided', () => {
      const { container } = render(
        <Modal isOpen={true} onClose={() => {}} title="Test">
          Content
        </Modal>
      );
      const footer = container.querySelector('footer');
      expect(footer).not.toBeInTheDocument();
    });
  });

  describe('Body Overflow', () => {
    it('prevents body scroll when modal is open', () => {
      render(
        <Modal isOpen={true} onClose={() => {}} title="Test">
          Content
        </Modal>
      );
      expect(document.body.style.overflow).toBe('hidden');
    });

    it('restores body scroll when modal closes', () => {
      const { rerender } = render(
        <Modal isOpen={true} onClose={() => {}} title="Test">
          Content
        </Modal>
      );
      expect(document.body.style.overflow).toBe('hidden');

      rerender(
        <Modal isOpen={false} onClose={() => {}} title="Test">
          Content
        </Modal>
      );
      expect(document.body.style.overflow).toBe('');
    });
  });

  describe('Accessibility', () => {
    it('has correct ARIA attributes', () => {
      render(
        <Modal isOpen={true} onClose={() => {}} title="Test">
          Content
        </Modal>
      );
      const dialog = screen.getByRole('dialog');
      expect(dialog).toHaveAttribute('aria-modal', 'true');
    });
  });

  describe('Dark Mode', () => {
    it('applies dark mode classes', () => {
      const { container } = render(
        <Modal isOpen={true} onClose={() => {}} title="Test">
          Content
        </Modal>
      );
      const dialog = container.querySelector('[role="dialog"]');
      expect(dialog).toHaveClass('dark:bg-gray-900');
      expect(dialog).toHaveClass('dark:shadow-2xl');
    });
  });
});
