import type { Meta, StoryObj } from '@storybook/react-vite';
import componentMarkdown from '../../docs/ordered-list-docs/docs/component.md?raw';
import {
  IconCircleNumber1Filled as ExampleIconStep1,
  IconCircleNumber2Filled as ExampleIconStep2,
  IconCircleNumber3Filled as ExampleIconStep3,
} from '@tabler/icons-react';
import '../../components-css/icon-css/src/icon.scss';
import '../../components-css/ordered-list-css/src/ordered-list.scss';
import '../../components-css/paragraph-css/src/paragraph.scss';
import '../../storybook-shared/src/ordered-list-test.css';
import packageJSON from '../../components-react/ordered-list-react/package.json';
import { NonConformingDocsStory } from '@nl-design-system-candidate/storybook-shared/src/custom-docs';
import {
  WCAG22_111_NON_TEXT_CONTENT,
  WCAG22_131_INFO_AND_RELATIONSHIPS,
  WCAG22_243_FOCUS_ORDER,
} from '@nl-design-system-candidate/storybook-shared/src/WcagTests';
import {
  OrderedList,
  OrderedListItem,
  type OrderedListProps,
} from '../../components-react/ordered-list-react/src/ordered-list';
import { Icon } from '../../components-react/icon-react/src/icon';
import { Paragraph } from '../../components-react/paragraph-react/src/paragraph';
import acceptanceCriteria from '../../docs/button-docs/stories/acceptance-criteria';
import commonAcceptanceCriteria from '@nl-design-system-candidate/storybook-shared/src/common-acceptance-criteria';

const meta = {
  argTypes: {
    // Vul aan door developer
  },
  component: OrderedList,
  parameters: {
    acceptanceCriteriaList: [...acceptanceCriteria, ...commonAcceptanceCriteria],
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
        url: 'https://nldesignsystem.nl/ordered-list',
      },
      {
        name: 'Open op GitHub',
        url: packageJSON.homepage,
      },
    ],
  },
  title: 'Componenten/Ordered List',
} satisfies Meta<typeof OrderedList>;

export default meta;

type Story = StoryObj<OrderedListProps>;

export const OrderedListNoRole: Story = {
  globals: { lang: 'nl', dir: 'ltr' },
  name: 'Fout: Ordered List met `list-style-type: none` en zonder HTML-attribuut role="list"',
  render: () => (
    <ol className="nl-ordered-list" style={{ listStyleType: 'none' }}>
      <li className="nl-ordered-list__item">Als eerste: een paspoortfoto, niet ouder dan 6 maanden.</li>
      <li className="nl-ordered-list__item">Daarna: je oude paspoort.</li>
      <li className="nl-ordered-list__item">Ten slotte: je afspraakbevestiging.</li>
    </ol>
  ),
  parameters: {
    docs: {
      description: {
        story: `Bezoekers zien een genummerde lijst, maar niet alle screenreadergebruikers krijgen betrouwbaar te horen dat dit een lijst is. Zonder de juiste semantiek is de volgorde van de items onduidelijk. Als de lijst veel items bevat, dan is het ook onhandig dat je niet in één keer alle items kan overslaan en naar het begin of eind kan gaan.

Het probleem ontstaat omdat WebKit-browsers het HTML-element \`ol\` niet meer als lijst herkennen zodra de nummering met CSS wordt verborgen, bijvoorbeeld met \`list-style: none\` of een Custom Marker. Of dat gebeurt, hangt af van de CSS van de pagina en het thema. Voeg daarom altijd het HTML-attribuut \`role="list"\` toe, zodat de reeks als geordende lijst wordt herkend en correct wordt voorgelezen.`,
      },
    },
    testResult: {
      fail: [WCAG22_131_INFO_AND_RELATIONSHIPS, 'ece8f667-c222-47ee-acb2-a1e85a19df90'],
    },
    transcripts: [
      {
        title: 'Safari 27.2, VoiceOver, macOS 26.7.3, English',
        date: '2026-12-03',
        note: "De lijst wordt niet aangekondigd als lijst. De gebruikerservaring is hetzelfde als drie Paragraph componenten, ofwel: drie gewone alinea's.",
        log: [
          {
            lang: 'nl',
            message: 'Als eerste: een paspoortfoto, niet ouder dan 6 maanden.',
          },
          {
            lang: 'nl',
            message: 'Daarna: je oude paspoort.',
          },
          {
            lang: 'nl',
            message: 'Ten slotte: je afspraakbevestiging.',
          },
        ],
      },
      {
        title: 'Chrome 159, VoiceOver, macOS 26.7.3, English',
        date: '2026-12-03',
        note: 'De lijst wordt in Chrome wel gewoon aangekondigd als lijst.',
        log: [
          {
            lang: 'en',
            message: 'list, 3 items',
          },
          {
            lang: 'nl',
            message: 'Als eerste: een paspoortfoto, niet ouder dan 6 maanden.',
          },
          {
            lang: 'en',
            message: '1 of 3',
          },
          {
            lang: 'nl',
            message: 'Daarna: je oude paspoort.',
          },
          {
            lang: 'en',
            message: '2 of 3',
          },
          {
            lang: 'nl',
            message: 'Ten slotte: je afspraakbevestiging.',
          },
          {
            lang: 'en',
            message: '3 of 3',
          },
          {
            lang: 'en',
            message: 'end of list',
          },
        ],
      },
    ],
  },
};

