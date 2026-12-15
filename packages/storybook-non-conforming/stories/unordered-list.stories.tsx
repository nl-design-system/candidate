import { merge } from 'lodash-es';
import type { Meta, StoryObj } from '@storybook/react-vite';
import componentMarkdown from '../../docs/unordered-list-docs/docs/component.md?raw';
import {
  IconCheck as ExampleIconCheck,
  IconPointFilled as ExampleIconPointFilled,
  IconX as ExampleIconX,
} from '@tabler/icons-react';
import '../../components-css/icon-css/src/icon.scss';
import '../../components-css/paragraph-css/src/paragraph.scss';
import '../../components-css/unordered-list-css/src/unordered-list.scss';
import '../../storybook-shared/src/unordered-list-test.css';
import packageJSON from '../../components-react/unordered-list-react/package.json';
import {
  UnorderedList,
  UnorderedListItem,
  type UnorderedListProps,
} from '../../components-react/unordered-list-react/src/unordered-list';
import { Icon } from '../../components-react/icon-react/src/icon';
import { Paragraph } from '../../components-react/paragraph-react/src/paragraph';
import reactMeta from '../../docs/unordered-list-docs/stories/unordered-list.react.meta';
import { NonConformingDocsStory } from '@nl-design-system-candidate/storybook-shared/src/custom-docs';
import acceptanceCriteria from '../../docs/unordered-list-docs/docs/acceptance-criteria';
import commonAcceptanceCriteria from '@nl-design-system-candidate/storybook-shared/src/common-acceptance-criteria';
import {
  WCAG22_111_NON_TEXT_CONTENT,
  WCAG22_131_INFO_AND_RELATIONSHIPS,
  WCAG22_243_FOCUS_ORDER,
} from '@nl-design-system-candidate/storybook-shared/src/WcagTests';

const meta = {
  ...merge({
    ...reactMeta,

    args: {
      // Vul aan door developer
    },
    parameters: {
      acceptanceCriteriaList: [...acceptanceCriteria, ...commonAcceptanceCriteria],
      // TODO: When component is implemented, enable Chromatic
      chromatic: { disableSnapshot: true },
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
          url: 'https://nldesignsystem.nl/unordered-list',
        },
        {
          name: 'Open op GitHub',
          url: packageJSON.homepage,
        },
      ],
    },
  }),
  title: 'Componenten/Unordered List',
} satisfies Meta<typeof UnorderedList>;

export default meta;

type Story = StoryObj<UnorderedListProps>;

export const UnorderedListNoRole: Story = {
  name: 'Fout: Unordered List met `list-style-type: none` en zonder HTML-attribuut role="list"',
  globals: { lang: 'nl', dir: 'ltr' },
  render: () => (
    <UnorderedList style={{ listStyleType: 'none' }} role={undefined}>
      <UnorderedListItem>
        Kinderen jonger dan 12 jaar hebben toestemming nodig bij de aanvraag van een ID-kaart.
      </UnorderedListItem>
      <UnorderedListItem>
        Kinderen jonger dan 18 jaar hebben toestemming nodig bij de aanvraag van een paspoort.
      </UnorderedListItem>
      <UnorderedListItem>Uw kind komt zelf mee naar de afspraak voor het aanvragen en ophalen.</UnorderedListItem>
    </UnorderedList>
  ),
  parameters: {
    testResult: {
      fail: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        'ece8f667-c222-47ee-acb2-a1e85a19df90',
        '9eb6cc6b-d7a6-437f-90c4-25c0d45b5205',
      ],
    },
    docs: {
      description: {
        story: `Bezoekers zien een lijst, maar screenreadergebruikers krijgen niet te horen dat dit een ongeordende lijst is. De items lijken als een groep bij elkaar te horen, maar zonder de juiste semantiek is niet duidelijk dat het om een ongeordende lijst gaat.

Het probleem ontstaat omdat WebKit-browsers het HTML-element \`ul\` niet meer als lijst herkennen zodra de markers met CSS worden verborgen, bijvoorbeeld met \`list-style: none\` of een Custom Marker. Of dat gebeurt, hangt af van de CSS van de pagina en het thema. Voeg daarom altijd het HTML-attribuut \`role="list"\` toe, zodat de reeks als ongeordende lijst wordt herkend en correct wordt voorgelezen.

De React-component zet \`role="list"\` automatisch; deze fout ontstaat alleen bij HTML met de CSS classes.`,
      },
    },
  },
};

