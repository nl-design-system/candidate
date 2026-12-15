import '@testing-library/jest-dom/vitest';
import { Icon } from '@nl-design-system-candidate/icon-react';
import { IconPointFilled as ExampleIcon } from '@tabler/icons-react';
import { cleanup, render, screen } from '@testing-library/react';
import { createRef, type ReactNode } from 'react';
import { afterEach, describe, expect, it } from 'vitest';
import { UnorderedList, UnorderedListItem, type UnorderedListProps } from './unordered-list';

const extraUnorderedListClassName = 'nl-unordered-list--example-variant';
const extraUnorderedListItemClassName = 'nl-unordered-list__item--example-variant';

const renderList = (
  props: UnorderedListProps = {},
  firstItem: ReactNode = <UnorderedListItem>Item 1</UnorderedListItem>,
) =>
  render(
    <UnorderedList {...props}>
      {firstItem}
      <UnorderedListItem>Item 2</UnorderedListItem>
      <UnorderedListItem>Item 3</UnorderedListItem>
    </UnorderedList>,
  );

const markerIcon = (
  <Icon>
    <ExampleIcon />
  </Icon>
);

const renderWithMarker = (marker: ReactNode = markerIcon) =>
  renderList(
    {},
    <UnorderedListItem marker={marker} markerLabel="Leesteken.">
      Item 1
    </UnorderedListItem>,
  );

afterEach(() => {
  cleanup();
});

describe('Unordered List', () => {
  describe('CSS API', () => {
    it('adds `nl-unordered-list` class by default', () => {
      const { container } = renderList();
      const element = container.querySelector('.nl-unordered-list');
      expect(element).toBeInTheDocument();
    });
    it('accepts an extra class name', () => {
      const { container } = renderList({ className: extraUnorderedListClassName });
      const element = container.querySelector('ul');
      expect(element).toHaveClass('nl-unordered-list', extraUnorderedListClassName);
    });
  });

  describe('Component API', () => {
    it('renders the HTML-element `ul`', () => {
      const { container } = renderList();
      const element = container.querySelector('ul');
      expect(element).toBeInTheDocument();
    });
    it('includes the HTML-attribute `role="list"` on the HTML-element `ul` by default`', () => {
      const { container } = renderList();
      const element = container.querySelector('ul');
      expect(element).toHaveAttribute('role', 'list');
    });
    it('has the ARIA role `list`', () => {
      renderList();
      const element = screen.getByRole('list');
      expect(element).toBeInTheDocument();
    });
    it('allows removing the HTML-attribute `role`', () => {
      // With great power comes great responsibility.
      // But if you insist on keeping your HTML minimal, it is possible to keep things accessible.
      const { container } = renderList({ role: undefined });
      const element = container.querySelector('ul');
      expect(element).not.toHaveAttribute('role');
    });
    it('has the ARIA role `list` even when `role="list"` is omitted`', () => {
      // It only fails to be recognized as a list in WebKit browsers with `list-style: none`,
      // but that scenario cannot be tested in this test environment.
      renderList({ role: undefined });
      const element = screen.getByRole('list');
      expect(element).toBeInTheDocument();
    });
    it('allows overriding the HTML-attribute `role`', () => {
      const { container } = renderList({ role: 'presentation' });
      const element = container.querySelector('ul');
      expect(element).toHaveAttribute('role', 'presentation');
    });
    it('supports forwarding the HTML-attribute `hidden` to the underlying HTML-element `ul`', () => {
      const { container } = renderList({ hidden: true });
      const element = container.querySelector('.nl-unordered-list');
      expect(element).toHaveAttribute('hidden');
    });
    it('supports forwarding the HTML-attribute `lang` to the underlying HTML-element `ul`', () => {
      const { container } = renderList({ lang: 'en' });
      const element = container.querySelector('.nl-unordered-list');
      expect(element).toHaveAttribute('lang', 'en');
    });
    it('supports forwarding the HTML-attribute `dir` to the underlying HTML-element `ul`', () => {
      const { container } = renderList({ dir: 'ltr' });
      const element = container.querySelector('.nl-unordered-list');
      expect(element).toHaveAttribute('dir', 'ltr');
    });
  });

  describe('React API', () => {
    it('has displayName "UnorderedList"', () => {
      expect(UnorderedList.displayName).toBe('UnorderedList');
    });

    it('forwards React refs to the HTMLUListElement', () => {
      const ref = createRef<HTMLUListElement>();
      const { container } = render(
        <UnorderedList ref={ref}>
          <UnorderedListItem>Item 1</UnorderedListItem>
        </UnorderedList>,
      );
      const element = container.querySelector('ul');

      expect(ref.current).toBe(element);
      expect(element?.localName).toBe('ul');
    });
  });
});

