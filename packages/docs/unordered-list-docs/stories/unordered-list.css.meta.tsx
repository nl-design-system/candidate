import type { Meta } from '@storybook/react-vite';
import { UnorderedList } from '@nl-design-system-candidate/unordered-list-react/css';

const CLASSES = 'classes';
const CHILDREN = 'children';

const meta = {
  argTypes: {
    nlUnorderedList: {
      name: 'nl-unordered-list',
      description: 'De basis class van de component, op het HTML-element `ul`.',
      control: false,
      type: { name: 'other', value: 'string', required: true },
      table: {
        category: CLASSES,
        type: { summary: undefined },
      },
    },
    nlUnorderedListItem: {
      name: 'nl-unordered-list__item',
      description: 'De class voor elk item, op het HTML-element `li`.',
      control: false,
      type: { name: 'other', value: 'string', required: true },
      table: {
        category: CLASSES,
        type: { summary: undefined },
      },
    },
    nlUnorderedListMarker: {
      name: 'nl-unordered-list__marker',
      description:
        'De class voor de marker van het item, op een HTML-element `span` als direct child van het item. Het item verbergt dan het standaard leesteken.',
      control: false,
      table: {
        category: CLASSES,
        type: { summary: undefined },
      },
    },
    nlUnorderedListMarkerContent: {
      name: 'nl-unordered-list__marker-content',
      description:
        'De class voor de marker content, op een HTML-element `span` als direct child van de marker. Wanneer de marker geen label bevat, wordt de content verborgen voor hulpsoftware met het HTML-attribuut `aria-hidden="true"`.',
      control: false,
      table: {
        category: CLASSES,
        type: { summary: undefined },
      },
    },
    nlUnorderedListMarkerLabel: {
      name: 'nl-unordered-list__marker-label',
      description:
        'De class voor de marker label met visueel verborgen tekst, op een HTML-element `span` als direct child van de marker.',
      control: false,
      table: {
        category: CLASSES,
        type: { summary: undefined },
      },
    },
    children: {
      name: 'content',
      description: 'Eén of meer HTML-elementen `li` met de class `nl-unordered-list__item`.',
      control: false,
      table: {
        category: CHILDREN,
        type: { summary: undefined },
      },
    },
  },
  component: (props) => <UnorderedList {...props} />,
} satisfies Meta;

export default meta;
