import { merge } from 'lodash-es';
import { ExampleBodyTextDecorator } from '@nl-design-system-candidate/storybook-shared/src/ExampleBodyTextDecorator';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconAlertCircle } from '@tabler/icons-react';
import type { CSSProperties, PropsWithChildren, ReactNode } from 'react';
import '../../components-css/note-css/src/note.scss';
import '../../components-css/icon-css/src/icon.scss';
import packageJSON from '../../components-react/note-react/package.json';
import { Note as NoteComponent } from '../../components-react/note-react/src/note';
import { Icon } from '../../components-react/icon-react/src/icon';
import componentMarkdown from '../../docs/note-docs/docs/component.md?raw';
import reactMeta from '../../docs/note-docs/stories/note.react.meta';
import { CandidateDisableCssDecorator } from '@nl-design-system-candidate/storybook-shared/src/CandidateDisableCssDecorator';
import { NonConformingDocsStory } from '@nl-design-system-candidate/storybook-shared/src/custom-docs';

type ElementName = 'div' | 'p' | 'span';

/**
 * Bouwt de HTML van de Note na met andere HTML-elementen.
 */
const AlternativeHTMLNote = ({
  Component = 'div',
  IconComponent = 'div',
  ContentComponent = 'div',
  icon,
  children,
}: PropsWithChildren<{
  Component?: ElementName;
  ContentComponent?: ElementName;
  IconComponent?: ElementName;
  icon?: ReactNode;
}>) => {
  // `nl-note__content` en `nl-note__message` volgen het HTML-element van de Note, zodat alleen het gekozen onderdeel afwijkt
  const Wrapper = Component === 'div' && ContentComponent !== 'span' ? 'div' : 'span';
  return (
    <Component className="nl-note nl-note--error" role="note">
      {icon && <IconComponent className="nl-note__icon">{icon}</IconComponent>}
      <Wrapper className="nl-note__content">
        <Wrapper className="nl-note__message">
          <ContentComponent className="nl-note__body">{children}</ContentComponent>
        </Wrapper>
      </Wrapper>
    </Component>
  );
};
AlternativeHTMLNote.displayName = 'AlternativeHTMLNote';

const errorIcon = (
  <Icon>
    <IconAlertCircle />
  </Icon>
);

const meta = {
  ...merge({
    ...reactMeta,

    args: {
      children: 'Het stadskantoor is op maandag gesloten.',
      purpose: 'info',
    },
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
          url: 'https://nldesignsystem.nl/note',
        },
        {
          name: 'Open op GitHub',
          url: packageJSON.homepage,
        },
      ],
    },
  }),
  title: 'Componenten/Note',
} satisfies Meta<typeof NoteComponent>;

export default meta;

type Story = StoryObj<typeof meta>;

export const NoteWithInteractiveContentBody: Story = {
  name: 'Note met een onduidelijke link in de body',
  args: {
    children: (
      <>
        In de zomer duurt het langer voordat uw paspoort klaar is. <a href="https://example.com/paspoort">Klik hier.</a>
      </>
    ),
    purpose: 'warning',
  },
  parameters: {
    docs: {
      description: {
        story:
          'De Note heeft een link in de body met de tekst "Klik hier". De linktekst beschrijft niet waar de link naartoe gaat. Gebruik een linktekst die op zichzelf duidelijk is.',
      },
    },
    status: { type: [] },
  },
};

export const NoteWithInteractiveContentHeading: Story = {
  name: 'Note met interactieve content in de heading',
  args: {
    children: 'In de zomer duurt het langer voordat uw paspoort klaar is.',
    heading: <a href="https://example.com/paspoort">Vraag uw paspoort op tijd aan</a>,
    headingLevel: 2,
    purpose: 'warning',
  },
  parameters: {
    docs: {
      description: {
        story:
          'De heading van de Note is een link. Een heading is bedoeld om de inhoud van de Note te beschrijven, niet om een actie aan te bieden. Gebruikers van een screenreader die via headings navigeren, verwachten geen link. Plaats de link in de body.',
      },
    },
    status: { type: [] },
  },
};

