import { merge } from 'lodash-es';
import { ExampleBodyTextDecorator } from '@nl-design-system-candidate/storybook-shared/src/ExampleBodyTextDecorator';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import '../../components-css/text-area-css/src/text-area.scss';
import '../../components-css/button-css/src/button.scss';
import packageJSON from '../../components-react/text-area-react/package.json';
import { TextArea } from '../../components-react/text-area-react/src/text-area';
import componentMarkdown from '../../docs/text-area-docs/docs/component.md?raw';
import reactMeta from '../../docs/text-area-docs/stories/text-area.react.meta';
import { Button } from '../../components-react/button-react/src/button';
import { NonConformingDocsStory } from '@nl-design-system-candidate/storybook-shared/src/custom-docs';

const meta = {
  ...merge({
    ...reactMeta,
    decorators: [ExampleBodyTextDecorator],
    globals: {
      dir: 'ltr',
      lang: 'nl',
    },
    parameters: {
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
          url: 'https://nldesignsystem.nl/text-area',
        },
        {
          name: 'Open op GitHub',
          url: packageJSON.homepage,
        },
      ],
    },
  }),
  title: 'Componenten/Text Area',
} satisfies Meta<typeof TextArea>;

export default meta;

type Story = StoryObj<typeof meta>;

export const TextAreaWithoutLabel: Story = {
  name: 'Fout: Text Area zonder label',
  render: () => (
    <>
      <div>Bericht</div>
      <div>
        <TextArea />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'De tekst "Bericht" staat boven de Text Area, maar is geen label. Een screenreader noemt geen naam als de Text Area de focus krijgt, en wie spraakbesturing gebruikt, kan de Text Area niet met "Bericht" kiezen. Als je op de tekst klikt, krijgt de Text Area geen focus. Gebruik een `label` HTML-element dat met `for` naar het `id` van de Text Area verwijst.',
      },
    },
    status: { type: [] },
  },
};

export const TextAreaPlaceholderAsLabel: Story = {
  name: 'Fout: Text Area met een placeholder in plaats van een label',
  render: () => (
    <div>
      <TextArea aria-label="message" placeholder="message" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'De Text Area heeft alleen een placeholder als zichtbaar label. Zodra je iets invult, verdwijnt de placeholder en weet je niet meer wat je moest invullen. Ook heeft een placeholder vaak te weinig contrast om als label te dienen. Gebruik altijd een zichtbaar label.',
      },
    },
    status: { type: [] },
  },
};

export const TextAreaInvalidWithoutErrorMessage: Story = {
  name: 'Fout: Text Area invalid zonder foutmelding',
  render: () => (
    <>
      <div>
        <label htmlFor="216e0b7a-41c0-4981-ba3d-1647477e2d95">Bericht</label>
      </div>
      <div>
        <TextArea id="216e0b7a-41c0-4981-ba3d-1647477e2d95" defaultValue="Dit bericht is te kort" invalid />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'De Text Area is gemarkeerd als invalid, maar er is geen foutmelding die uitlegt wat er mis is en hoe je het oplost. Koppel een Form Field Error Message via `aria-describedby`.',
      },
    },
    status: { type: [] },
  },
};

export const TextAreaSizeTooSmall: Story = {
  name: 'Fout: Text Area smaller dan de verwachte waarde',
  render: () => (
    <>
      <div>
        <label htmlFor="3bd05464-1254-4d85-98f6-b26cd7da0b63">Bericht</label>
      </div>
      <div>
        <TextArea
          id="3bd05464-1254-4d85-98f6-b26cd7da0b63"
          defaultValue="Een bericht dat veel langer is dan de beschikbare ruimte"
          cols={10}
        />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'De Text Area is veel smaller dan een gemiddeld bericht. Je ziet maar een deel van wat je hebt ingevuld, waardoor je fouten moeilijk opmerkt. Kies een breedte die past bij de verwachte lengte van de waarde.',
      },
    },
    status: { type: [] },
  },
};

