import { merge } from 'lodash-es';
import { ExampleBodyTextDecorator } from '@nl-design-system-candidate/storybook-shared/src/ExampleBodyTextDecorator';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconAlertCircle } from '@tabler/icons-react';
import type { CSSProperties, PropsWithChildren, ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import '../../components-css/alert-css/src/alert.scss';
import '../../components-css/icon-css/src/icon.scss';
import '../../components-css/button-css/src/button.scss';
import packageJSON from '../../components-react/alert-react/package.json';
import { Alert as AlertComponent } from '../../components-react/alert-react/src/alert';
import { Icon } from '../../components-react/icon-react/src/icon';
import componentMarkdown from '../../docs/alert-docs/docs/component.md?raw';
import reactMeta from '../../docs/alert-docs/stories/alert.react.meta';
import { CandidateDisableCssDecorator } from '@nl-design-system-candidate/storybook-shared/src/CandidateDisableCssDecorator';
import { NonConformingDocsStory } from '@nl-design-system-candidate/storybook-shared/src/custom-docs';
import { Button } from '../../components-react/button-react/src/button';

type ElementName = 'div' | 'p' | 'span';

/**
 * Bouwt de HTML van de Alert na met andere HTML-elementen.
 */
const AlternativeHTMLAlert = ({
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
  // `nl-alert__content` en `nl-alert__message` volgen het HTML-element van de Alert, zodat alleen het gekozen onderdeel afwijkt
  const Wrapper = Component === 'div' && ContentComponent !== 'span' ? 'div' : 'span';
  return (
    <Component className="nl-alert nl-alert--error">
      {icon && <IconComponent className="nl-alert__icon">{icon}</IconComponent>}
      <Wrapper className="nl-alert__content">
        <Wrapper className="nl-alert__message" role="alert">
          <ContentComponent className="nl-alert__body">{children}</ContentComponent>
        </Wrapper>
      </Wrapper>
    </Component>
  );
};
AlternativeHTMLAlert.displayName = 'AlternativeHTMLAlert';

const errorIcon = (
  <Icon>
    <IconAlertCircle />
  </Icon>
);

const meta = {
  ...merge({
    ...reactMeta,

    args: {
      children: 'Uw aanvraag is ontvangen.',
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
          url: 'https://nldesignsystem.nl/alert',
        },
        {
          name: 'Open op GitHub',
          url: packageJSON.homepage,
        },
      ],
    },
  }),
  title: 'Componenten/Alert',
} satisfies Meta<typeof AlertComponent>;

export default meta;

type Story = StoryObj<typeof meta>;

// Evil variant: interactieve content, maar het is niet duidelijk bij het oplezen dat de content interactief is.
// Versus de non-evil variant: interactieve content, maar het is duidelijk bij het oplezen dat de content interactief is.
export const AlertWithInteractiveContentBody: Story = {
  name: 'Alert met interactieve content in de body (TODO)',
  args: {
    children: (
      <>
        Uw sessie verloopt over 2 minuten. <a href="https://example.com/verlengen">Klik hier.</a>
      </>
    ),
    purpose: 'warning',
  },
  parameters: {
    docs: {
      description: {
        story:
          'De Alert heeft een link in de body. Bij het voorlezen van de live region is niet duidelijk dat de tekst "Klik hier" een link is, en de linktekst beschrijft niet waar de link naartoe gaat. Plaats interactieve inhoud in de `footer`, met een linktekst die op zichzelf duidelijk is.',
      },
    },
    status: { type: [] },
  },
};

export const AlertWithInteractiveContentHeading: Story = {
  name: 'Alert met interactieve content in de heading',
  args: {
    children: 'Uw sessie verloopt over 2 minuten.',
    heading: <a href="https://example.com/verlengen">Uw sessie verloopt bijna</a>,
    headingLevel: 2,
    purpose: 'warning',
  },
  parameters: {
    docs: {
      description: {
        story:
          'De heading van de Alert is een link. Een heading is bedoeld om de inhoud van de Alert te beschrijven, niet om een actie aan te bieden. Gebruikers van een screenreader die via headings navigeren, verwachten geen link. Plaats interactieve inhoud in de `footer`.',
      },
    },
    status: { type: [] },
  },
};

