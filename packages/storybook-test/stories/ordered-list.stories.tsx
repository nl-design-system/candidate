import { CandidateDisableCssDecorator } from '@nl-design-system-candidate/storybook-shared/src/CandidateDisableCssDecorator';
import { ExampleBodyTextDecorator } from '@nl-design-system-candidate/storybook-shared/src/ExampleBodyTextDecorator';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { type CSSProperties, Fragment, isValidElement } from 'react';
import {
  IconNumber1 as ExampleIconStep1,
  IconNumber2 as ExampleIconStep2,
  IconCircleNumber1 as ExampleIconCircleNumber1,
  IconCircleNumber2 as ExampleIconCircleNumber2,
  IconCircleNumber3 as ExampleIconCircleNumber3,
} from '@tabler/icons-react';
import '../../components-css/icon-css/src/icon.scss';
import '../../components-css/link-css/src/html/link.scss';
import '../../components-css/link-css/src/link.scss';
import '../../components-css/ordered-list-css/src/html/ordered-list.scss';
import '../../components-css/ordered-list-css/src/ordered-list.scss';
import '../../components-css/paragraph-css/src/html/paragraph.scss';
import '../../components-css/paragraph-css/src/paragraph.scss';
import '../../storybook-shared/src/ordered-list-test.css';
import { Icon } from '../../components-react/icon-react/src/icon';
import { Link } from '../../components-react/link-react/src/link';
import packageJSON from '../../components-react/ordered-list-react/package.json';
import {
  OrderedList,
  OrderedListItem,
  type OrderedListProps,
} from '../../components-react/ordered-list-react/src/ordered-list';
import listAcceptanceCriteria from '../../docs/ordered-list-docs/docs/acceptance-criteria';
import componentMarkdown from '../../docs/ordered-list-docs/docs/component.md?raw';
import { CustomDocsStory } from '@nl-design-system-candidate/storybook-shared/src/custom-docs';
import { VerticalWritingModeDecorator } from '@nl-design-system-candidate/storybook-shared/src/VerticalWritingModeDecorator';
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
import {
  LargeLetterSpacingDecorator,
  LargeLineHeightDecorator,
  LargeWordSpacingDecorator,
  UserPreference2rem,
} from '@nl-design-system-candidate/storybook-shared/src/TextDecorator';
import acceptanceCriteria from '../../docs/button-docs/stories/acceptance-criteria';
import commonAcceptanceCriteria from '@nl-design-system-candidate/storybook-shared/src/common-acceptance-criteria';
import { Paragraph } from '@nl-design-system-candidate/paragraph-react/css';

// Stories pass their items as a fragment in `args.children`. Unwrap it, so "Show code" shows the items
// directly inside `<OrderedList>` instead of inside `<React.Fragment key=".0">`.
const unwrapFragment = (children: OrderedListProps['children']) =>
  isValidElement<Pick<OrderedListProps, 'children'>>(children) && children.type === Fragment
    ? children.props.children
    : children;

const meta = {
  component: OrderedList,
  subcomponents: { OrderedListItem },
  render: ({ children, ...args }: OrderedListProps) => <OrderedList {...args}>{unwrapFragment(children)}</OrderedList>,
  decorators: ExampleBodyTextDecorator,
  parameters: {
    acceptanceCriteria,
    acceptanceCriteriaList: [...listAcceptanceCriteria, ...commonAcceptanceCriteria],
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
        url: 'https://nldesignsystem.nl/ordered-list',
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
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
        WCAG22_135_IDENTIFY_INPUT_PURPOSE,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_214_CHARACTER_KEY_SHORTCUTS,
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_241_BYPASS_BLOCKS,
        WCAG22_242_PAGE_TITLED,
        WCAG22_245_MULTIPLE_WAYS,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_251_POINTER_GESTURES,
        WCAG22_254_MOTION_ACTUATION,
        WCAG22_257_DRAGGING_MOVEMENTS,
        WCAG22_311_LANGUAGE_OF_PAGE,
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
        WCAG22_413_STATUS_MESSAGES,
      ],
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
    },
  },
  title: 'Componenten/Ordered List',
} satisfies Meta<OrderedListProps>;

export default meta;

type Story = StoryObj<typeof meta>;

export const OrderedListDefault: Story = {
  name: 'Ordered List',
  globals: { lang: 'nl', dir: 'ltr' },
  args: {
    children: (
      <>
        <OrderedListItem>Paspoortfoto, niet ouder dan 6 maanden</OrderedListItem>
        <OrderedListItem>Je oude paspoort</OrderedListItem>
        <OrderedListItem>Je afspraakbevestiging</OrderedListItem>
      </>
    ),
  },
  parameters: {
    docs: {
      description: {
        story:
          'Een geordende lijst met drie items. Elk item krijgt automatisch een oplopend nummer, beginnend bij 1. De lijst is visueel herkenbaar als een geordende lijst en screenreadergebruikers horen de items in de juiste volgorde voorgelezen.',
      },
    },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
    },
    acceptanceCriteriaResult: {
      pass: [
        '13274885-a0b9-44f0-a800-500a4aecd242',
        'bce97b91-f220-4089-9b8b-3041aff96a62',
        '29f4e8d3-5b4c-40d1-9543-1bdf515469c3',
        '44ad3f62-22a2-4620-ad81-850114a7eaab',
        'c5cb6c6c-c421-478e-ba86-120b5343c7d6',
        '9addef5f-392c-4c38-83b9-5da8636e8a3a',
        '974b4c67-3d3a-468a-b6aa-aaacfd7a09af',
        'cf1e4188-6212-4a1e-9a5b-01c6a97a6055',
        '7b64f9c9-0b72-4c7f-bb60-6d32c3538be6',
        'b5dc4cd8-3461-471d-8d70-37f4da0ab55e',
        'b459074a-2b78-4f0a-9c7f-dad68f1afafa',
        'e7c5e770-08ab-4882-a3ce-6b5da83e0c5f',
        '333cbdb6-d00b-4355-a941-2562a0a4d421',
      ],
      notApplicable: ['a897be30-519a-4df5-8541-f95d714a5721'],
    },
    transcripts: [
      {
        title: 'Safari 27.2, VoiceOver, macOS 26.7.3, English',
        date: '2026-12-09',
        log: [
          {
            lang: 'en',
            message: 'list 3 items',
          },
          {
            lang: 'nl',
            message: '1. Paspoortfoto, niet ouder dan 6 maanden',
          },
          {
            lang: 'en',
            message: '1 of 3',
          },
          {
            lang: 'nl',
            message: '2. Je oude paspoort',
          },
          {
            lang: 'en',
            message: '2 of 3',
          },
          {
            lang: 'nl',
            message: '3. Je afspraakbevestiging',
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

export const OrderedListNestedOrderedList: Story = {
  name: 'Ordered List met geneste Ordered List',
  globals: { lang: 'nl', dir: 'ltr' },
  args: {
    children: (
      <>
        <OrderedListItem>
          Verzamel de benodigde documenten
          <OrderedList>
            <OrderedListItem>Geldig identiteitsbewijs</OrderedListItem>
            <OrderedListItem>Bewijs van inschrijving</OrderedListItem>
          </OrderedList>
        </OrderedListItem>
        <OrderedListItem>Dien de aanvraag in</OrderedListItem>
      </>
    ),
  },
  parameters: {
    docs: {
      description: {
        story: `Een geordende lijst met een geordende geneste lijst in een van de items. De geneste lijst begint opnieuw bij 1 en is visueel ingesprongen vergeleken met het item daarboven, zodat de verschillende niveaus goed te onderscheiden zijn.

De twee lijsten zijn ook voor hulpsoftware te onderscheiden: eerst is er een lijst van 2 items, en in het eerste lijst-item staat een tweede lijst met 2 items.`,
      },
    },
    acceptanceCriteriaResult: {
      pass: ['2fe7f3cc-d765-4a06-8465-55cf18cec404', 'b306c549-a18d-4ab6-85a2-c4bbebbb9fab'],
    },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
    },
    transcripts: [
      {
        title: 'Safari 27.2, VoiceOver, macOS 26.7.3, English',
        date: '2026-12-09',
        log: [
          {
            lang: 'en',
            message: 'list 2 items',
          },
          {
            lang: 'nl',
            message: '1. Verzamel de benodigde documenten',
          },
          {
            lang: 'en',
            message: '1 of 2',
          },
          {
            lang: 'en',
            message: 'list 2 items, level 2',
          },
          {
            lang: 'nl',
            message: '1. Geldig identiteitsbewijs',
          },
          {
            lang: 'en',
            message: '1 of 2',
          },
          {
            lang: 'nl',
            message: '2. Bewijs van inschrijving',
          },
          {
            lang: 'en',
            message: '2 of 2',
          },
          {
            lang: 'en',
            message: 'end of list',
          },
          {
            lang: 'nl',
            message: '2. Dien de aanvraag in',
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

export const OrderedListNestedUnorderedList: Story = {
  name: 'Ordered List met geneste Unordered List',
  globals: { lang: 'nl', dir: 'ltr' },
  args: {
    children: (
      <>
        <OrderedListItem>
          Geef je keuze aan voor de afspraak. Je kunt kiezen uit:
          <ul role="list">
            <li>Online</li>
            <li>Bij de balie</li>
          </ul>
        </OrderedListItem>
        <OrderedListItem>Kies een datum en tijd</OrderedListItem>
      </>
    ),
  },
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['b306c549-a18d-4ab6-85a2-c4bbebbb9fab'],
    },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
    },
    docs: {
      description: {
        story:
          'Een geordende lijst met een ongeordende geneste lijst in een van de items. De ongeordende lijst krijgt bolletjes in plaats van nummers als markers en is visueel ingesprongen vergeleken met het item daarboven, zodat de verschillende niveaus goed te onderscheiden zijn.',
      },
    },
  },
};

export const OrderedListThreeLevelsNesting: Story = {
  name: 'Ordered List van drie niveaus',
  globals: { lang: 'nl', dir: 'ltr' },
  args: {
    children: (
      <>
        <OrderedListItem>
          Fase 1: Voorbereiding
          <OrderedList>
            <OrderedListItem>
              Verzamel documenten
              <OrderedList>
                <OrderedListItem>Identiteitsbewijs</OrderedListItem>
                <OrderedListItem>Bewijs van inschrijving</OrderedListItem>
              </OrderedList>
            </OrderedListItem>
            <OrderedListItem>Plan een afspraak</OrderedListItem>
          </OrderedList>
        </OrderedListItem>
        <OrderedListItem>Fase 2: Uitvoering</OrderedListItem>
      </>
    ),
  },
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['b306c549-a18d-4ab6-85a2-c4bbebbb9fab'],
    },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
    },
    docs: {
      description: {
        story:
          'Een geordende lijst met drie niveaus. Het eerste niveau gebruikt de hoofdnummers, de geneste lijst begint opnieuw bij 1 en is visueel ingesprongen vergeleken met het item daarboven, zodat de verschillende niveaus goed te onderscheiden zijn.',
      },
    },
  },
};

export const OrderedListStart: Story = {
  name: 'Ordered List met startnummer anders dan 1',
  globals: { lang: 'nl', dir: 'ltr' },
  args: {},
  render: (args) => (
    <>
      <p>Rotondekunstprijs eervolle vermeldingen:</p>
      <OrderedList {...args} start={4}>
        <OrderedListItem>Vangrails Looping</OrderedListItem>
        <OrderedListItem>Many sites</OrderedListItem>
        <OrderedListItem>De Aardbeien van Jan en Brigitte</OrderedListItem>
      </OrderedList>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['fa9cd3f7-17e1-4cfb-8593-315a080af636'],
    },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
    },
    docs: {
      description: {
        story:
          'Een geordende lijst met een aangepast startnummer. De nummering begint niet bij 1, maar bij het opgegeven getal, zodat de volgorde past bij de context van de inhoud.',
      },
    },
  },
};

export const OrderedListReversed: Story = {
  name: 'Ordered List met omgekeerde nummering via HTML-attribuut reversed',
  globals: { lang: 'nl', dir: 'ltr' },
  args: {},
  render: (args) => (
    <>
      <p>Rotondekunstprijs prijswinnaars:</p>
      <OrderedList {...args} reversed>
        <OrderedListItem>Vis op wielen</OrderedListItem>
        <OrderedListItem>Licht Piramide</OrderedListItem>
        <OrderedListItem>Berm</OrderedListItem>
      </OrderedList>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['fa9cd3f7-17e1-4cfb-8593-315a080af636'],
    },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
    },
    docs: {
      description: {
        story:
          'Een geordende lijst met een aflopende nummering. De items worden van hoog naar laag genummerd, zodat de volgorde past bij de context van de inhoud.',
      },
    },
  },
};