export const OrderedListCustomMarkerNoRole: Story = {
  globals: { lang: 'nl', dir: 'ltr' },
  name: 'Fout: Ordered List met Custom Marker zonder HTML-attribuut role="list"',
  render: () => (
    <ol className="nl-ordered-list">
      <li className="nl-ordered-list__item">
        <span className="nl-ordered-list__marker">
          <span aria-hidden="true">
            <Icon>
              <ExampleIconStep1 />
            </Icon>
          </span>
          <span className="nl-ordered-list__marker-label">Stap 1.&nbsp;</span>
        </span>
        Verzamel documenten.
      </li>
      <li className="nl-ordered-list__item">
        <span className="nl-ordered-list__marker">
          <span aria-hidden="true">
            <Icon>
              <ExampleIconStep2 />
            </Icon>
          </span>
          <span className="nl-ordered-list__marker-label">Stap 2.&nbsp;</span>
        </span>
        Maak een afspraak.
      </li>
    </ol>
  ),
  parameters: {
    docs: {
      description: {
        story: `Bezoekers zien een lijst, maar screenreadergebruikers krijgen niet te horen dat dit een geordende lijst is. De items lijken op elkaar te volgen, maar zonder de juiste semantiek is de volgorde onduidelijk.

De marker bevat toegankelijke tekst, maar dit is niet de oplossing voor het probleem voor screenreadergebruikers.

Het probleem ontstaat omdat het HTML-element \`ol\` niet als lijst wordt herkend in WebKit-browsers in combinatie met de CSS \`list-style: none\`. Voeg het HTML-attribuut \`role="list"\` toe, zodat de reeks als geordende lijst wordt herkend en correct wordt voorgelezen.

De React-component zet \`role="list"\` automatisch; deze fout ontstaat alleen bij HTML met de CSS classes.`,
      },
    },
    testResult: {
      fail: [WCAG22_131_INFO_AND_RELATIONSHIPS, 'ece8f667-c222-47ee-acb2-a1e85a19df90'],
      pass: ['e7c1c1b8-f6b2-41bb-83ce-998a54d78963'],
    },
    transcripts: [
      {
        title: 'Safari 27.2, VoiceOver, macOS 26.7.3, English',
        date: '2026-12-03',
        note: "De lijst wordt niet aangekondigd als lijst. De gebruikerservaring is hetzelfde als twee Paragraph componenten, ofwel: twee gewone alinea's.",
        log: [
          {
            lang: 'nl',
            message: 'Stap 1. Verzamel documenten.',
          },
          {
            lang: 'nl',
            message: 'Stap 2. Maak een afspraak.',
          },
        ],
      },
      {
        title: 'Chrome 159, VoiceOver, macOS 26.7.3, English',
        date: '2026-12-03',
        note: 'De lijst wordt in Chrome wel gewoon aangekondigd als lijst.',
        log: [
          {
            lang: 'en',
            message: 'list, 2 items',
          },
          {
            lang: 'nl',
            message: 'Stap 1. Verzamel documenten.',
          },
          {
            lang: 'en',
            message: '1 of 2',
          },
          {
            lang: 'nl',
            message: 'Stap 2. Maak een afspraak.',
          },
          {
            lang: 'en',
            message: '2 of 2',
          },
          {
            lang: 'en',
            message: 'end of list',
          },
        ],
      },
    ],
  },
};

