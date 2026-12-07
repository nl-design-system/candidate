import type { HeadingLevel } from '@nl-design-system-candidate/heading-react';
import type { HTMLAttributes, PropsWithChildren, ReactNode } from 'react';
import { Heading } from '@nl-design-system-candidate/heading-react';
import { clsx } from 'clsx';
import { forwardRef } from 'react';

const enumGuard =
  <T,>(values: readonly T[]) =>
  (x: unknown): x is T =>
    values.includes(x as T);

export const ROLES = ['status', 'alert'] as const;
export type AlertRole = (typeof ROLES)[number];
export const isAlertRole = enumGuard(ROLES);

export const PURPOSES = ['info', 'error', 'success', 'warning'] as const;
export type AlertPurpose = (typeof PURPOSES)[number];
export const isAlertPurpose = enumGuard(PURPOSES);

const purposeToRole: Record<AlertPurpose, AlertRole> = {
  info: 'status',
  error: 'alert',
  success: 'status',
  warning: 'alert',
};

/**
 * Use `number` instead of `HeadingLevel` to support `headingLevel={level + 1}`.
 * Values outside 1–6 are clamped to the nearest valid heading level.
 */
const toHeadingLevel = (level: number): HeadingLevel =>
  Math.min(Math.max(Math.round(level) || 1, 1), 6) as HeadingLevel;

/**
 * `headingLevel` is verplicht zodra `heading` wordt gebruikt, en andersom.
 */
type AlertHeadingProps =
  | { heading: ReactNode; headingLevel: number }
  | { heading?: undefined; headingLevel?: undefined };

export type AlertProps = PropsWithChildren<HTMLAttributes<HTMLDivElement>> &
  AlertHeadingProps & {
    /**
     * Overschrijft de role die bij de `purpose` hoort.
     * Wordt genegeerd wanneer `tabIndex` is opgegeven: een focusbare Alert heeft geen live region nodig.
     */
    contentRole?: AlertRole | (string & {});
    footer?: ReactNode;
    header?: ReactNode;
    icon?: ReactNode;
    purpose: AlertPurpose;
  };

export const Alert = forwardRef<HTMLDivElement, AlertProps>((props, forwardedRef) => {
  const { children, className, contentRole, footer, header, heading, headingLevel, icon, purpose, ...restProps } =
    props;

  const validPurpose = isAlertPurpose(purpose) ? purpose : undefined;
  const role =
    restProps.tabIndex === undefined ? (contentRole ?? (validPurpose && purposeToRole[validPurpose])) : undefined;

  return (
    <div
      className={clsx('nl-alert', validPurpose && `nl-alert--${validPurpose}`, className)}
      ref={forwardedRef}
      {...restProps}
    >
      {icon && <div className="nl-alert__icon">{icon}</div>}
      <div className="nl-alert__content">
        <div className="nl-alert__message" role={role}>
          {(headingLevel !== undefined || header) && (
            <div className="nl-alert__header">
              {headingLevel !== undefined && (
                <Heading className="nl-alert__heading" level={toHeadingLevel(headingLevel)}>
                  {heading}
                </Heading>
              )}
              {header}
            </div>
          )}
          <div className="nl-alert__body">{children}</div>
        </div>
        {footer && <div className="nl-alert__footer">{footer}</div>}
      </div>
    </div>
  );
});

Alert.displayName = 'Alert';