export const UnorderedListCustomMarkerNoRole: Story = {
  name: 'Fout: Unordered List met Custom Marker zonder HTML-attribuut role="list"',
  globals: { lang: 'nl', dir: 'ltr' },
  render: () => (
    <UnorderedList role={undefined}>
      <UnorderedListItem
        marker={
          <Icon>
            <ExampleIconPointFilled />
          </Icon>
        }
        markerLabel="Leesteken. "
      >
        Kinderen jonger dan 12 jaar hebben toestemming nodig bij de aanvraag van een ID-kaart.
      </UnorderedListItem>
      <UnorderedListItem
        marker={
          <Icon>
            <ExampleIconPointFilled />
          </Icon>
        }
        markerLabel="Leesteken. "
      >
        Kinderen jonger dan 18 jaar hebben toestemming nodig bij de aanvraag van een paspoort.
      </UnorderedListItem>
    </UnorderedList>
  ),
  parameters: {
    testResult: {
      fail: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        'ece8f667-c222-47ee-acb2-a1e85a19df90',
        '9eb6cc6b-d7a6-437f-90c4-25c0d45b5205',
      ],
    },
    docs: {
      description: {
        story: `Bezoekers zien een lijst, maar screenreadergebruikers krijgen niet te horen dat dit een ongeordende lijst is. De items lijken als een groep bij elkaar te horen, maar zonder de juiste semantiek is niet duidelijk dat het om een ongeordende lijst gaat.

De marker bevat toegankelijke tekst, maar dit is niet de oplossing voor het probleem voor screenreadergebruikers.

Het probleem ontstaat omdat het HTML-element \`ul\` niet als lijst wordt herkend in WebKit-browsers in combinatie met de CSS \`list-style: none\`. Voeg het HTML-attribuut \`role="list"\` toe, zodat de reeks als ongeordende lijst wordt herkend en correct wordt voorgelezen.

De React-component zet \`role="list"\` automatisch; deze fout ontstaat alleen bij HTML met de CSS classes.`,
      },
    },
  },
};

export const UnorderedListTabIndex: Story = {
  name: 'Fout: Unordered List met HTML-attribuut tabindex',
  globals: { lang: 'nl', dir: 'ltr' },
  render: (args) => (
    <UnorderedList {...args}>
      <UnorderedListItem>
        Kinderen jonger dan 12 jaar hebben toestemming nodig bij de aanvraag van een ID-kaart.
      </UnorderedListItem>
      <UnorderedListItem>
        Kinderen jonger dan 18 jaar hebben toestemming nodig bij de aanvraag van een paspoort.
      </UnorderedListItem>
      <UnorderedListItem>Uw kind komt zelf mee naar de afspraak voor het aanvragen en ophalen.</UnorderedListItem>
    </UnorderedList>
  ),
  args: { tabIndex: 0 },
  parameters: {
    testResult: {
      fail: [WCAG22_243_FOCUS_ORDER],
    },
    docs: {
      description: {
        story: `Bezoekers die met het toetsenbord navigeren komen onbedoeld in de focusvolgorde van een lijst terecht, terwijl een lijst niet interactief is. Dat voelt onlogisch en verwart de navigatie.

Het probleem ontstaat omdat een niet-interactief element via het HTML-attribuut \`tabindex\` focusbaar is gemaakt. Verwijder het HTML-attribuut \`tabindex\`, zodat de lijst niet extra in de keyboardnavigatie verschijnt en de focusvolgorde logisch blijft.`,
      },
    },
  },
};

