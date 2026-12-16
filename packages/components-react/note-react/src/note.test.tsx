import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { afterEach, describe, expect, it } from 'vitest';
import { Note, PURPOSES } from './note';

const displayName = 'Note';
const headerText = 'Openingstijden';
const header = <h2>{headerText}</h2>;
const heading = 'Let op';
const body = 'Het stadskantoor is op maandag gesloten.';
const extraClassName = 'nl-note--example-variant';

const ExampleWarningIcon = () => <span className="example-icon">⚠️</span>;

afterEach(() => {
  cleanup();
});

describe('Note', () => {
  describe('CSS API', () => {
    it('has BEM class name `nl-note`', () => {
      const { container } = render(<Note purpose="info">{body}</Note>);
      const element = container.querySelector(':only-child');

      expect(element).toHaveClass('nl-note');
    });
    it('renders only the modifier class of the purpose', () => {
      const { container } = render(<Note purpose="info">{body}</Note>);
      const element = container.querySelector(':only-child');

      expect(element).toHaveAttribute('class', 'nl-note nl-note--info');
    });
    it('has BEM class name `nl-note__content`', () => {
      const { container } = render(<Note purpose="info">{body}</Note>);
      const element = container.querySelector('.nl-note__content');

      expect(element).toBeInTheDocument();
    });
    it('has BEM class name `nl-note__message`', () => {
      const { container } = render(<Note purpose="info">{body}</Note>);
      const element = container.querySelector('.nl-note__message');

      expect(element).toBeInTheDocument();
    });
  });

  describe('Component API', () => {
    it(`accepts an extra class name ${extraClassName}`, () => {
      const { container } = render(
        <Note purpose="info" className={extraClassName}>
          {body}
        </Note>,
      );
      const element = container.querySelector(':only-child');

      expect(element).toHaveClass('nl-note', extraClassName);
    });
    it('renders children', () => {
      const { container } = render(
        <Note purpose="info">
          <p>{body}</p>
        </Note>,
      );
      const element = container.querySelector(':only-child');

      expect(element).toContainElement(container.querySelector('p'));
      expect(element).toHaveTextContent(body);
    });
    it('renders an HTML-element `div`', () => {
      const { container } = render(<Note purpose="info">{body}</Note>);
      const element = container.querySelector(':only-child');

      expect(element?.localName).toBe('div');
    });
    it('can set an HTML-attribute `dir`', () => {
      const { container } = render(
        <Note purpose="info" dir="rtl">
          {body}
        </Note>,
      );
      const element = container.querySelector(':only-child');

      expect(element).toHaveAttribute('dir', 'rtl');
    });
    it('can set an HTML-attribute `lang`', () => {
      const { container } = render(
        <Note purpose="info" lang="en">
          {body}
        </Note>,
      );
      const element = container.querySelector(':only-child');

      expect(element).toHaveAttribute('lang', 'en');
    });
    it('can set an HTML-attribute `id` on the root element', () => {
      const { container } = render(
        <Note purpose="info" id="root-id">
          {body}
        </Note>,
      );
      const element = container.querySelector(':only-child');

      expect(element).toHaveAttribute('id', 'root-id');
    });
    it('can set an HTML-attribute `hidden`', () => {
      const { container } = render(
        <Note purpose="info" hidden>
          {body}
        </Note>,
      );
      const element = container.querySelector(':only-child');

      expect(element).not.toBeVisible();
    });
    it.each(PURPOSES)('renders the modifier class for purpose "%s"', (purpose) => {
      const { container } = render(<Note purpose={purpose}>{body}</Note>);
      const element = container.querySelector(':only-child');

      expect(element).toHaveClass(`nl-note--${purpose}`);
    });
    it('uses purpose "info" when purpose is not given', () => {
      const { container } = render(<Note>{body}</Note>);
      const element = container.querySelector(':only-child');

      expect(element).toHaveAttribute('class', 'nl-note nl-note--info');
    });
    it.each(PURPOSES)('renders role "note" on the root element for purpose "%s"', (purpose) => {
      const { container } = render(<Note purpose={purpose}>{body}</Note>);

      expect(screen.getByRole('note')).toBe(container.firstElementChild);
    });
    it('can override the HTML-attribute `role`', () => {
      render(
        <Note purpose="info" role="region" aria-label={heading}>
          {body}
        </Note>,
      );

      expect(screen.getByRole('region', { name: heading })).toHaveClass('nl-note');
      expect(screen.queryByRole('note')).not.toBeInTheDocument();
    });
    it('does not render an HTML tabindex attribute when not given', () => {
      const { container } = render(<Note purpose="info">{body}</Note>);
      const element = container.querySelector(':only-child');

      expect(element).not.toHaveAttribute('tabindex');
    });
  });

  describe('React API', () => {
    it(`has displayName "${displayName}"`, () => {
      expect(Note.displayName).toBe(displayName);
    });
    it('forwards React refs to the HTMLDivElement', () => {
      const ref = createRef<HTMLDivElement>();
      const { container } = render(
        <Note purpose="info" ref={ref}>
          {body}
        </Note>,
      );

      expect(ref.current).toBe(container.firstElementChild);
      expect(ref.current?.localName).toBe('div');
    });
  });

  describe('TypeScript API', () => {
    // These combinations are invalid according to the acceptance criteria. `tsc` fails when they are accepted.
    it('rejects invalid prop combinations in TypeScript', () => {
      const invalid = [
        // @ts-expect-error: `purpose` only accepts the known purposes
        <Note key="1" purpose="unknown">
          {body}
        </Note>,
        // @ts-expect-error: `heading` requires `headingLevel`
        <Note key="2" purpose="info" heading={heading}>
          {body}
        </Note>,
        // @ts-expect-error: `headingLevel` requires `heading`
        <Note key="3" purpose="info" headingLevel={2}>
          {body}
        </Note>,
      ];

      expect(invalid).toHaveLength(3);
    });
  });
});