describe('Unordered List Item', () => {
  describe('CSS API', () => {
    it('adds the `nl-unordered-list__item` class by default', () => {
      const { container } = renderList();
      const element = container.querySelector('.nl-unordered-list__item');
      expect(element).toBeInTheDocument();
    });
    it('accepts an extra class name', () => {
      const { container } = renderList(
        {},
        <UnorderedListItem className={extraUnorderedListItemClassName}>Item 1</UnorderedListItem>,
      );
      const element = container.querySelector('li');
      expect(element).toHaveClass('nl-unordered-list__item', extraUnorderedListItemClassName);
    });
  });

  describe('Component API', () => {
    it('renders the HTML-element `li`', () => {
      const { container } = renderList();
      const element = container.querySelector('li');
      expect(element).toBeInTheDocument();
    });
    it('supports forwarding the HTML-attribute `hidden` to the underlying HTML-element `li`', () => {
      const { container } = renderList({}, <UnorderedListItem hidden>Item 1</UnorderedListItem>);
      const element = container.querySelector('.nl-unordered-list__item');
      expect(element).toHaveAttribute('hidden');
    });
    it('supports forwarding the HTML-attribute `lang` to the underlying HTML-element `li`', () => {
      const { container } = renderList({}, <UnorderedListItem lang="en">Item 1</UnorderedListItem>);
      const element = container.querySelector('.nl-unordered-list__item');
      expect(element).toHaveAttribute('lang', 'en');
    });
    it('supports forwarding the HTML-attribute `dir` to the underlying HTML-element `li`', () => {
      const { container } = renderList({}, <UnorderedListItem dir="rtl">Item 1</UnorderedListItem>);
      const element = container.querySelector('.nl-unordered-list__item');
      expect(element).toHaveAttribute('dir', 'rtl');
    });
    it('supports phrasing content', () => {
      const { container } = renderList(
        {},
        <UnorderedListItem>
          Verzamel <strong>alle</strong> documenten via <a href="https://example.com/">de website</a>
        </UnorderedListItem>,
      );
      const element = container.querySelector('.nl-unordered-list__item');
      expect(element).toContainHTML('<strong>alle</strong>');
      expect(element).toContainHTML('<a href="https://example.com/">de website</a>');
    });
    it('supports the HTML-element `p`', () => {
      const { container } = renderList(
        {},
        <UnorderedListItem>
          <p>Item 1</p>
        </UnorderedListItem>,
      );
      const element = container.querySelector('.nl-unordered-list__item');
      expect(element).toContainHTML('<p>Item 1</p>');
    });
  });

  describe('React API', () => {
    it('has displayName "UnorderedListItem"', () => {
      expect(UnorderedListItem.displayName).toBe('UnorderedListItem');
    });

    it('forwards React refs to the HTMLLIElement', () => {
      const ref = createRef<HTMLLIElement>();
      const { container } = render(
        <UnorderedList>
          <UnorderedListItem ref={ref}>Item 1</UnorderedListItem>
        </UnorderedList>,
      );
      const element = container.querySelector('li');

      expect(ref.current).toBe(element);
      expect(element?.localName).toBe('li');
    });

    it('gives a type error when `markerLabel` is provided without `marker`', () => {
      expect(() => {
        // This TypeScript assertion is the actual test, no runtime error is
        // expected.
        // @ts-expect-error - `markerLabel` is provided without `marker`
        render(<UnorderedListItem markerLabel="Leesteken." />);
      }).not.toThrow();
    });
  });
});

describe('Unordered List Custom Marker when `marker` is not provided', () => {
  describe('Component API', () => {
    it.each([
      ['any span', 'span'],
      ['custom marker span', '.nl-unordered-list__marker'],
      ['marker label span', '.nl-unordered-list__marker-label'],
    ])('does not render the %s HTML-element', (_, selector) => {
      const { container } = renderList();
      const element = container.querySelector('.nl-unordered-list__item');
      expect(element?.querySelector(selector)).toBeNull();
    });
  });
});