export const OrderedListLowercaseLetters: Story = {
  name: 'Ordered List met kleine letters via HTML-attribuut type="a"',
  globals: { lang: 'nl', dir: 'ltr' },
  args: {
    type: 'a',
    children: (
      <>
        <OrderedListItem>Amsterdam</OrderedListItem>
        <OrderedListItem>Rotterdam</OrderedListItem>
        <OrderedListItem>Den Haag</OrderedListItem>
      </>
    ),
  },
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['fa9cd3f7-17e1-4cfb-8593-315a080af636'],
    },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
    },
    docs: {
      description: {
        story:
          'Een geordende lijst met kleine letters (a, b, c) in plaats van de standaard nummers (1, 2, 3) om de items te ordenen.',
      },
    },
  },
};

export const OrderedListUppercaseLetters: Story = {
  name: 'Ordered List met hoofdletters via HTML-attribuut type="A"',
  globals: { lang: 'nl', dir: 'ltr' },
  args: {
    type: 'A',
    children: (
      <>
        <OrderedListItem>Aanvraag indienen</OrderedListItem>
        <OrderedListItem>Documenten uploaden</OrderedListItem>
        <OrderedListItem>Bevestiging afwachten</OrderedListItem>
      </>
    ),
  },
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['fa9cd3f7-17e1-4cfb-8593-315a080af636'],
    },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
    },
    docs: {
      description: {
        story:
          'Een geordende lijst met hoofdletters (A, B, C) in plaats van de standaard nummers (1, 2, 3) om de items te ordenen.',
      },
    },
  },
};