export const OrderedListTabIndex: Story = {
  globals: { lang: 'nl', dir: 'ltr' },
  name: 'Fout: Ordered List met HTML-attribuut tabindex',
  render: (args) => (
    <OrderedList {...args} tabIndex={0}>
      <OrderedListItem>Paspoortfoto, niet ouder dan 6 maanden.</OrderedListItem>
      <OrderedListItem>Je oude paspoort.</OrderedListItem>
      <OrderedListItem>Je afspraakbevestiging.</OrderedListItem>
    </OrderedList>
  ),
  parameters: {
    docs: {
      description: {
        story: `Bezoekers die met het toetsenbord navigeren komen onbedoeld in de focusvolgorde van een lijst terecht, terwijl een lijst niet interactief is. Dat voelt onlogisch en verwart de navigatie.

Het probleem ontstaat omdat een niet-interactief element via het HTML-attribuut \`tabindex\` focusbaar is gemaakt. Verwijder het HTML-attribuut \`tabindex\`, zodat de lijst niet extra in de keyboardnavigatie verschijnt en de focusvolgorde logisch blijft.`,
      },
    },
    testResult: {
      fail: [WCAG22_243_FOCUS_ORDER, '9de777b2-8bb2-4d1d-b6f7-6547ec797a4c'],
    },
  },
};

export const OrderedListAriaPosSetSize: Story = {
  globals: { lang: 'nl', dir: 'ltr' },
  name: 'Fout: Ordered List met HTML-attributen aria-posinset en aria-setsize',
  render: (args) => (
    <OrderedList {...args}>
      <OrderedListItem aria-posinset={2} aria-setsize={5}>
        Paspoortfoto, niet ouder dan 6 maanden.
      </OrderedListItem>
      <OrderedListItem aria-posinset={4} aria-setsize={5}>
        Je oude paspoort.
      </OrderedListItem>
    </OrderedList>
  ),
  parameters: {
    docs: {
      description: {
        story: `Bezoekers zien een lijst met twee genummerde items, maar screenreadergebruikers horen dat de lijst uit vijf items bestaat. De nummers 1 en 2 worden wel goed voorgelezen. De extra WAI-ARIA-attributen overschrijven de informatie die de browser al uit de HTML-lijststructuur haalt.

Het probleem ontstaat doordat de WAI-ARIA-attributen \`aria-posinset\` en \`aria-setsize\` op de items worden gebruikt in plaats van de semantiek van de HTML-lijststructuur. Maak geen gebruik van deze WAI-ARIA-attributen, zodat de positie en het aantal items correct worden voorgelezen.`,
      },
    },
    testResult: {
      fail: [WCAG22_131_INFO_AND_RELATIONSHIPS],
    },
    transcripts: [
      {
        title: 'Chrome 159, VoiceOver, macOS 26.7.3, English',
        date: '2026-12-03',
        log: [
          {
            lang: 'en',
            message: 'list, 5 items',
          },
          {
            lang: 'nl',
            message: '1. Paspoortfoto, niet ouder dan 6 maanden.',
          },
          {
            lang: 'en',
            message: '2 of 5',
          },
          {
            lang: 'nl',
            message: '2. Je oude paspoort.',
          },
          {
            lang: 'en',
            message: '4 of 5',
          },
          {
            lang: 'en',
            message: 'end of list',
          },
        ],
      },
    ],
  },
};

export const OrderedListEmojiNoAlt: Story = {
  globals: { lang: 'nl', dir: 'ltr' },
  name: 'Fout: Ordered List met Unicode emoji Custom Marker zonder toegankelijk alternatief',
  render: (args) => (
    <OrderedList {...args}>
      {/* @ts-expect-error Fout met opzet: Custom Marker zonder markerLabel */}
      <OrderedListItem marker="1️⃣">Verzamel documenten.</OrderedListItem>
      {/* @ts-expect-error Fout met opzet: Custom Marker zonder markerLabel */}
      <OrderedListItem marker="2️⃣">Plan een afspraak.</OrderedListItem>
    </OrderedList>
  ),
  parameters: {
    docs: {
      description: {
        story: `Bezoekers zien een emoji als marker, maar screenreadergebruikers krijgen geen duidelijke boodschap over wat die marker betekent. Hierdoor voelt de lijst minder logisch en kunnen de stappen moeilijker worden begrepen. Visueel is de marker duidelijk, maar de informatie over de marker is niet toegankelijk.

Het probleem ontstaat omdat de emoji als marker is gebruikt zonder toegankelijke tekst. Voeg een zichtbare of visueel verstopte alternatieve tekst toe of gebruik een standaard lijstmarker, zodat de boodschap voor iedereen duidelijk is.`,
      },
    },
    testResult: {
      fail: [WCAG22_111_NON_TEXT_CONTENT],
    },
    transcripts: [
      {
        title: 'Chrome 159, VoiceOver, macOS 26.7.3, English',
        date: '2026-12-03',
        note: '"Nummertoets 1" is niet duidelijk.',
        log: [
          {
            lang: 'en',
            message: 'list, 2 items',
          },
          {
            lang: 'nl',
            message: 'Nummertoets 1 Verzamel documenten.',
          },
          {
            lang: 'en',
            message: '1 of 2',
          },
          {
            lang: 'nl',
            message: 'Nummertoets 2 Plan een afspraak.',
          },
          {
            lang: 'en',
            message: '1 of 2',
          },
          {
            lang: 'en',
            message: 'end of list',
          },
        ],
      },
    ],
  },
};