export const UnorderedListEmojiNoAlt: Story = {
  name: 'Fout: Unordered List met Unicode emoji Custom Marker zonder toegankelijk alternatief',
  globals: { lang: 'nl', dir: 'ltr' },
  render: (args) => (
    <UnorderedList {...args}>
      <UnorderedListItem marker="👁️‍🗨️">
        Kinderen jonger dan 12 jaar hebben toestemming nodig bij de aanvraag van een ID-kaart.
      </UnorderedListItem>
      <UnorderedListItem marker="👁️‍🗨️">
        Kinderen jonger dan 18 jaar hebben toestemming nodig bij de aanvraag van een paspoort.
      </UnorderedListItem>
    </UnorderedList>
  ),
  parameters: {
    testResult: {
      fail: [WCAG22_111_NON_TEXT_CONTENT],
    },
    docs: {
      description: {
        story: `Bezoekers zien een emoji als marker, maar screenreadergebruikers krijgen geen duidelijke boodschap over wat die marker betekent. Hierdoor voelt de lijst minder logisch en kunnen de items moeilijker worden begrepen. Visueel is de marker duidelijk, maar de informatie over de marker is niet toegankelijk.

Het probleem ontstaat omdat de emoji als marker is gebruikt zonder toegankelijke tekst. Voeg een zichtbare of visueel verstopte alternatieve tekst toe of gebruik een standaard lijstmarker, zodat de boodschap voor iedereen duidelijk is.`,
      },
    },
  },
};

export const UnorderedListEmojiAltInCssContent: Story = {
  name: 'Fout: Unordered List met Unicode emoji Custom Marker via CSS-eigenschap content',
  globals: { lang: 'nl', dir: 'ltr' },
  render: (args) => (
    <UnorderedList {...args} className="nl-unordered-list--example-emoji-marker">
      <UnorderedListItem>
        Kinderen jonger dan 12 jaar hebben toestemming nodig bij de aanvraag van een ID-kaart.
      </UnorderedListItem>
      <UnorderedListItem>
        Kinderen jonger dan 18 jaar hebben toestemming nodig bij de aanvraag van een paspoort.
      </UnorderedListItem>
      <UnorderedListItem>Uw kind komt zelf mee naar de afspraak voor het aanvragen en ophalen.</UnorderedListItem>
    </UnorderedList>
  ),
  parameters: {
    testResult: {
      fail: [WCAG22_111_NON_TEXT_CONTENT],
    },
    docs: {
      description: {
        story: `Bezoekers zien een emoji als marker. Screenreaders lezen tekst uit de CSS-eigenschap \`content\` niet allemaal op dezelfde manier voor: de ene screenreader leest de naam van de emoji voor, zoals "oog in tekstballon", de andere slaat de marker over. De boodschap van de marker is daardoor niet voor iedereen betrouwbaar beschikbaar, en de tekst kan niet worden vertaald of gekopieerd.

Het probleem ontstaat omdat de marker via de CSS-eigenschap \`content\` is toegevoegd in plaats van als toegankelijke marker in de HTML. Gebruik een standaard lijstmarker, of stel een toegankelijke alternatieve tekst beschikbaar, zodat de boodschap voor iedereen duidelijk is.`,
      },
    },
  },
};

export const UnorderedListListStyleImage: Story = {
  name: 'Fout: Unordered List met Custom Marker via CSS-eigenschap list-style-image en pseudo-element marker',
  globals: { lang: 'nl', dir: 'ltr' },
  render: (args) => (
    <UnorderedList {...args} className="nl-unordered-list--example-image-marker">
      <UnorderedListItem>Minimaal 10 karakters lang.</UnorderedListItem>
      <UnorderedListItem>Minimaal één cijfer.</UnorderedListItem>
      <UnorderedListItem>Minimaal één speciaal karakter.</UnorderedListItem>
    </UnorderedList>
  ),
  parameters: {
    testResult: {
      fail: [WCAG22_111_NON_TEXT_CONTENT],
    },
    docs: {
      description: {
        story: `Bezoekers zien een afbeelding als marker, maar screenreadergebruikers krijgen geen duidelijke boodschap over wat die marker betekent. Een afbeelding uit de CSS-eigenschap \`list-style-image\` heeft geen alternatieve tekst. Hierdoor voelt de lijst minder logisch en kunnen de items moeilijker worden begrepen. Visueel is de marker duidelijk, maar de informatie over de marker is niet toegankelijk.

Het probleem ontstaat omdat de marker via de CSS-eigenschap \`list-style-image\` is toegevoegd in plaats van als toegankelijke marker in de HTML. Gebruik een standaard lijstmarker, of stel een toegankelijke alternatieve tekst beschikbaar, zodat de boodschap voor iedereen duidelijk is.`,
      },
    },
  },
};