export const TextAreaDisabledAndReadOnly: Story = {
  name: 'Fout: Text Area die disabled en read-only tegelijk is',
  render: () => (
    <>
      <div>
        <label htmlFor="5df7943c-d744-4e49-aa23-66e12996f414">Bericht</label>
      </div>
      <div>
        <TextArea
          id="5df7943c-d744-4e49-aa23-66e12996f414"
          defaultValue="Dit bericht is alleen-lezen"
          disabled
          readOnly
        />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'De Text Area is tegelijk disabled en read-only. Een read-only waarde kun je lezen en kopiëren, een disabled Text Area kun je niet gebruiken. Samen is onduidelijk wat de bezoeker met het veld kan. Kies één van beide.',
      },
    },
    status: { type: [] },
  },
};

export const TextAreaInvalidAndDisabled: Story = {
  name: 'Fout: Text Area die invalid en disabled tegelijk is',
  render: () => (
    <>
      <div>
        <label htmlFor="99088221-d5ff-48b9-b114-bd085ddc9dee">Bericht</label>
      </div>
      <div>
        <TextArea id="99088221-d5ff-48b9-b114-bd085ddc9dee" defaultValue="Dit bericht is te kort" disabled invalid />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'De Text Area is tegelijk invalid en disabled. Je kunt de fout niet herstellen, omdat je de Text Area niet kunt gebruiken.',
      },
    },
    status: { type: [] },
  },
};

export const TextAreaWithPositiveTabIndex: Story = {
  name: 'Fout: Text Area met een positieve tabindex',
  render: () => (
    <>
      <div>
        <label htmlFor="9d7c5242-f3ce-4dcf-a644-e11ba80fa1e5">Onderwerp</label>
      </div>
      <div>
        <input id="9d7c5242-f3ce-4dcf-a644-e11ba80fa1e5" />
      </div>
      <div>
        <label htmlFor="3d960f61-27bb-4206-b159-8f0b2dba2b4c">Bericht</label>
      </div>
      <div>
        <TextArea id="3d960f61-27bb-4206-b159-8f0b2dba2b4c" tabIndex={1} />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'De Text Area heeft `tabIndex={1}`, waardoor die met de Tab-toets eerder de focus krijgt dan de eerste text input. De focusvolgorde komt niet meer overeen met de visuele volgorde. Gebruik geen positieve `tabIndex`.',
      },
    },
    status: { type: [] },
  },
};

export const TextAreaNativeValidation: Story = {
  name: 'Fout: Text Area met de foutmelding van de browser',
  render: () => (
    <form
      onSubmit={(event) => {
        event.preventDefault();
      }}
    >
      <div>
        <label htmlFor="b834acb7-d79a-48c9-8b41-e09730a8cbce">Bericht</label>
      </div>
      <div>
        <TextArea id="b834acb7-d79a-48c9-8b41-e09730a8cbce" htmlRequired />
      </div>
      <div>
        <Button purpose="primary" type="submit">
          Versturen
        </Button>
      </div>
    </form>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Een formulier dat de browser zelf laat controleren. Klik op "Versturen" zonder iets in te vullen: de browser toont een pop-up met een foutmelding. Die foutmelding is in de taal van de browser, niet in de taal van de pagina. Een Nederlandse pagina kan dus een Engelse foutmelding tonen. De pop-up verdwijnt ook vanzelf, groeit niet mee als je de tekst vergroot en kun je niet aanpassen. Zet `noValidate` op het `form` HTML-element en toon een eigen foutmelding bij de Text Area.',
      },
    },
    status: { type: [] },
  },
};