export const OrderedListEmojiAltInCssContent: Story = {
  globals: { lang: 'nl', dir: 'ltr' },
  name: 'Fout: Ordered List met Unicode emoji Custom Marker via CSS-eigenschap content',
  render: (args) => (
    <OrderedList {...args} className="nl-ordered-list--example-emoji-marker">
      <OrderedListItem>Verzamel documenten.</OrderedListItem>
      <OrderedListItem>Plan een afspraak.</OrderedListItem>
    </OrderedList>
  ),
  parameters: {
    docs: {
      description: {
        story: `Bezoekers zien een emoji als marker. Screenreaders lezen tekst uit de CSS-eigenschap \`content\` niet allemaal op dezelfde manier voor: de ene screenreader leest de naam van de emoji voor, zoals "toets 1", de andere slaat de marker over. De boodschap van de marker is daardoor niet voor iedereen betrouwbaar beschikbaar, en de tekst kan niet worden vertaald of gekopieerd.

Het probleem ontstaat omdat de marker via de CSS-eigenschap \`content\` is toegevoegd in plaats van als toegankelijke marker in de HTML. Gebruik een standaard lijstmarker, of stel een toegankelijke alternatieve tekst beschikbaar, zodat de boodschap voor iedereen duidelijk is.

| Combinatie         | ::before Unicode in content-property | ::before Unicode met alternatieve tekst in content-property | ::marker zonder alternatieve tekst | Counter-methode           |
| ------------------ | ---------------- | --------------------------------------- | ---------------------------------- | ------------------------ |
| NVDA - Chrome      | Ondersteund      | Niet ondersteund                        | Ondersteund                        | Gedeeltelijk ondersteund |
| NVDA - Firefox     | Ondersteund      | Ondersteund                             | Ondersteund                        | Ondersteund              |
| Jaws - Chrome      | Niet ondersteund | Ondersteund                             | Ondersteund                        | Ondersteund              |
| Jaws - Firefox     | Niet ondersteund | Ondersteund                             | Ondersteund                        | Ondersteund              |
| TalkBack - Firefox | Niet ondersteund | Ondersteund                             | Ondersteund                        | Gedeeltelijk ondersteund |
| TalkBack - Chrome  | Niet ondersteund | Niet ondersteund                        | Niet ondersteund - mogelijke bug   | Niet ondersteund         |
| VoiceOver - Safari | Ondersteund      | Niet ondersteund                        | Ondersteund                        | Niet ondersteund         |

De test is uitgevoerd op 19 mei 2026 met:

- NVDA 2026
- Chrome 148
- Firefox 151
- Jaws 2026
- TalkBack 16
- Safari 26.5 with VoiceOver

[Volgens de baseline van mei 2026](https://nldesignsystem.nl/baseline/2026-05/)`,
      },
    },
    testResult: {
      fail: [WCAG22_111_NON_TEXT_CONTENT],
      pass: ['e7c1c1b8-f6b2-41bb-83ce-998a54d78963'],
    },
    transcripts: [
      {
        title: 'Chrome 159, VoiceOver, macOS 26.7.3, English',
        date: '2026-12-03',
        note: '"Nummertoets 1" is niet duidelijk.',
        log: [
          {
            lang: 'en',
            message: 'list, 2 items',
          },
          {
            lang: 'nl',
            message: 'Nummertoets 1 Verzamel documenten.',
          },
          {
            lang: 'en',
            message: '1 of 2',
          },
          {
            lang: 'nl',
            message: 'Nummertoets 2 Plan een afspraak.',
          },
          {
            lang: 'en',
            message: '1 of 2',
          },
          {
            lang: 'en',
            message: 'end of list',
          },
        ],
      },
    ],
  },
};

