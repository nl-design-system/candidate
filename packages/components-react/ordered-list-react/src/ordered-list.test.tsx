import '@testing-library/jest-dom/vitest';
import { Icon } from '@nl-design-system-candidate/icon-react';
import { IconCircleNumber1Filled as ExampleIconStep1 } from '@tabler/icons-react';
import { render, screen, cleanup } from '@testing-library/react';
import { createRef, type ReactNode } from 'react';
import { afterEach, describe, expect, it } from 'vitest';
import { OrderedList, type OrderedListProps, OrderedListItem } from './ordered-list';

const extraOrderedListClassName = 'nl-ordered-list--example-variant';
const extraOrderedListItemClassName = 'nl-ordered-list__item--example-variant';

const renderList = (props: OrderedListProps = {}, firstItem: ReactNode = <OrderedListItem>Item 1</OrderedListItem>) =>
  render(
    <OrderedList {...props}>
      {firstItem}
      <OrderedListItem>Item 2</OrderedListItem>
      <OrderedListItem>Item 3</OrderedListItem>
    </OrderedList>,
  );

const markerIcon = (
  <Icon>
    <ExampleIconStep1 />
  </Icon>
);

const renderWithMarker = (marker: ReactNode = markerIcon) =>
  renderList(
    {},
    <OrderedListItem marker={marker} markerLabel="Stap 1.">
      Item 1
    </OrderedListItem>,
  );

afterEach(() => {
  cleanup();
});

describe('Ordered List', () => {
  describe('CSS API', () => {
    it('adds `nl-ordered-list` class by default', () => {
      const { container } = renderList();
      const element = container.querySelector('.nl-ordered-list');
      expect(element).toBeInTheDocument();
    });
    it('accepts an extra class name', () => {
      const { container } = renderList({ className: extraOrderedListClassName });
      const element = container.querySelector('ol');
      expect(element).toHaveClass('nl-ordered-list', extraOrderedListClassName);
    });
  });

  describe('Component API', () => {
    it('renders the HTML-element `ol`', () => {
      const { container } = renderList();
      const element = container.querySelector('ol');
      expect(element).toBeInTheDocument();
    });
    it('includes the HTML-attribute `role="list"` on the HTML-element `ol` by default', () => {
      const { container } = renderList();
      const element = container.querySelector('ol');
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
      const element = container.querySelector('ol');
      expect(element).not.toHaveAttribute('role');
    });
    it('has the ARIA role `list` even when `role="list"` is omitted`', () => {
      // It only fails to be recognized as a list in WebKit browsers with `list-style: none`,
      // but that scenario cannot be tested in this test environment.
      renderList({ role: undefined });
      const element = screen.getByRole('list');
      expect(element).toBeInTheDocument();
    });
    it('supports forwarding the HTML-attribute `hidden` to the underlying HTML-element `ol`', () => {
      const { container } = renderList({ hidden: true });
      const element = container.querySelector('.nl-ordered-list');
      expect(element).toHaveAttribute('hidden');
    });
    it('supports forwarding the HTML-attribute `lang` to the underlying HTML-element `ol`', () => {
      const { container } = renderList({ lang: 'en' });
      const element = container.querySelector('.nl-ordered-list');
      expect(element).toHaveAttribute('lang', 'en');
    });
    it('supports forwarding the HTML-attribute `dir` to the underlying HTML-element `ol`', () => {
      const { container } = renderList({ dir: 'ltr' });
      const element = container.querySelector('.nl-ordered-list');
      expect(element).toHaveAttribute('dir', 'ltr');
    });
    it('supports forwarding the HTML-attribute `reversed` to the underlying HTML-element `ol`', () => {
      const { container } = renderList({ reversed: true });
      const element = container.querySelector('.nl-ordered-list');
      expect(element).toHaveAttribute('reversed');
    });
    it('supports forwarding the HTML-attribute `start` to the underlying HTML-element `ol`', () => {
      const { container } = renderList({ start: 5 });
      const element = container.querySelector('.nl-ordered-list');
      expect(element).toHaveAttribute('start', '5');
    });
    it.each(['1', 'a', 'A', 'i', 'I'] as const)(
      'supports forwarding the HTML-attribute `type` with value `%s` to the underlying HTML-element `ol`',
      (type) => {
        const { container } = renderList({ type });
        const element = container.querySelector('.nl-ordered-list');
        expect(element).toHaveAttribute('type', type);
      },
    );
  });

  describe('React API', () => {
    it('has displayName "OrderedList"', () => {
      expect(OrderedList.displayName).toBe('OrderedList');
    });

    it('forwards React refs to the HTMLOListElement', () => {
      const ref = createRef<HTMLOListElement>();
      const { container } = render(
        <OrderedList ref={ref}>
          <OrderedListItem>Item 1</OrderedListItem>
        </OrderedList>,
      );
      const element = container.querySelector('ol');

      expect(ref.current).toBe(element);
      expect(element?.localName).toBe('ol');
    });
  });
});