export const OrderedListLowercaseRomanNum: Story = {
  name: 'Ordered List met kleine Romeinse cijfers via HTML-attribuut type="i"',
  globals: { lang: 'nl', dir: 'ltr' },
  args: {
    type: 'i',
    children: (
      <>
        <OrderedListItem>Algemene bepalingen</OrderedListItem>
        <OrderedListItem>Duur van de overeenkomst</OrderedListItem>
        <OrderedListItem>Beëindiging</OrderedListItem>
      </>
    ),
  },
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['fa9cd3f7-17e1-4cfb-8593-315a080af636'],
    },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
    },
    docs: {
      description: {
        story:
          'Een geordende lijst met Romeinse cijfers in kleine letters (i, ii, iii) in plaats van de standaard nummers (1, 2, 3) om de items te ordenen.',
      },
    },
    transcripts: [
      {
        title: 'Safari 27.2, VoiceOver, macOS 26.7.3, English',
        date: '2026-12-09',
        log: [
          {
            lang: 'en',
            message: 'list 3 items',
          },
          {
            lang: 'nl',
            message: 'i. Algemene bepalingen',
          },
          {
            lang: 'en',
            message: '1 of 3',
          },
          {
            lang: 'nl',
            message: 'i, i. Duur van de overeenkomst',
          },
          {
            lang: 'en',
            message: '2 of 3',
          },
          {
            lang: 'nl',
            message: 'i, i, i. Beëindiging',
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

export const OrderedListUppercaseRomanNum: Story = {
  name: 'Ordered List met hoofdletters Romeinse cijfers via HTML-attribuut type="I"',
  globals: { lang: 'nl', dir: 'ltr' },
  args: {
    type: 'I',
    children: (
      <>
        <OrderedListItem>Inleiding</OrderedListItem>
        <OrderedListItem>Doelstellingen</OrderedListItem>
        <OrderedListItem>Conclusie</OrderedListItem>
      </>
    ),
  },
  parameters: {
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
    },
    docs: {
      description: {
        story:
          'Een geordende lijst met Romeinse cijfers hoofdletters (I, II, III) in plaats van de standaard nummers (1, 2, 3) om de items te ordenen.',
      },
    },
    transcripts: [
      {
        title: 'Safari 27.2, VoiceOver, macOS 26.7.3, English',
        date: '2026-12-09',
        note: 'De lijstnummering wordt niet consistent voorgelezen.',
        log: [
          {
            lang: 'en',
            message: 'list 3 items',
          },
          {
            lang: 'nl',
            message: 'i. Inleiding',
          },
          {
            lang: 'en',
            message: '1 of 3',
          },
          {
            lang: 'nl',
            message: 'Twee. Doelstellingen',
          },
          {
            lang: 'en',
            message: '2 of 3',
          },
          {
            lang: 'nl',
            message: 'Drie. Conclusie',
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

export const OrderedListEnglish: Story = {
  name: 'Ordered List met Engelstalige inhoud, in een Nederlandstalig document',
  globals: { lang: 'nl', dir: 'ltr' },
  args: {
    lang: 'en',
  },
  render: (args) => (
    <>
      <p>In het Engels tel je zo:</p>
      <OrderedList {...args}>
        <OrderedListItem>One</OrderedListItem>
        <OrderedListItem>Two</OrderedListItem>
        <OrderedListItem>Three</OrderedListItem>
      </OrderedList>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['2a409ac6-531b-4d71-82cd-2b82a85b63b8'],
    },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
    },
    docs: {
      description: {
        story: 'Een geordende lijst met in een Nederlandstalige pagina, waarvan de inhoud van de lijst Engelstalig is.',
      },
    },
  },
};
export const OrderedListEnglishItem: Story = {
  name: 'Ordered List Items met inhoud in een andere taal, in een Nederlandstalig document',
  globals: { lang: 'nl', dir: 'ltr' },
  args: {},
  render: (args) => (
    <>
      <p>De meest bezochte vertalingen zijn:</p>
      <OrderedList {...args}>
        <OrderedListItem lang="en">English</OrderedListItem>
        <OrderedListItem lang="nl">Nederlands</OrderedListItem>
        <OrderedListItem lang="fr">Français</OrderedListItem>
      </OrderedList>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['2a409ac6-531b-4d71-82cd-2b82a85b63b8'],
    },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
    },
    docs: {
      description: {
        story: 'Een geordende lijst met in een Nederlandstalige pagina, waarvan de inhoud van de lijst Engelstalig is.',
      },
    },
  },
};

export const OrderedListArabicNumDirRTL: Story = {
  name: 'Ordered List met Arabische nummering via HTML-attribuut lang="ar" en schrijfrichting via HTML-attribuut dir="rtl"',
  globals: { lang: 'nl', dir: 'ltr' },
  args: {
    lang: 'ar',
    dir: 'rtl',
    children: (
      <>
        <OrderedListItem>تحميل المستندات</OrderedListItem>
        <OrderedListItem>تقديم الطلب</OrderedListItem>
        <OrderedListItem>انتظار التأكيد</OrderedListItem>
      </>
    ),
  },
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['2a409ac6-531b-4d71-82cd-2b82a85b63b8'],
    },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
    },
    docs: {
      description: {
        story: `Een geordende lijst die rechts-naar-links wordt weergegeven met Arabische tekst en Arabisch-Indische nummering.

De schrijfrichting is ingesteld via het HTML-attribuut \`dir="rtl"\`. De nummering staat aan de rechterkant en de tekst loopt van rechts naar links.

De taal van de lijst wordt ingesteld op Arabisch via het HTML-attribuut \`lang="ar"\`. De NL Ordered List-component stemt de nummering af op de Arabische taal via styling, middels de CSS-eigenschap \`list-style-type: arabic-indic\`.

Dit wordt aangeboden vanuit de NL Ordered List-component naar aanleiding van gebruikersonderzoek op Gemeente Utrecht, waaruit naar voren is gekomen dat één procent van de bezoekers van de website de Arabische taal gebruikt.

Deze functionaliteit kan gemakkelijk uitgebreid worden voor andere talen middels dezelfde aanpak, via het HTML-attribuut \`lang\` en de CSS-eigenschap \`list-style-type\`.`,
      },
    },
  },
};

export const OrderedListLangDirOnHTML: Story = {
  name: 'Ordered List met Arabische tekst waarbij HTML-attributen lang en dir alleen op HTML-element html staat',
  globals: { lang: 'ar', dir: 'rtl' },
  args: {
    children: (
      <>
        <OrderedListItem>تحميل المستندات</OrderedListItem>
        <OrderedListItem>تقديم الطلب</OrderedListItem>
        <OrderedListItem>انتظار التأكيد</OrderedListItem>
      </>
    ),
  },
  parameters: {
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
    },
    docs: {
      description: {
        story: `Een geordende lijst die rechts-naar-links wordt weergegeven met Arabische tekst en Arabisch-Indische nummering.

De schrijfrichting is ingesteld via het HTML-attribuut \`dir="rtl"\` op het HTML-element \`html\`. De nummering staat aan de rechterkant en de tekst loopt van rechts naar links.

De taal van de lijst wordt ingesteld op Arabisch via het HTML-attribuut \`lang="ar"\` op het HTML-element \`html\`. De NL Ordered List-component stemt de nummering af op de Arabische taal via styling, middels de CSS-eigenschap \`list-style-type: arabic-indic\`.

Dit wordt aangeboden vanuit de NL Ordered List-component naar aanleiding van gebruikersonderzoek op Gemeente Utrecht, waaruit naar voren is gekomen dat één procent van de bezoekers van de website de Arabische taal gebruikt.

Deze functionaliteit kan gemakkelijk uitgebreid worden voor andere talen middels dezelfde aanpak, via het HTML-attribuut \`lang\` en de CSS-eigenschap \`list-style-type\`.`,
      },
    },
  },
};

export const OrderedListTypeOverridesLanguage: Story = {
  name: 'Ordered List waarbij HTML-attribuut type de nummering bepaalt ondanks HTML-attribuut lang',
  globals: { lang: 'ar', dir: 'rtl' },
  args: {
    lang: 'ar',
    type: 'i',
    children: (
      <>
        <OrderedListItem>تحميل المستندات</OrderedListItem>
        <OrderedListItem>تقديم الطلب</OrderedListItem>
        <OrderedListItem>انتظار التأكيد</OrderedListItem>
      </>
    ),
  },
  parameters: {
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
    },
    docs: {
      description: {
        story: `Een geordende lijst met Arabische tekst waarbij zowel het HTML-attribuut \`lang="ar"\` als het HTML-attribuut \`type="i"\` zijn ingesteld.

De taal van de lijst wordt ingesteld op Arabisch via het HTML-attribuut \`lang="ar"\` op het HTML-element \`html\`. De NL Ordered List-component stemt de nummering af op de Arabische taal via styling, middels de CSS-eigenschap \`list-style-type: arabic-indic\`.

Dit wordt aangeboden vanuit de NL Ordered List-component naar aanleiding van gebruikersonderzoek op Gemeente Utrecht, waaruit naar voren is gekomen dat één procent van de bezoekers van de website de Arabische taal gebruikt.

Echter de HTML-attribuut \`type="i"\` heeft voorrang op de nummering, waardoor de lijst wordt weergegeven met kleine Romeinse cijfers (i, ii, iii) in plaats van Arabisch-Indische cijfers.`,
      },
    },
  },
};