export const OrderedListListStyleImage: Story = {
  globals: { lang: 'nl', dir: 'ltr' },
  name: 'Fout: Ordered List met Custom Marker via CSS-eigenschap list-style-image en pseudo-element marker',
  render: (args) => (
    <OrderedList {...args} className="nl-ordered-list--example-image-marker">
      <OrderedListItem>Verzamel documenten.</OrderedListItem>
      <OrderedListItem>Plan een afspraak.</OrderedListItem>
    </OrderedList>
  ),
  parameters: {
    docs: {
      description: {
        story: `Bezoekers zien een afbeelding als marker, maar screenreadergebruikers krijgen geen duidelijke boodschap over wat die marker betekent. Een afbeelding uit de CSS-eigenschap \`list-style-image\` heeft geen alternatieve tekst. Hierdoor voelt de lijst minder logisch en kunnen de stappen moeilijker worden begrepen. Visueel is de marker duidelijk, maar de informatie over de marker is niet toegankelijk.

Het probleem ontstaat omdat de marker via de CSS-eigenschap \`list-style-image\` is toegevoegd in plaats van als toegankelijke marker in de HTML. Gebruik een standaard lijstmarker, of stel een toegankelijke alternatieve tekst beschikbaar, zodat de boodschap voor iedereen duidelijk is.`,
      },
    },
    acceptanceCriteriaResult: {
      pass: ['e7c1c1b8-f6b2-41bb-83ce-998a54d78963'],
    },
    transcripts: [
      {
        title: 'Chrome 159, VoiceOver, macOS 26.7.3, English',
        date: '2026-12-03',
        note: 'De nummers aan het begin van de List Item worden niet voorgelezen.',
        log: [
          {
            lang: 'en',
            message: 'list, 2 items',
          },
          {
            lang: 'nl',
            message: 'Verzamel documenten.',
          },
          {
            lang: 'en',
            message: '1 of 2',
          },
          {
            lang: 'nl',
            message: 'Plan een afspraak.',
          },
          {
            lang: 'en',
            message: '1 of 2',
          },
          {
            lang: 'en',
            message: 'end of list',
          },
        ],
      },
    ],
  },
};

export const OrderedListCounterContent: Story = {
  globals: { lang: 'nl', dir: 'ltr' },
  name: 'Fout: Ordered List met Custom Marker via CSS-eigenschappen counter-reset en counter-increment in CSS-eigenschap content',
  render: (args) => (
    <OrderedList {...args} className="nl-ordered-list--example-counter-marker">
      <OrderedListItem>Verzamel documenten.</OrderedListItem>
      <OrderedListItem>Plan een afspraak.</OrderedListItem>
    </OrderedList>
  ),
  parameters: {
    docs: {
      description: {
        story: `Bezoekers zien een tekst als marker, zoals "Stap 1.". Screenreaders lezen tekst uit de CSS-eigenschap \`content\` niet allemaal op dezelfde manier voor, dus niet alle screenreadergebruikers horen deze tekst. Ook kan de tekst niet worden vertaald of gekopieerd. Visueel is de marker duidelijk, maar de informatie over de marker is niet voor iedereen betrouwbaar toegankelijk.

Het probleem ontstaat omdat de tekst met de CSS-eigenschappen \`counter-reset\` en \`counter-increment\` via de CSS-eigenschap \`content\` is opgebouwd, in plaats van als toegankelijke tekst in de HTML. Gebruik een standaard lijstmarker, of stel een toegankelijke alternatieve tekst beschikbaar, zodat de boodschap voor iedereen duidelijk is.`,
      },
    },
    acceptanceCriteriaResult: {
      fail: ['8cf7f96f-b3d8-4fb5-afe8-9940f94dc3f5'],
      pass: ['464e7e8f-81a4-4571-9aa9-b42c4268ed7c', 'e7c1c1b8-f6b2-41bb-83ce-998a54d78963'],
    },
    transcripts: [
      {
        title: 'Chrome 159, VoiceOver, macOS 26.7.3, English',
        date: '2026-12-03',
        note: 'De tekst die met CSS `content` is ingesteld wordt voorgelezen alsof het gewoon onderdeel is van de tekst.',
        log: [
          {
            lang: 'en',
            message: 'list, 2 items',
          },
          {
            lang: 'nl',
            message: 'Stap 1. Verzamel documenten.',
          },
          {
            lang: 'en',
            message: '1 of 2',
          },
          {
            lang: 'nl',
            message: 'Stap 2. Maak een afspraak.',
          },
          {
            lang: 'en',
            message: '2 of 2',
          },
          {
            lang: 'en',
            message: 'end of list',
          },
        ],
      },
    ],
  },
};