export const UnorderedListCounterContent: Story = {
  name: 'Fout: Unordered List met Custom Marker via CSS-eigenschappen counter-reset en counter-increment in CSS-eigenschap content',
  globals: { lang: 'nl', dir: 'ltr' },
  render: (args) => (
    <UnorderedList {...args} className="nl-unordered-list--example-counter-marker">
      <UnorderedListItem>
        Kinderen jonger dan 12 jaar hebben toestemming nodig bij de aanvraag van een ID-kaart.
      </UnorderedListItem>
      <UnorderedListItem>
        Kinderen jonger dan 18 jaar hebben toestemming nodig bij de aanvraag van een paspoort.
      </UnorderedListItem>
      <UnorderedListItem>Uw kind komt zelf mee naar de afspraak voor het aanvragen en ophalen.</UnorderedListItem>
    </UnorderedList>
  ),
  parameters: {
    docs: {
      description: {
        story: `Bezoekers zien een tekst als marker, zoals "Let op:". Screenreaders lezen tekst uit de CSS-eigenschap \`content\` niet allemaal op dezelfde manier voor, dus niet alle screenreadergebruikers horen deze tekst. Ook kan de tekst niet worden vertaald of gekopieerd. Visueel is de marker duidelijk, maar de informatie over de marker is niet voor iedereen betrouwbaar toegankelijk.

Het probleem ontstaat omdat de tekst met de CSS-eigenschappen \`counter-reset\` en \`counter-increment\` via de CSS-eigenschap \`content\` is opgebouwd, in plaats van als toegankelijke tekst in de HTML. Gebruik een standaard lijstmarker, of stel een toegankelijke alternatieve tekst beschikbaar, zodat de boodschap voor iedereen duidelijk is.`,
      },
    },
  },
};

export const UnorderedListSVGNotAccessible: Story = {
  name: "Fout: Unordered List met SVG's als leestekens zonder toegankelijke implementatie",
  globals: { lang: 'nl', dir: 'ltr' },
  render: (args) => (
    <UnorderedList {...args}>
      <UnorderedListItem
        marker={
          <Icon>
            <ExampleIconCheck />
          </Icon>
        }
      >
        Minimaal 10 karakters lang.
      </UnorderedListItem>
      <UnorderedListItem
        marker={
          <Icon>
            <ExampleIconCheck />
          </Icon>
        }
      >
        Minimaal één cijfer.
      </UnorderedListItem>
      <UnorderedListItem
        marker={
          <Icon>
            <ExampleIconX />
          </Icon>
        }
      >
        Minimaal één speciaal karakter.
      </UnorderedListItem>
    </UnorderedList>
  ),
  parameters: {
    testResult: {
      fail: [WCAG22_111_NON_TEXT_CONTENT],
    },
    docs: {
      description: {
        story: `Bezoekers zien een afbeelding als marker, maar deze bevat geen alternatieve tekst en wordt daardoor niet voorgelezen voor screenreadergebruikers. Hierdoor voelt de lijst minder logisch en kunnen de items moeilijker worden begrepen. Visueel is de marker duidelijk, maar de informatie over de marker is niet toegankelijk.

Het probleem ontstaat omdat de afbeeldingen, in dit geval een SVG, niet toegankelijk zijn opgebouwd en geen passende alternatieve tekst krijgen. Maak een toegankelijke alternatieve tekst beschikbaar, zodat de boodschap voor iedereen duidelijk is.

Dit kan via een zichtbare tekst, een visueel verstopte tekst of het WAI-ARIA-attribuut \`aria-labelledby\`.`,
      },
    },
  },
};

