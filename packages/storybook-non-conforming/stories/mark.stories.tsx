import { Paragraph } from '@nl-design-system-candidate/paragraph-react/css';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import componentMarkdown from '../../docs/mark-docs/docs/component.md?raw';
import '../../components-css/mark-css/src/mark.scss';
import packageJSON from '../../components-react/mark-react/package.json';
import { Mark } from '../../components-react/mark-react/src/mark';
import { NonConformingDocsStory } from '@nl-design-system-candidate/storybook-shared/src/custom-docs';
import {
  WCAG22_131_INFO_AND_RELATIONSHIPS,
  WCAG22_1411_NON_TEXT_CONTRAST,
} from '@nl-design-system-candidate/storybook-shared/src/WcagTests';
import commonAcceptanceCriteriaData from '@nl-design-system-candidate/storybook-shared/src/common-acceptance-criteria';

const meta = {
  argTypes: {
    children: { table: { category: 'API' }, type: 'string' },
  },
  component: Mark,
  parameters: {
    acceptanceCriteriaList: [...commonAcceptanceCriteriaData],
    docs: {
      components: {
        DocsStory: NonConformingDocsStory,
      },
      description: {
        component: componentMarkdown,
      },
      source: {
        type: 'dynamic',
      },
    },
    externalLinks: [
      {
        name: 'Open op NL Design System',
        url: 'https://nldesignsystem.nl/mark',
      },
      {
        name: 'Open op GitHub',
        url: packageJSON.homepage,
      },
    ],
  },
  title: 'Componenten/Mark',
} satisfies Meta<typeof Mark>;

export default meta;

type Story = StoryObj<typeof meta>;

export const MarkSpan: Story = {
  name: 'Fout: Mark met een span element',
  args: {
    children: 'gemarkeerde tekst',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Een Mark moet gerendered zijn met een `mark` HTML-element. Wanneer de Mark per ongeluk met een ander component wordt gerendered, zoals een `span`, dan moet de werking hetzelfde zijn.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-11-27',
      fail: [WCAG22_131_INFO_AND_RELATIONSHIPS],
    },
  },
  render({ children }) {
    return (
      <Paragraph>
        In deze paragraaf staat een stukje <span className="nl-mark">{children}</span>.
      </Paragraph>
    );
  },
};

export const MarkLowContrast: Story = {
  name: 'Fout: Mark met laag contrast',
  args: {
    children: 'gemarkeerde tekst',
  },
  parameters: {
    docs: {
      description: {
        story: `Een Mark moet visueel onderscheidbaar zijn ten opzichte van de achtergrond. Als het contrast tussen de Mark en de achtergrond minder is, dan voldoet de implementatie niet.

In dit voorbeeld is het contrast tussen de achtergrondkleur \`white\` en de voorgrondkleur \`yellow\` slechts 1,07 ÷ 1, terwijl het minstens 3 ÷ 1 moet zijn.`,
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-11-27',
      fail: [WCAG22_1411_NON_TEXT_CONTRAST],
    },
  },
  render({ children }) {
    return (
      <div
        style={
          {
            '--nl-mark-background-color': 'yellow',
            '--nl-mark-color': 'black',
            backgroundColor: 'white',
            color: 'black',
          } as CSSProperties
        }
      >
        <Paragraph>
          In deze koptekst staat een stukje <Mark>{children}</Mark>.
        </Paragraph>
      </div>
    );
  },
};