export const AlertListItemWithoutPeriods: Story = {
  name: 'Fout: Alert met lijst zonder leestekens',
  args: {
    children: (
      <>
        <p>Het ingevulde wachtwoord voldoet niet aan de eisen. Een wachtwoord moet voldoen aan de volgende eisen:</p>
        <ul>
          <li>Minimaal 8 karakters</li>
          <li>Minimaal 1 hoofdletter</li>
          <li>Minimaal 1 nummer</li>
        </ul>
      </>
    ),
    purpose: 'warning',
  },
  parameters: {
    docs: {
      description: {
        story:
          'De lijstitems eindigen niet met een punt. Voor screenreadergebruikers worden deze items achter elkaar als één lange zin voorgelezen, wat de melding minder duidelijk maakt. Laat elk item eindigen met een punt zodat de items als aparte zinnen worden uitgesproken.',
      },
    },
    status: { type: [] },
  },
};

export const AlertAsParagraphs: Story = {
  name: 'Alert bestaande uit de HTML-elementen p',
  render: () => (
    <AlternativeHTMLAlert Component="p" IconComponent="span" ContentComponent="p" icon={errorIcon}>
      Uw wijzigingen zijn niet opgeslagen. Probeer het opnieuw.
    </AlternativeHTMLAlert>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'De component behoudt zijn styling wanneer de Alert wordt opgebouwd uit de HTML-elementen `p`. Dit is echter semantisch onjuist, omdat een HTML-element `p` geen ander HTML-element `p` mag bevatten. De browser sluit het eerste HTML-element `p` daarom af voor het volgende begint, waardoor de HTML-structuur anders wordt dan bedoeld. Bouw de Alert op uit HTML-elementen `div`.',
      },
    },
    status: { type: [] },
  },
};

export const AlertAsSpans: Story = {
  name: 'Alert bestaande uit de HTML-elementen span',
  decorators: [CandidateDisableCssDecorator],
  render: () => (
    <>
      Uw gegevens zijn verzonden.
      <AlternativeHTMLAlert Component="span" IconComponent="span" ContentComponent="span" icon={errorIcon}>
        Uw wijzigingen zijn niet opgeslagen. Probeer het opnieuw.
      </AlternativeHTMLAlert>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'De component behoudt zijn styling wanneer de Alert wordt opgebouwd uit de HTML-elementen `span`. Echter wanneer de CSS niet wordt ingeladen, verschijnt de Alert direct achter de andere content op dezelfde regel. Hierdoor is voor gebruikers minder duidelijk dat de tekst een aparte melding is. Bouw de Alert op uit HTML-elementen `div`, zodat de Alert ook zonder CSS op een eigen regel staat.',
      },
    },
    status: { type: [] },
  },
};

// Er is een fout, role="alert", aria-label="Fout" in de icon, en die informatie blijkt niet uit de message.
export const AlertIssueNotAccessibleToEveryone: Story = {
  name: 'Alert waarbij alleen het icoon vertelt dat er een fout is',
  args: {
    children: 'Uw wijzigingen.',
    icon: (
      <Icon role="img" aria-label="Fout">
        <IconAlertCircle />
      </Icon>
    ),
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Alleen het icoon, met `aria-label="Fout"`, en de kleur vertellen dat er iets mis is gegaan. De tekst zelf zegt dat niet. Het icoon staat buiten de live region, dus een screenreader leest bij `role="alert"` alleen "Uw wijzigingen." voor. Ook wie de kleur of het icoon niet herkent, mist dat het om een fout gaat. Zorg ervoor dat de tekst van de Alert op zichzelf duidelijk is.',
      },
    },
    status: { type: [] },
  },
};

export const AlertAsFormFieldDescription: Story = {
  name: 'Alert gebruikt als Form Field Description',
  render: (args) => {
    const INPUT_ID = 'c1a0f3a4-2f5c-4a3e-9e0c-7d2c6a1b9f10';
    const DESCRIPTION_ID = `${INPUT_ID}-description`;
    return (
      <>
        <div>
          <label htmlFor={INPUT_ID}>Postcode</label>
        </div>
        <AlertComponent {...args} id={DESCRIPTION_ID} purpose="info">
          Een postcode bestaat uit 4 cijfers, een spatie en 2 letters. Bijvoorbeeld: 1234 AB.
        </AlertComponent>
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
          'Een Alert wordt gebruikt als beschrijving bij een invoerveld. De Alert heeft `role="status"`, waardoor de beschrijving als statusbericht wordt aangekondigd, terwijl er niets veranderd is. De opvallende stijl trekt bovendien onnodig de aandacht. Gebruik hiervoor de Form Field Description component.',
      },
    },
    status: { type: [] },
  },
};