export const OrderedListSVGNotAccessible: Story = {
  globals: { lang: 'nl', dir: 'ltr' },
  name: "Fout: Ordered List met SVG's als leestekens zonder toegankelijke implementatie",
  render: (args) => (
    <OrderedList {...args}>
      {/* @ts-expect-error Fout met opzet: Custom Marker zonder markerLabel */}
      <OrderedListItem
        marker={
          <Icon>
            <ExampleIconStep1 />
          </Icon>
        }
      >
        Verzamel documenten.
      </OrderedListItem>
      {/* @ts-expect-error Fout met opzet: Custom Marker zonder markerLabel */}
      <OrderedListItem
        marker={
          <Icon>
            <ExampleIconStep2 />
          </Icon>
        }
      >
        Maak een afspraak.
      </OrderedListItem>
    </OrderedList>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['e7c1c1b8-f6b2-41bb-83ce-998a54d78963'],
    },
    docs: {
      description: {
        story: `Bezoekers zien een afbeelding als marker, maar deze bevat geen alternatieve tekst en wordt daardoor niet voorgelezen voor screenreadergebruikers. Hierdoor voelt de lijst minder logisch en kunnen de stappen moeilijker worden begrepen. Visueel is de marker duidelijk, maar de informatie over de marker is niet toegankelijk.

Het probleem ontstaat omdat de afbeeldingen, in dit geval een SVG, als marker is gebruikt zonder toegankelijke tekst. Voeg een zichtbare of visueel verstopte alternatieve tekst toe of gebruik een standaard lijstmarker, zodat de boodschap voor iedereen duidelijk is.`,
      },
    },
  },
};

/*
export const OrderedListDecorativeIcon: Story = {
  globals: { lang: 'nl', dir: 'ltr' },
  name: 'Fout: Ordered List met decoratief icoon als Custom Marker',
  render: (args) => (
    <OrderedList {...args}>
      <OrderedListItem
        marker={
          <Icon>
            <ExampleIconPointFilled />
          </Icon>
        }
      >
        Kinderen jonger dan 12 jaar hebben toestemming nodig bij de aanvraag van een ID-kaart.
      </OrderedListItem>
      <OrderedListItem
        marker={
          <Icon>
            <ExampleIconPointFilled />
          </Icon>
        }
      >
        Kinderen jonger dan 18 jaar hebben toestemming nodig bij de aanvraag van een paspoort.
      </OrderedListItem>
      <OrderedListItem
        marker={
          <Icon>
            <ExampleIconPointFilled />
          </Icon>
        }
      >
        Uw kind komt zelf mee naar de afspraak voor het aanvragen en ophalen.
      </OrderedListItem>
    </OrderedList>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['e7c1c1b8-f6b2-41bb-83ce-998a54d78963'],
    },
    docs: {
      description: {
        story: `Bezoekers zien een lijst met bolletjes voor markers. Bolletjes zijn decoratief en hebben geen echte betekenis voor de stapvolgorde. Dit is niet de bedoeling, omdat een geordende lijst een lijst is waarin de stapvolgorde een betekenis heeft.

Als een lijst geen leestekens nodig heeft voor nummering, dan is het de bedoeling dat de ongeordende lijst wordt gebruikt in plaats van de geordende lijst.
Als een lijst wel leestekens nodig heeft voor nummering, dan is het de bedoeling om markers te gebruiken die de nummering aangeven. Doe dit bijvoorbeeld met de standaard lijstmarkers of met iconen die informatief zijn en gekoppeld zijn aan een toegankelijke alternatieve tekst. Zo blijft de volgorde helder.`,
      },
    },
  },
};
*/

