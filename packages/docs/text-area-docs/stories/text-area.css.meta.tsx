import type { Meta } from '@storybook/react-vite';
import { TextArea } from '@nl-design-system-candidate/text-area-react/css';

const CLASSES = 'classes';
const ATTRIBUTES = 'attributes';

const meta = {
  argTypes: {
    nlTextArea: {
      name: 'nl-text-area',
      description: 'De basis class van de component.',
      control: false,
      type: { name: 'other', value: 'string', required: true },
      table: {
        category: CLASSES,
        type: { summary: undefined },
      },
    },
    styleInvalid: {
      name: 'nl-text-area--invalid',
      description: 'Geeft de Textarea een invalid styling. Zet zelf ook het `aria-invalid="true"` HTML-attribuut.',
      control: 'boolean',
      table: {
        category: CLASSES,
        type: { summary: undefined },
      },
    },
    styleDisabled: {
      name: 'nl-text-area--disabled',
      description:
        'Geeft de Textarea een disabled styling. `<textarea disabled>` krijgt deze styling ook zonder class.',
      control: 'boolean',
      table: {
        category: CLASSES,
        type: { summary: undefined },
      },
    },
    styleReadOnly: {
      name: 'nl-text-area--read-only',
      description:
        'Geeft de Textarea een read-only styling. `<textarea readonly>` krijgt deze styling ook zonder class.',
      control: 'boolean',
      table: {
        category: CLASSES,
        type: { summary: undefined },
      },
    },
    value: {
      description: 'De waarde van de Textarea.',
      control: 'text',
      table: {
        category: ATTRIBUTES,
        type: { summary: 'string' },
      },
    },
    placeholder: {
      description: 'Een voorbeeld van de waarde. Gebruik geen placeholder als vervanging van een label of instructie.',
      control: 'text',
      table: {
        category: ATTRIBUTES,
        type: { summary: 'string' },
      },
    },
    disabled: {
      description: 'Het `disabled` HTML-attribuut.',
      control: 'boolean',
      table: {
        category: ATTRIBUTES,
        type: { summary: 'boolean' },
      },
    },
    readOnly: {
      name: 'readonly',
      description: 'Het `readonly` HTML-attribuut.',
      control: 'boolean',
      table: {
        category: ATTRIBUTES,
        type: { summary: 'boolean' },
      },
    },
    required: {
      description:
        'Zet het `aria-required` HTML-attribuut. Gebruik het `required` HTML-attribuut alleen als de browser de waarde moet controleren.',
      control: 'boolean',
      table: {
        category: ATTRIBUTES,
        type: { summary: 'boolean' },
      },
    },
    'aria-invalid': {
      description: 'Het `aria-invalid` HTML-attribuut. Gebruik `"true"` samen met `nl-text-area--invalid`.',
      control: 'select',
      options: [undefined, 'true', 'false'],
      table: {
        category: ATTRIBUTES,
        type: { summary: 'string' },
      },
    },
  },
  component: ({ className, styleDisabled, styleInvalid, styleReadOnly, ...props }) => {
    const classes = [
      className,
      styleInvalid && 'nl-text-area--invalid',
      styleDisabled && 'nl-text-area--disabled',
      styleReadOnly && 'nl-text-area--read-only',
    ]
      .filter(Boolean)
      .join(' ');

    return <TextArea {...props} className={classes || undefined} />;
  },
} satisfies Meta;

export default meta;
