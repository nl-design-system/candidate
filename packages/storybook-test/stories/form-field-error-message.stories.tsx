import { Paragraph } from '@nl-design-system-candidate/paragraph-react/css';
import { merge } from 'lodash-es';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ExampleBodyTextDecorator } from '@nl-design-system-candidate/storybook-shared/src/ExampleBodyTextDecorator';
import { IconAlertCircle } from '@tabler/icons-react';
import { Code } from '../../components-react/code-react/src/code';
import '../../components-css/code-css/src/code.scss';
import '../../components-css/form-field-error-message-css/src/form-field-error-message.scss';
import '../../components-css/icon-css/src/icon.scss';
import packageJSON from '../../components-react/form-field-error-message-react/package.json';
import { FormFieldErrorMessage } from '../../components-react/form-field-error-message-react/src/form-field-error-message';
import { Icon } from '../../components-react/icon-react/src/icon';
import acceptanceCriteria from '../../docs/form-field-error-message-docs/docs/acceptance-criteria.md?raw';
import componentMarkdown from '../../docs/form-field-error-message-docs/docs/component.md?raw';
import reactMeta from '../../docs/form-field-error-message-docs/stories/form-field-error-message.react.meta';
import tokens from '../../tokens/form-field-error-message-tokens/tokens.json';
import type { AriaRole, PropsWithChildren, ReactNode } from 'react';
import acceptanceCriteriaData from '../../docs/form-field-error-message-docs/stories/acceptance-criteria';
import commonAcceptanceCriteriaData from '@nl-design-system-candidate/storybook-shared/src/common-acceptance-criteria';
import {
  WCAG22_111_NON_TEXT_CONTENT,
  WCAG22_121_AUDIO_ONLY_AND_VIDEO_ONLY_PRERECORDED,
  WCAG22_122_CAPTIONS_PRERECORDED,
  WCAG22_123_AUDIO_DESCRIPTION_OR_MEDIA_ALTERNATIVE_PRERECORDED,
  WCAG22_124_CAPTIONS_LIVE,
  WCAG22_125_AUDIO_DESCRIPTION_PRERECORDED,
  WCAG22_131_INFO_AND_RELATIONSHIPS,
  WCAG22_132_MEANINGFUL_SEQUENCE,
  WCAG22_133_SENSORY_CHARACTERISTICS,
  WCAG22_134_ORIENTATION,
  WCAG22_135_IDENTIFY_INPUT_PURPOSE,
  WCAG22_141_USE_OF_COLOR,
  WCAG22_142_AUDIO_CONTROL,
  WCAG22_143_CONTRAST_MINIMUM,
  WCAG22_144_RESIZE_TEXT,
  WCAG22_145_IMAGES_OF_TEXT,
  WCAG22_1410_REFLOW,
  WCAG22_1411_NON_TEXT_CONTRAST,
  WCAG22_1412_TEXT_SPACING,
  WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
  WCAG22_211_KEYBOARD,
  WCAG22_212_NO_KEYBOARD_TRAP,
  WCAG22_214_CHARACTER_KEY_SHORTCUTS,
  WCAG22_221_TIMING_ADJUSTABLE,
  WCAG22_222_PAUSE_STOP_HIDE,
  WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
  WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
  WCAG22_241_BYPASS_BLOCKS,
  WCAG22_242_PAGE_TITLED,
  WCAG22_243_FOCUS_ORDER,
  WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
  WCAG22_245_MULTIPLE_WAYS,
  WCAG22_246_HEADINGS_AND_LABELS,
  WCAG22_247_FOCUS_VISIBLE,
  WCAG22_251_POINTER_GESTURES,
  WCAG22_252_POINTER_CANCELLATION,
  WCAG22_253_LABEL_IN_NAME,
  WCAG22_254_MOTION_ACTUATION,
  WCAG22_257_DRAGGING_MOVEMENTS,
  WCAG22_258_TARGET_SIZE_MINIMUM,
  WCAG22_311_LANGUAGE_OF_PAGE,
  WCAG22_312_LANGUAGE_OF_PARTS,
  WCAG22_321_ON_FOCUS,
  WCAG22_322_ON_INPUT,
  WCAG22_323_CONSISTENT_NAVIGATION,
  WCAG22_324_CONSISTENT_IDENTIFICATION,
  WCAG22_326_CONSISTENT_HELP,
  WCAG22_331_ERROR_IDENTIFICATION,
  WCAG22_332_LABELS_OR_INSTRUCTIONS,
  WCAG22_333_ERROR_SUGGESTION,
  WCAG22_334_ERROR_PREVENTION_LEGAL_FINANCIAL_DATA,
  WCAG22_337_REDUNDANT_ENTRY,
  WCAG22_338_ACCESSIBLE_AUTHENTICATION_MINIMUM,
  WCAG22_412_NAME_ROLE_VALUE,
  WCAG22_413_STATUS_MESSAGES,
} from '@nl-design-system-candidate/storybook-shared/src/WcagTests';
import { CustomDocsStory } from '@nl-design-system-candidate/storybook-shared/src/custom-docs';

const AlternativeHTMLFormFieldErrorMessage = ({
  Component = 'div',
  IconComponent = 'div',
  ContentComponent = 'div',
  icon,
  children,
  contentId,
  contentRole,
}: PropsWithChildren<{
  Component?: keyof JSX.IntrinsicElements;
  IconComponent?: keyof JSX.IntrinsicElements;
  ContentComponent?: keyof JSX.IntrinsicElements;
  icon?: ReactNode;
  contentId?: string;
  contentRole?: AriaRole;
}>) => (
  <Component className="nl-form-field-error-message">
    {icon && <IconComponent className="nl-form-field-error-message__icon">{icon}</IconComponent>}
    <ContentComponent id={contentId} role={contentRole} className="nl-form-field-error-message__content">
      {children}
    </ContentComponent>
  </Component>
);
AlternativeHTMLFormFieldErrorMessage.displayName = 'AlternativeHTMLFormFieldErrorMessage';

