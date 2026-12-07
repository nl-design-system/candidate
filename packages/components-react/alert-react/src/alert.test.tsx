import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { afterEach, describe, expect, it } from 'vitest';
import { Alert, isAlertRole, isAlertPurpose, PURPOSES } from './alert';

const displayName = 'Alert';
const headerText = 'Controleer je gegevens';
const header = <h2>{headerText}</h2>;
const footerText = 'Opnieuw proberen';
const footer = <button type="button">{footerText}</button>;
const heading = 'Let op';
const body = "Het veld 'Naam' is een verplicht veld.";
const extraClassName = 'nl-alert--example-variant';

const ExampleWarningIcon = () => <span className="example-icon">⚠️</span>;

afterEach(() => {
  cleanup();
});

describe('Alert', () => {
  describe('CSS API', () => {
    it('has BEM class name `nl-alert`', () => {
      const { container } = render(<Alert purpose="info">{body}</Alert>);
      const element = container.querySelector(':only-child');

      expect(element).toHaveClass('nl-alert');
    });
    it('renders only the modifier class of the purpose', () => {
      const { container } = render(<Alert purpose="info">{body}</Alert>);
      const element = container.querySelector(':only-child');

      expect(element).toHaveAttribute('class', 'nl-alert nl-alert--info');
    });
    it('has BEM class name `nl-alert__content`', () => {
      const { container } = render(<Alert purpose="info">{body}</Alert>);
      const element = container.querySelector('.nl-alert__content');

      expect(element).toBeInTheDocument();
    });
    it('has BEM class name `nl-alert__message`', () => {
      const { container } = render(<Alert purpose="info">{body}</Alert>);
      const element = container.querySelector('.nl-alert__message');

      expect(element).toBeInTheDocument();
    });
  });

  describe('Component API', () => {
    it(`accepts an extra class name ${extraClassName}`, () => {
      const { container } = render(
        <Alert purpose="info" className={extraClassName}>
          {body}
        </Alert>,
      );
      const element = container.querySelector(':only-child');

      expect(element).toHaveClass('nl-alert', extraClassName);
    });
    it('renders children', () => {
      const { container } = render(
        <Alert purpose="info">
          <p>{body}</p>
        </Alert>,
      );
      const element = container.querySelector(':only-child');

      expect(element).toContainElement(container.querySelector('p'));
      expect(element).toHaveTextContent(body);
    });
    it('renders an HTML-element `div`', () => {
      const { container } = render(<Alert purpose="info">{body}</Alert>);
      const element = container.querySelector(':only-child');

      expect(element?.localName).toBe('div');
    });
    it('can set an HTML-attribute `dir`', () => {
      const { container } = render(
        <Alert purpose="info" dir="rtl">
          {body}
        </Alert>,
      );
      const element = container.querySelector(':only-child');

      expect(element).toHaveAttribute('dir', 'rtl');
    });
    it('can set an HTML-attribute `lang`', () => {
      const { container } = render(
        <Alert purpose="info" lang="en">
          {body}
        </Alert>,
      );
      const element = container.querySelector(':only-child');

      expect(element).toHaveAttribute('lang', 'en');
    });
    it('can set an HTML-attribute `id` on the root element', () => {
      const { container } = render(
        <Alert purpose="info" id="root-id">
          {body}
        </Alert>,
      );
      const element = container.querySelector(':only-child');

      expect(element).toHaveAttribute('id', 'root-id');
    });
    it('can set an HTML-attribute `hidden`', () => {
      render(
        <Alert purpose="info" hidden>
          {body}
        </Alert>,
      );
      const alert = screen.getByRole('status', { hidden: true });
      expect(alert).not.toBeVisible();
    });
    it.each(PURPOSES)('renders the modifier class for purpose "%s"', (purpose) => {
      const { container } = render(<Alert purpose={purpose}>{body}</Alert>);
      const element = container.querySelector(':only-child');

      expect(element).toHaveClass(`nl-alert--${purpose}`);
    });
    it('does not render a modifier class or role for an unknown purpose', () => {
      // @ts-expect-error: testing runtime input that bypasses the types
      const { container } = render(<Alert purpose="unknown">{body}</Alert>);
      const element = container.querySelector(':only-child');

      expect(element).toHaveClass('nl-alert', { exact: true });
      expect(screen.queryByRole('status')).not.toBeInTheDocument();
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });
    it.each([
      ['info', 'status'],
      ['success', 'status'],
      ['error', 'alert'],
      ['warning', 'alert'],
    ] as const)('renders purpose "%s" as a live region with role "%s"', (purpose, role) => {
      render(<Alert purpose={purpose}>{body}</Alert>);

      expect(screen.getByRole(role)).toHaveTextContent(body);
    });
    it('renders the live region role on `nl-alert__message`', () => {
      render(<Alert purpose="error">{body}</Alert>);

      expect(screen.getByRole('alert')).toHaveClass('nl-alert__message');
    });
    it('uses contentRole instead of the role of the purpose', () => {
      render(
        <Alert purpose="error" contentRole="status">
          {body}
        </Alert>,
      );

      expect(screen.getByRole('status')).toHaveClass('nl-alert__message');
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });
    it('does allow custom role', () => {
      // @ts-expect-error: `role` only accepts the known roles
      render(<Alert role="superAlert">{body}</Alert>);
      const alert = screen.getByRole('superAlert');
      expect(alert).toBeInTheDocument();
    });
    it('does not render an HTML tabindex attribute when not given', () => {
      const { container } = render(<Alert purpose="info">{body}</Alert>);
      const element = container.querySelector(':only-child');

      expect(element).not.toHaveAttribute('tabindex');
    });
    it('renders no role when tabIndex is given', () => {
      render(
        <Alert purpose="error" tabIndex={-1}>
          {body}
        </Alert>,
      );

      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
      expect(screen.queryByRole('status')).not.toBeInTheDocument();
    });
    it('can be focused programmatically when tabIndex is -1', () => {
      const ref = createRef<HTMLDivElement>();
      render(
        <Alert purpose="error" tabIndex={-1} ref={ref}>
          {body}
        </Alert>,
      );
      ref.current?.focus();

      expect(ref.current).toHaveFocus();
    });
  });

  describe('React API', () => {
    it(`has displayName "${displayName}"`, () => {
      expect(Alert.displayName).toBe(displayName);
    });
    it('forwards React refs to the HTMLDivElement', () => {
      const ref = createRef<HTMLDivElement>();
      const { container } = render(
        <Alert purpose="info" ref={ref}>
          {body}
        </Alert>,
      );

      expect(ref.current).toBe(container.firstElementChild);
      expect(ref.current).toBeInstanceOf(HTMLDivElement);
    });
  });

  describe('TypeScript API', () => {
    // These combinations are invalid according to the acceptance criteria. `tsc` fails when they are accepted.
    it('rejects invalid prop combinations in TypeScript', () => {
      const invalid = [
        // @ts-expect-error: `purpose` is required
        <Alert key="1">{body}</Alert>,
        // @ts-expect-error: `purpose` only accepts the known purposes
        <Alert key="2" purpose="unknown">
          {body}
        </Alert>,
        // @ts-expect-error: `heading` requires `headingLevel`
        <Alert key="3" purpose="info" heading={heading}>
          {body}
        </Alert>,
        // @ts-expect-error: `headingLevel` requires `heading`
        <Alert key="4" purpose="info" headingLevel={2}>
          {body}
        </Alert>,
      ];

      expect(invalid).toHaveLength(4);
    });
    describe('guards', () => {
      describe('isAlertRole', () => {
        it.each([['status'], ['alert']])('should allow valid alert roles: %s', (role) => {
          expect(isAlertRole(role)).toBe(true);
        });
        it.each([['invalid'], ['123']])('should guard against invalid alert roles: %s', (role) => {
          expect(isAlertRole(role)).toBe(false);
        });
      });

      describe('isAlertPurpose', () => {
        it.each([['info'], ['error'], ['success'], ['warning']])('should allow valid alert types: %s', (type) => {
          expect(isAlertPurpose(type)).toBe(true);
        });
        it.each([['invalid'], ['123']])('should guard against invalid alert types: %s', (type) => {
          expect(isAlertPurpose(type)).toBe(false);
        });
      });
    });
  });
});