export const OrderedListInformativeIconBadAlt: Story = {
  globals: { lang: 'nl', dir: 'ltr' },
  name: 'Fout: Ordered List met Custom Marker met informatief icoon met ontoegankelijk tekst-alternatief',
  render: (args) => (
    <OrderedList {...args}>
      <OrderedListItem
        marker={
          <Icon role="img" aria-label="Nummer Eén Icoon.">
            <ExampleIconStep1 />
          </Icon>
        }
      >
        Verzamel documenten.
      </OrderedListItem>
      <OrderedListItem
        marker={
          <Icon role="img" aria-label="Nummer Twee Icoon.">
            <ExampleIconStep2 />
          </Icon>
        }
      >
        Maak een afspraak.
      </OrderedListItem>
      <OrderedListItem
        marker={
          <Icon role="img" aria-label="Nummer Drie Icoon.">
            <ExampleIconStep3 />
          </Icon>
        }
      >
        Haal uw nieuwe paspoort op.
      </OrderedListItem>
    </OrderedList>
  ),
  parameters: {
    docs: {
      description: {
        story: `Bezoekers zien een informatief icoon als marker, maar screenreadergebruikers krijgen een ontoegankelijke boodschap over wat die marker betekent. Hierdoor voelt de lijst minder logisch en kunnen de stappen moeilijker worden begrepen. Visueel is de marker duidelijk, maar de informatie over de marker is niet toegankelijk.

Het probleem ontstaat omdat de alternatieve tekst van de marker de naam van het icoon bevat (bijvoorbeeld "Nummer Drie Icoon."), in plaats van de boodschap van het icoon (bijvoorbeeld "Stap 3.").

Gebruik een standaard lijstmarker, of stel een toegankelijke alternatieve tekst in die de boodschap van de marker overbrengt, zodat de boodschap voor iedereen duidelijk is.`,
      },
    },
    acceptanceCriteriaResult: {
      pass: ['e7c1c1b8-f6b2-41bb-83ce-998a54d78963'],
      fail: [WCAG22_111_NON_TEXT_CONTENT],
    },
  },
};

export const OrderedListInformativeIconBadCustomMakerLabel: Story = {
  globals: { lang: 'nl', dir: 'ltr' },
  name: 'Fout: Ordered List met Custom Marker met informatief icoon met ontoegankelijke Custom Marker Label',
  render: (args) => (
    <OrderedList {...args}>
      <OrderedListItem
        marker={
          <Icon>
            <ExampleIconStep1 />
          </Icon>
        }
        markerLabel="Nummer Eén Icoon."
      >
        Verzamel documenten.
      </OrderedListItem>
      <OrderedListItem
        marker={
          <Icon>
            <ExampleIconStep2 />
          </Icon>
        }
        markerLabel="Nummer Twee Icoon."
      >
        Maak een afspraak.
      </OrderedListItem>
      <OrderedListItem
        marker={
          <Icon>
            <ExampleIconStep3 />
          </Icon>
        }
        markerLabel="Nummer Drie Icoon."
      >
        Haal uw nieuwe paspoort op.
      </OrderedListItem>
    </OrderedList>
  ),
  parameters: {
    docs: {
      description: {
        story: `Bezoekers zien een informatief icoon als marker, maar screenreadergebruikers krijgen een ontoegankelijke boodschap over wat die marker betekent. Hierdoor voelt de lijst minder logisch en kunnen de stappen moeilijker worden begrepen. Visueel is de marker duidelijk, maar de informatie over de marker is niet toegankelijk.

Het probleem ontstaat omdat de alternatieve tekst van de marker de naam van het icoon bevat (bijvoorbeeld "Nummer Drie Icoon."), in plaats van de boodschap van het icoon (bijvoorbeeld "Stap 3.").

Gebruik een standaard lijstmarker, of stel een toegankelijke alternatieve tekst in die de boodschap van de marker overbrengt, zodat de boodschap voor iedereen duidelijk is.`,
      },
    },
    acceptanceCriteriaResult: {
      fail: [WCAG22_111_NON_TEXT_CONTENT],
      pass: ['e7c1c1b8-f6b2-41bb-83ce-998a54d78963'],
    },
  },
};