const meta = {
  ...merge({
    ...reactMeta,
    decorators: ExampleBodyTextDecorator,
    globals: {
      dir: 'ltr',
      lang: 'nl',
    },
    parameters: {
      acceptanceCriteria,
      acceptanceCriteriaData: [...acceptanceCriteriaData, ...commonAcceptanceCriteriaData],
      docs: {
        components: {
          DocsStory: CustomDocsStory,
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
          url: 'https://nldesignsystem.nl/form-field-error-message',
        },
        {
          name: 'Open op GitHub',
          url: packageJSON.homepage,
        },
      ],
      testResult: {
        notApplicable: [
          WCAG22_121_AUDIO_ONLY_AND_VIDEO_ONLY_PRERECORDED,
          WCAG22_122_CAPTIONS_PRERECORDED,
          WCAG22_123_AUDIO_DESCRIPTION_OR_MEDIA_ALTERNATIVE_PRERECORDED,
          WCAG22_124_CAPTIONS_LIVE,
          WCAG22_125_AUDIO_DESCRIPTION_PRERECORDED,
          WCAG22_134_ORIENTATION,
          WCAG22_135_IDENTIFY_INPUT_PURPOSE,
          WCAG22_142_AUDIO_CONTROL,
          WCAG22_145_IMAGES_OF_TEXT,
          WCAG22_1411_NON_TEXT_CONTRAST,
          WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
          WCAG22_212_NO_KEYBOARD_TRAP,
          WCAG22_214_CHARACTER_KEY_SHORTCUTS,
          WCAG22_221_TIMING_ADJUSTABLE,
          WCAG22_222_PAUSE_STOP_HIDE,
          WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
          WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
          WCAG22_241_BYPASS_BLOCKS,
          WCAG22_242_PAGE_TITLED,
          WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
          WCAG22_245_MULTIPLE_WAYS,
          WCAG22_246_HEADINGS_AND_LABELS,
          WCAG22_247_FOCUS_VISIBLE,
          WCAG22_251_POINTER_GESTURES,
          WCAG22_252_POINTER_CANCELLATION,
          WCAG22_253_LABEL_IN_NAME,
          WCAG22_254_MOTION_ACTUATION,
          WCAG22_257_DRAGGING_MOVEMENTS,
          WCAG22_258_TARGET_SIZE_MINIMUM,
          WCAG22_311_LANGUAGE_OF_PAGE,
          WCAG22_321_ON_FOCUS,
          WCAG22_322_ON_INPUT,
          WCAG22_323_CONSISTENT_NAVIGATION,
          WCAG22_324_CONSISTENT_IDENTIFICATION,
          WCAG22_326_CONSISTENT_HELP,
          WCAG22_331_ERROR_IDENTIFICATION,
          WCAG22_332_LABELS_OR_INSTRUCTIONS,
          WCAG22_333_ERROR_SUGGESTION,
          WCAG22_334_ERROR_PREVENTION_LEGAL_FINANCIAL_DATA,
          WCAG22_337_REDUNDANT_ENTRY,
          WCAG22_338_ACCESSIBLE_AUTHENTICATION_MINIMUM,
          WCAG22_412_NAME_ROLE_VALUE,
        ],
      },
      tokens,
    },
  }),
  title: 'Componenten/Form Field Error Message',
} satisfies Meta<typeof FormFieldErrorMessage>;

export default meta;

type Story = StoryObj<typeof meta>;