describe('Alert Icon', () => {
  describe('CSS API', () => {
    it('has BEM class name `nl-alert__icon`', () => {
      const { container } = render(
        <Alert purpose="info" icon={<ExampleWarningIcon />}>
          {body}
        </Alert>,
      );
      const element = container.querySelector('.nl-alert__icon');

      expect(element).toBeInTheDocument();
    });
  });
  describe('Component API', () => {
    it('renders an HTML-element `div`', () => {
      const { container } = render(
        <Alert purpose="info" icon={<ExampleWarningIcon />}>
          {body}
        </Alert>,
      );
      const element = container.querySelector('.nl-alert__icon');

      expect(element?.localName).toBe('div');
    });
    it('renders children', () => {
      const { container } = render(
        <Alert purpose="info" icon={<ExampleWarningIcon />}>
          {body}
        </Alert>,
      );
      const element = container.querySelector('.nl-alert__icon');

      expect(element).toContainElement(container.querySelector('.example-icon'));
    });
    it('does not render `nl-alert__icon` when icon is not given', () => {
      const { container } = render(<Alert purpose="info">{body}</Alert>);

      expect(container.querySelector('.nl-alert__icon')).not.toBeInTheDocument();
    });
  });
});

describe('Alert Body', () => {
  describe('CSS API', () => {
    it('has BEM class name `nl-alert__body`', () => {
      const { container } = render(<Alert purpose="info">{body}</Alert>);
      const element = container.querySelector('.nl-alert__body');

      expect(element).toBeInTheDocument();
    });
  });

  describe('Component API', () => {
    it('renders an HTML-element `div`', () => {
      const { container } = render(<Alert purpose="info">{body}</Alert>);
      const element = container.querySelector('.nl-alert__body');

      expect(element?.localName).toBe('div');
    });
    it('renders children', () => {
      const { container } = render(
        <Alert purpose="info">
          <p>{body}</p>
        </Alert>,
      );
      const element = container.querySelector('.nl-alert__body');

      expect(element).toContainElement(container.querySelector('p'));
      expect(element).toHaveTextContent(body);
    });
  });
});