export const OrderedListListStyleTypeEmptyString: Story = {
  globals: { lang: 'nl', dir: 'ltr' },
  name: 'Fout: Ordered List zonder `role="list"` en met `list-style-type: ""`',
  render: (args) => (
    <OrderedList role="" {...args}>
      <OrderedListItem
        marker={
          <Icon role="img" aria-label="Stap 1.">
            <ExampleIconStep1 />
          </Icon>
        }
        style={{ listStyleType: '' }}
      >
        Verzamel documenten.
      </OrderedListItem>
      <OrderedListItem
        marker={
          <Icon role="img" aria-label="Stap 2.">
            <ExampleIconStep2 />
          </Icon>
        }
        style={{ listStyleType: '' }}
      >
        Maak een afspraak.
      </OrderedListItem>
    </OrderedList>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      fail: ['ece8f667-c222-47ee-acb2-a1e85a19df90'],
      pass: [WCAG22_111_NON_TEXT_CONTENT, WCAG22_131_INFO_AND_RELATIONSHIPS, 'e7c1c1b8-f6b2-41bb-83ce-998a54d78963'],
    },
    docs: {
      description: {
        story: `De CSS in dit voorbeeld heeft als resultaat dat de lijst niet prettig werkt in screenreaders.

Context: wanneer je een Custom Marker hebt, dan kun je de standaard markers verbergen met \`li { list-style-type: none; }\`. Dan onstaat een probleem: in WebKit-browsers HTML-element \`ol\` niet meer herkenbaar als \`list\` role in de accessibility tree, waardoor de Ordered List niet toegankelijk is voor hulpsoftware. Een effectieve workaround is om \`role="list"\` toe te voegen aan lijsten met een Custom Marker. In sommige gevallen zou het handiger zijn om een workaround te hebben waarvoor je de HTML niet hoeft aan te passen.

\`list-style-type: ""\` lijkt een veelbelovende oplossing om de \`::marker\` te verbergen terwijl de lijst beschikbaar blijft in de accessibility tree. Dat lijst is zo wel beschikbaar, maar de gebruikerservaring met een screenreader is zo onduidelijk dat het geen goed alternatief is.`,
      },
    },
    transcripts: [
      {
        title: 'Safari 27.2, VoiceOver, macOS 26.7.3, English',
        date: '2026-12-03',
        note: 'Elke list item wordt eerst aangekondigd als "Bullet", het is onduidelijk waar die bullet vandaan komt. Als je pauzeert bij de \'bullet\' dan wordt door VoiceOver iets onbegrijpelijks aangekondigd: AXListMarker. Het tekstalternatief voor de iconen wordt in de verkeerde taal voorgelezen, in het Engels in plaats van Nederlands.',
        log: [
          {
            lang: 'en',
            message: 'list, 2 items',
          },
          {
            lang: 'en',
            message: 'bullet, 1 of 2',
          },
          {
            lang: 'en',
            message: 'You are currently on AXListMarker',
          },
          {
            lang: 'en',
            message: 'Stap 1, image',
          },
          {
            lang: 'nl',
            message: 'Verzamel documenten.',
          },
          {
            lang: 'en',
            message: 'bullet, 1 of 2',
          },
          {
            lang: 'en',
            message: 'Stap 2, image',
          },
          {
            lang: 'nl',
            message: 'Maak een afspraak.',
          },
          {
            lang: 'en',
            message: '2 of 2',
          },
          {
            lang: 'en',
            message: 'end of list',
          },
        ],
      },
    ],
  },
};

export const OrderedListParagraphNumbers: Story = {
  globals: { lang: 'nl', dir: 'ltr' },
  name: 'Fout: Paragraph met nummer in plaats van een Ordered List',
  render: () => (
    <>
      <Paragraph>1. Verzamel documenten.</Paragraph>
      <Paragraph>2. Maak een afspraak.</Paragraph>
      <Paragraph>3. Neem je documenten mee naar de afspraak.</Paragraph>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story: `Alinea's die beginnen met een nummer.

Stappen in een vaste volgorde moeten in een Ordered List gezet worden, niet in losse alinea's. Screenreadergebruikers horen dan niet dat het om een lijst gaat, en niet hoeveel stappen er zijn.`,
      },
    },
  },
};

export const OrderedListMissingNumber: Story = {
  globals: { lang: 'nl', dir: 'ltr' },
  name: 'Fout: Paragraph met regeleinden in plaats van een Ordered List',
  render: () => (
    <Paragraph>
      1. Verzamel documenten.
      <br />
      2. Maak een afspraak.
      <br />
      3. Neem je documenten mee naar de afspraak.
    </Paragraph>
  ),
  parameters: {
    docs: {
      description: {
        story: `De stappen staan als genummerde regels in één alinea, gescheiden door het HTML-element \`br\`.

Visueel lijkt het een lijst, maar screenreadergebruikers horen niet dat het een lijst is, en niet hoeveel stappen er zijn. Gebruik een Ordered List.`,
      },
    },
    acceptanceCriteriaResult: {
      fail: [WCAG22_131_INFO_AND_RELATIONSHIPS],
    },
  },
};