export const FormFieldErrorMessageShort: Story = {
  name: 'Form Field Error Message met een korte foutmelding bij een niet-ingevuld veld',
  render: () => {
    const INPUT_ID = '12c0d13c-80f3-4744-8ba1-dbf1d0c003c0';
    const ERROR_ID = `${INPUT_ID}-error`;
    return (
      <>
        <div>
          <label htmlFor={INPUT_ID}>Naam</label>
        </div>
        <FormFieldErrorMessage contentId={ERROR_ID}>
          Het veld Naam is niet ingevuld. Dit is een verplicht veld.
        </FormFieldErrorMessage>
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
    acceptanceCriteriaList: [
      'fc238498-2c3e-4187-bbbb-999d53fd5f19', // geldt voor alle stories
      '130fe27f-7630-40db-a479-963c86298b88', // geldt voor alle stories
      'e5c4ef36-5555-49e4-967f-f7b9e6d89b70',
      '99f56c88-a693-4841-83f8-f41618c8d734',
      'b690ee59-cc33-4f93-a71b-a6ab10a89e07',
      'e5c4ef36-5555-49e4-967f-f7b9e6d89b70', // geldt voor alle stories
      '99f56c88-a693-4841-83f8-f41618c8d734', // geldt voor alle stories
      'b690ee59-cc33-4f93-a71b-a6ab10a89e07', // geldt voor alle stories van de React en HTML component, niet per se voor Web Component in de toekomst
      '0d27fb23-e119-4547-93a0-d230661880d7',
      'd4605c1b-bd63-492b-9da4-8bf8a468bfb9', // geldt voor alle stories
      'e786e707-6c44-4d86-996b-f804983171e9', // geldt voor alle stories
      'c6dc7a97-a1ab-467a-a60c-e42dc089c141', // geldt voor alle stories
      'c0a1405a-43fc-4abf-a742-dc20b58f3eb7', // geldt voor alle stories, behalve forced colors mode, daar "not applicable" in principe, omdat forced colors mode ook low contrast mode kan zijn
      'c7844d4e-a2fc-4dbe-a138-e0f6a6cd1b49', // TODO: geldt voor alle stories, maar moet eigenlijk per individuele story beoordeeld worden
      '207f2245-6163-41ee-9d99-571d63305259', // TODO: geldt voor alle stories, maar moet eigenlijk per individuele story beoordeeld worden
      'b459074a-2b78-4f0a-9c7f-dad68f1afafa', // geldt voor alle stories
      'b5dc4cd8-3461-471d-8d70-37f4da0ab55e', // geldt voor alle stories
      '1f655eaf-ddd4-4fea-9652-2d95155370ae', // geldt voor alle stories
    ],
    docs: {
      description: {
        story:
          'Een korte foutmelding is gekoppeld aan het invoerveld via het WAI-ARIA-attribuut `aria-describedby`. Een screenreader leest de foutmelding voor bij focus op het invoerveld.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-09-29',
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      notTested: [WCAG22_413_STATUS_MESSAGES],
    },
  },
};

export const FormFieldErrorMessageLong: Story = {
  name: 'Form Field Error Message met een lange foutmelding bij een niet-ingevuld veld',
  render: () => {
    const INPUT_ID = '9d61ec7c-71da-4087-8eaf-dd48eb08dd41';
    const ERROR_ID = `${INPUT_ID}-error`;
    return (
      <>
        <div>
          <label htmlFor={INPUT_ID}>Naam</label>
        </div>
        <FormFieldErrorMessage contentId={ERROR_ID}>
          Er is een probleem opgetreden bij het verwerken van uw gegevens. Het veld Naam is verplicht en mag niet leeg
          blijven. Vul het veld Naam in met uw volledige voor- en achternaam (bijv. Jan de Vries). Controleer of er geen
          onbedoelde spaties of leestekens in het veld staan.
        </FormFieldErrorMessage>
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
    acceptanceCriteriaList: ['fc238498-2c3e-4187-bbbb-999d53fd5f19', '130fe27f-7630-40db-a479-963c86298b88'],
    docs: {
      description: {
        story:
          'Een lange foutmelding is gekoppeld aan het invoerveld via het WAI-ARIA-attribuut `aria-describedby`. De tekst loopt over meerdere regels en blijft leesbaar. Een screenreader leest de foutmelding voor bij focus op het invoerveld.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-09-29',
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      notTested: [WCAG22_413_STATUS_MESSAGES],
    },
  },
};

export const FormFieldErrorMessageMultiple: Story = {
  name: "Form Field Error Message met een foutmelding van meerdere alinea's bij een niet-ingevuld veld",
  render: () => {
    const INPUT_ID = 'b52407e5-cab3-4a91-8f50-907ddf6f43dd';
    const ERROR_ID = `${INPUT_ID}-error`;
    return (
      <>
        <div>
          <label htmlFor={INPUT_ID}>Naam</label>
        </div>
        <FormFieldErrorMessage contentId={ERROR_ID}>
          <p>
            Er is een probleem opgetreden bij het verwerken van uw gegevens. Het veld Naam is verplicht en mag niet leeg
            blijven. Dit veld wordt gebruikt om uw identiteit te verifiëren.
          </p>
          <p>
            Vul het veld Naam in met uw volledige voor- en achternaam (bijv. Jan de Vries). Controleer of er geen
            onbedoelde spaties of leestekens in het veld staan.
          </p>
          <p>Wilt u hulp? Neem dan contact op met onze klantenservice.</p>
        </FormFieldErrorMessage>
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
    acceptanceCriteriaList: ['fc238498-2c3e-4187-bbbb-999d53fd5f19', '130fe27f-7630-40db-a479-963c86298b88'],
    docs: {
      description: {
        story:
          "Een foutmelding bestaande uit meerdere alinea's is gekoppeld aan het invoerveld. De alinea's zijn visueel van elkaar gescheiden.",
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-09-29',
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      notTested: [WCAG22_413_STATUS_MESSAGES],
    },
  },
};

export const FormFieldErrorMessageWithParagraphComponent: Story = {
  name: 'Form Field Error Message met een NL Paragraph-component (TODO)',
  render: () => {
    const INPUT_ID = '835bd650-04bf-41e8-b1f6-0ad5d2d3bdfd';
    const ERROR_ID = `${INPUT_ID}-error`;
    return (
      <>
        <div>
          <label htmlFor={INPUT_ID}>Postcode</label>
        </div>
        <FormFieldErrorMessage contentId={ERROR_ID}>
          <Paragraph>
            Het veld Postcode is niet ingevuld. Vul je postcode in. Een postcode bestaat uit 4 cijfers en 2 letters.
          </Paragraph>
        </FormFieldErrorMessage>
        <div>
          <input
            id={INPUT_ID}
            aria-describedby={ERROR_ID}
            aria-invalid="true"
            aria-required="true"
            type="text"
            autoComplete="postal-code"
          />
        </div>
      </>
    );
  },
  parameters: {
    acceptanceCriteriaList: ['fc238498-2c3e-4187-bbbb-999d53fd5f19', '130fe27f-7630-40db-a479-963c86298b88'],
    docs: {
      description: {
        story:
          'De foutmelding bestaat uit één alinea. De foutmelding heeft dezelfde kleur en typografie als de standaard tekst in het ontwerp. De kleur en typografie van de tekst in de NL Paragraph-component komen overeen met het design van de Form Field Error Message.',
      },
    },
    status: { type: [] },
    // TODO: Remove when story is no longer (TODO) because NL Component support is implemented
    chromatic: { disableSnapshot: true },
  },
};

export const FormFieldErrorMessageWithTwoParagraphComponent: Story = {
  name: 'Form Field Error Message met twee NL Paragraph-componenten (TODO)',
  render: () => {
    const INPUT_ID = '80483e44-a765-4871-bba8-6c504afdf67f';
    const ERROR_ID = `${INPUT_ID}-error`;
    return (
      <>
        <div>
          <label htmlFor={INPUT_ID}>Postcode</label>
        </div>
        <FormFieldErrorMessage contentId={ERROR_ID}>
          <Paragraph>Het veld Postcode is niet ingevuld.</Paragraph>
          <Paragraph>Een postcode bestaat uit 4 cijfers, een spatie en 2 letters. Bijvoorbeeld: 1234 AB.</Paragraph>
        </FormFieldErrorMessage>
        <div>
          <input
            id={INPUT_ID}
            aria-describedby={ERROR_ID}
            aria-invalid="true"
            aria-required="true"
            type="text"
            autoComplete="postal-code"
          />
        </div>
      </>
    );
  },
  parameters: {
    acceptanceCriteriaList: ['fc238498-2c3e-4187-bbbb-999d53fd5f19', '130fe27f-7630-40db-a479-963c86298b88'],
    docs: {
      description: {
        story:
          "De foutmelding bestaat uit twee alinea's met duidelijke ruimte ertussen. De foutmelding heeft dezelfde kleur en typografie als de standaard tekst in het ontwerp. De stijl van de tekst in de NL Paragraph-componenten word overgenomen van de NL Form Field Error Message-component.",
      },
    },
    status: { type: [] },
    // TODO: Remove when story is no longer (TODO) because NL Component support is implemented
    chromatic: { disableSnapshot: true },
  },
};

export const FormFieldErrorMessageLangLTR: Story = {
  name: 'Form Field Error Message in het Engels',
  globals: { dir: 'ltr', lang: 'en' },
  render: () => {
    const INPUT_ID = '2b86a101-cfd0-4542-8bff-c84f17718b08';
    const ERROR_ID = `${INPUT_ID}-error`;
    return (
      <>
        <div>
          <label htmlFor={INPUT_ID}>Postcode</label>
        </div>
        <FormFieldErrorMessage contentId={ERROR_ID} lang="en">
          The postal code is not valid. A valid postal code consists of four digits, a space and two letters, for
          example: 1234 AB.
        </FormFieldErrorMessage>
        <div>
          <input
            id={INPUT_ID}
            aria-describedby={ERROR_ID}
            aria-invalid="true"
            aria-required="true"
            type="text"
            autoComplete="postal-code"
          />
        </div>
      </>
    );
  },
  parameters: {
    acceptanceCriteriaList: [
      'fc238498-2c3e-4187-bbbb-999d53fd5f19',
      '130fe27f-7630-40db-a479-963c86298b88',
      'e7c5e770-08ab-4882-a3ce-6b5da83e0c5f',
    ],
    docs: {
      description: {
        story:
          'De foutmelding staat in het Engels, terwijl de rest van de pagina in het Nederlands is. De afwijkende taal is expliciet aangegeven, zodat de tekst correct wordt uitgesproken door een screenreader. De afwijkende taal is aangegeven met het HTML-attribuut `lang`.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-09-29',
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      notTested: [WCAG22_413_STATUS_MESSAGES],
    },
  },
};

export const FormFieldErrorMessageLangRTL: Story = {
  name: 'Form Field Error Message in het Arabisch',
  globals: { dir: 'ltr', lang: 'ar' },
  render: () => {
    const INPUT_ID = 'f8e978bc-c230-430c-80ea-9d86c6189a85';
    const ERROR_ID = `${INPUT_ID}-error`;
    return (
      <>
        <div lang="ar" dir="rtl">
          <label htmlFor={INPUT_ID}>الرمز البريدي</label>
        </div>
        <FormFieldErrorMessage contentId={ERROR_ID} lang="ar" dir="rtl">
          حقل الرمز البريدي غير مملوء في هذا الحقل لا يمكن أن يكون فارغا.
        </FormFieldErrorMessage>
        <div lang="ar" dir="rtl">
          <input
            id={INPUT_ID}
            aria-describedby={ERROR_ID}
            aria-invalid="true"
            aria-required="true"
            type="text"
            autoComplete="postal-code"
          />
        </div>
      </>
    );
  },
  parameters: {
    acceptanceCriteriaList: [
      'fc238498-2c3e-4187-bbbb-999d53fd5f19',
      '130fe27f-7630-40db-a479-963c86298b88',
      'db46b84e-c927-4fe4-9129-6581d369aceb',
    ],
    docs: {
      description: {
        story:
          'De foutmelding is in het Arabisch, een taal met een andere schrijf- en leesrichting. De richting van de tekst past bij de de taal. De taal is aangegeven met het HTML-attribuut `lang`. De richting is aangegeven met het HTML-attribuut `dir`, zodat de tekst van rechts naar links wordt weergegeven.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-09-29',
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      notTested: [WCAG22_413_STATUS_MESSAGES],
    },
  },
};

export const FormFieldErrorMessageVerticalText: Story = {
  name: 'Form Field Error Message in het Japans',
  globals: { dir: 'ltr', lang: 'ja', writingMode: 'vertical-rl' },
  render: () => {
    const INPUT_ID = 'df11119a-1b3d-4b64-b4fc-d36cf74c93db';
    const ERROR_ID = `${INPUT_ID}-error`;
    return (
      <>
        <div>
          <label htmlFor={INPUT_ID}>郵便番号</label>
        </div>
        <FormFieldErrorMessage contentId={ERROR_ID} lang="ja">
          郵便番号フィールドは入力されていません。このフィールドは空にはなりません。
        </FormFieldErrorMessage>
        <div>
          <input
            id={INPUT_ID}
            aria-describedby={ERROR_ID}
            aria-invalid="true"
            aria-required="true"
            type="text"
            autoComplete="postal-code"
          />
        </div>
      </>
    );
  },
  parameters: {
    acceptanceCriteriaList: [
      'fc238498-2c3e-4187-bbbb-999d53fd5f19',
      '130fe27f-7630-40db-a479-963c86298b88',
      'ef625a00-8dd7-402d-bedd-acfad6311a8e',
    ],
    docs: {
      description: {
        story:
          'De hele pagina staat in verticale tekstrichting, aangezet via de CSS-eigenschap `writingMode`. Het label, de foutmelding en het invoerveld passen zich allemaal aan de verticale richting aan. De taal is aangegeven met het HTML-attribuut `lang`.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-09-29',
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      notTested: [WCAG22_413_STATUS_MESSAGES],
    },
  },
};

export const FormFieldErrorMessageVerticalTextWithIcon: Story = {
  name: 'Form Field Error Message in het Japans met een icoon',
  globals: { dir: 'ltr', lang: 'ja', writingMode: 'vertical-rl' },
  render: () => {
    const INPUT_ID = '4a80808e-7b27-4f47-aeea-58bd430f06d3';
    const ERROR_ID = `${INPUT_ID}-error`;
    return (
      <>
        <div>
          <label htmlFor={INPUT_ID}>郵便番号</label>
        </div>
        <FormFieldErrorMessage
          contentId={ERROR_ID}
          lang="ja"
          icon={
            <Icon>
              <IconAlertCircle />
            </Icon>
          }
        >
          郵便番号フィールドは入力されていません。このフィールドは空にはなりません。
        </FormFieldErrorMessage>
        <div>
          <input
            id={INPUT_ID}
            aria-describedby={ERROR_ID}
            aria-invalid="true"
            aria-required="true"
            type="text"
            autoComplete="postal-code"
          />
        </div>
      </>
    );
  },
  parameters: {
    acceptanceCriteriaList: [
      'df6b87a1-a564-41c1-9de2-5ec21b360e4c',
      'fc238498-2c3e-4187-bbbb-999d53fd5f19',
      '130fe27f-7630-40db-a479-963c86298b88',
    ],
    docs: {
      description: {
        story:
          'De hele pagina staat in verticale tekstrichting. Het icoon blijft correct gepositioneerd naast de tekst wanneer de foutmelding verticaal wordt weergegeven.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-09-29',
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      notTested: [WCAG22_413_STATUS_MESSAGES],
    },
  },
};

export const FormFieldErrorMessageLargeText: Story = {
  name: 'Form Field Error Message met 200% pagina-zoom',
  render: () => {
    const INPUT_ID = 'a6017b2a-3491-4c16-983f-e50f226c7624';
    const ERROR_ID = `${INPUT_ID}-error`;
    return (
      <>
        <div>
          <label htmlFor={INPUT_ID}>Postcode</label>
        </div>
        <FormFieldErrorMessage contentId={ERROR_ID}>
          Een postcode bestaat uit 4 cijfers, een spatie en 2 letters. Bijvoorbeeld: 1234 AB.
        </FormFieldErrorMessage>
        <div>
          <input
            id={INPUT_ID}
            aria-describedby={ERROR_ID}
            aria-invalid="true"
            aria-required="true"
            type="text"
            autoComplete="postal-code"
          />
        </div>
      </>
    );
  },
  globals: { zoom: 2 },
  parameters: {
    acceptanceCriteriaList: [
      'fc238498-2c3e-4187-bbbb-999d53fd5f19',
      '130fe27f-7630-40db-a479-963c86298b88',
      '651fc175-1d61-4fa6-ac95-32cba79a72a9',
    ],
    docs: {
      description: {
        story:
          'De pagina is gezoomd naar 200% via de browser (paginazoom), waardoor zowel de tekst als het invoerveld twee keer zo groot worden. De foutmelding blijft goed leesbaar en loopt niet buiten de ruimte van het element.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-09-29',
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_1410_REFLOW,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      notTested: [WCAG22_413_STATUS_MESSAGES],
    },
  },
};

export const FormFieldErrorMessageTextZoom: Story = {
  name: 'Form Field Error Message met 200% tekstgrootte',
  render: () => {
    const INPUT_ID = 'd1ac9f3b-2e6d-4a89-9d51-7b6a4e2c3f10';
    const ERROR_ID = `${INPUT_ID}-error`;
    return (
      <>
        <div>
          <label htmlFor={INPUT_ID}>Postcode</label>
        </div>
        <FormFieldErrorMessage contentId={ERROR_ID}>
          Een postcode bestaat uit 4 cijfers, een spatie en 2 letters. Bijvoorbeeld: 1234 AB.
        </FormFieldErrorMessage>
        <div>
          <input
            id={INPUT_ID}
            aria-describedby={ERROR_ID}
            aria-invalid="true"
            aria-required="true"
            type="text"
            autoComplete="postal-code"
          />
        </div>
      </>
    );
  },
  globals: { fontSize: '32px' },
  parameters: {
    acceptanceCriteriaList: ['fc238498-2c3e-4187-bbbb-999d53fd5f19', '130fe27f-7630-40db-a479-963c86298b88'],
    docs: {
      description: {
        story:
          'De standaard tekstgrootte van de pagina is vergroot van 16px naar 32px, zoals bij een gebruikersvoorkeur voor grotere tekst ([WCAG-criterium 1.4.4 Herschalen van tekst](https://nldesignsystem.nl/wcag/1.4.4/)). Alleen de tekst, die in `rem` is opgegeven, wordt hierdoor groter; het invoerveld schaalt niet automatisch mee. De foutmelding blijft goed leesbaar en loopt niet buiten de ruimte van het element. Deze story is alleen los te bekijken, niet op de documentatiepagina, omdat de tekstgrootte op paginaniveau wordt ingesteld.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-09-29',
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      notTested: [WCAG22_413_STATUS_MESSAGES],
    },
  },
};

export const FormFieldErrorMessageAboveTextInput: Story = {
  name: 'Form Field Error Message boven het invoerveld in de Form Field',
  render: () => {
    const INPUT_ID = 'ddad9b21-b4c7-4a91-bfef-6d8a9e52a37f';
    const ERROR_ID = `${INPUT_ID}-error`;
    return (
      <>
        <div>
          <label htmlFor={INPUT_ID}>Postcode</label>
        </div>
        <FormFieldErrorMessage contentId={ERROR_ID}>
          Het veld Postcode is niet ingevuld. Dit veld mag niet leeg zijn.
        </FormFieldErrorMessage>
        <div>
          <input
            id={INPUT_ID}
            aria-describedby={ERROR_ID}
            aria-invalid="true"
            aria-required="true"
            type="text"
            autoComplete="postal-code"
          />
        </div>
      </>
    );
  },
  parameters: {
    acceptanceCriteriaList: ['fc238498-2c3e-4187-bbbb-999d53fd5f19', '130fe27f-7630-40db-a479-963c86298b88'],
    docs: {
      description: {
        story:
          'De foutmelding staat direct boven het invoerveld, tussen het label en het veld. Zo ziet de bezoeker meteen welke invoer fout is en wordt de melding ook goed voorgelezen bij focus op het invoerveld.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-09-29',
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      notTested: [WCAG22_413_STATUS_MESSAGES],
    },
  },
};

export const FormFieldErrorMessageBelowTextInputViaStyling: Story = {
  name: 'Form Field Error Message door styling onder het invoerveld (niet aangeraden)',
  render: () => {
    const INPUT_ID = 'fe64277e-ad96-4bdb-ad91-a6fa8c284456';
    const ERROR_ID = `${INPUT_ID}-error`;
    return (
      <div className="utrecht-form-field" style={{ display: 'flex', flexDirection: 'column' }}>
        <div>
          <label htmlFor={INPUT_ID}>Postcode</label>
        </div>
        <FormFieldErrorMessage contentId={ERROR_ID} style={{ order: 2 }}>
          Het veld Postcode is niet ingevuld. Dit veld mag niet leeg zijn.
        </FormFieldErrorMessage>
        <div style={{ order: 1 }}>
          <input
            id={INPUT_ID}
            aria-describedby={ERROR_ID}
            aria-invalid="true"
            aria-required="true"
            type="text"
            autoComplete="postal-code"
          />
        </div>
      </div>
    );
  },
  parameters: {
    acceptanceCriteriaList: ['fc238498-2c3e-4187-bbbb-999d53fd5f19'],
    docs: {
      description: {
        story:
          'De foutmelding staat visueel onder het invoerveld, terwijl deze in de code boven het veld staat. Voor screenreadergebruikers kan dat verwarrend zijn omdat de melding niet in de logische volgorde wordt gelezen. De oplossing is om de foutmelding in de juiste plaats in de DOM te houden en niet alleen door styling te verschuiven.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-09-29',
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      notTested: [WCAG22_413_STATUS_MESSAGES],
    },
  },
};

export const FormFieldErrorMessageWordBreak: Story = {
  name: 'Form Field Error Message met woorden die niet op 1 regel passen',
  render: () => {
    const INPUT_ID = 'f2e172a1-f073-49bd-98e0-d72ff5e8229d';
    const ERROR_ID = `${INPUT_ID}-error`;
    return (
      <>
        <div>
          <label htmlFor={INPUT_ID}>Naam</label>
        </div>
        <FormFieldErrorMessage contentId={ERROR_ID}>
          De onvolledigheidscontrolemechanismevalidatieprocedure heeft geconstateerd dat het veld Naam niet is ingevuld.
          Dit resulteert in een onacceptabele gegevensverwerkingsfoutmelding binnen ons geïntegreerde
          automatiseringsplatform voor klantgegevensbeheer.
        </FormFieldErrorMessage>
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
    acceptanceCriteriaList: [
      'fc238498-2c3e-4187-bbbb-999d53fd5f19',
      '130fe27f-7630-40db-a479-963c86298b88',
      '09025312-2f1a-4f30-8f06-8a8ff8d3dc86',
      '982229f0-d889-472b-acb4-4e61961405ba',
    ],
    docs: {
      description: {
        story:
          'De foutmelding bevat buitengewoon lange woorden. Woorden worden afgebroken aan het einde van de regel en vervolgd op de volgende regel.  Tekst valt niet buiten beeld.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-09-29',
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      notTested: [WCAG22_413_STATUS_MESSAGES],
    },
  },
};

export const FormFieldErrorMessageSmallViewport: Story = {
  name: 'Form Field Error Message in een kleine viewport',
  globals: { viewport: { value: 'wcag400' } },
  render: () => {
    const INPUT_ID = 'a9f05006-7dad-4ceb-ac68-414fce9483b2';
    const ERROR_ID = `${INPUT_ID}-error`;
    return (
      <>
        <div>
          <label htmlFor={INPUT_ID}>Naam</label>
        </div>
        <FormFieldErrorMessage contentId={ERROR_ID}>
          Er is een probleem opgetreden bij het verwerken van uw gegevens. Het veld Naam is verplicht en mag niet leeg
          blijven. Vul het veld Naam in met uw volledige voor- en achternaam (bijv. Jan de Vries). Controleer of er geen
          onbedoelde spaties of leestekens in het veld staan.
        </FormFieldErrorMessage>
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
    acceptanceCriteriaList: [
      'fc238498-2c3e-4187-bbbb-999d53fd5f19',
      '130fe27f-7630-40db-a479-963c86298b88',
      '982229f0-d889-472b-acb4-4e61961405ba',
      '0fb6490a-169a-43f5-92e5-c0e6575bc893',
    ],
    docs: {
      description: {
        story:
          'De lange foutmelding is in een kleine viewport te zien zonder dat er tekst buiten het beeld valt. De boodschap blijft leesbaar omdat deze over meerdere regels wordt verdeeld. De kleine viewport is vergelijkbaar met 400% zoom. Er valt geen tekst buiten beeld aan de rechterkant, en aan de onderkant is scrollen mogelijk.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-09-29',
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      notTested: [WCAG22_413_STATUS_MESSAGES],
    },
  },
};

export const FormFieldErrorMessageForcedColorsMode: Story = {
  name: 'Form Field Error Message in Forced Colors mode',
  globals: { forcedColors: 'active' },
  render: () => {
    const INPUT_ID = 'd3b795be-4989-4c6c-b248-ff0543fb0ea4';
    const ERROR_ID = `${INPUT_ID}-error`;
    return (
      <>
        <div>
          <label htmlFor={INPUT_ID}>Naam</label>
        </div>
        <FormFieldErrorMessage
          contentId={ERROR_ID}
          icon={
            <Icon>
              <IconAlertCircle />
            </Icon>
          }
        >
          Het veld Naam is niet ingevuld. Dit is een verplicht veld.
        </FormFieldErrorMessage>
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
    acceptanceCriteriaList: [
      'df6b87a1-a564-41c1-9de2-5ec21b360e4c',
      'fc238498-2c3e-4187-bbbb-999d53fd5f19',
      '130fe27f-7630-40db-a479-963c86298b88',
      'd0f97da6-9c70-45fb-b825-b71d651942da',
    ],
    docs: {
      description: {
        story:
          'De foutmelding blijft goed leesbaar in de modus voor hoge contrastkleurinstellingen. De tekstkleur past zich aan de systeemkleuren aan, zodat de boodschap ook in deze weergave duidelijk te zien is. Dit is een gesimuleerde weergave binnen Storybook (via de toolbar-knop "Forced Colors"), controleer voor definitieve verificatie ook de echte Forced Colors mode via de browser DevTools of het besturingssysteem.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-09-29',
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      notTested: [WCAG22_413_STATUS_MESSAGES],
    },
  },
};

export const FormFieldErrorMessageWithCode: Story = {
  name: 'Form Field Error Message met een code fragment',
  globals: { dir: 'ltr', lang: 'nl' },
  render: () => {
    const INPUT_ID = '0ff8ae30-03e1-46d8-a55c-864b730a66da';
    const ERROR_ID = `${INPUT_ID}-error`;
    return (
      <>
        <div>
          <label htmlFor={INPUT_ID}>Design Tokens JSON</label>
        </div>
        <FormFieldErrorMessage contentId={ERROR_ID}>
          <Paragraph>
            <Code lang="en" dir="ltr">
              SyntaxError: JSON.parse: unexpected end of data at line 1 column 1 of the JSON data
            </Code>
          </Paragraph>
        </FormFieldErrorMessage>
        <div>
          <textarea id={INPUT_ID} aria-describedby={ERROR_ID} aria-invalid="true" />
        </div>
      </>
    );
  },
  parameters: {
    acceptanceCriteriaList: ['fc238498-2c3e-4187-bbbb-999d53fd5f19', '130fe27f-7630-40db-a479-963c86298b88'],
    docs: {
      description: {
        story:
          'De foutmelding bevat Code binnen een Paragraph. De tekst wordt verspreid over meerdere regels en de regelafstand is voldoende. De foutmelding bevat een HTML-element `code` binnen een HTML-element `p` in de tekst.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-09-29',
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      notTested: [WCAG22_413_STATUS_MESSAGES],
    },
  },
};

export const FormFieldErrorMessageWithIcon: Story = {
  name: 'Form Field Error Message met een icoon',
  render: () => {
    const INPUT_ID = 'c53ddae8-5165-46e6-8e5c-868e5da59503';
    const ERROR_ID = `${INPUT_ID}-error`;
    return (
      <>
        <div>
          <label htmlFor={INPUT_ID}>Naam</label>
        </div>
        <FormFieldErrorMessage
          contentId={ERROR_ID}
          icon={
            <Icon>
              <IconAlertCircle />
            </Icon>
          }
        >
          Het veld Naam is niet ingevuld. Dit is een verplicht veld.
        </FormFieldErrorMessage>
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
    acceptanceCriteriaList: [
      'df6b87a1-a564-41c1-9de2-5ec21b360e4c',
      'fc238498-2c3e-4187-bbbb-999d53fd5f19',
      '130fe27f-7630-40db-a479-963c86298b88',
    ],
    docs: {
      description: {
        story:
          'De foutmelding heeft een icoon naast de tekst. Het icoon is decoratief en wordt niet voorgelezen voor screenreadergebruikers, omdat de tekst zelf al de volledige boodschap overbrengt. Het icoon is verborgen middels het WAI-ARIA-attribuut `aria-hidden="true"`.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-09-29',
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      notTested: [WCAG22_413_STATUS_MESSAGES],
    },
  },
};

export const FormFieldErrorMessageCompact: Story = {
  name: 'Beknopte Form Field Error Message bestaande uit een enkele HTML-element p',
  render: () => {
    const INPUT_ID = 'FormFieldErrorMessageCompact';
    const ERROR_ID = `${INPUT_ID}-error`;
    return (
      <>
        <div>
          <label htmlFor={INPUT_ID}>Naam</label>
        </div>
        <p id={ERROR_ID} className="nl-form-field-error-message">
          Het veld Naam is niet ingevuld. Dit is een verplicht veld.
        </p>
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
    acceptanceCriteriaList: ['fc238498-2c3e-4187-bbbb-999d53fd5f19', '130fe27f-7630-40db-a479-963c86298b88'],
    docs: {
      description: {
        story:
          'De kleur en typografie van de component komen overeen met het design van de Form Field Error Message. De foutmelding is een beknopte versie van de Form Field Error Message-component en is opgebouwd uit een enkele HTML-element `p`. De kleur, typografie en de witruimte boven en onder de Form Field Error Message is niet anders, dan wanneer de volledige component HTML wordt gebruikt.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-09-29',
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      notTested: [WCAG22_413_STATUS_MESSAGES],
    },
  },
};

export const FormFieldErrorMessageParagraphElementWrapper: Story = {
  name: 'Form Field Error Message waarvan de component bestaat uit het HTML-element p',
  render: () => {
    const INPUT_ID = 'FormFieldErrorMessageParagraphElementWrapper';
    const ERROR_ID = `${INPUT_ID}-error`;
    return (
      <>
        <div>
          <label htmlFor={INPUT_ID}>Naam</label>
        </div>
        <AlternativeHTMLFormFieldErrorMessage
          Component="p"
          IconComponent="span"
          ContentComponent="span"
          contentId={ERROR_ID}
          icon={
            <Icon>
              <IconAlertCircle />
            </Icon>
          }
        >
          Het veld Naam is niet ingevuld. Dit is een verplicht veld.
        </AlternativeHTMLFormFieldErrorMessage>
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
    acceptanceCriteriaList: [
      'fc238498-2c3e-4187-bbbb-999d53fd5f19',
      '130fe27f-7630-40db-a479-963c86298b88',
      '7eb4a112-4a17-45d1-a178-7ab973cb3a5d',
    ],
    docs: {
      description: {
        story:
          'De kleur en typografie van de component komen overeen met het design van de Form Field Error Message. De foutmelding is opgebouwd uit het HTML-element `p` met daarbinnen de HTML-elementen `span`. De kleur, typografie en de witruimte boven en onder de Form Field Error Message is niet anders, dan wanneer het HTML-element `div` wordt gebruikt.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-09-29',
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      notTested: [WCAG22_413_STATUS_MESSAGES],
    },
  },
};

export const FormFieldErrorMessageParagraphElementIcon: Story = {
  name: 'Form Field Error Message waarvan de Icon bestaat uit het HTML-element p',
  render: () => {
    const INPUT_ID = 'FormFieldErrorMessageParagraphElementIcon';
    const ERROR_ID = `${INPUT_ID}-error`;
    return (
      <>
        <div>
          <label htmlFor={INPUT_ID}>Naam</label>
        </div>
        <AlternativeHTMLFormFieldErrorMessage
          Component="div"
          IconComponent="p"
          ContentComponent="div"
          contentId={ERROR_ID}
          icon={
            <Icon>
              <IconAlertCircle />
            </Icon>
          }
        >
          Het veld Naam is niet ingevuld. Dit is een verplicht veld.
        </AlternativeHTMLFormFieldErrorMessage>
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
    acceptanceCriteriaList: ['fc238498-2c3e-4187-bbbb-999d53fd5f19', '130fe27f-7630-40db-a479-963c86298b88'],
    docs: {
      description: {
        story:
          'De kleur en typografie van de component komen overeen met het design van de Form Field Error Message. Het icoon van de foutmelding is opgemaakt met het HTML-element `p`. De andere elementen zijn opgebouwd uit de HTML-elementen `div`. De kleur, typografie en de witruimte boven en onder de Form Field Error Message is niet anders, dan wanneer het HTML-element `div` wordt gebruikt.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-09-29',
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      notTested: [WCAG22_413_STATUS_MESSAGES],
    },
  },
};

export const FormFieldErrorMessageParagraphElementContent: Story = {
  name: 'Form Field Error Message waarvan de Content bestaat uit het HTML-element p',
  render: () => {
    const INPUT_ID = 'FormFieldErrorMessageParagraphElementContent';
    const ERROR_ID = `${INPUT_ID}-error`;
    return (
      <>
        <div>
          <label htmlFor={INPUT_ID}>Naam</label>
        </div>
        <AlternativeHTMLFormFieldErrorMessage
          Component="div"
          IconComponent="div"
          ContentComponent="p"
          contentId={ERROR_ID}
          icon={
            <Icon>
              <IconAlertCircle />
            </Icon>
          }
        >
          Het veld Naam is niet ingevuld. Dit is een verplicht veld.
        </AlternativeHTMLFormFieldErrorMessage>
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
    acceptanceCriteriaList: ['fc238498-2c3e-4187-bbbb-999d53fd5f19', '130fe27f-7630-40db-a479-963c86298b88'],
    docs: {
      description: {
        story:
          'De kleur en typografie van de component komen overeen met het design van de Form Field Error Message. De tekst van de foutmelding is opgemaakt met het HTML-element `p`. De andere elementen zijn opgebouwd uit de HTML-elementen `div`. De kleur, typografie en de witruimte boven en onder de Form Field Error Message is niet anders, dan wanneer het HTML-element `div` wordt gebruikt.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-09-29',
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      notTested: [WCAG22_413_STATUS_MESSAGES],
    },
  },
};

export const FormFieldErrorMessageSpanElementWrapper: Story = {
  name: 'Form Field Error Message waarvan de component bestaat uit het HTML-element span',
  render: () => {
    const INPUT_ID = 'FormFieldErrorMessageSpanElementWrapper';
    const ERROR_ID = `${INPUT_ID}-error`;
    return (
      <>
        <div>
          <label htmlFor={INPUT_ID}>Naam</label>
        </div>
        <AlternativeHTMLFormFieldErrorMessage
          Component="span"
          IconComponent="span"
          ContentComponent="span"
          contentId={ERROR_ID}
          icon={
            <Icon>
              <IconAlertCircle />
            </Icon>
          }
        >
          Het veld Naam is niet ingevuld. Dit is een verplicht veld.
        </AlternativeHTMLFormFieldErrorMessage>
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
    acceptanceCriteriaList: ['fc238498-2c3e-4187-bbbb-999d53fd5f19', '130fe27f-7630-40db-a479-963c86298b88'],
    docs: {
      description: {
        story:
          'De kleur en typografie van de component komen overeen met het design van de Form Field Error Message. De foutmelding is opgemaakt met het HTML-element `span`. De andere elementen zijn opgebouwd uit de HTML-elementen `div`. De kleur, typografie en de witruimte boven en onder de Form Field Error Message is niet anders, dan wanneer het HTML-element `div` wordt gebruikt.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-09-29',
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      notTested: [WCAG22_413_STATUS_MESSAGES],
    },
  },
};

export const FormFieldErrorMessageSpanElementIcon: Story = {
  name: 'Form Field Error Message waarvan de Icon bestaat uit het HTML-element span',
  render: () => {
    const INPUT_ID = 'FormFieldErrorMessageSpanElementIcon';
    const ERROR_ID = `${INPUT_ID}-error`;
    return (
      <>
        <div>
          <label htmlFor={INPUT_ID}>Naam</label>
        </div>
        <AlternativeHTMLFormFieldErrorMessage
          Component="div"
          IconComponent="span"
          ContentComponent="div"
          contentId={ERROR_ID}
          icon={
            <Icon>
              <IconAlertCircle />
            </Icon>
          }
        >
          Het veld Naam is niet ingevuld. Dit is een verplicht veld.
        </AlternativeHTMLFormFieldErrorMessage>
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
    acceptanceCriteriaList: ['fc238498-2c3e-4187-bbbb-999d53fd5f19', '130fe27f-7630-40db-a479-963c86298b88'],
    docs: {
      description: {
        story:
          'De kleur en typografie van de component komen overeen met het design van de Form Field Error Message. Het icoon van de foutmelding is opgemaakt met het HTML-element `span`. De andere elementen zijn opgebouwd uit de HTML-elementen `div`. De kleur, typografie en de witruimte boven en onder de Form Field Error Message is niet anders, dan wanneer het HTML-element `div` wordt gebruikt.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-09-29',
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      notTested: [WCAG22_413_STATUS_MESSAGES],
    },
  },
};

export const FormFieldErrorMessageSpanElementContent: Story = {
  name: 'Form Field Error Message waarvan de Content bestaat uit het HTML-element span',
  render: () => {
    const INPUT_ID = 'FormFieldErrorMessageSpanElementContent';
    const ERROR_ID = `${INPUT_ID}-error`;
    return (
      <>
        <div>
          <label htmlFor={INPUT_ID}>Naam</label>
        </div>
        <AlternativeHTMLFormFieldErrorMessage
          Component="div"
          IconComponent="div"
          ContentComponent="span"
          contentId={ERROR_ID}
          icon={
            <Icon>
              <IconAlertCircle />
            </Icon>
          }
        >
          Het veld Naam is niet ingevuld. Dit is een verplicht veld.
        </AlternativeHTMLFormFieldErrorMessage>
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
    acceptanceCriteriaList: ['fc238498-2c3e-4187-bbbb-999d53fd5f19', '130fe27f-7630-40db-a479-963c86298b88'],
    docs: {
      description: {
        story:
          'De kleur en typografie van de component komen overeen met het design van de Form Field Error Message. De tekst van de foutmelding is opgemaakt met het HTML-element `span`. De andere elementen zijn opgebouwd uit de HTML-elementen `div`. De kleur, typografie en de witruimte boven en onder de Form Field Error Message is niet anders, dan wanneer het HTML-element `div` wordt gebruikt.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-09-29',
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      notTested: [WCAG22_413_STATUS_MESSAGES],
    },
  },
};
