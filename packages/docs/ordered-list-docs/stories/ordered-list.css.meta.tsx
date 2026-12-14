import type { Meta } from '@storybook/react-vite';
import { OrderedList } from '@nl-design-system-candidate/ordered-list-react/css';

const CLASSES = 'classes';
const CHILDREN = 'children';

const meta = {
  argTypes: {
    nlOrderedList: {
      name: 'nl-ordered-list',
      description: 'De basis class van de component, op het HTML-element `ol`.',
      control: false,
      type: { name: 'other', value: 'string', required: true },
      table: {
        category: CLASSES,
        type: { summary: undefined },
      },
    },
    nlOrderedListItem: {
      name: 'nl-ordered-list__item',
      description: 'De class voor elk item, op het HTML-element `li`.',
      control: false,
      type: { name: 'other', value: 'string', required: true },
      table: {
        category: CLASSES,
        type: { summary: undefined },
      },
    },
    nlOrderedListMarker: {
      name: 'nl-ordered-list__marker',
      description:
        'De class voor de marker van het item, op een HTML-element `span` als direct child van het item. Het item verbergt dan de standaard nummering.',
      control: false,
      table: {
        category: CLASSES,
        type: { summary: undefined },
      },
    },
    nlOrderedListMarkerContent: {
      name: 'nl-ordered-list__marker-content',
      description:
        'De class voor de marker content, op een HTML-element `span` als direct child van de marker. Wanneer de marker geen label bevat, wordt de content verborgen voor hulpsoftware met het HTML-attribuut `aria-hidden="true"`.',
      control: false,
      table: {
        category: CLASSES,
        type: { summary: undefined },
      },
    },
    nlOrderedListMarkerLabel: {
      name: 'nl-ordered-list__marker-label',
      description:
        'De class voor de marker label met visueel verborgen tekst, op een HTML-element `span` als direct child van de marker. Verplicht wanneer de inhoud van de marker content niet de toegankelijke naam verzorgt.',
      control: false,
      table: {
        category: CLASSES,
        type: { summary: undefined },
      },
    },
    children: {
      name: 'content',
      description: 'Eén of meer HTML-elementen `li` met de class `nl-ordered-list__item`.',
      control: false,
      table: {
        category: CHILDREN,
        type: { summary: undefined },
      },
    },
  },
  component: (props) => <OrderedList {...props} />,
} satisfies Meta;

export default meta;
