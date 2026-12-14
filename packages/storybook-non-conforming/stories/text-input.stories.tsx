import { merge } from 'lodash-es';
import { ExampleBodyTextDecorator } from '@nl-design-system-candidate/storybook-shared/src/ExampleBodyTextDecorator';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import '../../components-css/text-input-css/src/text-input.scss';
import packageJSON from '../../components-react/text-input-react/package.json';
import { TextInput } from '../../components-react/text-input-react/src/text-input';
import componentMarkdown from '../../docs/text-input-docs/docs/component.md?raw';
import reactMeta from '../../docs/text-input-docs/stories/text-input.react.meta';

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
          url: 'https://nldesignsystem.nl/text-input',
        },
        {
          name: 'Open op GitHub',
          url: packageJSON.homepage,
        },
      ],
    },
  }),
  title: 'Componenten/Text Input',
} satisfies Meta<typeof TextInput>;

export default meta;

type Story = StoryObj<typeof meta>;

export const TextInputWithoutLabel: Story = {
  name: 'Fout: Text Input zonder label',
  render: () => (
    <>
      <div>Naam</div>
      <div>
        <TextInput autoComplete="name" />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'De tekst "Naam" staat boven de Text Input, maar is geen label. Een screenreader noemt geen naam als de Text Input de focus krijgt, en wie spraakbesturing gebruikt, kan de Text Input niet met "Naam" kiezen. Als je op de tekst klikt, krijgt de Text Input geen focus. Gebruik een `label` HTML-element dat met `for` naar het `id` van de Text Input verwijst.',
      },
    },
    status: { type: [] },
  },
};

export const TextInputPlaceholderAsLabel: Story = {
  name: 'Fout: Text Input met een placeholder in plaats van een label',
  render: () => (
    <div>
      <TextInput aria-label="Naam" autoComplete="name" placeholder="Naam" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'De Text Input heeft alleen een placeholder als zichtbaar label. Zodra je iets invult, verdwijnt de placeholder en weet je niet meer wat je moest invullen. Ook heeft een placeholder vaak te weinig contrast om als label te dienen. Gebruik altijd een zichtbaar label.',
      },
    },
    status: { type: [] },
  },
};

export const TextInputInvalidWithoutErrorMessage: Story = {
  name: 'Fout: Text Input invalid zonder foutmelding',
  render: () => (
    <>
      <div>
        <label htmlFor="8bcd272e-94bb-41a7-8dcd-35b1efc71ea6">E-mailadres</label>
      </div>
      <div>
        <TextInput
          id="8bcd272e-94bb-41a7-8dcd-35b1efc71ea6"
          autoComplete="email"
          defaultValue="jan.jansen"
          invalid
          type="email"
        />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'De Text Input is gemarkeerd als invalid, maar er is geen foutmelding die uitlegt wat er mis is en hoe je het oplost. Koppel een Form Field Error Message via `aria-describedby`.',
      },
    },
    status: { type: [] },
  },
};

export const TextInputWithoutAutocomplete: Story = {
  name: 'Fout: Text Input voor persoonsgegevens zonder autocomplete',
  render: () => (
    <>
      <div>
        <label htmlFor="70e0a780-cc1a-4ebe-976c-096418b13c8b">E-mailadres</label>
      </div>
      <div>
        <TextInput id="70e0a780-cc1a-4ebe-976c-096418b13c8b" type="email" />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'De Text Input vraagt om een e-mailadres van de bezoeker, maar heeft geen `autocomplete` HTML-attribuut. De browser kan het veld niet automatisch invullen, en hulpsoftware kan het doel van het veld niet herkennen. Gebruik `autoComplete="email"`.',
      },
    },
    status: { type: [] },
  },
};

export const TextInputSizeTooSmall: Story = {
  name: 'Fout: Text Input smaller dan de verwachte waarde',
  render: () => (
    <>
      <div>
        <label htmlFor="fad7cf5c-4dd7-4046-9552-8c7e9567fa32">E-mailadres</label>
      </div>
      <div>
        <TextInput
          id="fad7cf5c-4dd7-4046-9552-8c7e9567fa32"
          autoComplete="email"
          defaultValue="jan.jansen@voorbeeldgemeente.nl"
          valueSize="xs"
          type="email"
        />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'De Text Input is veel smaller dan een gemiddeld e-mailadres. Je ziet maar een deel van wat je hebt ingevuld, waardoor je fouten moeilijk opmerkt. Kies een breedte die past bij de verwachte lengte van de waarde.',
      },
    },
    status: { type: [] },
  },
};