export const OrderedListCustomMarkerLabel: Story = {
  name: 'Ordered List met Custom Marker en toegankelijke tekst die visueel verborgen is',
  globals: { lang: 'nl', dir: 'ltr' },
  args: {
    children: (
      <>
        <OrderedListItem
          marker={
            <Icon>
              <ExampleIconStep1 />
            </Icon>
          }
          markerLabel="Stap 1."
        >
          Verzamel documenten
        </OrderedListItem>
        <OrderedListItem
          marker={
            <Icon>
              <ExampleIconStep2 />
            </Icon>
          }
          markerLabel="Stap 2."
        >
          Maak een afspraak
        </OrderedListItem>
      </>
    ),
  },
  parameters: {
    testResult: {
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
      notTested: [
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      fail: [WCAG22_145_IMAGES_OF_TEXT],
    },
    docs: {
      description: {
        story: `Een geordende lijst met een icoon als marker. Het icoon is verborgen voor hulpsoftware. De betekenis van de marker wordt aangeboden als visueel verborgen tekst welke wordt opgelezen voor screenreadergebruikers. De boodschap van het icoon is toegankelijk voor alle bezoekers.`,
      },
    },
    transcripts: [
      {
        title: 'Safari, macOS, VoiceOver',
        log: [
          {
            lang: 'en',
            message: 'list 2 items',
          },
          {
            lang: 'nl',
            message: 'Stap 1. Verzamel documenten',
          },
          {
            lang: 'en',
            message: '1 of 2',
          },
          {
            lang: 'nl',
            message: 'Stap 2. Verzamel documenten',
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

export const OrderedListCustomMarkerInformativeIconAccessible: Story = {
  name: 'Ordered List met Custom Marker met informatief icoon met alternatieve tekst',
  globals: { lang: 'nl', dir: 'ltr' },
  args: {
    children: (
      <>
        {/* @ts-expect-error markerLabel ontbreekt bewust: de alternatieve tekst staat als aria-label op de Icon */}
        <OrderedListItem
          marker={
            <Icon role="img" aria-label="Stap 1.">
              <ExampleIconStep1 />
            </Icon>
          }
        >
          Verzamel documenten
        </OrderedListItem>
        {/* @ts-expect-error markerLabel ontbreekt bewust: de alternatieve tekst staat als aria-label op de Icon */}
        <OrderedListItem
          marker={
            <Icon role="img" aria-label="Stap 2.">
              <ExampleIconStep2 />
            </Icon>
          }
        >
          Maak een afspraak
        </OrderedListItem>
      </>
    ),
  },
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['fa9cd3f7-17e1-4cfb-8593-315a080af636'],
    },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
      notTested: [
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      fail: [WCAG22_111_NON_TEXT_CONTENT, WCAG22_145_IMAGES_OF_TEXT],
    },
    docs: {
      description: {
        story:
          'Een geordende lijst met een icoon als marker. Het icoon is zichtbaar voor hulpsoftware en bevat zelf de tekst die de betekenis van de marker beschrijft. Deze tekst wordt door hulpsoftware gebruikt als alternatieve tekst van het icoon. De boodschap van het icoon is toegankelijk voor alle bezoekers.',
      },
    },
    transcripts: [
      {
        title: 'Safari, macOS, VoiceOver',
        note: 'De informatie "1 of 2" wordt alleen voorgelezen aan het eind van de zin. Dat is anders dan zonder custom marker, dan wordt het cijfer ook aan het begin uitgesproken.',
        log: [
          {
            lang: 'en',
            message: 'list 2 items',
          },
          {
            lang: 'nl',
            message: 'Verzamel documenten',
          },
          {
            lang: 'en',
            message: '1 of 2',
          },
          {
            lang: 'nl',
            message: 'Verzamel documenten',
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

export const OrderedListCustomMarkerLabelRTL: Story = {
  name: 'Ordered List met Custom Marker en toegankelijke tekst die visueel verborgen is',
  globals: { lang: 'ar', dir: 'rtl' },
  args: {
    children: (
      <>
        <OrderedListItem
          marker={
            <Icon>
              <ExampleIconStep1 />
            </Icon>
          }
          markerLabel="الخطوة 1"
        >
          جَمْع المستندات
        </OrderedListItem>
        <OrderedListItem
          marker={
            <Icon>
              <ExampleIconStep2 />
            </Icon>
          }
          markerLabel="الخطوة 2"
        >
          حجز موعد
        </OrderedListItem>
      </>
    ),
  },
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['db46b84e-c927-4fe4-9129-6581d369aceb'],
    },
    testResult: {
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      notTested: [
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      fail: [WCAG22_145_IMAGES_OF_TEXT],
    },
    docs: {
      description: {
        story: `Een geordende lijst met een icoon als marker. De tekst is right-to-left, en het icoon staat aan het begin van de zin, aan de rechterkant.`,
      },
    },
  },
};

export const OrderedListCustomMarkerLabelVerticalWritingModeIcon: Story = {
  name: 'Ordered List met Custom Marker en toegankelijke tekst die visueel verborgen is, in vertical writing mode',
  globals: { dir: 'ltr', lang: 'ja', writingMode: 'vertical-rl' },
  decorators: [VerticalWritingModeDecorator],
  args: {
    children: (
      <>
        <OrderedListItem marker="(1)">仕込む前に生芋を１／４ぐらいの大きさにカット。</OrderedListItem>
        <OrderedListItem marker="(2)">すり潰した生芋</OrderedListItem>
        <OrderedListItem marker="(3)">ながらのパケット式の定量練り、通称バタ練り機</OrderedListItem>
      </>
    ),
  },
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['ef625a00-8dd7-402d-bedd-acfad6311a8e'],
    },
    testResult: {
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      fail: [],
    },
    docs: {
      description: {
        story: `Een geordende lijst met een icoon als marker. De Japanse tekst is right-to-left en verticaal. De Custom Marker is niet verticaal gekanteld, en de tekst wel, zoals gebruikelijk is.

Lees meer hierover in het volgende artikel: [How to make list markers stand upright in vertical text](https://www.w3.org/International/questions/qa-upright-counters-in-vertical)`,
      },
    },
    transcripts: [
      {
        title: 'Safari 27.2, VoiceOver, macOS 26.7.3, English',
        date: '2026-12-09',
        log: [
          {
            lang: 'en',
            message: 'list 3 items',
          },
          {
            lang: 'ja',
            message: '仕込む前に生芋を１／４ぐらいの大きさにカット。',
          },
          {
            lang: 'en',
            message: '1 of 3',
          },
          {
            lang: 'ja',
            message: 'すり潰した生芋',
          },
          {
            lang: 'en',
            message: '2 of 3',
          },
          {
            lang: 'ja',
            message: 'ながらのパケット式の定量練り、通称バタ練り機',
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
export const OrderedListCustomMarkerLabelVerticalWritingMode: Story = {
  name: 'Ordered List met Custom Marker en toegankelijke tekst die visueel verborgen is, in vertical writing mode',
  globals: { dir: 'ltr', lang: 'ja', writingMode: 'vertical-rl' },
  decorators: [VerticalWritingModeDecorator],
  args: {
    children: (
      <>
        <OrderedListItem
          marker={
            <Icon>
              <ExampleIconCircleNumber1 />
            </Icon>
          }
        >
          仕込む前に生芋を１／４ぐらいの大きさにカット。
        </OrderedListItem>
        <OrderedListItem
          marker={
            <Icon>
              <ExampleIconCircleNumber2 />
            </Icon>
          }
        >
          すり潰した生芋
        </OrderedListItem>
        <OrderedListItem
          marker={
            <Icon>
              <ExampleIconCircleNumber3 />
            </Icon>
          }
        >
          ながらのパケット式の定量練り、通称バタ練り機
        </OrderedListItem>
      </>
    ),
  },
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['ef625a00-8dd7-402d-bedd-acfad6311a8e'],
    },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      fail: [WCAG22_145_IMAGES_OF_TEXT],
    },
    docs: {
      description: {
        story: `Een geordende lijst met een icoon als marker. De tekst is right-to-left, en het icoon staat aan het begin van de zin, aan de rechterkant.`,
      },
    },
    transcripts: [
      {
        title: 'Safari 27.2, VoiceOver, macOS 26.7.3, English',
        date: '2026-12-09',
        log: [
          {
            lang: 'en',
            message: 'list 3 items',
          },
          {
            lang: 'ja',
            message: '仕込む前に生芋を１／４ぐらいの大きさにカット。',
          },
          {
            lang: 'en',
            message: '1 of 3',
          },
          {
            lang: 'ja',
            message: 'すり潰した生芋',
          },
          {
            lang: 'en',
            message: '2 of 3',
          },
          {
            lang: 'ja',
            message: 'ながらのパケット式の定量練り、通称バタ練り機',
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

export const OrderedListHidden: Story = {
  name: 'Ordered List verstopt via HTML-attribuut hidden',
  globals: { lang: 'nl', dir: 'ltr' },
  args: {
    hidden: true,
    children: (
      <>
        <OrderedListItem>Paspoortfoto, niet ouder dan 6 maanden</OrderedListItem>
        <OrderedListItem>Je oude paspoort</OrderedListItem>
        <OrderedListItem>Je afspraakbevestiging</OrderedListItem>
      </>
    ),
  },
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['c94c4733-5390-4412-8e68-64d4500f0a07'],
    },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
    },
    docs: {
      description: {
        story:
          'Een geordende lijst die verborgen is voor bezoekers en voor screenreadergebruikers. De inhoud is aanwezig in de code, maar niet zichtbaar en niet voorleesbaar.',
      },
    },
  },
};

export const OrderedListDirParentOnly: Story = {
  name: 'Ordered List met Arabische tekst waarbij HTML-attribuut dir alleen op HTML-element ol staat',
  globals: { lang: 'nl', dir: 'ltr' },
  args: {
    lang: 'ar',
    dir: 'rtl',
    children: (
      <>
        <OrderedListItem>تحميل المستندات</OrderedListItem>
        <OrderedListItem>تقديم الطلب</OrderedListItem>
        <OrderedListItem>انتظار التأكيد</OrderedListItem>
      </>
    ),
  },
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['db46b84e-c927-4fe4-9129-6581d369aceb'],
    },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
    },
    docs: {
      description: {
        story:
          'Een geordende lijst met Arabische tekst, de nummering start aan de rechterkant en de tekst loopt van rechts naar links. De taal van de lijst wordt ingesteld op Arabisch via het HTML-attribuut `lang="ar"`. De schrijfrichting is ingesteld via het HTML-attribuut `dir="rtl"`.',
      },
    },
  },
};

export const OrderedListNLHTMLAll: Story = {
  name: 'Ordered List binnen `nl-html--all`',
  globals: { lang: 'nl', dir: 'ltr' },
  render: () => (
    <div className="nl-html nl-html--all">
      <ol>
        <li>Paspoortfoto, niet ouder dan 6 maanden</li>
        <li>Je oude paspoort</li>
        <li>Je afspraakbevestiging</li>
      </ol>
    </div>
  ),
  args: {},
  parameters: {
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
    },
    docs: {
      description: {
        story: `Een geordende lijst zonder classes binnen een NL HTML-component.

De styling wordt behouden door de NL HTML-component, deze past de styling van de NL Ordered List-component toe op alle \`ol\` HTML-elementen en onderliggende \`li\` HTML-elementen binnen een element met de \`nl-html--all\` class.`,
      },
    },
  },
};

export const OrderedListNLHTMLOrderedList: Story = {
  name: 'Ordered List binnen `nl-html--ordered-list`',
  globals: { lang: 'nl', dir: 'ltr' },
  render: () => (
    <div className="nl-html nl-html--ordered-list">
      <ol>
        <li>Paspoortfoto, niet ouder dan 6 maanden</li>
        <li>Je oude paspoort</li>
        <li>Je afspraakbevestiging</li>
      </ol>
    </div>
  ),
  args: {},
  parameters: {
    docs: {
      description: {
        story: `Een geordende lijst zonder classes binnen een NL HTML-component.

De styling wordt behouden door de NL HTML-component, deze past de styling van de NL Ordered List-component toe op alle \`ol\` HTML-elementen en onderliggende \`li\` HTML-elementen binnen een element met de \`nl-html--ordered-list\` class.`,
      },
    },
  },
};

export const OrderedListAlternativeHTMLDivs: Story = {
  name: 'Ordered List opgebouwd met HTML-elementen div',
  globals: { lang: 'nl', dir: 'ltr' },
  render: () => (
    <div className="nl-ordered-list" role="list">
      <div className="nl-ordered-list__item" role="listitem">
        Paspoortfoto, niet ouder dan 6 maanden
      </div>
      <div className="nl-ordered-list__item" role="listitem">
        Je oude paspoort
      </div>
      <div className="nl-ordered-list__item" role="listitem">
        Je afspraakbevestiging
      </div>
    </div>
  ),
  args: {},
  parameters: {
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
    },
    docs: {
      description: {
        story:
          'Een geordende lijst opgemaakt met meerdere HTML-elementen `div`. Deze elementen hebben niet de juiste semantiek voor een lijst met items, de HTML-attributen `role="list"` en `role="listitem"` worden gebruikt om de semantiek toe te voegen. Screenreadergebruikers krijgen daardoor de juiste informatie: een lijst met drie items. Visueel staan de items onder elkaar en krijgen ze de typografie en inspringing van de component, maar zonder nummers. Alleen de HTML-elementen `ol` en `li` krijgen nummers van de browser.',
      },
    },
  },
};

export const OrderedListAlternativeHTMLSpans: Story = {
  name: 'Ordered List opgebouwd met HTML-elementen span',
  globals: { lang: 'nl', dir: 'ltr' },
  render: () => (
    <span className="nl-ordered-list" role="list">
      <span className="nl-ordered-list__item" role="listitem">
        Paspoortfoto, niet ouder dan 6 maanden
      </span>
      <span className="nl-ordered-list__item" role="listitem">
        Je oude paspoort
      </span>
      <span className="nl-ordered-list__item" role="listitem">
        Je afspraakbevestiging
      </span>
    </span>
  ),
  args: {},
  parameters: {
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
    },
    docs: {
      description: {
        story:
          'Een geordende lijst opgemaakt met meerdere HTML-elementen `span`. Deze elementen hebben niet de juiste semantiek voor een lijst met items, de HTML-attributen `role="list"` en `role="listitem"` worden gebruikt om de semantiek toe te voegen. Screenreadergebruikers krijgen daardoor de juiste informatie: een lijst met drie items. Visueel ziet het er niet uit als een lijst: de items lopen zonder nummers achter elkaar door als één doorlopende tekst, omdat het HTML-element `span` een inline element is. Alleen de HTML-elementen `ol` en `li` krijgen nummers van de browser.',
      },
    },
  },
};

export const OrderedListHTMLParagraphsInListItem: Story = {
  name: 'Ordered List met HTML-elementen p',
  globals: { lang: 'nl', dir: 'ltr' },
  args: {
    children: (
      <>
        <OrderedListItem>
          Paspoortfoto, niet ouder dan 6 maanden
          <p>Je oude paspoort</p>
          <p>Je afspraakbevestiging</p>
        </OrderedListItem>
        <OrderedListItem>
          Kinderen jonger dan 12 jaar hebben toestemming nodig bij de aanvraag van een paspoort
        </OrderedListItem>
        <OrderedListItem>Je afspraakbevestiging</OrderedListItem>
      </>
    ),
  },
  parameters: {
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
    },
    docs: {
      description: {
        story: `Een geordende lijst waarvan het eerste item begint met platte tekst, gevolgd door twee alinea's in HTML-elementen \`p\`. De alinea's staan recht onder de tekst van het item, niet onder het nummer. De witruimte tussen de alinea's komt uit de alinea-witruimte van het thema. Screenreadergebruikers horen een lijst met drie items, waarbij beide alinea's bij het eerste item horen.`,
      },
    },
  },
};

export const OrderedListNLParagraphsInListItem: Story = {
  name: 'Ordered List met NL Paragraph-componenten',
  globals: { lang: 'nl', dir: 'ltr' },
  args: {
    children: (
      <>
        <OrderedListItem>
          Paspoortfoto, niet ouder dan 6 maanden
          <Paragraph>Je oude paspoort</Paragraph>
          <Paragraph>Je afspraakbevestiging</Paragraph>
        </OrderedListItem>
        <OrderedListItem>
          Kinderen jonger dan 12 jaar hebben toestemming nodig bij de aanvraag van een paspoort
        </OrderedListItem>
        <OrderedListItem>Je afspraakbevestiging</OrderedListItem>
      </>
    ),
  },
  parameters: {
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
    },
    docs: {
      description: {
        story:
          "Een geordende lijst waarvan het eerste item begint met platte tekst, gevolgd door twee NL Paragraph-componenten. De alinea's staan recht onder de tekst van het item, niet onder het nummer. De witruimte tussen de alinea's komt uit de alinea-witruimte van het thema. Screenreadergebruikers horen een lijst met drie items, waarbij beide alinea's bij het eerste item horen.",
      },
    },
  },
};

export const OrderedListColumnLayout: Story = {
  name: 'Ordered List in column layout',
  globals: { lang: 'nl', dir: 'ltr' },
  render: (args) => (
    <div style={{ columns: 2 }}>
      <OrderedList {...args}>
        <OrderedListItem>Paspoortfoto, niet ouder dan 6 maanden</OrderedListItem>
        <OrderedListItem>Je oude paspoort</OrderedListItem>
        <OrderedListItem>Je afspraakbevestiging</OrderedListItem>
        <OrderedListItem>
          Kinderen jonger dan 12 jaar hebben toestemming nodig bij de aanvraag van een paspoort
        </OrderedListItem>
        <OrderedListItem>Je afspraakbevestiging</OrderedListItem>
        <OrderedListItem>Paspoortfoto, niet ouder dan 6 maanden</OrderedListItem>
        <OrderedListItem>Je oude paspoort</OrderedListItem>
        <OrderedListItem>Je afspraakbevestiging</OrderedListItem>
      </OrderedList>
    </div>
  ),
  args: {},
  parameters: {
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
    },
    docs: {
      description: {
        story:
          'Een geordende lijst verdeeld over meerdere kolommen. De items worden van boven naar beneden gevuld en gaan door in de volgende kolom. De nummering blijft doorlopen: het eerste item van de tweede kolom krijgt niet opnieuw nummer 1, maar het nummer dat volgt op het laatste item van de eerste kolom.',
      },
    },
  },
};

export const OrderedListLongItemAcrossColumns: Story = {
  name: 'Ordered List met lange items welke doorlopen naar volgende kolom',
  globals: { lang: 'nl', dir: 'ltr' },
  render: (args) => (
    <div style={{ columns: 2, width: '300px' }}>
      <OrderedList {...args}>
        <OrderedListItem>
          Kinderen jonger dan 12 jaar hebben toestemming nodig bij de aanvraag van een paspoort en moeten zelf aanwezig
          zijn bij zowel het aanvragen als het ophalen
        </OrderedListItem>
        <OrderedListItem>Je oude paspoort</OrderedListItem>
        <OrderedListItem>Je afspraakbevestiging</OrderedListItem>
      </OrderedList>
    </div>
  ),
  args: {},
  parameters: {
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
    },
    docs: {
      description: {
        story:
          'Een geordende lijst verdeeld over meerdere kolommen. De tekst van een item loopt door in de volgende kolom. Het nummer van het item blijft in de eerste kolom staan.',
      },
    },
  },
};

export const OrderedListHorizontalScrollMobile: Story = {
  name: 'Ordered List met horizontaal scrollen op klein scherm',
  globals: {
    lang: 'nl',
    dir: 'ltr',
    viewport: { value: 'phone' },
  },
  decorators: [
    (Story) => (
      <div
        className="example-scroll-container"
        role="region"
        aria-label="Verordening paspoortaanvraag"
        tabIndex={0}
        style={{ overflowX: 'auto' }}
      >
        <style>{'.example-scroll-container .nl-ordered-list__item { min-inline-size: 20ch; }'}</style>
        <Story />
      </div>
    ),
  ],
  args: {
    children: (
      <>
        <OrderedListItem>
          Hoofdstuk Aanvraag van een reisdocument
          <OrderedList>
            <OrderedListItem>
              Afdeling Benodigde documenten
              <OrderedList>
                <OrderedListItem>
                  Paragraaf Identiteit van de aanvrager
                  <OrderedList>
                    <OrderedListItem>
                      Artikel Geldig identiteitsbewijs
                      <OrderedList>
                        <OrderedListItem>
                          Lid Het identiteitsbewijs is niet ouder dan 10 jaar
                          <OrderedList>
                            <OrderedListItem>Onderdeel Paspoort of identiteitskaart</OrderedListItem>
                            <OrderedListItem>Onderdeel Rijbewijs</OrderedListItem>
                          </OrderedList>
                        </OrderedListItem>
                        <OrderedListItem>Lid De pasfoto is niet ouder dan 6 maanden</OrderedListItem>
                      </OrderedList>
                    </OrderedListItem>
                  </OrderedList>
                </OrderedListItem>
              </OrderedList>
            </OrderedListItem>
          </OrderedList>
        </OrderedListItem>
        <OrderedListItem>Hoofdstuk Afhalen van een reisdocument</OrderedListItem>
      </>
    ),
  },
  parameters: {
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
    },
    docs: {
      description: {
        story: `Een geordende lijst met zes niveaus, weergegeven op een mobiel scherm. Elk niveau springt verder in, waardoor er op het diepste niveau maar weinig ruimte overblijft. In plaats van dat de tekst daar wordt afgebroken tot een paar letters per regel, krijgt elke regel minimaal ruimte voor ongeveer 20 tekens en kan de bezoeker de lijst horizontaal scrollen om de volledige breedte te bekijken.

Toetsenbordgebruikers kunnen het scrollgebied bereiken met de Tab-toets en daarna scrollen met de pijltjestoetsen. Screenreadergebruikers horen het gebied als "Verordening paspoortaanvraag" en daarna de lijst met de items in de juiste volgorde.`,
      },
    },
  },
};

export const OrderedListVanillaHtmlParagraph: Story = {
  name: 'Ordered List in vanilla HTML met HTML-elementen p',
  globals: { lang: 'nl', dir: 'ltr' },
  render: () => (
    <div className="nl-html nl-html--all">
      <ol role="list">
        <li>Paspoortfoto, niet ouder dan 6 maanden</li>
        <li>
          Kinderen jonger dan 12 jaar hebben toestemming nodig bij de aanvraag van een paspoort.
          <p>Uw kind komt zelf mee naar de afspraak voor het aanvragen en ophalen.</p>
        </li>
        <li>Je afspraakbevestiging</li>
      </ol>
    </div>
  ),
  args: {},
  parameters: {
    docs: {
      testResult: {
        pass: [
          WCAG22_131_INFO_AND_RELATIONSHIPS,
          WCAG22_134_ORIENTATION,
          WCAG22_141_USE_OF_COLOR,
          WCAG22_142_AUDIO_CONTROL,
          WCAG22_143_CONTRAST_MINIMUM,
          WCAG22_144_RESIZE_TEXT,
          WCAG22_1410_REFLOW,
          WCAG22_1411_NON_TEXT_CONTRAST,
          WCAG22_1412_TEXT_SPACING,
          WCAG22_211_KEYBOARD,
          WCAG22_212_NO_KEYBOARD_TRAP,
          WCAG22_222_PAUSE_STOP_HIDE,
          WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
          WCAG22_243_FOCUS_ORDER,
        ],
        notTested: [
          WCAG22_111_NON_TEXT_CONTENT,
          WCAG22_145_IMAGES_OF_TEXT,
          WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
          WCAG22_247_FOCUS_VISIBLE,
          WCAG22_252_POINTER_CANCELLATION,
          WCAG22_253_LABEL_IN_NAME,
          WCAG22_258_TARGET_SIZE_MINIMUM,
          WCAG22_312_LANGUAGE_OF_PARTS,
          WCAG22_321_ON_FOCUS,
          WCAG22_412_NAME_ROLE_VALUE,
        ],
      },
      description: {
        story:
          'Een geordende lijst zoals een Rich Text Editor die kan opslaan, zonder CSS classes binnen een element met de `nl-html--all` class. Het tweede item begint met platte tekst; na het indrukken van Enter volgt een alinea in het HTML-element `p`. De alinea staat recht onder de tekst van het item, niet onder het nummer. De witruimte boven en onder de alinea komt uit de alinea-witruimte van het thema; is die 0, dan sluit de alinea direct aan op de tekst ervoor en op het volgende item. Screenreadergebruikers horen een lijst met drie items, waarbij de alinea bij het tweede item hoort.',
      },
    },
  },
};

export const OrderedListVanillaHtmlNLParagraph: Story = {
  name: 'Ordered List in vanilla HTML met NL Paragraph-componenten',
  globals: { lang: 'nl', dir: 'ltr' },
  render: () => (
    <div className="nl-html nl-html--all">
      <ol role="list">
        <li>Paspoortfoto, niet ouder dan 6 maanden</li>
        <li>
          Kinderen jonger dan 12 jaar hebben toestemming nodig bij de aanvraag van een paspoort.
          <Paragraph>Uw kind komt zelf mee naar de afspraak voor het aanvragen en ophalen.</Paragraph>
        </li>
        <li>Je afspraakbevestiging</li>
      </ol>
    </div>
  ),
  args: {},
  parameters: {
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
    },
    docs: {
      description: {
        story:
          'Een geordende lijst zoals een Rich Text Editor die kan opslaan, zonder CSS classes binnen een element met de `nl-html--all` class. Het tweede item begint met platte tekst; na het indrukken van Enter volgt een alinea als NL Paragraph-component. De alinea staat recht onder de tekst van het item, niet onder het nummer. De witruimte boven en onder de alinea komt uit de alinea-witruimte van het thema; is die 0, dan sluit de alinea direct aan op de tekst ervoor en op het volgende item. Screenreadergebruikers horen een lijst met drie items, waarbij de alinea bij het tweede item hoort.',
      },
    },
  },
};

export const OrderedListVanillaHtmlNested: Story = {
  name: 'Ordered List in vanilla HTML met meerdere niveaus',
  globals: { lang: 'nl', dir: 'ltr' },
  render: () => (
    <div className="nl-html nl-html--all">
      <ol role="list">
        <li>
          Verzamel de benodigde documenten
          <ol role="list">
            <li>Geldig identiteitsbewijs</li>
            <li>Pasfoto niet ouder dan 6 maanden</li>
          </ol>
        </li>
        <li>
          Maak een afspraak via <a href="https://example.com/afspraak">de afsprakenpagina</a>
        </li>
        <li>
          Kies hoe je het document ophaalt
          <ul role="list">
            <li>Bij de balie</li>
            <li>Bij een afhaalpunt</li>
          </ul>
        </li>
      </ol>
    </div>
  ),
  args: {},
  parameters: {
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [WCAG22_111_NON_TEXT_CONTENT, WCAG22_145_IMAGES_OF_TEXT, WCAG22_312_LANGUAGE_OF_PARTS],
    },
    docs: {
      description: {
        story:
          'Een geordende lijst zoals een Rich Text Editor die kan opslaan, zonder CSS classes binnen een element met de `nl-html--all` class. Items beginnen met platte tekst, gevolgd door een geneste geordende lijst, een link of een geneste ongeordende lijst. De geneste lijsten springen in onder de tekst van hun item, de geneste geordende lijst begint opnieuw bij 1 en de ongeordende lijst krijgt bolletjes, zodat de hiërarchie zichtbaar blijft. Screenreadergebruikers horen de geneste lijsten als lijsten binnen het bijbehorende item.',
      },
    },
  },
};

export const OrderedListCentered: Story = {
  name: 'Ordered List gecentreerd',
  globals: { lang: 'nl', dir: 'ltr' },
  args: {
    className: 'nl-ordered-list--example-center',
    children: (
      <>
        <OrderedListItem>Paspoortfoto, niet ouder dan 6 maanden</OrderedListItem>
        <OrderedListItem>Je oude paspoort</OrderedListItem>
        <OrderedListItem>Je afspraakbevestiging</OrderedListItem>
      </>
    ),
  },
  parameters: {
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
    },
    docs: {
      description: {
        story:
          'Een gecentreerde lijst. In plaats van links uitgelijnd, is de tekst in het midden uitgelijnd. Het nummer staat direct voor de tekst van elk item, zodat duidelijk blijft welk nummer bij welk item hoort. Screenreadergebruikers horen de lijst en de items in de juiste volgorde, net als bij een links uitgelijnde lijst.',
      },
    },
  },
};