export const TextAreaLabelTooLong: Story = {
  name: 'Fout: Text Area met een te lang label',
  render: () => (
    <>
      <div>
        <label htmlFor="55aafb08-c52d-429c-8622-ee9b8a96365a">
          Beschrijf hier je bericht. We gebruiken je bericht om je aanvraag te verwerken. Vermeld alle belangrijke
          details, bijvoorbeeld wat er gebeurd is en wanneer dat gebeurde. Heb je hulp nodig? Bel dan 14 020.
        </label>
      </div>
      <div>
        <TextArea id="55aafb08-c52d-429c-8622-ee9b8a96365a" />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Het label bevat ook de uitleg, een voorbeeld en wat je moet doen als je hulp nodig hebt. Daardoor beschrijft het label niet meer kort wat je moet invullen. Een screenreader leest bij elke focus de hele tekst voor, en wie met spraakbesturing werkt, weet niet welke woorden hij moet zeggen om de Text Area te kiezen. Gebruik een kort label, zoals "Bericht", en zet de uitleg in een Form Field Description die met `aria-describedby` aan de Text Area gekoppeld is.',
      },
    },
    status: { type: [] },
  },
};

export const TextAreaFocusTrap: Story = {
  name: 'Fout: Text Area waar je met het toetsenbord niet meer uit kunt',
  render: () => (
    <>
      <div>
        <label htmlFor="7569b640-e7a8-4bcb-a02e-5db5594ce472">Bericht</label>
      </div>
      <div>
        <TextArea
          id="7569b640-e7a8-4bcb-a02e-5db5594ce472"
          cols={10}
          onKeyDown={(event) => {
            if (event.key === 'Tab') {
              event.preventDefault();
            }
          }}
        />
      </div>
      <div>
        <label htmlFor="5c054c78-511e-4cf7-a26d-ca4adff7a4ea">Aanvullende informatie</label>
      </div>
      <div>
        <TextArea id="5c054c78-511e-4cf7-a26d-ca4adff7a4ea" cols={10} />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'De Text Area voor het bericht houdt de focus vast: met de Tab-toets of Shift+Tab kom je er niet meer uit. Wie alleen een toetsenbord gebruikt, kan de aanvullende informatie en de rest van de pagina niet meer bereiken. Laat de Tab-toets altijd werken.',
      },
      // Not on the docs page, so keyboard users can still reach the other stories there.
      disable: true,
    },
    status: { type: [] },
  },
  tags: ['!autodocs'],
};

export const TextAreaAutoFocus: Story = {
  name: 'Fout: Text Area met autofocus die belangrijke informatie overslaat',
  render: () => (
    <>
      <p>
        Let op: beschrijf duidelijk wat er gebeurd is. Vermeld ook wanneer het gebeurde, zodat we je aanvraag kunnen
        verwerken.
      </p>
      <div>
        <label htmlFor="1ebf54f9-79c1-44d8-9c26-964cb689057b">Bericht</label>
      </div>
      <div>
        <TextArea id="1ebf54f9-79c1-44d8-9c26-964cb689057b" autoFocus />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'De Text Area krijgt de focus zodra de pagina laadt. Een screenreader begint daardoor bij de Text Area en slaat de belangrijke uitleg erboven over. Ook wie inzoomt, ziet de uitleg mogelijk niet. Gebruik geen `autoFocus`, zodat de bezoeker de pagina van boven af kan lezen.',
      },
      // Not on the docs page, because the focus would jump to this story when the page loads.
      disable: true,
    },
    status: { type: [] },
  },
  tags: ['!autodocs'],
};

const messageIcon =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"/></svg>',
  );

export const TextAreaLabelWithIconAlt: Story = {
  name: 'Fout: Text Area met een icoon met alt-tekst in het label',
  render: () => (
    <>
      <div>
        <label htmlFor="2e9b54c4-53e9-4653-bea5-3c6977c57dba">
          <img alt="Icoon van een bericht" height={16} src={messageIcon} width={16} /> Bericht
        </label>
      </div>
      <div>
        <TextArea id="2e9b54c4-53e9-4653-bea5-3c6977c57dba" />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Het label bevat een icoon met de alt-tekst "Icoon van een bericht". Die alt-tekst wordt onderdeel van het label: een screenreader noemt de Text Area "Icoon van een bericht Bericht". Het icoon is decoratief, het woord "Bericht" zegt al wat je moet invullen. Geef een decoratief icoon een lege alt-tekst (`alt=""`).',
      },
    },
    status: { type: [] },
  },
};