describe('Alert Header', () => {
  describe('CSS API', () => {
    it('has BEM class name `nl-alert__header`', () => {
      const { container } = render(
        <Alert purpose="info" header={header}>
          {body}
        </Alert>,
      );
      const element = container.querySelector('.nl-alert__header');

      expect(element).toBeInTheDocument();
    });
  });
  describe('Component API', () => {
    it('renders an HTML-element `div`', () => {
      const { container } = render(
        <Alert purpose="info" header={header}>
          {body}
        </Alert>,
      );
      const element = container.querySelector('.nl-alert__header');

      expect(element?.localName).toBe('div');
    });
    it('renders children', () => {
      const { container } = render(
        <Alert purpose="info" header={header}>
          {body}
        </Alert>,
      );
      const element = container.querySelector('.nl-alert__header');

      expect(element).toContainElement(screen.getByRole('heading', { level: 2, name: headerText }));
    });
    it('can contain phrasing content', () => {
      const { container } = render(
        <Alert purpose="info" header={<span>{headerText}</span>}>
          {body}
        </Alert>,
      );
      const element = container.querySelector('.nl-alert__header');

      expect(element).toContainElement(container.querySelector('span'));
    });
    it('does not render `nl-alert__header` when header and heading are not given', () => {
      const { container } = render(<Alert purpose="info">{body}</Alert>);

      expect(container.querySelector('.nl-alert__header')).not.toBeInTheDocument();
    });
    it('renders both heading and header when both are given', () => {
      const { container } = render(
        <Alert purpose="info" heading={heading} headingLevel={2} header={<p>{headerText}</p>}>
          {body}
        </Alert>,
      );
      const element = container.querySelector('.nl-alert__header');

      expect(element).toContainElement(screen.getByRole('heading', { level: 2, name: heading }));
      expect(element).toHaveTextContent(headerText);
    });
  });

  describe('Alert Heading', () => {
    describe('CSS API', () => {
      it('has BEM class name `nl-alert__heading`', () => {
        const { container } = render(
          <Alert purpose="info" heading={heading} headingLevel={2}>
            {body}
          </Alert>,
        );
        const element = container.querySelector('.nl-alert__heading');

        expect(element).toBeInTheDocument();
      });
    });
    describe('Component API', () => {
      it.each([1, 2, 3, 4, 5, 6] as const)('renders an HTML-element `h%i` when headingLevel is %i', (level) => {
        render(
          <Alert purpose="info" heading={heading} headingLevel={level}>
            {body}
          </Alert>,
        );
        const element = screen.getByRole('heading', { level, name: heading });

        expect(element.localName).toBe(`h${level}`);
        expect(element).toHaveClass('nl-alert__heading', 'nl-heading');
      });
      it.each([
        [0, 1],
        [-1, 1],
        [7, 6],
        [2.4, 2],
        [NaN, 1],
      ])('renders headingLevel %d as an HTML-element `h%i`', (headingLevel, level) => {
        const { container } = render(
          <Alert purpose="info" heading={heading} headingLevel={headingLevel}>
            {body}
          </Alert>,
        );

        expect(screen.getByRole('heading', { level, name: heading }).localName).toBe(`h${level}`);
        expect(container.querySelector('.nl-alert__header')).not.toHaveTextContent(/^0/);
      });
      it('accepts a calculated headingLevel', () => {
        const parentLevel = 2;
        render(
          <Alert purpose="info" heading={heading} headingLevel={parentLevel + 1}>
            {body}
          </Alert>,
        );

        expect(screen.getByRole('heading', { level: 3, name: heading })).toBeInTheDocument();
      });
      it('renders no heading when heading is not given', () => {
        render(<Alert purpose="info">{body}</Alert>);

        expect(screen.queryByRole('heading')).not.toBeInTheDocument();
      });
      it('renders children', () => {
        const { container } = render(
          <Alert purpose="info" heading={heading} headingLevel={2}>
            {body}
          </Alert>,
        );
        const element = container.querySelector('.nl-alert__heading');

        expect(element).toHaveTextContent(heading);
      });
      it('can contain phrasing content', () => {
        const { container } = render(
          <Alert purpose="info" heading={<span>{heading}</span>} headingLevel={2}>
            {body}
          </Alert>,
        );
        const element = container.querySelector('.nl-alert__heading');

        expect(element).toContainElement(container.querySelector('span'));
      });
    });
  });
});