export const UnorderedListInformativeIconBadAlt: Story = {
  name: 'Fout: Unordered List met Custom Marker met informatief icoon met ontoegankelijke tekst',
  globals: { lang: 'nl', dir: 'ltr' },
  render: (args) => (
    <UnorderedList {...args}>
      <UnorderedListItem
        marker={
          <Icon>
            <ExampleIconCheck />
          </Icon>
        }
        markerLabel="Check Icoon."
      >
        Minimaal 10 karakters lang.
      </UnorderedListItem>
      <UnorderedListItem
        marker={
          <Icon>
            <ExampleIconCheck />
          </Icon>
        }
        markerLabel="Check Icoon."
      >
        Minimaal één cijfer.
      </UnorderedListItem>
      <UnorderedListItem
        marker={
          <Icon>
            <ExampleIconX />
          </Icon>
        }
        markerLabel="Kruis Icoon."
      >
        Minimaal één speciaal karakter.
      </UnorderedListItem>
    </UnorderedList>
  ),
  parameters: {
    testResult: {
      fail: [WCAG22_111_NON_TEXT_CONTENT],
    },
    docs: {
      description: {
        story: `Bezoekers zien een informatief icoon als marker, maar screenreadergebruikers krijgen een ontoegankelijke boodschap over wat die marker betekent. Hierdoor voelt de lijst minder logisch en kunnen de items moeilijker worden begrepen. Visueel is de marker duidelijk, maar de informatie over de marker is niet toegankelijk.

Het probleem ontstaat omdat de alternatieve tekst van de marker de naam van de icoon bevat (bijvoorbeeld "Check Icoon."), in plaats van de boodschap van de icoon (bijvoorbeeld "Voltooid.").

Gebruik een standaard lijstmarker, of stel een toegankelijke alternatieve tekst in die de boodschap van de marker overbrengt, zodat de boodschap voor iedereen duidelijk is.`,
      },
    },
  },
};

export const UnorderedListParagraphBullets: Story = {
  name: 'Fout: Paragraph met bullet-teken in plaats van een Unordered List',
  globals: { lang: 'nl', dir: 'ltr' },
  render: () => (
    <>
      <Paragraph>• Boter.</Paragraph>
      <Paragraph>• Kaas.</Paragraph>
      <Paragraph>• Eieren.</Paragraph>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story: `Alinea's die beginnen met een "bullet point" teken.

Lijstitems moeten in een Unordered List gezet worden, niet in een normale alinea.`,
      },
    },
    testResult: {
      fail: [WCAG22_131_INFO_AND_RELATIONSHIPS],
    },
  },
};

const bullets = [
  '*',
  '-',
  '•',
  '∙',
  '⊙',
  '⊚',
  '⊛',
  '◉',
  '○',
  '◌',
  '◍',
  '◎',
  '●',
  '◘',
  '◦',
  '。',
  '☉',
  '⦾',
  '⦿',
  '⁃',
  '⁌',
  '⁍',
  '◆',
  '◇',
  '◈',
  '★',
  '☆',
  '❖',
  '⋄',
  '❥',
  '❧',
  '☙',
  '✤',
  '✱',
  '✲',
  '✦',
  '✧',
];

export const UnorderedListAllTheBullets: Story = {
  name: 'Fout: Paragraph met verschillende bullet-tekens in plaats van een Unordered List',
  globals: { lang: 'nl', dir: 'ltr' },
  render: () => (
    <>
      {bullets.map((bullet, index) => (
        <Paragraph key={bullet}>
          {bullet} Item {index + 1}
        </Paragraph>
      ))}
    </>
  ),
  parameters: {
    docs: {
      description: {
        story: `Alinea's die beginnen met een getypt bullet-teken, zodat ze op een Unordered List lijken. Dit voorbeeld toont veel tekens die hiervoor gebruikt worden.

Visueel lijkt het een lijst, maar screenreadergebruikers horen niet dat het een lijst is, en niet hoeveel items er zijn. Gebruik een Unordered List.`,
      },
    },
  },
};