describe('Unordered List Custom Marker when `marker` is provided', () => {
  describe('and when `markerLabel` is not provided', () => {
    it('renders the custom marker HTML-element `span`', () => {
      const { container } = renderList({}, <UnorderedListItem marker={markerIcon}>Item 1</UnorderedListItem>);
      const element = container.querySelector('.nl-unordered-list__marker');
      expect(element).toBeInTheDocument();
    });
    it('does not render the marker label HTML-element `span`', () => {
      const { container } = renderList({}, <UnorderedListItem marker={markerIcon}>Item 1</UnorderedListItem>);
      const element = container.querySelector('.nl-unordered-list__marker-label');
      expect(element).not.toBeInTheDocument();
    });
  });

  describe('and when `markerLabel` is provided', () => {
    describe('CSS API', () => {
      it.each([
        ['nl-unordered-list__marker', '.nl-unordered-list__marker'],
        ['nl-unordered-list__marker-label', '.nl-unordered-list__marker-label'],
      ])('adds the `%s` class by default', (_, selector) => {
        const { container } = renderWithMarker();

        expect(container.querySelector(selector)).toBeInTheDocument();
      });
    });

    describe('Component API', () => {
      it('renders the custom marker HTML-element `span`', () => {
        const { container } = renderWithMarker();
        const element = container.querySelector('.nl-unordered-list__marker');
        expect(element).toBeInTheDocument();
        expect(element?.localName).toBe('span');
      });

      it('adds `nl-unordered-list__marker-content` class by default', () => {
        const { container } = renderList({}, <UnorderedListItem marker={markerIcon}>Item 1</UnorderedListItem>);
        const markerContentElement = container.querySelector('.nl-unordered-list__marker-content');
        expect(markerContentElement).toBeInTheDocument();
      });

      it('renders `nl-unordered-list__marker-content` inside `nl-unordered-list__marker`', () => {
        const { container } = renderList({}, <UnorderedListItem marker={markerIcon}>Item 1</UnorderedListItem>);
        const element = container.querySelector('.nl-unordered-list__marker');
        const markerContentElement = element?.querySelector('.nl-unordered-list__marker-content');
        expect(markerContentElement).toBeInTheDocument();
      });

      it('the content of the marker is part of the accessibility tree', () => {
        const { container } = renderList({}, <UnorderedListItem marker="Checked. ">Buy flour.</UnorderedListItem>);
        const element = container.querySelector('.nl-unordered-list__item');
        expect(element).toHaveTextContent('Checked. Buy flour.');
      });

      it('has the HTML-attribute `aria-hidden="true"` on the icon wrapper `span`', () => {
        const { container } = renderWithMarker();
        const marker = container.querySelector('.nl-unordered-list__marker');
        const iconWrapper = marker?.firstElementChild;
        expect(iconWrapper?.localName).toBe('span');
        expect(iconWrapper).toHaveAttribute('aria-hidden', 'true');
        const icon = iconWrapper?.querySelector('svg');
        expect(icon).toBeInTheDocument();
      });

      it('does not hide the marker label with the HTML-attribute `aria-hidden`', () => {
        const { container } = renderWithMarker();
        const marker = container.querySelector('.nl-unordered-list__marker');
        const label = container.querySelector('.nl-unordered-list__marker-label');
        expect(marker).not.toHaveAttribute('aria-hidden');
        expect(label).not.toHaveAttribute('aria-hidden');
      });

      it('supports phrasing content in the custom marker', () => {
        const { container } = renderWithMarker(<strong>1</strong>);
        const marker = container.querySelector('.nl-unordered-list__marker');
        const iconWrapper = marker?.firstElementChild;
        expect(iconWrapper).toContainHTML('<strong>1</strong>');
      });

      it('renders the marker label HTML-element `span`', () => {
        const { container } = renderWithMarker();
        const label = container.querySelector('.nl-unordered-list__marker-label');
        expect(label).toBeInTheDocument();
        expect(label?.localName).toBe('span');
      });

      it('supports phrasing content in the marker label', () => {
        const { container } = renderWithMarker();
        const label = container.querySelector('.nl-unordered-list__marker-label');
        expect(label).toHaveTextContent('Leesteken.');
      });

      it('ends the marker label with a non-breaking space in the same text node', () => {
        const { container } = renderWithMarker();
        const label = container.querySelector('.nl-unordered-list__marker-label');
        expect(label?.childNodes).toHaveLength(1);
        expect(label?.textContent).toBe('Leesteken.\u{A0}');
      });
    });
  });
});