export const NoteListItemWithoutPeriods: Story = {
  name: 'Fout: Note met lijst zonder leestekens',
  args: {
    children: (
      <>
        <p>Neem het volgende mee naar uw afspraak:</p>
        <ul>
          <li>Uw huidige paspoort of identiteitskaart</li>
          <li>Een recente pasfoto</li>
          <li>Een betaalpas</li>
        </ul>
      </>
    ),
    purpose: 'info',
  },
  parameters: {
    docs: {
      description: {
        story:
          'De lijstitems eindigen niet met een punt. Voor screenreadergebruikers worden deze items achter elkaar als één lange zin voorgelezen, wat de tekst minder duidelijk maakt. Laat elk item eindigen met een punt zodat de items als aparte zinnen worden uitgesproken.',
      },
    },
    status: { type: [] },
  },
};

export const NoteAsParagraphs: Story = {
  name: 'Note bestaande uit de HTML-elementen p',
  render: () => (
    <AlternativeHTMLNote Component="p" IconComponent="span" ContentComponent="p" icon={errorIcon}>
      De aanvraagperiode voor deze subsidie is gesloten.
    </AlternativeHTMLNote>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'De component behoudt zijn styling wanneer de Note wordt opgebouwd uit de HTML-elementen `p`. Dit is echter semantisch onjuist, omdat een HTML-element `p` geen ander HTML-element `p` mag bevatten. De browser sluit het eerste HTML-element `p` daarom af voor het volgende begint, waardoor de HTML-structuur anders wordt dan bedoeld. Bouw de Note op uit HTML-elementen `div`.',
      },
    },
    status: { type: [] },
  },
};

export const NoteAsSpans: Story = {
  name: 'Note bestaande uit de HTML-elementen span',
  decorators: [CandidateDisableCssDecorator],
  render: () => (
    <>
      Subsidie voor zonnepanelen.
      <AlternativeHTMLNote Component="span" IconComponent="span" ContentComponent="span" icon={errorIcon}>
        De aanvraagperiode voor deze subsidie is gesloten.
      </AlternativeHTMLNote>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'De component behoudt zijn styling wanneer de Note wordt opgebouwd uit de HTML-elementen `span`. Echter wanneer de CSS niet wordt ingeladen, verschijnt de Note direct achter de andere content op dezelfde regel. Hierdoor is voor gebruikers minder duidelijk dat de tekst een aparte opmerking is. Bouw de Note op uit HTML-elementen `div`, zodat de Note ook zonder CSS op een eigen regel staat.',
      },
    },
    status: { type: [] },
  },
};

export const NoteIssueNotAccessibleToEveryone: Story = {
  name: 'Note waarbij alleen het icoon vertelt dat iets niet mag',
  args: {
    children: 'Parkeren in het centrum.',
    icon: (
      <Icon role="img" aria-label="Niet toegestaan">
        <IconAlertCircle />
      </Icon>
    ),
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Alleen het icoon, met `aria-label="Niet toegestaan"`, en de kleur vertellen dat parkeren niet mag. De tekst zelf zegt dat niet. Wie de kleur of het icoon niet herkent, mist deze informatie. Zorg ervoor dat de tekst van de Note op zichzelf duidelijk is.',
      },
    },
    status: { type: [] },
  },
};

export const NoteAsFormFieldDescription: Story = {
  name: 'Note gebruikt als Form Field Description',
  render: (args) => {
    const INPUT_ID = 'c1a0f3a4-2f5c-4a3e-9e0c-7d2c6a1b9f10';
    const DESCRIPTION_ID = `${INPUT_ID}-description`;
    return (
      <>
        <div>
          <label htmlFor={INPUT_ID}>Postcode</label>
        </div>
        <NoteComponent {...args} id={DESCRIPTION_ID} purpose="info">
          Een postcode bestaat uit 4 cijfers, een spatie en 2 letters. Bijvoorbeeld: 1234 AB.
        </NoteComponent>
        <div>
          <input id={INPUT_ID} aria-describedby={DESCRIPTION_ID} type="text" autoComplete="postal-code" />
        </div>
      </>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          'Een Note wordt gebruikt als beschrijving bij een invoerveld. De opvallende stijl trekt onnodig de aandacht. Gebruik hiervoor de Form Field Description component.',
      },
    },
    status: { type: [] },
  },
};