describe('Ordered List Item', () => {
  describe('CSS API', () => {
    it('adds the `nl-ordered-list__item` class by default', () => {
      const { container } = renderList();
      const element = container.querySelector('.nl-ordered-list__item');
      expect(element).toBeInTheDocument();
    });
    it('accepts an extra class name', () => {
      const { container } = renderList(
        {},
        <OrderedListItem className={extraOrderedListItemClassName}>Item 1</OrderedListItem>,
      );
      const element = container.querySelector('li');
      expect(element).toHaveClass('nl-ordered-list__item', extraOrderedListItemClassName);
    });
  });

  describe('Component API', () => {
    it('renders the HTML-element `li`', () => {
      const { container } = renderList();
      const element = container.querySelector('li');
      expect(element).toBeInTheDocument();
    });
    it('supports forwarding the HTML-attribute `hidden` to the underlying HTML-element `li`', () => {
      const { container } = renderList({}, <OrderedListItem hidden>Item 1</OrderedListItem>);
      const element = container.querySelector('.nl-ordered-list__item');
      expect(element).toHaveAttribute('hidden');
    });
    it('supports forwarding the HTML-attribute `lang` to the underlying HTML-element `li`', () => {
      const { container } = renderList({}, <OrderedListItem lang="en">Item 1</OrderedListItem>);
      const element = container.querySelector('.nl-ordered-list__item');
      expect(element).toHaveAttribute('lang', 'en');
    });
    it('supports forwarding the HTML-attribute `dir` to the underlying HTML-element `li`', () => {
      const { container } = renderList({}, <OrderedListItem dir="rtl">Item 1</OrderedListItem>);
      const element = container.querySelector('.nl-ordered-list__item');
      expect(element).toHaveAttribute('dir', 'rtl');
    });
    it('supports phrasing content', () => {
      const { container } = renderList(
        {},
        <OrderedListItem>
          Verzamel <strong>alle</strong> documenten via <a href="https://example.com/">de website</a>
        </OrderedListItem>,
      );
      const element = container.querySelector('.nl-ordered-list__item');
      expect(element).toContainHTML('<strong>alle</strong>');
      expect(element).toContainHTML('<a href="https://example.com/">de website</a>');
    });
    it('supports the HTML-element `p`', () => {
      const { container } = renderList(
        {},
        <OrderedListItem>
          <p>Item 1</p>
        </OrderedListItem>,
      );
      const element = container.querySelector('.nl-ordered-list__item');
      expect(element).toContainHTML('<p>Item 1</p>');
    });
  });

  describe('React API', () => {
    it('has displayName "OrderedListItem"', () => {
      expect(OrderedListItem.displayName).toBe('OrderedListItem');
    });

    it('forwards React refs to the HTMLLIElement', () => {
      const ref = createRef<HTMLLIElement>();
      const { container } = render(
        <OrderedList>
          <OrderedListItem ref={ref}>Item 1</OrderedListItem>
        </OrderedList>,
      );
      const element = container.querySelector('li');

      expect(ref.current).toBe(element);
      expect(element?.localName).toBe('li');
    });
  });
});

describe('Ordered List Custom Marker when `marker` is not provided', () => {
  describe('Component API', () => {
    it.each([
      ['any span', 'span'],
      ['custom marker span', '.nl-ordered-list__marker'],
      ['marker label span', '.nl-ordered-list__marker-label'],
    ])('does not render the %s HTML-element', (_, selector) => {
      const { container } = renderList();
      const element = container.querySelector('.nl-ordered-list__item');
      expect(element?.querySelector(selector)).toBeNull();
    });
  });
});

