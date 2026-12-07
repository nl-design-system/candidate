import type { Meta } from '@storybook/react-vite';
import { Alert as AlertComponent } from '@nl-design-system-candidate/alert-react/css';
import { PURPOSES, ROLES } from '@nl-design-system-candidate/alert-react';

const PROPS = 'Props';
const API = 'API';

const meta = {
  argTypes: {
    restProps: {
      name: '{...restProps}',
      control: false,
      description:
        'Alle props en attributes die hier niet beschreven zijn worden direct op het root `div` HTML-element geplaatst. Dat betekent dat alle attributes van een HTML-element als prop geplaatst kunnen worden. Met `tabIndex={-1}` kan de Alert via code de focus krijgen; de Alert krijgt dan geen `role`.',
      table: {
        category: PROPS,
        type: {
          summary: 'Examples',
          detail: 'id="my-element"\nlang="nl"\ndir="ltr"\ntabIndex={-1}',
        },
      },
    },
    purpose: {
      control: 'select',
      description:
        'Het doel van de Alert. Bepaalt de kleuren en de standaard `role`: `status` voor `info` en `success`, `alert` voor `error` en `warning`.',
      options: PURPOSES,
      type: { name: 'other', value: 'string', required: true },
      table: {
        category: PROPS,
        type: { summary: PURPOSES.map((item) => `'${item}'`).join(' | ') },
      },
    },
    contentRole: {
      control: 'select',
      description:
        'Overschrijft de `role` die bij de `purpose` hoort. Wordt geplaatst op het message-element, niet op het root-element. Wordt genegeerd wanneer `tabIndex` is opgegeven.',
      options: [undefined, ...ROLES],
      table: {
        category: PROPS,
        type: { summary: ROLES.map((item) => `'${item}'`).join(' | ') },
      },
    },
    heading: {
      control: 'text',
      description:
        'Inhoud van de kop van de Alert, weergegeven als Heading component. Verplicht in combinatie met `headingLevel`.',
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
      description: 'Inhoud van de body-slot: het bericht van de Alert.',
      table: {
        category: API,
        type: { summary: 'ReactNode' },
      },
    },
    footer: {
      control: false,
      description: 'Inhoud van de footer-slot, bijvoorbeeld een Button of Link.',
      table: {
        category: API,
        type: { summary: 'ReactNode' },
      },
    },
    icon: {
      control: false,
      description: 'Inhoud van de icon-slot, voor de inhoud van de Alert. Bijvoorbeeld een Icon component.',
      table: {
        category: API,
        type: { summary: 'ReactNode' },
      },
    },
  },
  component: AlertComponent,
} satisfies Meta<typeof AlertComponent>;

export default meta;