describe('Note Icon', () => {
  describe('CSS API', () => {
    it('has BEM class name `nl-note__icon`', () => {
      const { container } = render(
        <Note purpose="info" icon={<ExampleWarningIcon />}>
          {body}
        </Note>,
      );
      const element = container.querySelector('.nl-note__icon');

      expect(element).toBeInTheDocument();
    });
  });
  describe('Component API', () => {
    it('renders an HTML-element `div`', () => {
      const { container } = render(
        <Note purpose="info" icon={<ExampleWarningIcon />}>
          {body}
        </Note>,
      );
      const element = container.querySelector('.nl-note__icon');

      expect(element?.localName).toBe('div');
    });
    it('renders children', () => {
      const { container } = render(
        <Note purpose="info" icon={<ExampleWarningIcon />}>
          {body}
        </Note>,
      );
      const element = container.querySelector('.nl-note__icon');

      expect(element).toContainElement(container.querySelector('.example-icon'));
    });
    it('does not render `nl-note__icon` when icon is not given', () => {
      const { container } = render(<Note purpose="info">{body}</Note>);

      expect(container.querySelector('.nl-note__icon')).not.toBeInTheDocument();
    });
  });
});

describe('Note Body', () => {
  describe('CSS API', () => {
    it('has BEM class name `nl-note__body`', () => {
      const { container } = render(<Note purpose="info">{body}</Note>);
      const element = container.querySelector('.nl-note__body');

      expect(element).toBeInTheDocument();
    });
  });

  describe('Component API', () => {
    it('renders an HTML-element `div`', () => {
      const { container } = render(<Note purpose="info">{body}</Note>);
      const element = container.querySelector('.nl-note__body');

      expect(element?.localName).toBe('div');
    });
    it('renders children', () => {
      const { container } = render(
        <Note purpose="info">
          <p>{body}</p>
        </Note>,
      );
      const element = container.querySelector('.nl-note__body');

      expect(element).toContainElement(container.querySelector('p'));
      expect(element).toHaveTextContent(body);
    });
  });
});

