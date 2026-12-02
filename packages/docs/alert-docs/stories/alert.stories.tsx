import type { Meta, StoryObj } from '@storybook/react-vite';
import { Alert as AlertComponent } from '@nl-design-system-candidate/alert-react/css';
import { Icon } from '@nl-design-system-candidate/icon-react/css';
import { IconAlertCircle } from '@tabler/icons-react';

const _meta = { component: AlertComponent } satisfies Meta<typeof AlertComponent>;

type Story = StoryObj<typeof _meta>;

export const Alert: Story = {
  name: 'Alert',
  args: {
    children: "Het veld 'Naam' is een verplicht veld.",
    purpose: 'info',
    header: 'Er is een fout opgetreden',
    icon: (
      <Icon>
        <IconAlertCircle />
      </Icon>
    ),
    footer: 'Neem contact op met de helpdesk als dit probleem zich blijft voordoen.',
  },
  parameters: {
    docs: {
      description: {
        story: 'Een standaard Alert',
      },
    },
  },
};

export const AlertIconColumn: Story = {
  name: 'Alert met icoon-kolom',
  args: {
    children: "Het veld 'Naam' is een verplicht veld.",
    className: 'nl-alert--test-icon-column nl-alert--test-icon-column-error',
    purpose: 'error',
    heading: 'Er is een fout opgetreden',
    headingLevel: 2,
    icon: (
      <Icon>
        <IconAlertCircle />
      </Icon>
    ),
  },
  parameters: {
    docs: {
      description: {
        story:
          'Een Alert waarbij de Icon een eigen kolom heeft in de kleur van de purpose. Dezelfde CSS als de standaard Alert, alleen met andere design tokens.',
      },
    },
  },
};

export const AlertBorderInlineStart: Story = {
  name: 'Alert met dikke rand aan het begin',
  args: {
    children: "Het veld 'Naam' is een verplicht veld.",
    className: 'nl-alert--test-border-inline-start',
    purpose: 'info',
    header: 'Er is een fout opgetreden',
    icon: (
      <Icon>
        <IconAlertCircle />
      </Icon>
    ),
  },
  parameters: {
    docs: {
      description: {
        story:
          'Een Alert met een dikkere rand aan het begin van de regel, met de design token `--nl-alert-border-inline-start-width`.',
      },
    },
  },
};