export const TextInputDisabledAndReadOnly: Story = {
  name: 'Fout: Text Input die disabled en read-only tegelijk is',
  render: () => (
    <>
      <div>
        <label htmlFor="4ec51b67-9538-4c88-86b2-e7df66324063">Naam</label>
      </div>
      <div>
        <input
          id="4ec51b67-9538-4c88-86b2-e7df66324063"
          autoComplete="name"
          className="nl-text-input nl-text-input--disabled nl-text-input--read-only"
          defaultValue="Jan Jansen"
          disabled
          readOnly
          type="text"
        />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'De Text Input is tegelijk disabled en read-only. Een read-only waarde kun je lezen en kopiëren, een disabled Text Input kun je niet gebruiken. Samen is onduidelijk wat de bezoeker met het veld kan. Kies één van beide.',
      },
    },
    status: { type: [] },
  },
};

export const TextInputInvalidAndDisabled: Story = {
  name: 'Fout: Text Input die invalid en disabled tegelijk is',
  render: () => (
    <>
      <div>
        <label htmlFor="512ac87a-ed1e-446f-9db8-02e77d3473c6">E-mailadres</label>
      </div>
      <div>
        <input
          id="512ac87a-ed1e-446f-9db8-02e77d3473c6"
          aria-invalid="true"
          autoComplete="email"
          className="nl-text-input nl-text-input--invalid nl-text-input--disabled"
          defaultValue="jan.jansen"
          disabled
          type="email"
        />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'De Text Input is tegelijk invalid en disabled. Je kunt de fout niet herstellen, omdat je de Text Input niet kunt gebruiken.',
      },
    },
    status: { type: [] },
  },
};

export const TextInputWithPositiveTabIndex: Story = {
  name: 'Fout: Text Input met een positieve tabindex',
  render: () => (
    <>
      <div>
        <label htmlFor="7901e1ca-c2d6-4541-ba9a-af02a8c72594">Voornaam</label>
      </div>
      <div>
        <TextInput id="7901e1ca-c2d6-4541-ba9a-af02a8c72594" autoComplete="given-name" />
      </div>
      <div>
        <label htmlFor="0ccf950d-1f74-46f4-a3fd-7de2263f4d6c">Achternaam</label>
      </div>
      <div>
        <TextInput id="0ccf950d-1f74-46f4-a3fd-7de2263f4d6c" autoComplete="family-name" tabIndex={1} />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'De tweede Text Input heeft `tabIndex={1}`, waardoor die met de Tab-toets eerder de focus krijgt dan de eerste. De focusvolgorde komt niet meer overeen met de visuele volgorde. Gebruik geen positieve `tabIndex`.',
      },
    },
    status: { type: [] },
  },
};

export const TextInputNativeValidation: Story = {
  name: 'Fout: Text Input met de foutmelding van de browser',
  render: () => (
    <form
      onSubmit={(event) => {
        event.preventDefault();
      }}
    >
      <div>
        <label htmlFor="c90bdbbc-65d4-42e0-a779-ccaf1cea52cf">E-mailadres</label>
      </div>
      <div>
        <TextInput id="c90bdbbc-65d4-42e0-a779-ccaf1cea52cf" autoComplete="email" required type="email" />
      </div>
      <div>
        <button type="submit">Versturen</button>
      </div>
    </form>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Een formulier dat de browser zelf laat controleren. Klik op "Versturen" zonder iets in te vullen: de browser toont een pop-up met een foutmelding. Die foutmelding is in de taal van de browser, niet in de taal van de pagina. Een Nederlandse pagina kan dus een Engelse foutmelding tonen. De pop-up verdwijnt ook vanzelf, groeit niet mee als je de tekst vergroot en kun je niet aanpassen. Zet `noValidate` op het `form` HTML-element en toon een eigen foutmelding bij de Text Input.',
      },
    },
    status: { type: [] },
  },
};

export const TextInputLabelTooLong: Story = {
  name: 'Fout: Text Input met een te lang label',
  render: () => (
    <>
      <div>
        <label htmlFor="739063fb-32cd-464e-90c2-7dd21733c098">
          Vul hier je e-mailadres in. We gebruiken je e-mailadres alleen om je een bevestiging te sturen. Een
          e-mailadres bevat een @, bijvoorbeeld naam@example.com. Heb je geen e-mailadres? Bel dan 14 020.
        </label>
      </div>
      <div>
        <TextInput id="739063fb-32cd-464e-90c2-7dd21733c098" autoComplete="email" type="email" />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Het label bevat ook de uitleg, een voorbeeld en wat je moet doen als je geen e-mailadres hebt. Daardoor beschrijft het label niet meer kort wat je moet invullen. Een screenreader leest bij elke focus de hele tekst voor, en wie met spraakbesturing werkt, weet niet welke woorden hij moet zeggen om de Text Input te kiezen. Gebruik een kort label, zoals "E-mailadres", en zet de uitleg in een Form Field Description die met `aria-describedby` aan de Text Input gekoppeld is.',
      },
    },
    status: { type: [] },
  },
};