describe('Note Header', () => {
  describe('CSS API', () => {
    it('has BEM class name `nl-note__header`', () => {
      const { container } = render(
        <Note purpose="info" header={header}>
          {body}
        </Note>,
      );
      const element = container.querySelector('.nl-note__header');

      expect(element).toBeInTheDocument();
    });
  });
  describe('Component API', () => {
    it('renders an HTML-element `div`', () => {
      const { container } = render(
        <Note purpose="info" header={header}>
          {body}
        </Note>,
      );
      const element = container.querySelector('.nl-note__header');

      expect(element?.localName).toBe('div');
    });
    it('renders children', () => {
      const { container } = render(
        <Note purpose="info" header={header}>
          {body}
        </Note>,
      );
      const element = container.querySelector('.nl-note__header');

      expect(element).toContainElement(screen.getByRole('heading', { level: 2, name: headerText }));
    });
    it('can contain phrasing content', () => {
      const { container } = render(
        <Note purpose="info" header={<span>{headerText}</span>}>
          {body}
        </Note>,
      );
      const element = container.querySelector('.nl-note__header');

      expect(element).toContainElement(container.querySelector('span'));
    });
    it('does not render `nl-note__header` when header and heading are not given', () => {
      const { container } = render(<Note purpose="info">{body}</Note>);

      expect(container.querySelector('.nl-note__header')).not.toBeInTheDocument();
    });
    it('renders both heading and header when both are given', () => {
      const { container } = render(
        <Note purpose="info" heading={heading} headingLevel={2} header={<p>{headerText}</p>}>
          {body}
        </Note>,
      );
      const element = container.querySelector('.nl-note__header');

      expect(element).toContainElement(screen.getByRole('heading', { level: 2, name: heading }));
      expect(element).toHaveTextContent(headerText);
    });
  });

  describe('Note Heading', () => {
    describe('CSS API', () => {
      it('has BEM class name `nl-note__heading`', () => {
        const { container } = render(
          <Note purpose="info" heading={heading} headingLevel={2}>
            {body}
          </Note>,
        );
        const element = container.querySelector('.nl-note__heading');

        expect(element).toBeInTheDocument();
      });
    });
    describe('Component API', () => {
      it.each([1, 2, 3, 4, 5, 6] as const)('renders an HTML-element `h%i` when headingLevel is %i', (level) => {
        render(
          <Note purpose="info" heading={heading} headingLevel={level}>
            {body}
          </Note>,
        );
        const element = screen.getByRole('heading', { level, name: heading });

        expect(element.localName).toBe(`h${level}`);
        expect(element).toHaveClass('nl-note__heading', 'nl-heading');
      });
      it.each([
        [0, 1],
        [-1, 1],
        [7, 6],
        [2.4, 2],
        [NaN, 1],
      ])('renders headingLevel %d as an HTML-element `h%i`', (headingLevel, level) => {
        const { container } = render(
          <Note purpose="info" heading={heading} headingLevel={headingLevel}>
            {body}
          </Note>,
        );

        expect(screen.getByRole('heading', { level, name: heading }).localName).toBe(`h${level}`);
        expect(container.querySelector('.nl-note__header')).not.toHaveTextContent(/^0/);
      });
      it('accepts a calculated headingLevel', () => {
        const parentLevel = 2;
        render(
          <Note purpose="info" heading={heading} headingLevel={parentLevel + 1}>
            {body}
          </Note>,
        );

        expect(screen.getByRole('heading', { level: 3, name: heading })).toBeInTheDocument();
      });
      it('renders no heading when heading is not given', () => {
        render(<Note purpose="info">{body}</Note>);

        expect(screen.queryByRole('heading')).not.toBeInTheDocument();
      });
      it('renders children', () => {
        const { container } = render(
          <Note purpose="info" heading={heading} headingLevel={2}>
            {body}
          </Note>,
        );
        const element = container.querySelector('.nl-note__heading');

        expect(element).toHaveTextContent(heading);
      });
      it('can contain phrasing content', () => {
        const { container } = render(
          <Note purpose="info" heading={<span>{heading}</span>} headingLevel={2}>
            {body}
          </Note>,
        );
        const element = container.querySelector('.nl-note__heading');

        expect(element).toContainElement(container.querySelector('span'));
      });
    });
  });
});