export const NoteAsFormFieldErrorMessage: Story = {
  name: 'Note gebruikt als Form Field Error Message',
  render: (args) => {
    const INPUT_ID = 'd7e4b2c8-6a1f-4c3b-8e5d-2f9a0b7c6e31';
    const ERROR_ID = `${INPUT_ID}-error`;
    return (
      <>
        <div>
          <label htmlFor={INPUT_ID}>Naam</label>
        </div>
        <NoteComponent {...args} id={ERROR_ID} purpose="error">
          Het veld Naam is niet ingevuld. Dit is een verplicht veld.
        </NoteComponent>
        <div>
          <input
            id={INPUT_ID}
            aria-describedby={ERROR_ID}
            aria-invalid="true"
            aria-required="true"
            type="text"
            autoComplete="name"
          />
        </div>
      </>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          'Een Note wordt gebruikt als foutmelding bij een invoerveld. Een Note is bedoeld voor een toelichting bij de inhoud van de pagina, niet voor het resultaat van een actie van de gebruiker. Gebruik voor een foutmelding bij een invoerveld de Form Field Error Message component.',
      },
    },
    status: { type: [] },
  },
};

export const NoteAsAlert: Story = {
  name: 'Note gebruikt als Alert',
  args: {
    children: 'Uw wijzigingen zijn niet opgeslagen. Probeer het opnieuw.',
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Een Note wordt gebruikt voor een melding die verschijnt na een actie van de gebruiker. De Note is geen live region, dus een screenreader kondigt de melding niet aan. Gebruik voor een melding over een actie van de gebruiker de Alert component.',
      },
    },
    status: { type: [] },
  },
};

export const NoteHeadingWithoutHeadingLevel: Story = {
  name: 'Note met heading zonder headingLevel',
  render: (args) => (
    // @ts-expect-error `headingLevel` is required with `heading`, used here only to show what happens without it
    <NoteComponent {...args} heading="Aanvragen is niet meer mogelijk" purpose="error">
      De aanvraagperiode voor deze subsidie is gesloten.
    </NoteComponent>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'De Note heeft een `heading`, maar geen `headingLevel`. Zonder `headingLevel` weet de component niet welk heading-niveau past in de pagina, en wordt de heading niet getoond. Geef `heading` altijd samen met `headingLevel` mee.',
      },
    },
    status: { type: [] },
  },
};

export const NoteHeadingLevel1: Story = {
  name: 'Note met headingLevel 1',
  render: (args) => (
    <>
      <h1>Subsidie voor zonnepanelen</h1>
      <NoteComponent {...args} heading="Aanvragen is niet meer mogelijk" headingLevel={1} purpose="error">
        De aanvraagperiode voor deze subsidie is gesloten.
      </NoteComponent>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'De Note heeft `headingLevel={1}`, terwijl de pagina al een heading op niveau 1 heeft. De heading-structuur klopt daardoor niet meer. Kies een `headingLevel` dat past bij de plek van de Note in de pagina.',
      },
    },
    status: { type: [] },
  },
};

export const NoteMismatchingLanguages: Story = {
  name: 'Note waarvan het lang-attribuut niet overeenkomt met de inhoud',
  args: {
    children: 'De aanvraagperiode voor deze subsidie is gesloten.',
    lang: 'en',
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story:
          'De Note heeft `lang="en"`, maar de tekst is Nederlands. Een screenreader spreekt de Nederlandse tekst uit met een Engelse uitspraak, waardoor de tekst moeilijk te verstaan is. Zorg ervoor dat het HTML-attribuut `lang` overeenkomt met de taal van de inhoud.',
      },
    },
    status: { type: [] },
  },
};

export const NoteLowContrast: Story = {
  name: 'Note met te weinig contrast tussen tekst en achtergrond',
  args: {
    children: 'De aanvraagperiode voor deze subsidie is gesloten.',
    purpose: 'error',
    style: {
      '--nl-note-error-background-color': '#f4c7c3',
      '--nl-note-error-color': '#e57373',
    } as CSSProperties,
  },
  parameters: {
    docs: {
      description: {
        story:
          'De kleur van de tekst en de kleur van de achtergrond hebben te weinig contrast. De tekst is daardoor slecht leesbaar, vooral voor mensen met een visuele beperking. Kies design tokens met een contrastverhouding van minimaal 4.5:1 voor tekst.',
      },
    },
    status: { type: [] },
  },
};
