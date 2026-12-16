import type { Meta } from '@storybook/react-vite';
import { Note as NoteComponent } from '@nl-design-system-candidate/note-react/css';
import { PURPOSES } from '@nl-design-system-candidate/note-react';

const PROPS = 'Props';
const API = 'API';

const meta = {
  argTypes: {
    restProps: {
      name: '{...restProps}',
      control: false,
      description:
        'Alle props en attributes die hier niet beschreven zijn worden direct op het root `div` HTML-element geplaatst. Dat betekent dat alle attributes van een HTML-element als prop geplaatst kunnen worden.',
      table: {
        category: PROPS,
        type: {
          summary: 'Examples',
          detail: 'id="my-element"\nlang="nl"\ndir="ltr"',
        },
      },
    },
    purpose: {
      control: 'select',
      description: 'Het doel van de Note. Bepaalt de kleuren. Standaard `info`.',
      options: PURPOSES,
      table: {
        category: PROPS,
        defaultValue: { summary: "'info'" },
        type: { summary: PURPOSES.map((item) => `'${item}'`).join(' | ') },
      },
    },
    heading: {
      control: 'text',
      description:
        'Inhoud van de kop van de Note, weergegeven als Heading component. Verplicht in combinatie met `headingLevel`.',
      table: {
        category: API,
        type: { summary: 'ReactNode' },
      },
    },
    headingLevel: {
      control: { type: 'number', min: 1, max: 6 },
      description:
        'Het niveau van de kop: `1` geeft een `h1`, `2` een `h2`, enzovoort. Verplicht in combinatie met `heading`. Waarden buiten 1 t/m 6 worden afgerond en begrensd.',
      table: {
        category: API,
        type: { summary: 'number' },
      },
    },
    header: {
      control: false,
      description:
        'Inhoud van de header-slot, na de `heading`. Gebruik dit voor een eigen kop of extra inhoud boven de body.',
      table: {
        category: API,
        type: { summary: 'ReactNode' },
      },
    },
    children: {
      control: false,
      description: 'Inhoud van de body-slot: het bericht van de Note.',
      table: {
        category: API,
        type: { summary: 'ReactNode' },
      },
    },
    icon: {
      control: false,
      description: 'Inhoud van de icon-slot, voor de inhoud van de Note. Bijvoorbeeld een Icon component.',
      table: {
        category: API,
        type: { summary: 'ReactNode' },
      },
    },
  },
  component: NoteComponent,
} satisfies Meta<typeof NoteComponent>;

export default meta;