export const OrderedListIncreasedTextSpacing: Story = {
  name: 'Ordered List met vergrote tekstafstand',
  globals: { lang: 'nl', dir: 'ltr' },
  decorators: [LargeLetterSpacingDecorator, LargeWordSpacingDecorator, LargeLineHeightDecorator],
  args: {
    children: (
      <>
        <OrderedListItem>Paspoortfoto, niet ouder dan 6 maanden</OrderedListItem>
        <OrderedListItem>
          Kinderen jonger dan 12 jaar hebben toestemming nodig bij de aanvraag van een paspoort
        </OrderedListItem>
        <OrderedListItem>Je afspraakbevestiging</OrderedListItem>
      </>
    ),
  },
  parameters: {
    acceptanceCriteriaResult: {
      pass: [
        'e91b529b-2b28-4257-89ec-769d01ac5e5e',
        'fccd71d2-a1db-4a6f-aaa0-504ba1cf6f18',
        '5be82def-ff0c-4ab2-91b3-f98809b708e5',
      ],
    },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
    },
    docs: {
      // De decorator zet stijlen op `:root`; in een eigen iframe blijven die binnen deze story op de docs-pagina.
      story: { inline: false, iframeHeight: 240 },
      description: {
        story: `Een geordende lijst met vergrote tekstafstand, zoals bezoekers dit zelf kunnen instellen om tekst beter leesbaar te maken. De nummers en de tekst overlappen niet en er gaat geen content verloren.

De tekstafstand is vergroot volgens [WCAG Succescriterium 1.4.12 Tekstafstand](https://nldesignsystem.nl/wcag/1.4.12/):

- Regelafstand: minimaal 150% van de lettergrootte
- Letterafstand: minimaal 12% van de lettergrootte
- Woordafstand: minimaal 16% van de lettergrootte`,
      },
    },
  },
};

