import type { Meta, StoryObj } from '@storybook/react-vite';
import { Note as NoteComponent } from '@nl-design-system-candidate/note-react/css';
import { Icon } from '@nl-design-system-candidate/icon-react/css';
import { IconAlertCircle, IconInfoCircle } from '@tabler/icons-react';

const _meta = { component: NoteComponent } satisfies Meta<typeof NoteComponent>;

type Story = StoryObj<typeof _meta>;

export const Note: Story = {
  name: 'Note',
  args: {
    children: 'Het stadskantoor is op maandag gesloten.',
    purpose: 'info',
    header: 'Openingstijden',
    icon: (
      <Icon>
        <IconInfoCircle />
      </Icon>
    ),
  },
  parameters: {
    docs: {
      description: {
        story: 'Een standaard Note',
      },
    },
  },
};

export const NoteIconColumn: Story = {
  name: 'Note met icoon-kolom',
  args: {
    children: 'De aanvraagperiode voor deze subsidie is gesloten.',
    className: 'nl-note--test-icon-column nl-note--test-icon-column-error',
    purpose: 'error',
    heading: 'Aanvragen is niet meer mogelijk',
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
          'Een Note waarbij de Icon een eigen kolom heeft in de kleur van de purpose. Dezelfde CSS als de standaard Note, alleen met andere design tokens.',
      },
    },
  },
};

export const NoteBorderInlineStart: Story = {
  name: 'Note met dikke rand aan het begin',
  args: {
    children: 'Het stadskantoor is op maandag gesloten.',
    className: 'nl-note--test-border-inline-start',
    purpose: 'info',
    header: 'Openingstijden',
    icon: (
      <Icon>
        <IconInfoCircle />
      </Icon>
    ),
  },
  parameters: {
    docs: {
      description: {
        story:
          'Een Note met een dikkere rand aan het begin van de regel, met de design token `--nl-note-border-inline-start-width`.',
      },
    },
  },
};
