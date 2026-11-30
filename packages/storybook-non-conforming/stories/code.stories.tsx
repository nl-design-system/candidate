import { Paragraph } from '@nl-design-system-candidate/paragraph-react/css';
import { ExampleBodyTextDecorator } from '@nl-design-system-candidate/storybook-shared/src/ExampleBodyTextDecorator';
import type { Meta, StoryObj } from '@storybook/react-vite';
import '../../components-css/code-css/src/code.scss';
import packageJSON from '../../components-react/code-react/package.json';
import { Code } from '../../components-react/code-react/src/code';
import componentMarkdown from '../../docs/code-docs/docs/component.md?raw';
import { NonConformingDocsStory } from '@nl-design-system-candidate/storybook-shared/src/custom-docs';

const meta = {
  argTypes: {
    children: { control: 'text', table: { category: 'API' } },
  },
  component: Code,
  decorators: [ExampleBodyTextDecorator],
  parameters: {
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
        url: 'https://nldesignsystem.nl/code',
      },
      {
        name: 'Open op GitHub',
        url: packageJSON.homepage,
      },
    ],
  },
  title: 'Componenten/Code',
} satisfies Meta<typeof Code>;

export default meta;

type Story = StoryObj<typeof meta>;

export const NewlineCharacters: Story = {
  name: 'Fout: Code met "newline characters"',
  decorators: ExampleBodyTextDecorator,
  globals: {
    dir: 'ltr',
    lang: 'nl',
  },
  parameters: {
    docs: {
      description: {
        story: `Een fragment Code in een Paragraph waar "newline characters" worden weergegeven, door regels code op een eigen regel te tonen. In tegenstelling tot newline characters die in een Paragraph worden genegeerd, worden new line characters in Code wel weergegeven.

Dit voorbeeld voldoet niet aan NL Design System acceptatiecriteria, omdat voor code met meerdere regels Code Block gebruikt moet worden in plaats van Code.`,
      },
    },
    status: { type: [] },
    testResult: {
      fail: [
        'TODO: Acceptatiecriterium toe over "Gebruik alternatieven voor Code wanneer die van toepassing zijn", met een verwijzing naar "Code Block"',
      ],
    },
  },
  render: () => (
    <Paragraph>
      Je kunt een comment plaatsen op een eigen regel om uit te leggen dat de fout genegeerd moet worden:{' '}
      <Code>{'catch (error) {\n  // Een parse-fout kan in deze situatie genegeerd worden\n}'}</Code> Op deze manier is
      later duidelijk dat er opzettelijk geen code in het <Code>catch</Code>-block staat, en dat het niet per ongeluk is
      vergeten.
    </Paragraph>
  ),
};