export const OrderedList200PercentZoom: Story = {
  name: 'Ordered List met tekst vergroot naar 200%',
  globals: { lang: 'nl', dir: 'ltr' },
  decorators: [UserPreference2rem],
  args: {
    children: (
      <>
        <OrderedListItem>Paspoortfoto, niet ouder dan 6 maanden</OrderedListItem>
        <OrderedListItem>
          Kinderen jonger dan 12 jaar hebben toestemming nodig bij de aanvraag van een paspoort
        </OrderedListItem>
        <OrderedListItem>Je afspraakbevestiging</OrderedListItem>
      </>
    ),
  },
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['3352a56a-2b68-49d9-8638-b4cd5fc4eecc'],
    },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
    },
    docs: {
      // De decorator zet stijlen op `:root`; in een eigen iframe blijven die binnen deze story op de docs-pagina.
      story: { inline: false, iframeHeight: 240 },
      description: {
        story:
          'Een geordende lijst waarvan de tekst 200% vergroot is, zoals een bezoeker dat kan instellen als standaard lettergrootte in de browser. De nummers groeien mee met de tekst en de inspringing groeit mee, zodat de nummers niet over de tekst heen vallen. Er gaat geen content verloren en er hoeft niet horizontaal gescrold te worden om de tekst te kunnen lezen.',
      },
    },
  },
};