describe('Ordered List Custom Marker when `marker` is provided', () => {
  // The acceptance criteria mark `marker` without `markerLabel` as an invalid combination. These tests only
  // document what the component currently renders in that case; they do not make it a supported configuration.
  describe('and when `markerLabel` is not provided', () => {
    it('renders the custom marker HTML-element `span`', () => {
      // @ts-expect-error `markerLabel` is required with `marker`; this test documents what renders for that invalid combination
      const { container } = renderList({}, <OrderedListItem marker={markerIcon}>Item 1</OrderedListItem>);
      const element = container.querySelector('.nl-ordered-list__marker');
      expect(element).toBeInTheDocument();
    });

    it('adds `nl-ordered-list__marker-content` class by default', () => {
      const { container } = renderList({}, <OrderedListItem marker={markerIcon}>Item 1</OrderedListItem>);
      const markerContentElement = container.querySelector('.nl-ordered-list__marker-content');
      expect(markerContentElement).toBeInTheDocument();
    });

    it('renders `nl-ordered-list__marker-content` inside `nl-ordered-list__marker`', () => {
      const { container } = renderList({}, <OrderedListItem marker={markerIcon}>Item 1</OrderedListItem>);
      const element = container.querySelector('.nl-ordered-list__marker');
      const markerContentElement = element?.querySelector('.nl-ordered-list__marker-content');
      expect(markerContentElement).toBeInTheDocument();
    });

    it('does not render the marker label HTML-element `span`', () => {
      // @ts-expect-error `markerLabel` is required with `marker`; this test documents what renders for that invalid combination
      const { container } = renderList({}, <OrderedListItem marker={markerIcon}>Item 1</OrderedListItem>);
      const element = container.querySelector('.nl-ordered-list__marker-label');
      expect(element).not.toBeInTheDocument();
    });
    it('the content of the marker is part of the accessibility tree', () => {
      // @ts-expect-error `markerLabel` is required with `marker`; this test documents what renders for that invalid combination
      const { container } = renderList({}, <OrderedListItem marker="Step 1. ">Log in.</OrderedListItem>);
      const element = container.querySelector('.nl-ordered-list__item');
      expect(element).toHaveTextContent('Step 1. Log in.');
    });
  });

  describe('and when `markerLabel` is provided', () => {
    describe('CSS API', () => {
      it.each([
        ['nl-ordered-list__marker', '.nl-ordered-list__marker'],
        ['nl-ordered-list__marker-label', '.nl-ordered-list__marker-label'],
      ])('adds the `%s` class by default', (_, selector) => {
        const { container } = renderWithMarker();
        expect(container.querySelector(selector)).toBeInTheDocument();
      });
    });

    describe('Component API', () => {
      it('renders the custom marker HTML-element `span`', () => {
        const { container } = renderWithMarker();
        const element = container.querySelector('.nl-ordered-list__marker');
        expect(element).toBeInTheDocument();
        expect(element?.localName).toBe('span');
      });

      it('has the HTML-attribute `aria-hidden="true"` on the icon wrapper `span`', () => {
        const { container } = renderWithMarker();
        const marker = container.querySelector('.nl-ordered-list__marker');
        const iconWrapper = marker?.firstElementChild;
        expect(iconWrapper?.localName).toBe('span');
        expect(iconWrapper).toHaveAttribute('aria-hidden', 'true');
        const icon = iconWrapper?.querySelector('svg');
        expect(icon).toBeInTheDocument();
      });

      it('does not hide the marker label with the HTML-attribute `aria-hidden`', () => {
        const { container } = renderWithMarker();
        const marker = container.querySelector('.nl-ordered-list__marker');
        const label = container.querySelector('.nl-ordered-list__marker-label');
        expect(marker).not.toHaveAttribute('aria-hidden');
        expect(label).not.toHaveAttribute('aria-hidden');
      });

      it('supports phrasing content in the custom marker', () => {
        const { container } = renderWithMarker(<strong>1</strong>);
        const marker = container.querySelector('.nl-ordered-list__marker');
        const iconWrapper = marker?.firstElementChild;
        expect(iconWrapper).toContainHTML('<strong>1</strong>');
      });

      it('renders the marker label HTML-element `span`', () => {
        const { container } = renderWithMarker();
        const label = container.querySelector('.nl-ordered-list__marker-label');
        expect(label).toBeInTheDocument();
        expect(label?.localName).toBe('span');
      });

      it('supports phrasing content in the marker label', () => {
        const { container } = renderWithMarker();
        const label = container.querySelector('.nl-ordered-list__marker-label');
        expect(label).toHaveTextContent('Stap 1.');
      });

      it('ends the marker label with a non-breaking space in the same text node', () => {
        const { container } = renderWithMarker();
        const label = container.querySelector('.nl-ordered-list__marker-label');
        expect(label?.childNodes).toHaveLength(1);
        expect(label?.textContent).toBe('Stap 1.\u{A0}');
      });
    });
  });
});