describe('Alert Footer', () => {
  describe('CSS API', () => {
    it('has BEM class name `nl-alert__footer`', () => {
      const { container } = render(
        <Alert purpose="info" footer={footer}>
          {body}
        </Alert>,
      );
      const element = container.querySelector('.nl-alert__footer');

      expect(element).toBeInTheDocument();
    });
  });
  describe('Component API', () => {
    it('renders an HTML-element `div`', () => {
      const { container } = render(
        <Alert purpose="info" footer={footer}>
          {body}
        </Alert>,
      );
      const element = container.querySelector('.nl-alert__footer');

      expect(element?.localName).toBe('div');
    });
    it('renders children', () => {
      const { container } = render(
        <Alert purpose="info" footer={<p>{footerText}</p>}>
          {body}
        </Alert>,
      );
      const element = container.querySelector('.nl-alert__footer');

      expect(element).toContainElement(container.querySelector('p'));
      expect(element).toHaveTextContent(footerText);
    });
    it('can contain phrasing content', () => {
      const { container } = render(
        <Alert purpose="info" footer={<span>{footerText}</span>}>
          {body}
        </Alert>,
      );
      const element = container.querySelector('.nl-alert__footer');

      expect(element).toContainElement(container.querySelector('span'));
    });
    it('can contain interactive content', () => {
      const { container } = render(
        <Alert purpose="info" footer={footer}>
          {body}
        </Alert>,
      );
      const element = container.querySelector('.nl-alert__footer');

      expect(element).toContainElement(screen.getByRole('button', { name: footerText }));
    });
    it('does not render `nl-alert__footer` when footer is not given', () => {
      const { container } = render(<Alert purpose="info">{body}</Alert>);

      expect(container.querySelector('.nl-alert__footer')).not.toBeInTheDocument();
    });
  });
});