export const OrderedListForcedColors: Story = {
  name: 'Ordered List in Forced Colors modus',
  globals: {
    lang: 'nl',
    dir: 'ltr',
    forcedColors: 'active',
  },
  args: {
    children: (
      <>
        <OrderedListItem>Paspoortfoto, niet ouder dan 6 maanden</OrderedListItem>
        <OrderedListItem>Je oude paspoort</OrderedListItem>
        <OrderedListItem>Je afspraakbevestiging</OrderedListItem>
      </>
    ),
  },
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['d0f97da6-9c70-45fb-b825-b71d651942da'],
    },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
    },
    docs: {
      description: {
        story:
          'Een geordende lijst in forced colors modus. Forced colors is een instelling waarbij het besturingssysteem van de bezoeker een eigen kleurenschema afdwingt op alle content, bijvoorbeeld voor mensen met een visuele beperking die veel baat hebben bij hoog contrast. De nummers en de tekst van de lijst krijgen allebei de tekstkleur van dat kleurenschema, zodat ze goed zichtbaar blijven.',
      },
    },
  },
};

export const OrderedListOneItem: Story = {
  name: 'Ordered List met één item',
  globals: { lang: 'nl', dir: 'ltr' },
  args: {
    children: (
      <OrderedListItem>
        Doet u uw aanvraag op een werkdag voor 14.00 uur? U kunt uw paspoort of ID-kaart de werkdag na uw aanvraag
        ophalen vanaf 12.00 uur.
      </OrderedListItem>
    ),
  },
  parameters: {
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
    },
    docs: {
      description: {
        story:
          'Een geordende lijst bestaande uit één item. Ook met één item wordt de lijst als lijst herkend door screenreaders en krijgt het item het nummer 1.',
      },
    },
  },
};

export const OrderedListSoManyItems: Story = {
  name: 'Ordered List met zeer veel items',
  globals: { lang: 'nl', dir: 'ltr' },
  args: {
    children: (
      <>
        <OrderedListItem>Amsterdam</OrderedListItem>
        <OrderedListItem>Rotterdam</OrderedListItem>
        <OrderedListItem>Den Haag</OrderedListItem>
        <OrderedListItem>Utrecht</OrderedListItem>
        <OrderedListItem>Eindhoven</OrderedListItem>
        <OrderedListItem>Groningen</OrderedListItem>
        <OrderedListItem>Tilburg</OrderedListItem>
        <OrderedListItem>Almere</OrderedListItem>
        <OrderedListItem>Breda</OrderedListItem>
        <OrderedListItem>Nijmegen</OrderedListItem>
        <OrderedListItem>Apeldoorn</OrderedListItem>
        <OrderedListItem>Haarlem</OrderedListItem>
        <OrderedListItem>Arnhem</OrderedListItem>
        <OrderedListItem>Enschede</OrderedListItem>
        <OrderedListItem>Haarlemmermeer</OrderedListItem>
        <OrderedListItem>Amersfoort</OrderedListItem>
        <OrderedListItem>Zaanstad</OrderedListItem>
        <OrderedListItem>&apos;s-Hertogenbosch</OrderedListItem>
        <OrderedListItem>Zwolle</OrderedListItem>
        <OrderedListItem>Leiden</OrderedListItem>
        <OrderedListItem>Zoetermeer</OrderedListItem>
        <OrderedListItem>Leeuwarden</OrderedListItem>
        <OrderedListItem>Ede</OrderedListItem>
        <OrderedListItem>Maastricht</OrderedListItem>
        <OrderedListItem>Dordrecht</OrderedListItem>
        <OrderedListItem>Westland</OrderedListItem>
        <OrderedListItem>Alphen aan den Rijn</OrderedListItem>
        <OrderedListItem>Alkmaar</OrderedListItem>
        <OrderedListItem>Emmen</OrderedListItem>
        <OrderedListItem>Delft</OrderedListItem>
      </>
    ),
  },
  parameters: {
    acceptanceCriteriaResults: {
      pass: ['7d0711b9-e418-4580-bac0-38c672da6bc1'],
    },
    docs: {
      testResult: {
        pass: [
          WCAG22_131_INFO_AND_RELATIONSHIPS,
          WCAG22_134_ORIENTATION,
          WCAG22_141_USE_OF_COLOR,
          WCAG22_142_AUDIO_CONTROL,
          WCAG22_143_CONTRAST_MINIMUM,
          WCAG22_144_RESIZE_TEXT,
          WCAG22_1410_REFLOW,
          WCAG22_1411_NON_TEXT_CONTRAST,
          WCAG22_1412_TEXT_SPACING,
          WCAG22_211_KEYBOARD,
          WCAG22_212_NO_KEYBOARD_TRAP,
          WCAG22_222_PAUSE_STOP_HIDE,
          WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
          WCAG22_243_FOCUS_ORDER,
        ],
        notTested: [
          WCAG22_111_NON_TEXT_CONTENT,
          WCAG22_145_IMAGES_OF_TEXT,
          WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
          WCAG22_247_FOCUS_VISIBLE,
          WCAG22_252_POINTER_CANCELLATION,
          WCAG22_253_LABEL_IN_NAME,
          WCAG22_258_TARGET_SIZE_MINIMUM,
          WCAG22_312_LANGUAGE_OF_PARTS,
          WCAG22_321_ON_FOCUS,
          WCAG22_412_NAME_ROLE_VALUE,
        ],
      },
      description: {
        story:
          'Een geordende lijst bestaande uit 30 items. Ook met heel veel items blijft de opmaak goed toegepast: de nummers met twee cijfers passen in de inspringing en de tekst van alle items begint op dezelfde plek. Screenreadergebruikers horen dat de lijst 30 items bevat.',
      },
    },
  },
};

export const OrderedListVeryLargeScreen: Story = {
  name: 'Ordered List op breed scherm',
  globals: {
    lang: 'nl',
    dir: 'ltr',
    viewport: { value: 'desktop' },
  },
  args: {
    children: (
      <>
        <OrderedListItem>Paspoortfoto, niet ouder dan 6 maanden</OrderedListItem>
        <OrderedListItem>
          Kinderen jonger dan 12 jaar hebben toestemming nodig bij de aanvraag van een paspoort
        </OrderedListItem>
        <OrderedListItem>Je afspraakbevestiging</OrderedListItem>
      </>
    ),
  },
  parameters: {
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
    },
    docs: {
      description: {
        story:
          'Een geordende lijst, weergegeven op een heel breed scherm (1920 pixels). Ook op een breed scherm wordt de opmaak goed toegepast: de nummers blijven dicht bij de tekst staan en de inspringing wordt niet breder.',
      },
    },
  },
};

export const OrderedListMarkerFontWeight: Story = {
  name: 'Ordered List ontwerpkeuze: design met vetgedrukte marker',
  globals: {
    lang: 'nl',
    dir: 'ltr',
    viewport: { value: 'desktop' },
  },
  // https://wetten.overheid.nl/jci1.3:c:BWBR0001840&hoofdstuk=1&artikel=2&z=2023-02-22&g=2023-02-22
  args: {
    style: {
      '--nl-ordered-list-marker-font-weight': 700,
    } as CSSProperties,
    children: (
      <>
        <OrderedListItem>De wet regelt wie Nederlander is.</OrderedListItem>
        <OrderedListItem>De wet regelt de toelating en de uitzetting van vreemdelingen.</OrderedListItem>
        <OrderedListItem>
          Uitlevering kan slechts geschieden krachtens verdrag. Verdere voorschriften omtrent uitlevering worden bij de
          wet gegeven.
        </OrderedListItem>
        <OrderedListItem>
          Ieder heeft het recht het land te verlaten, behoudens in de gevallen, bij de wet bepaald.
        </OrderedListItem>
      </>
    ),
  },
  parameters: {
    docs: {
      description: {
        story:
          'Met een design token is het mogelijk de tekst van de marker vetgedrukt te maken. Dit ontwerp komt regelmatig voor.',
      },
    },
  },
};

export const OrderedListCustomMarkerFontWeight: Story = {
  name: 'Ordered List ontwerpkeuze: design met vetgedrukte custom marker',
  globals: {
    lang: 'nl',
    dir: 'ltr',
    viewport: { value: 'desktop' },
  },
  // https://wetten.overheid.nl/jci1.3:c:BWBR0001840&hoofdstuk=1&artikel=2&z=2023-02-22&g=2023-02-22
  args: {
    style: {
      '--nl-ordered-list-marker-font-weight': 700,
    } as CSSProperties,
    children: (
      <>
        <OrderedListItem marker="1">De wet regelt wie Nederlander is.</OrderedListItem>
        <OrderedListItem marker="2">De wet regelt de toelating en de uitzetting van vreemdelingen.</OrderedListItem>
        <OrderedListItem marker="3">
          Uitlevering kan slechts geschieden krachtens verdrag. Verdere voorschriften omtrent uitlevering worden bij de
          wet gegeven.
        </OrderedListItem>
        <OrderedListItem marker="4">
          Ieder heeft het recht het land te verlaten, behoudens in de gevallen, bij de wet bepaald.
        </OrderedListItem>
      </>
    ),
  },
  parameters: {
    docs: {
      description: {
        story:
          'Met een design token is het mogelijk de tekst van de marker vetgedrukt te maken. Dit ontwerp komt regelmatig voor.',
      },
    },
  },
};