export const TextInputFocusTrap: Story = {
  name: 'Fout: Text Input waar je met het toetsenbord niet meer uit kunt',
  render: () => (
    <>
      <div>
        <label htmlFor="634b55f7-5f9a-4241-88ab-fe7927c40cd2">Postcode</label>
      </div>
      <div>
        <TextInput
          id="634b55f7-5f9a-4241-88ab-fe7927c40cd2"
          autoComplete="postal-code"
          valueSize="xs"
          onKeyDown={(event) => {
            if (event.key === 'Tab') {
              event.preventDefault();
            }
          }}
        />
      </div>
      <div>
        <label htmlFor="a5dc1563-7284-4d3b-a8e5-5b5c11a9bc01">Huisnummer</label>
      </div>
      <div>
        <TextInput id="a5dc1563-7284-4d3b-a8e5-5b5c11a9bc01" valueSize="xs" />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'De Text Input voor de postcode houdt de focus vast: met de Tab-toets of Shift+Tab kom je er niet meer uit. Wie alleen een toetsenbord gebruikt, kan het huisnummer en de rest van de pagina niet meer bereiken. Laat de Tab-toets altijd werken.',
      },
      // Not on the docs page, so keyboard users can still reach the other stories there.
      disable: true,
    },
    status: { type: [] },
  },
  tags: ['!autodocs'],
};

export const TextInputAutoFocus: Story = {
  name: 'Fout: Text Input met autofocus die belangrijke informatie overslaat',
  render: () => (
    <>
      <p>
        Let op: je klantnummer staat rechtsboven op je brief. Gebruik niet het nummer van je BSN, dan kunnen we je
        aanvraag niet vinden.
      </p>
      <div>
        <label htmlFor="dbf74d2c-6eec-48b2-a2f0-ab879ecb4c45">Klantnummer</label>
      </div>
      <div>
        <TextInput id="dbf74d2c-6eec-48b2-a2f0-ab879ecb4c45" autoFocus inputMode="numeric" />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'De Text Input krijgt de focus zodra de pagina laadt. Een screenreader begint daardoor bij de Text Input en slaat de belangrijke uitleg erboven over. Ook wie inzoomt, ziet de uitleg mogelijk niet. Gebruik geen `autoFocus`, zodat de bezoeker de pagina van boven af kan lezen.',
      },
      // Not on the docs page, because the focus would jump to this story when the page loads.
      disable: true,
    },
    status: { type: [] },
  },
  tags: ['!autodocs'],
};

const envelopeIcon =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  );

export const TextInputLabelWithIconAlt: Story = {
  name: 'Fout: Text Input met een icoon met alt-tekst in het label',
  render: () => (
    <>
      <div>
        <label htmlFor="4731a21e-277f-4f63-887e-585f7b5da4b7">
          <img alt="Icoon van een envelop" height={16} src={envelopeIcon} width={16} /> E-mailadres
        </label>
      </div>
      <div>
        <TextInput id="4731a21e-277f-4f63-887e-585f7b5da4b7" autoComplete="email" type="email" />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Het label bevat een icoon met de alt-tekst "Icoon van een envelop". Die alt-tekst wordt onderdeel van het label: een screenreader noemt de Text Input "Icoon van een envelop E-mailadres". Het icoon is decoratief, het woord "E-mailadres" zegt al wat je moet invullen. Geef een decoratief icoon een lege alt-tekst (`alt=""`).',
      },
    },
    status: { type: [] },
  },
};

export const TextInputAriaLabelOverridesLabel: Story = {
  name: 'Fout: Text Input met een aria-label dat anders is dan het zichtbare label',
  render: () => (
    <>
      <div>
        <label htmlFor="65caec6d-d6bc-43c3-a2a4-0487c5f8f5be">Achternaam</label>
      </div>
      <div>
        <TextInput id="65caec6d-d6bc-43c3-a2a4-0487c5f8f5be" aria-label="Familienaam" autoComplete="family-name" />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Het zichtbare label is "Achternaam", maar `aria-label` vervangt dat door "Familienaam". Een screenreader noemt een andere naam dan je ziet, en wie met spraakbesturing "Achternaam" zegt, komt niet in de Text Input. Gebruik geen `aria-label` als er een zichtbaar label is.',
      },
    },
    status: { type: [] },
  },
};

export const TextInputLowContrastBorder: Story = {
  name: 'Fout: Text Input met een lichtgrijze rand',
  render: () => (
    <>
      <div>
        <label htmlFor="a32564c4-b40c-46d9-9b38-264d3b47d2af">Naam</label>
      </div>
      <div>
        <TextInput
          id="a32564c4-b40c-46d9-9b38-264d3b47d2af"
          autoComplete="name"
          style={{ '--nl-text-input-border-color': '#dddddd' } as CSSProperties}
        />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'De rand van de Text Input is lichtgrijs op een witte achtergrond, met een contrast van 1,4:1. Mensen die minder goed zien, kunnen niet zien waar ze moeten klikken of typen. De rand van een invoerveld heeft een contrast van minimaal 3:1 nodig met de achtergrond.',
      },
    },
    status: { type: [] },
  },
};

