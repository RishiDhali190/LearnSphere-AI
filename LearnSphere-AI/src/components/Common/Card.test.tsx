import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Card, CardHeader, CardTitle, CardBody, CardFooter } from './Card';

describe('Card Components', () => {
  describe('Card', () => {
    it('renders with default props', () => {
      const { container } = render(
        <Card>
          <div>Card Content</div>
        </Card>
      );
      expect(container.querySelector('div')).toHaveClass('rounded-lg');
      expect(screen.getByText('Card Content')).toBeInTheDocument();
    });

    it('renders different variants', () => {
      const { rerender, container } = render(
        <Card variant="default">Default</Card>
      );
      let card = container.querySelector('div');
      expect(card).toHaveClass('shadow-sm');

      rerender(<Card variant="outline">Outline</Card>);
      card = container.querySelector('div');
      expect(card).toHaveClass('border');

      rerender(<Card variant="elevated">Elevated</Card>);
      card = container.querySelector('div');
      expect(card).toHaveClass('shadow-lg');
    });

    it('renders different padding sizes', () => {
      const { rerender, container } = render(<Card padding="sm">Small</Card>);
      let card = container.querySelector('div');
      expect(card).toHaveClass('p-3');

      rerender(<Card padding="md">Medium</Card>);
      card = container.querySelector('div');
      expect(card).toHaveClass('p-4');

      rerender(<Card padding="lg">Large</Card>);
      card = container.querySelector('div');
      expect(card).toHaveClass('p-6');
    });

    it('supports dark mode', () => {
      const { container } = render(
        <Card variant="default">
          <div>Dark Mode Card</div>
        </Card>
      );
      const card = container.querySelector('div');
      expect(card).toHaveClass('dark:bg-gray-900');
      expect(card).toHaveClass('dark:shadow-md');
    });
  });

  describe('CardHeader', () => {
    it('renders with border', () => {
      const { container } = render(
        <CardHeader>
          <div>Header Content</div>
        </CardHeader>
      );
      const header = container.querySelector('div');
      expect(header).toHaveClass('border-b');
      expect(screen.getByText('Header Content')).toBeInTheDocument();
    });

    it('applies dark mode styles', () => {
      const { container } = render(
        <CardHeader>
          <div>Header</div>
        </CardHeader>
      );
      const header = container.querySelector('div');
      expect(header).toHaveClass('dark:border-gray-800');
    });
  });

  describe('CardTitle', () => {
    it('renders as h3', () => {
      render(<CardTitle>Title</CardTitle>);
      const title = screen.getByRole('heading', { level: 3 });
      expect(title).toBeInTheDocument();
      expect(title).toHaveTextContent('Title');
    });

    it('applies correct text styles', () => {
      render(<CardTitle>Title</CardTitle>);
      const title = screen.getByRole('heading', { level: 3 });
      expect(title).toHaveClass('text-lg');
      expect(title).toHaveClass('font-semibold');
      expect(title).toHaveClass('text-gray-900');
      expect(title).toHaveClass('dark:text-white');
    });
  });

  describe('CardBody', () => {
    it('renders body content', () => {
      render(
        <CardBody>
          <div>Body Content</div>
        </CardBody>
      );
      expect(screen.getByText('Body Content')).toBeInTheDocument();
    });

    it('applies text color styles', () => {
      const { container } = render(
        <CardBody>
          <div>Body</div>
        </CardBody>
      );
      const body = container.querySelector('div');
      expect(body).toHaveClass('text-gray-700');
      expect(body).toHaveClass('dark:text-gray-300');
    });
  });

  describe('CardFooter', () => {
    it('renders with border and gap', () => {
      const { container } = render(
        <CardFooter>
          <button>Action 1</button>
          <button>Action 2</button>
        </CardFooter>
      );
      const footer = container.querySelector('div');
      expect(footer).toHaveClass('border-t');
      expect(footer).toHaveClass('gap-2');
      expect(screen.getByText('Action 1')).toBeInTheDocument();
      expect(screen.getByText('Action 2')).toBeInTheDocument();
    });

    it('applies flex layout for button grouping', () => {
      const { container } = render(
        <CardFooter>
          <button>Button</button>
        </CardFooter>
      );
      const footer = container.querySelector('div');
      expect(footer).toHaveClass('flex');
    });
  });

  describe('Card Composition', () => {
    it('works together in a complete card', () => {
      const { container } = render(
        <Card>
          <CardHeader>
            <CardTitle>Card Title</CardTitle>
          </CardHeader>
          <CardBody>Body content goes here</CardBody>
          <CardFooter>
            <button>Cancel</button>
            <button>Save</button>
          </CardFooter>
        </Card>
      );

      expect(screen.getByText('Card Title')).toBeInTheDocument();
      expect(screen.getByText('Body content goes here')).toBeInTheDocument();
      expect(screen.getByText('Cancel')).toBeInTheDocument();
      expect(screen.getByText('Save')).toBeInTheDocument();

      const card = container.querySelector('div');
      expect(card).toHaveClass('rounded-lg');
    });
  });
});