export const TextAreaAriaLabelOverridesLabel: Story = {
  name: 'Fout: Text Area met een aria-label dat anders is dan het zichtbare label',
  render: () => (
    <>
      <div>
        <label htmlFor="efaa3439-2e90-4a62-9c61-cd77378ebccb">Bericht</label>
      </div>
      <div>
        <TextArea id="efaa3439-2e90-4a62-9c61-cd77378ebccb" aria-label="Boodschap" />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Het zichtbare label is "Bericht", maar `aria-label` vervangt dat door "Boodschap". Een screenreader noemt een andere naam dan je ziet, en wie met spraakbesturing "Bericht" zegt, komt niet in de Text Area. Gebruik geen `aria-label` als er een zichtbaar label is.',
      },
    },
    status: { type: [] },
  },
};

export const TextAreaLowContrastBorder: Story = {
  name: 'Fout: Text Area met een lichtgrijze rand',
  render: () => (
    <>
      <div>
        <label htmlFor="2fa02fc3-7a16-4d2c-bb5b-7f525325aeea">Bericht</label>
      </div>
      <div>
        <TextArea
          id="2fa02fc3-7a16-4d2c-bb5b-7f525325aeea"
          style={{ '--nl-text-area-border-color': '#dddddd' } as CSSProperties}
        />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'De rand van de Text Area is lichtgrijs op een witte achtergrond, met een contrast van 1,4:1. Mensen die minder goed zien, kunnen niet zien waar ze moeten klikken of typen. De rand van een invoerveld heeft een contrast van minimaal 3:1 nodig met de achtergrond.',
      },
    },
    status: { type: [] },
  },
};

export const TextAreaLowContrastBackground: Story = {
  name: 'Fout: Text Area zonder rand met een lichtgrijze achtergrond',
  render: () => (
    <>
      <div>
        <label htmlFor="fd1783ec-1396-47c8-a7e5-766e25a6434b">Bericht</label>
      </div>
      <div>
        <TextArea
          id="fd1783ec-1396-47c8-a7e5-766e25a6434b"
          style={
            {
              '--nl-text-area-background-color': '#f3f3f3',
              '--nl-text-area-border-color': 'transparent',
            } as CSSProperties
          }
        />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'De Text Area heeft geen zichtbare rand, alleen een lichtgrijze achtergrond op een witte pagina, met een contrast van 1,1:1. Mensen die minder goed zien, kunnen niet zien waar de Text Area begint en eindigt. De rand of de achtergrond van een invoerveld heeft een contrast van minimaal 3:1 nodig met de achtergrond eromheen.',
      },
    },
    status: { type: [] },
  },
};

export const TextAreaInert: Story = {
  name: 'Text Area die actief lijkt maar niet te gebruiken is (inert)',
  render: () => (
    <div inert>
      <div>
        <label htmlFor="0b00bc69-9931-43c7-94a6-30a74efd04c5">Bericht</label>
      </div>
      <div>
        <TextArea id="0b00bc69-9931-43c7-94a6-30a74efd04c5" />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'De container van het label en de Text Area heeft het `inert` HTML-attribuut. Daardoor kun je niet in de Text Area klikken, kom je er met de Tab-toets niet in, en verdwijnen label en Text Area uit de accessibility tree. De Text Area ziet er wel actief uit, dus het is onduidelijk waarom je niets kunt invullen. Gebruik `disabled` als de Text Area tijdelijk niet gebruikt kan worden, of laat de Text Area weg als die niet nodig is.',
      },
    },
    status: { type: [] },
  },
};