export const TextInputLowContrastBackground: Story = {
  name: 'Fout: Text Input zonder rand met een lichtgrijze achtergrond',
  render: () => (
    <>
      <div>
        <label htmlFor="b10551ff-f0b8-487b-8276-21bbaa257450">Naam</label>
      </div>
      <div>
        <TextInput
          id="b10551ff-f0b8-487b-8276-21bbaa257450"
          autoComplete="name"
          style={
            {
              '--nl-text-input-background-color': '#f3f3f3',
              '--nl-text-input-border-color': 'transparent',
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
          'De Text Input heeft geen zichtbare rand, alleen een lichtgrijze achtergrond op een witte pagina, met een contrast van 1,1:1. Mensen die minder goed zien, kunnen niet zien waar de Text Input begint en eindigt. De rand of de achtergrond van een invoerveld heeft een contrast van minimaal 3:1 nodig met de achtergrond eromheen.',
      },
    },
    status: { type: [] },
  },
};

export const TextInputConfirmEmail: Story = {
  name: 'Fout: e-mailadres twee keer laten invullen',
  render: () => (
    <>
      <div>
        <label htmlFor="cd162c94-22cc-44df-951b-dec698fd8af2">E-mailadres</label>
      </div>
      <div>
        <TextInput id="cd162c94-22cc-44df-951b-dec698fd8af2" autoComplete="email" type="email" />
      </div>
      <div>
        <label htmlFor="91b16dc5-b576-4f36-ad25-7c702a5ce94e">Bevestig e-mailadres</label>
      </div>
      <div>
        <TextInput id="91b16dc5-b576-4f36-ad25-7c702a5ce94e" type="email" />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'De bezoeker moet het e-mailadres twee keer invullen. Dat kost extra moeite, zeker voor wie moeilijk typt, en het tweede veld vangt een typfout niet altijd op: veel mensen kopiëren het eerste veld. Vraag een gegeven maar één keer, en laat het ingevulde e-mailadres zien op een controlepagina.',
      },
    },
    status: { type: [] },
  },
};

export const TextInputInert: Story = {
  name: 'Text Input die actief lijkt maar niet te gebruiken is (inert)',
  render: () => (
    <div inert>
      <div>
        <label htmlFor="fc4bd48c-05c5-4633-9785-610e63523736">Voornaam</label>
      </div>
      <div>
        <TextInput
          id="fc4bd48c-05c5-4633-9785-610e63523736"
          autoComplete="given-name"
          defaultValue="Willem-Alexander Claus George Ferdinand"
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'De container van het label en de Text Input heeft het `inert` HTML-attribuut. Daardoor kun je niet in de Text Input klikken, kom je er met de Tab-toets niet in, en verdwijnen label en Text Input uit de accessibility tree. De Text Input ziet er wel actief uit, dus het is onduidelijk waarom je niets kunt invullen. Het is niet mogelijk de inhoud te scrollen, waardoor de informatie niet toegankelijk is wanneer een lange waarde niet volledig in beeld past. Gebruik `disabled` als de Text Input tijdelijk niet gebruikt kan worden, of laat de Text Input weg als die niet nodig is.',
      },
    },
    status: { type: [] },
  },
};

export const TextInputReadOnlyTranslatable: Story = {
  name: 'Text Input die vertaald moet kunnen worden',
  globals: {
    dir: 'ltr',
    lang: 'nl',
  },
  render: () => {
    return (
      <>
        <div>
          <label htmlFor="67ca8a3d-bf8c-4902-b82b-608849c258c0">Onderwerp</label>
        </div>
        <div>
          <TextInput
            id="67ca8a3d-bf8c-4902-b82b-608849c258c0"
            readOnly
            defaultValue="Uw pakketje is aangekomen"
            translate="yes"
          />
        </div>
      </>
    );
  },
  parameters: {
    acceptanceCriteriaResult: {
      fail: ['8cf7f96f-b3d8-4fb5-afe8-9940f94dc3f5'],
    },
    docs: {
      description: {
        story: `De inhoud van een Text Input wordt niet vertaald door vertaalsoftware in browsers, ook niet wanneer het HTML-attribuut \`translate="yes"\` en \`readonly\` wordt gebruikt.

Wanneer het nodig is dat informatie vertaalbaar is, gebruik dan een ander component dan de Text Input.`,
      },
    },
    status: { type: [] },
  },
};
