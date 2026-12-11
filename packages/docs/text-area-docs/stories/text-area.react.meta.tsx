import type { Meta } from '@storybook/react-vite';
import { TextArea as TextAreaComponent } from '@nl-design-system-candidate/text-area-react/css';

const PROPS = 'Props';
const API = 'API';

const meta = {
  argTypes: {
    // @ts-expect-error: The restProps are indeed not part of the accepted props, but included here for documentation purpose
    restProps: {
      name: '{...restProps}',
      control: false,
      description:
        'Alle props en attributes die hier niet beschreven zijn worden direct op het HTML-element geplaatst. Dat betekent dat alle attributes van een HTML-element als prop geplaatst kunnen worden.',
      table: {
        category: PROPS,
        type: {
          summary: 'Examples',
          detail: 'id="name"\nname="name"\naria-describedby="name-description"',
        },
      },
    },
    invalid: {
      description:
        'Voegt de class `nl-text-area--invalid` toe en zet het `aria-invalid="true"` HTML-attribuut. Niet combineren met `disabled`.',
      control: 'boolean',
      table: {
        category: API,
        type: { summary: 'boolean' },
      },
    },
    disabled: {
      description: 'Voegt de class `nl-text-area--disabled` toe en zet het `disabled` HTML-attribuut.',
      control: 'boolean',
      table: {
        category: API,
        type: { summary: 'boolean' },
      },
    },
    readOnly: {
      description:
        'Voegt de class `nl-text-area--read-only` toe en zet het `readonly` HTML-attribuut. Niet combineren met `disabled`.',
      control: 'boolean',
      table: {
        category: API,
        type: { summary: 'boolean' },
      },
    },
    required: {
      description:
        'Zet het `aria-required` HTML-attribuut, zonder de validatie van de browser aan te zetten. Combineer met `htmlRequired` als je dat wel wilt.',
      control: 'boolean',
      table: {
        category: API,
        type: { summary: 'boolean' },
      },
    },
    htmlRequired: {
      description: 'Zet het `required` HTML-attribuut, zodat de browser de waarde controleert.',
      control: 'boolean',
      table: {
        category: API,
        type: { summary: 'boolean' },
      },
    },
    dir: {
      description:
        'Richting van de tekstinvoer. Standaard `auto`, zodat een waarde in een ander schrift goed getoond wordt.',
      control: 'select',
      options: ['auto', 'ltr', 'rtl'],
      table: {
        category: API,
        type: { summary: "'auto' | 'ltr' | 'rtl'" },
        defaultValue: { summary: 'auto' },
      },
    },
    'aria-invalid': {
      description:
        'Gebruik `invalid` tenzij de visuele styling en de toegankelijke invalid-state bewust los van elkaar beheerd moeten worden.',
      control: 'select',
      options: [undefined, 'true', 'false', 'grammar', 'spelling'],
      table: {
        category: PROPS,
        type: { summary: "boolean | 'true' | 'false' | 'grammar' | 'spelling'" },
      },
    },
    value: {
      description: 'De waarde van de Textarea.',
      control: 'text',
      table: {
        category: PROPS,
        type: { summary: 'string' },
      },
    },
    placeholder: {
      description: 'Een voorbeeld van de waarde. Gebruik geen placeholder als vervanging van een label of instructie.',
      control: 'text',
      table: {
        category: PROPS,
        type: { summary: 'string' },
      },
    },
  },
  component: TextAreaComponent,
} satisfies Meta<typeof TextAreaComponent>;

export default meta;