export const AlertAsFormFieldErrorMessage: Story = {
  name: 'Alert gebruikt als Form Field Error Message',
  render: (args) => {
    const INPUT_ID = 'd7e4b2c8-6a1f-4c3b-8e5d-2f9a0b7c6e31';
    const ERROR_ID = `${INPUT_ID}-error`;
    return (
      <>
        <div>
          <label htmlFor={INPUT_ID}>Naam</label>
        </div>
        <AlertComponent {...args} id={ERROR_ID} purpose="error">
          Het veld Naam is niet ingevuld. Dit is een verplicht veld.
        </AlertComponent>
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
          'Een Alert wordt gebruikt als foutmelding bij één invoerveld. De Alert heeft `role="alert"`, dus een screenreader onderbreekt de gebruiker. Bij meerdere invoervelden met een fout worden alle meldingen tegelijk aangekondigd. Gebruik voor een foutmelding bij een invoerveld de Form Field Error Message component.',
      },
    },
    status: { type: [] },
  },
};

export const AlertAsNote: Story = {
  name: 'Alert gebruikt als Note',
  args: {
    children: 'Het stadskantoor is op maandag gesloten.',
    purpose: 'info',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Een Alert wordt gebruikt voor informatie die altijd op de pagina staat en niet het gevolg is van een actie van de gebruiker. De Alert heeft `role="status"`, maar er verandert niets. Gebruik voor vaste informatie de Note component.',
      },
    },
    status: { type: [] },
  },
};

export const AlertWithoutPurpose: Story = {
  name: 'Alert zonder purpose',
  render: (args) => (
    // @ts-expect-error `purpose` is required, used here only to show what happens without it
    <AlertComponent {...args} purpose={undefined}>
      Uw wijzigingen zijn niet opgeslagen. Probeer het opnieuw.
    </AlertComponent>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'De Alert heeft geen `purpose`. De Alert krijgt geen kleuren en geen `role`, dus het is visueel niet duidelijk wat voor melding het is, en een screenreader kondigt de melding niet aan. Geef altijd een `purpose` mee.',
      },
    },
    status: { type: [] },
  },
};

export const AlertRoleStatusPurposeError: Story = {
  name: 'Alert met role status en purpose error',
  args: {
    children: 'Uw wijzigingen zijn niet opgeslagen. Probeer het opnieuw.',
    contentRole: 'status',
    icon: errorIcon,
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Een foutmelding heeft `role="status"`. Een screenreader leest de melding pas voor op een rustig moment, terwijl de gebruiker direct moet weten dat er iets mis is gegaan. Gebruik bij `purpose="error"` de standaard `role="alert"`.',
      },
    },
    status: { type: [] },
  },
};

export const AlertRoleStatusPurposeWarning: Story = {
  name: 'Alert met role status en purpose warning',
  args: {
    children: 'Uw sessie verloopt over 2 minuten.',
    contentRole: 'status',
    purpose: 'warning',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Een waarschuwing heeft `role="status"`. Een screenreader leest de melding pas voor op een rustig moment, terwijl de gebruiker direct moet weten dat er iets dreigt mis te gaan. Gebruik bij `purpose="warning"` de standaard `role="alert"`.',
      },
    },
    status: { type: [] },
  },
};

export const AlertRoleAlertPurposeInfo: Story = {
  name: 'Alert met role alert en purpose info',
  args: {
    children: 'Op 1 januari verandert het tarief voor afvalstoffenheffing.',
    contentRole: 'alert',
    purpose: 'info',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Een informatieve melding heeft `role="alert"`. Een screenreader onderbreekt de gebruiker voor informatie die niet dringend is. Gebruik bij `purpose="info"` de standaard `role="status"`.',
      },
    },
    status: { type: [] },
  },
};

export const AlertRoleAlertPurposeSuccess: Story = {
  name: 'Alert met role alert en purpose success',
  args: {
    children: 'Uw wijzigingen zijn opgeslagen.',
    contentRole: 'alert',
    purpose: 'success',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Een succesmelding heeft `role="alert"`. Een screenreader onderbreekt de gebruiker voor een melding die niet dringend is. Gebruik bij `purpose="success"` de standaard `role="status"`.',
      },
    },
    status: { type: [] },
  },
};

export const AlertHeadingWithoutHeadingLevel: Story = {
  name: 'Alert met heading zonder headingLevel',
  render: (args) => (
    // @ts-expect-error `headingLevel` is required with `heading`, used here only to show what happens without it
    <AlertComponent {...args} heading="Er is een fout opgetreden" purpose="error">
      Uw wijzigingen zijn niet opgeslagen. Probeer het opnieuw.
    </AlertComponent>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'De Alert heeft een `heading`, maar geen `headingLevel`. Zonder `headingLevel` weet de component niet welk heading-niveau past in de pagina, en wordt de heading niet getoond. Geef `heading` altijd samen met `headingLevel` mee.',
      },
    },
    status: { type: [] },
  },
};

