import type { HeadingLevel } from '@nl-design-system-candidate/heading-react';
import type { HTMLAttributes, PropsWithChildren, ReactNode } from 'react';
import { Heading } from '@nl-design-system-candidate/heading-react';
import { clsx } from 'clsx';
import { forwardRef } from 'react';

export const PURPOSES = ['info', 'error', 'success', 'warning', 'accent-1', 'accent-2', 'accent-3'] as const;
export type Purpose = (typeof PURPOSES)[number];

/**
 * Use `number` instead of `HeadingLevel` to support `headingLevel={level + 1}`.
 * Values outside 1–6 are clamped to the nearest valid heading level.
 */
const toHeadingLevel = (level: number): HeadingLevel =>
  Math.min(Math.max(Math.round(level) || 1, 1), 6) as HeadingLevel;

/**
 * `headingLevel` is verplicht zodra `heading` wordt gebruikt, en andersom.
 */
type NoteHeadingProps =
  | { heading: ReactNode; headingLevel: number }
  | { heading?: undefined; headingLevel?: undefined };

export type NoteProps = PropsWithChildren<HTMLAttributes<HTMLDivElement>> &
  NoteHeadingProps & {
    header?: ReactNode;
    icon?: ReactNode;
    purpose?: Purpose;
  };

export const Note = forwardRef<HTMLDivElement, NoteProps>((props, forwardedRef) => {
  const { children, className, header, heading, headingLevel, icon, purpose = 'info', ...restProps } = props;

  return (
    <div
      className={clsx('nl-note', className, {
        [`nl-note--${purpose}`]: purpose,
      })}
      ref={forwardedRef}
      role="note"
      {...restProps}
    >
      {icon && <div className="nl-note__icon">{icon}</div>}
      <div className="nl-note__content">
        <div className="nl-note__message">
          {(headingLevel !== undefined || header) && (
            <div className="nl-note__header">
              {headingLevel !== undefined && (
                <Heading className="nl-note__heading" level={toHeadingLevel(headingLevel)}>
                  {heading}
                </Heading>
              )}
              {header}
            </div>
          )}
          <div className="nl-note__body">{children}</div>
        </div>
      </div>
    </div>
  );
});

Note.displayName = 'Note';
