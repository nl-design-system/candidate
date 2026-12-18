import type { Meta } from '@storybook/react-vite';
import { Note } from '@nl-design-system-candidate/note-react/css';
import { PURPOSES } from '@nl-design-system-candidate/note-react';

const CLASSES = 'classes';
const ATTRIBUTES = 'attributes';
const CHILDREN = 'children';

const meta = {
  argTypes: {
    nlNote: {
      name: 'nl-note',
      description: 'De basis class van de component. Gebruik deze op een `div` HTML-element.',
      control: false,
      type: { name: 'other', value: 'string', required: true },
      table: {
        category: CLASSES,
        type: { summary: undefined },
      },
    },
    purpose: {
      name: 'nl-note--{purpose}',
      description: 'Modifier class voor het doel van de Note. Gebruik precies één van deze classes.',
      control: 'select',
      options: PURPOSES,
      type: { name: 'other', value: 'string', required: true },
      table: {
        category: CLASSES,
        type: { summary: PURPOSES.map((item) => `nl-note--${item}`).join(' | ') },
      },
    },
    nlNoteIcon: {
      name: '.nl-note__icon',
      description: 'Optioneel child element van `nl-note` met daarin een icoon.',
      control: false,
      type: { name: 'other', value: 'string' },
      table: {
        category: CHILDREN,
        type: { summary: undefined },
      },
    },
    nlNoteContent: {
      name: '.nl-note__content',
      description: 'Child element van `nl-note` met daarin `nl-note__message`.',
      control: false,
      type: { name: 'other', value: 'string', required: true },
      table: {
        category: CHILDREN,
        type: { summary: undefined },
      },
    },
    nlNoteMessage: {
      name: '.nl-note__message',
      description: 'Child element van `nl-note__content` met daarin `nl-note__header` en `nl-note__body`.',
      control: false,
      type: { name: 'other', value: 'string', required: true },
      table: {
        category: CHILDREN,
        type: { summary: undefined },
      },
    },
    nlNoteHeader: {
      name: '.nl-note__header',
      description: 'Optioneel child element van `nl-note__message` met daarin de kop.',
      control: false,
      type: { name: 'other', value: 'string' },
      table: {
        category: CHILDREN,
        type: { summary: undefined },
      },
    },
    nlNoteHeading: {
      name: '.nl-note__heading',
      description: 'Class voor het heading-element (`h1` t/m `h6`) in `nl-note__header`.',
      control: false,
      type: { name: 'other', value: 'string' },
      table: {
        category: CHILDREN,
        type: { summary: undefined },
      },
    },
    children: {
      name: '.nl-note__body',
      description: 'Child element van `nl-note__message` met daarin het bericht van de Note.',
      control: 'text',
      type: { name: 'other', value: 'string', required: true },
      table: {
        category: CHILDREN,
        type: { summary: undefined },
      },
    },
    role: {
      control: false,
      description: '`role="note"` HTML-attribuut op `nl-note`.',
      table: {
        category: ATTRIBUTES,
        type: { summary: 'note' },
      },
    },
    header: { table: { disable: true } },
    heading: { table: { disable: true } },
    headingLevel: { table: { disable: true } },
    icon: { table: { disable: true } },
  },
  component: Note,
} satisfies Meta;

export default meta;