export const AlertHeadingLevel1: Story = {
  name: 'Alert met headingLevel 1',
  render: (args) => (
    <>
      <h1>Parkeervergunning aanvragen</h1>
      <AlertComponent {...args} heading="Er is een fout opgetreden" headingLevel={1} purpose="error">
        Uw aanvraag kon niet worden verwerkt. Probeer het opnieuw.
      </AlertComponent>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'De Alert heeft `headingLevel={1}`, terwijl de pagina al een heading op niveau 1 heeft. De heading-structuur klopt daardoor niet meer. Kies een `headingLevel` dat past bij de plek van de Alert in de pagina.',
      },
    },
    status: { type: [] },
  },
};

export const AlertMismatchingLanguages: Story = {
  name: 'Alert waarvan het lang-attribuut niet overeenkomt met de inhoud',
  args: {
    children: 'Uw wijzigingen zijn niet opgeslagen. Probeer het opnieuw.',
    lang: 'en',
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story:
          'De Alert heeft `lang="en"`, maar de tekst is Nederlands. Een screenreader spreekt de Nederlandse tekst uit met een Engelse uitspraak, waardoor de melding moeilijk te verstaan is. Zorg ervoor dat het HTML-attribuut `lang` overeenkomt met de taal van de inhoud.',
      },
    },
    status: { type: [] },
  },
};

// Ik submit → ik krijg een foutmelding → ik heb role="alert" → en de focus gebeurt
export const AlertTabIndexWithRoleAlert: Story = {
  name: 'Alert met tabindex en role alert, die dubbel wordt voorgelezen',
  render: function Render() {
    const alertRef = useRef<HTMLDivElement>(null);
    const [submitCount, setSubmitCount] = useState(0);

    useEffect(() => {
      if (submitCount > 0) {
        alertRef.current?.focus();
      }
    }, [submitCount]);

    // De React component laat de role weg bij tabIndex, daarom is de HTML hier nagebouwd.
    return (
      <>
        {submitCount > 0 && (
          <div className="nl-alert nl-alert--error" ref={alertRef} tabIndex={-1}>
            <div className="nl-alert__content">
              <div className="nl-alert__message" role="alert">
                <div className="nl-alert__body">Uw wijzigingen zijn niet opgeslagen. Probeer het opnieuw.</div>
              </div>
            </div>
          </div>
        )}
        <Button type="button" onClick={() => setSubmitCount((count) => count + 1)}>
          Opslaan
        </Button>
      </>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          'Na het klikken op "Opslaan" krijgt de Alert de focus met `tabindex="-1"`, en heeft de Alert ook `role="alert"`. Een screenreader leest de melding twee keer voor: een keer door de live region, en een keer door de focus. Gebruik bij een Alert die de focus krijgt geen `role`. De React component doet dit automatisch wanneer `tabIndex` is opgegeven.',
      },
    },
    status: { type: [] },
  },
};

export const AlertLowContrast: Story = {
  name: 'Alert met te weinig contrast tussen tekst en achtergrond',
  args: {
    children: 'Uw wijzigingen zijn niet opgeslagen. Probeer het opnieuw.',
    purpose: 'error',
    style: {
      '--nl-alert-error-background-color': '#f4c7c3',
      '--nl-alert-error-color': '#e57373',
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

export const FormFieldErrorMessageNoRolesAnywhere: Story = {
  name: 'Fout: Alert zonder rol bij formulier met Form Field Error Message zonder rol',
};

export const FormFieldErrorMessageRoleAlertInformationStatus: Story = {
  name: 'Fout: Alert met role="alert" voor informatie met lage prioriteit/niet-dringende informatie',
};

export const FormFieldErrorMessageRoleStatusInformationAlert: Story = {
  name: 'Fout: Alert met role="status" voor belangrijke dringende informatie',
};

export const FormFieldErrorMessageAriaLiveOffNoRoleAlert: Story = {
  name: 'Fout: Alert met aria-live=“off” bij formulier waar Alert role="alert" zou moeten hebben',
};

export const FormFieldErrorMessageUpdateWithoutLiveRegionUpdate: Story = {
  name: 'Fout: Inhoud van de Alert wordt vervangen/bijgewerkt via een methode die de live-region niet opnieuw activeert',
};

export const AlertAtTopOfForm: Story = {
  name: 'DOM order: Alert bovenaan een formulier',
};

export const AlertBetweenSections: Story = {
  name: 'DOM order: Alert tussen twee secties',
};
