import type { TextareaHTMLAttributes } from 'react';
import { clsx } from 'clsx';
import { forwardRef } from 'react';

export interface TextAreaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'children'> {
  /** Shows the invalid state and sets `aria-invalid="true"`. Don't combine with `disabled`. */
  invalid?: boolean;
  /** Enables native browser constraint validation through the HTML `required` attribute. */
  htmlRequired?: boolean;
}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>((props, forwardedRef) => {
  const {
    'aria-invalid': ariaInvalid,
    className,
    dir,
    disabled,
    invalid,
    readOnly,
    required,
    htmlRequired,
    ...restProps
  } = props;

  return (
    <textarea
      className={clsx(
        'nl-text-area',
        {
          'nl-text-area--invalid': invalid,
          'nl-text-area--disabled': disabled,
          'nl-text-area--read-only': readOnly,
        },
        className,
      )}
      dir={dir ?? 'auto'}
      disabled={disabled}
      readOnly={readOnly}
      required={htmlRequired}
      aria-required={required ?? undefined}
      aria-invalid={ariaInvalid ?? (invalid || undefined)}
      ref={forwardedRef}
      {...restProps}
    />
  );
});

TextArea.displayName = 'TextArea';
