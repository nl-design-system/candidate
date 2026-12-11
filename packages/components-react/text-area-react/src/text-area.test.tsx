import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { TextArea } from './text-area';

const displayName = 'TextArea';

afterEach(() => {
  cleanup();
});

describe('TextArea', () => {
  it(`has displayName "${displayName}"`, () => {
    expect(TextArea.displayName).toBe(displayName);
  });

  it('forwards React refs to the HTMLTextAreaElement', () => {
    const ref = createRef<HTMLTextAreaElement>();
    render(<TextArea ref={ref} />);
    const element = screen.getByRole('textbox');

    expect(ref.current).toBe(element);
    expect(element).toBeInstanceOf(HTMLTextAreaElement);
  });

  it('calls `onChange` when the value changes', () => {
    const handleChange = vi.fn();
    render(<TextArea onChange={handleChange} />);
    const element = screen.getByRole('textbox');
    fireEvent.change(element, { target: { value: 'Aanpassingen' } });

    expect(handleChange).toHaveBeenCalledTimes(1);
  });

  it('renders an HTML-element `textarea`', () => {
    render(<TextArea />);
    const element = screen.getByRole('textbox');

    expect(element.localName).toBe('textarea');
  });

  it('has the BEM class name `nl-text-area` without modifier classes by default', () => {
    render(<TextArea />);
    const element = screen.getByRole('textbox');

    expect(element).toHaveAttribute('class', 'nl-text-area');
  });

  it('accepts an extra class name', () => {
    render(<TextArea className="nl-text-area--example-variant" />);
    const element = screen.getByRole('textbox');

    expect(element).toHaveClass('nl-text-area', 'nl-text-area--example-variant');
  });

  it('sets the HTML-attribute `dir="auto"` by default', () => {
    render(<TextArea />);
    const element = screen.getByRole('textbox');

    expect(element).toHaveAttribute('dir', 'auto');
  });

  it('accepts `dir` and `lang` attributes', () => {
    render(<TextArea dir="rtl" lang="ar" />);
    const element = screen.getByRole('textbox');

    expect(element).toHaveAttribute('dir', 'rtl');
    expect(element).toHaveAttribute('lang', 'ar');
  });

  it('forwards textarea attributes', () => {
    render(
      <TextArea
        id="description"
        name="description"
        autoComplete="off"
        placeholder="Describe what happened"
        defaultValue="Example"
        rows={5}
        maxLength={100}
      />,
    );
    const element = screen.getByRole('textbox');

    expect(element).toHaveAttribute('id', 'description');
    expect(element).toHaveAttribute('name', 'description');
    expect(element).toHaveAttribute('autocomplete', 'off');
    expect(element).toHaveAttribute('placeholder', 'Describe what happened');
    expect(element).toHaveAttribute('rows', '5');
    expect(element).toHaveAttribute('maxlength', '100');
    expect(element).toHaveValue('Example');
  });

  it('has an accessible name via a label', () => {
    render(
      <>
        <label htmlFor="description">Description</label>
        <TextArea id="description" />
      </>,
    );

    expect(screen.getByRole('textbox', { name: 'Description' })).toBeInTheDocument();
  });

  it('has an accessible name via a nested label', () => {
    render(
      <label>
        Description
        <TextArea />
      </label>,
    );

    expect(screen.getByRole('textbox', { name: 'Description' })).toBeInTheDocument();
  });

  it('can be disabled', () => {
    render(<TextArea disabled />);
    const element = screen.getByRole('textbox');

    expect(element).toBeDisabled();
    expect(element).toHaveClass('nl-text-area--disabled');
  });

  it('can be read-only', () => {
    render(<TextArea readOnly />);
    const element = screen.getByRole('textbox');

    expect(element).toHaveAttribute('readonly');
    expect(element).toHaveClass('nl-text-area--read-only');
  });

  it('sets `aria-required` without enabling native constraint validation', () => {
    render(<TextArea required />);
    const element = screen.getByRole('textbox');

    expect(element).toHaveAttribute('aria-required', 'true');
    expect(element).not.toHaveAttribute('required');
  });

  it('enables native constraint validation with `htmlRequired`', () => {
    render(<TextArea htmlRequired />);
    const element = screen.getByRole('textbox');

    expect(element).toHaveAttribute('required');
    expect(element).not.toHaveAttribute('aria-required');
  });

  it('can combine `required` with `htmlRequired`', () => {
    render(<TextArea required htmlRequired />);
    const element = screen.getByRole('textbox');

    expect(element).toHaveAttribute('aria-required', 'true');
    expect(element).toHaveAttribute('required');
  });

  it('can be invalid', () => {
    render(<TextArea invalid />);
    const element = screen.getByRole('textbox');

    expect(element).toBeInvalid();
    expect(element).toHaveClass('nl-text-area--invalid');
    expect(element).toHaveAttribute('aria-invalid', 'true');
  });

  it('can set `aria-invalid` without invalid styling', () => {
    render(<TextArea aria-invalid="grammar" />);
    const element = screen.getByRole('textbox');

    expect(element).toHaveAttribute('aria-invalid', 'grammar');
    expect(element).not.toHaveClass('nl-text-area--invalid');
  });

  it('can combine invalid styling with `aria-invalid="grammar"`', () => {
    render(<TextArea invalid aria-invalid="grammar" />);
    const element = screen.getByRole('textbox');

    expect(element).toHaveClass('nl-text-area--invalid');
    expect(element).toHaveAttribute('aria-invalid', 'grammar');
  });

  it('can show invalid styling without setting `aria-invalid="true"`', () => {
    render(<TextArea invalid aria-invalid={false} />);
    const element = screen.getByRole('textbox');

    expect(element).toHaveClass('nl-text-area--invalid');
    expect(element).toHaveAttribute('aria-invalid', 'false');
  });
});
