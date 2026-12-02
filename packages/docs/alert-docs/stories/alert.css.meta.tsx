import type { Meta } from '@storybook/react-vite';
import { Alert } from '@nl-design-system-candidate/alert-react/css';
import { PURPOSES } from '@nl-design-system-candidate/alert-react';

const CLASSES = 'classes';
const ATTRIBUTES = 'attributes';
const CHILDREN = 'children';

const meta = {
  argTypes: {
    nlAlert: {
      name: 'nl-alert',
      description: 'De basis class van de component. Gebruik deze op een `div` HTML-element.',
      control: false,
      type: { name: 'other', value: 'string', required: true },
      table: {
        category: CLASSES,
        type: { summary: undefined },
      },
    },
    purpose: {
      name: 'nl-alert--{purpose}',
      description: 'Modifier class voor het doel van de Alert. Gebruik precies één van deze classes.',
      control: 'select',
      options: PURPOSES,
      type: { name: 'other', value: 'string', required: true },
      table: {
        category: CLASSES,
        type: { summary: PURPOSES.map((item) => `nl-alert--${item}`).join(' | ') },
      },
    },
    nlAlertIcon: {
      name: '.nl-alert__icon',
      description: 'Optioneel child element van `nl-alert` met daarin een icoon.',
      control: false,
      type: { name: 'other', value: 'string' },
      table: {
        category: CHILDREN,
        type: { summary: undefined },
      },
    },
    nlAlertContent: {
      name: '.nl-alert__content',
      description: 'Child element van `nl-alert` met daarin `nl-alert__message` en `nl-alert__footer`.',
      control: false,
      type: { name: 'other', value: 'string', required: true },
      table: {
        category: CHILDREN,
        type: { summary: undefined },
      },
    },
    nlAlertMessage: {
      name: '.nl-alert__message',
      description:
        'Child element van `nl-alert__content` met daarin `nl-alert__header` en `nl-alert__body`. Dit element krijgt de `role`.',
      control: false,
      type: { name: 'other', value: 'string', required: true },
      table: {
        category: CHILDREN,
        type: { summary: undefined },
      },
    },
    nlAlertHeader: {
      name: '.nl-alert__header',
      description: 'Optioneel child element van `nl-alert__message` met daarin de kop.',
      control: false,
      type: { name: 'other', value: 'string' },
      table: {
        category: CHILDREN,
        type: { summary: undefined },
      },
    },
    nlAlertHeading: {
      name: '.nl-alert__heading',
      description: 'Class voor het heading-element (`h1` t/m `h6`) in `nl-alert__header`.',
      control: false,
      type: { name: 'other', value: 'string' },
      table: {
        category: CHILDREN,
        type: { summary: undefined },
      },
    },
    children: {
      name: '.nl-alert__body',
      description: 'Child element van `nl-alert__message` met daarin het bericht van de Alert.',
      control: 'text',
      type: { name: 'other', value: 'string', required: true },
      table: {
        category: CHILDREN,
        type: { summary: undefined },
      },
    },
    nlAlertFooter: {
      name: '.nl-alert__footer',
      description: 'Optioneel child element van `nl-alert__content`, bijvoorbeeld voor een Button of Link.',
      control: false,
      type: { name: 'other', value: 'string' },
      table: {
        category: CHILDREN,
        type: { summary: undefined },
      },
    },
    role: {
      control: 'select',
      options: [undefined, 'status', 'alert'],
      description:
        '`role` HTML-attribuut op `nl-alert__message`. Gebruik `status` voor `info` en `success`, `alert` voor `error` en `warning`. Laat de `role` weg wanneer de Alert `tabindex="-1"` heeft.',
      table: {
        category: ATTRIBUTES,
        type: { summary: 'string' },
      },
    },
    tabIndex: {
      control: false,
      description: '`tabindex="-1"` op `nl-alert`, zodat de Alert via code de focus kan krijgen.',
      table: {
        category: ATTRIBUTES,
        type: { summary: '-1' },
      },
    },
    contentRole: { table: { disable: true } },
    footer: { table: { disable: true } },
    header: { table: { disable: true } },
    heading: { table: { disable: true } },
    headingLevel: { table: { disable: true } },
    icon: { table: { disable: true } },
  },
  component: ({ role, ...props }) => <Alert {...props} contentRole={role} />,
} satisfies Meta;

export default meta;