export const OrderedListLinkInItem: Story = {
  name: 'Ordered List met NL Link-componenten',
  globals: { lang: 'nl', dir: 'ltr' },
  args: {
    children: (
      <>
        <OrderedListItem>
          <Link href="https://example.com/afspraak">Maak een afspraak</Link>
        </OrderedListItem>
        <OrderedListItem>
          <Link href="https://example.com/formulier">Vul het aanvraagformulier in</Link>
        </OrderedListItem>
        <OrderedListItem>
          <Link href="https://example.com/ophalen">Haal je paspoort op</Link>
        </OrderedListItem>
      </>
    ),
  },
  parameters: {
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [WCAG22_111_NON_TEXT_CONTENT, WCAG22_145_IMAGES_OF_TEXT, WCAG22_312_LANGUAGE_OF_PARTS],
    },
    docs: {
      description: {
        story:
          'Een geordende lijst waarin elk item een link bevat. De nummers zelf zijn geen onderdeel van de link en niet klikbaar. Toetsenbordgebruikers gaan met de Tab-toets van link naar link, in de volgorde van de lijst; de lijst zelf krijgt geen focus.',
      },
    },
  },
};

export const OrderedListTableInItem: Story = {
  name: 'Ordered List met tabel',
  globals: { lang: 'nl', dir: 'ltr' },
  args: {
    children: (
      <>
        <OrderedListItem>Kies het reisdocument dat je wilt aanvragen</OrderedListItem>
        <OrderedListItem>
          Controleer hoe lang het document geldig is:
          <table>
            <caption>Geldigheid van reisdocumenten</caption>
            <thead>
              <tr>
                <th scope="col">Reisdocument</th>
                <th scope="col">Geldig</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Paspoort, 18 jaar of ouder</th>
                <td>10 jaar</td>
              </tr>
              <tr>
                <th scope="row">Paspoort, jonger dan 18 jaar</th>
                <td>5 jaar</td>
              </tr>
              <tr>
                <th scope="row">Identiteitskaart, 18 jaar of ouder</th>
                <td>10 jaar</td>
              </tr>
            </tbody>
          </table>
        </OrderedListItem>
        <OrderedListItem>Maak een afspraak</OrderedListItem>
      </>
    ),
  },
  parameters: {
    acceptanceCriteriaResult: ['b306c549-a18d-4ab6-85a2-c4bbebbb9fab'],
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
    },
    docs: {
      description: {
        story:
          'Een geordende lijst waarin een van de items een tabel bevat. De tabel staat onder de tekst van het item en springt mee in, zodat duidelijk is dat de tabel bij dat item hoort. Screenreadergebruikers horen de tabel met haar bijschrift binnen het tweede item.',
      },
    },
  },
};

export const OrderedListReversedAndStart: Story = {
  name: 'Ordered List met HTML-attributen reversed en start',
  globals: { lang: 'nl', dir: 'ltr' },
  render: (args) => (
    <>
      <p>Rotondekunstprijs prijswinnaars pagina 2 van 3:</p>
      <OrderedList {...args} reversed start={10}>
        <OrderedListItem>Vis op wielen</OrderedListItem>
        <OrderedListItem>Licht Piramide</OrderedListItem>
        <OrderedListItem>Berm</OrderedListItem>
      </OrderedList>
    </>
  ),
  args: {},
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['fa9cd3f7-17e1-4cfb-8593-315a080af636'],
    },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
    },
    docs: {
      description: {
        story:
          'Een geordende lijst met een aflopende nummering en een aangepast startnummer. De nummering begint bij 10 en loopt af naar 8, zodat de lijst kan aansluiten op een vorige pagina met resultaten.',
      },
    },
  },
};

export const OrderedListUpperCaseAlphabeticAndStart: Story = {
  name: 'Ordered List met HTML-attributen type="A" en start',
  globals: { lang: 'nl', dir: 'ltr' },
  args: {
    type: 'A',
    start: 4,
    children: (
      <>
        <OrderedListItem>Aanvraag indienen</OrderedListItem>
        <OrderedListItem>Documenten uploaden</OrderedListItem>
        <OrderedListItem>Bevestiging afwachten</OrderedListItem>
      </>
    ),
  },
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['fa9cd3f7-17e1-4cfb-8593-315a080af636'],
    },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
    },
    docs: {
      description: {
        story:
          'Een geordende lijst met hoofdletters als nummering. Omdat het startgetal 4 is, begint de lijst met D en loopt door tot F.',
      },
    },
  },
};

export const OrderedListLangArabicReversed: Story = {
  name: 'Ordered List met HTML-attributen lang="ar" en reversed',
  globals: { lang: 'nl', dir: 'ltr' },
  args: {
    lang: 'ar',
    dir: 'rtl',
    reversed: true,
    children: (
      <>
        <OrderedListItem>تحميل المستندات</OrderedListItem>
        <OrderedListItem>تقديم الطلب</OrderedListItem>
        <OrderedListItem>انتظار التأكيد</OrderedListItem>
      </>
    ),
  },
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['fa9cd3f7-17e1-4cfb-8593-315a080af636'],
    },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
    },
    docs: {
      description: {
        story:
          'Een geordende lijst met Arabische tekst, die is geordend met Arabisch-Indische cijfers en afloopt in plaats van oploopt (٣, ٢, ١). De taal van de lijst wordt ingesteld op Arabisch via het HTML-attribuut `lang="ar"`, de schrijfrichting via het HTML-attribuut `dir="rtl"`. De richting van de ordening wordt omgedraaid met het HTML-attribuut `reversed`.',
      },
    },
  },
};

export const OrderedListCssResetFull: Story = {
  name: 'Ordered List met CSS reset op component en thema',
  decorators: [CandidateDisableCssDecorator],
  globals: { lang: 'nl', dir: 'ltr' },
  args: {
    children: (
      <>
        <OrderedListItem>Paspoortfoto, niet ouder dan 6 maanden</OrderedListItem>
        <OrderedListItem>Je oude paspoort</OrderedListItem>
        <OrderedListItem>Je afspraakbevestiging</OrderedListItem>
      </>
    ),
  },
  parameters: {
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
    },
    docs: {
      description: {
        story:
          'Een geordende lijst waarin de styling van de component en het thema niet worden toegepast. De browser toont de lijst met zijn eigen lettertype, nummers en inspringing. De combinatie van de HTML en de browser styling houdt de lijst visueel bruikbaar en toegankelijk.',
      },
    },
    acceptanceCriteriaResult: {
      pass: ['333cbdb6-d00b-4355-a941-2562a0a4d421'],
    },
  },
};

export const OrderedListNoSideEffects: Story = {
  name: 'Ordered List heeft geen effect op het ol HTML-element wanneer je geen class name gebruikt',
  globals: { lang: 'nl', dir: 'ltr' },
  render: () => (
    <ol role="list">
      <li>Paspoortfoto, niet ouder dan 6 maanden</li>
      <li>Je oude paspoort</li>
      <li>Je afspraakbevestiging</li>
    </ol>
  ),
  args: {},
  parameters: {
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
    },
    docs: {
      description: {
        story:
          'Een geordende lijst zonder de CSS classes van de component, binnen een pagina waarop het thema wel actief is. Het thema levert alleen design tokens; zonder component classes gebruikt de lijst die niet, dus de lijst krijgt het lettertype, de nummers en de inspringing van de browser. De combinatie van de HTML en de browser styling houdt de lijst visueel bruikbaar en toegankelijk.',
      },
    },
    acceptanceCriteriaResult: {
      pass: ['4af2479c-0ad2-477e-a3cd-60fa4b48e008'],
    },
  },
};

export const OrderedListNoCssVariables: Story = {
  name: 'Ordered List waar de CSS variables niet zijn ingesteld',
  globals: {
    lang: 'nl',
    dir: 'ltr',
    storyRootClassname: '',
  },
  args: {
    children: (
      <>
        <OrderedListItem>Paspoortfoto, niet ouder dan 6 maanden</OrderedListItem>
        <OrderedListItem>Je oude paspoort</OrderedListItem>
        <OrderedListItem>Je afspraakbevestiging</OrderedListItem>
      </>
    ),
  },
  parameters: {
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_134_ORIENTATION,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
    },
    docs: {
      description: {
        story:
          'Een geordende lijst waarin de styling van de component wel wordt toegepast, maar de styling van het thema niet. De combinatie van de HTML, de browser styling en de component styling houdt de lijst visueel bruikbaar en toegankelijk.',
      },
    },
    acceptanceCriteriaResult: {
      pass: ['010391a6-90e2-4ebb-90a8-3f6b2ac1c599'],
    },
  },
};
