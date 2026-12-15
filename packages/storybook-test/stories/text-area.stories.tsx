import { merge } from 'lodash-es';
import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { ExampleBodyTextDecorator } from '@nl-design-system-candidate/storybook-shared/src/ExampleBodyTextDecorator';
import '../../components-css/form-field-description-css/src/form-field-description.scss';
import '../../components-css/form-field-error-message-css/src/form-field-error-message.scss';
import '../../components-css/text-area-css/src/text-area.scss';
import '../../components-css/text-area-css/src/html/text-area.scss';
import '../../components-css/text-area-css/src/test.scss';
import { FormFieldDescription } from '../../components-react/form-field-description-react/src/form-field-description';
import { FormFieldErrorMessage } from '../../components-react/form-field-error-message-react/src/form-field-error-message';
import packageJSON from '../../components-react/text-area-react/package.json';
import { TextArea } from '../../components-react/text-area-react/src/text-area';
import acceptanceCriteria from '../../docs/text-area-docs/docs/acceptance-criteria.md?raw';
import componentMarkdown from '../../docs/text-area-docs/docs/component.md?raw';
import reactMeta from '../../docs/text-area-docs/stories/text-area.react.meta';
import { CustomDocsStory } from '@nl-design-system-candidate/storybook-shared/src/custom-docs';
import tokens from '../../tokens/text-area-tokens/tokens.json';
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

const LONG_VALUE = `Op 3 maart heb ik een aanvraag gedaan voor een parkeervergunning. Ik heb toen een bevestiging per e-mail gekregen, maar daarna niets meer gehoord.

Mijn buurman heeft zijn vergunning al wel ontvangen, terwijl hij later dan ik een aanvraag heeft gedaan. Kunt u nakijken wat de status van mijn aanvraag is?

Ik ben overdag bereikbaar op mijn mobiele nummer. Op woensdag ben ik niet bereikbaar.

Alvast bedankt voor uw hulp.`;

/**
 * Simulates a user stylesheet for WCAG 1.4.12 Text Spacing, like the bookmarklets used to test it.
 * A user stylesheet sets the text spacing on every element, because `textarea` elements don't inherit
 * `letter-spacing` and `word-spacing` from their parent.
 */
const TextSpacingDecorator: Decorator = (Story) => (
  <div className="example-text-spacing">
    <style>
      {`.example-text-spacing * {
  letter-spacing: 0.12em !important;
  line-height: 1.5 !important;
  word-spacing: 0.16em !important;
}`}
    </style>
    <Story />
  </div>
);

const meta = {
  ...merge({
    ...reactMeta,
    decorators: [ExampleBodyTextDecorator],
    globals: {
      dir: 'ltr',
      lang: 'nl',
    },
    parameters: {
      acceptanceCriteria,
      // TODO: When component is implemented, enable Chromatic
      chromatic: { disableSnapshot: true },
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
          url: 'https://nldesignsystem.nl/text-area',
        },
        {
          name: 'Open op GitHub',
          url: packageJSON.homepage,
        },
      ],
      testResult: {
        notApplicable: [
          WCAG22_111_NON_TEXT_CONTENT,
          WCAG22_121_AUDIO_ONLY_AND_VIDEO_ONLY_PRERECORDED,
          WCAG22_122_CAPTIONS_PRERECORDED,
          WCAG22_123_AUDIO_DESCRIPTION_OR_MEDIA_ALTERNATIVE_PRERECORDED,
          WCAG22_124_CAPTIONS_LIVE,
          WCAG22_125_AUDIO_DESCRIPTION_PRERECORDED,
          WCAG22_145_IMAGES_OF_TEXT,
          WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
          WCAG22_214_CHARACTER_KEY_SHORTCUTS,
          WCAG22_221_TIMING_ADJUSTABLE,
          WCAG22_241_BYPASS_BLOCKS,
          WCAG22_242_PAGE_TITLED,
          WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
          WCAG22_245_MULTIPLE_WAYS,
          WCAG22_251_POINTER_GESTURES,
          WCAG22_252_POINTER_CANCELLATION,
          WCAG22_254_MOTION_ACTUATION,
          WCAG22_311_LANGUAGE_OF_PAGE,
          WCAG22_323_CONSISTENT_NAVIGATION,
          WCAG22_326_CONSISTENT_HELP,
          WCAG22_334_ERROR_PREVENTION_LEGAL_FINANCIAL_DATA,
          WCAG22_338_ACCESSIBLE_AUTHENTICATION_MINIMUM,
          WCAG22_413_STATUS_MESSAGES,
        ],
        notTested: [
          WCAG22_131_INFO_AND_RELATIONSHIPS,
          WCAG22_132_MEANINGFUL_SEQUENCE,
          WCAG22_133_SENSORY_CHARACTERISTICS,
          WCAG22_134_ORIENTATION,
          WCAG22_135_IDENTIFY_INPUT_PURPOSE,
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
          WCAG22_246_HEADINGS_AND_LABELS,
          WCAG22_247_FOCUS_VISIBLE,
          WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
          WCAG22_253_LABEL_IN_NAME,
          WCAG22_257_DRAGGING_MOVEMENTS,
          WCAG22_258_TARGET_SIZE_MINIMUM,
          WCAG22_312_LANGUAGE_OF_PARTS,
          WCAG22_321_ON_FOCUS,
          WCAG22_322_ON_INPUT,
          WCAG22_324_CONSISTENT_IDENTIFICATION,
          WCAG22_331_ERROR_IDENTIFICATION,
          WCAG22_332_LABELS_OR_INSTRUCTIONS,
          WCAG22_333_ERROR_SUGGESTION,
          WCAG22_337_REDUNDANT_ENTRY,
          WCAG22_412_NAME_ROLE_VALUE,
        ],
      },
      tokens,
    },
  }),
  title: 'Componenten/Text Area',
} satisfies Meta<typeof TextArea>;

export default meta;

type Story = StoryObj<typeof meta>;

export const TextAreaDefault: Story = {
  name: 'Text Area',
  render: () => (
    <>
      <div>
        <label htmlFor="35ccc6f5-20cc-41fa-b17d-50e4bd20f3e9">Bericht</label>
      </div>
      <div>
        <TextArea id="35ccc6f5-20cc-41fa-b17d-50e4bd20f3e9" />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Een Text Area met een label. Een screenreader noemt de tekst van het label, "Bericht", als de Text Area de focus krijgt. Als je op het label klikt, krijgt de Text Area de focus.',
      },
    },
    status: { type: [] },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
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
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_257_DRAGGING_MOVEMENTS,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_135_IDENTIFY_INPUT_PURPOSE,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
      fail: [],
    },
  },
};

export const TextAreaWithValue: Story = {
  name: 'Text Area met een waarde',
  render: () => (
    <>
      <div>
        <label htmlFor="f23aaa26-389f-4ff2-be69-418d4eb0a3bc">Bericht</label>
      </div>
      <div>
        <TextArea
          id="f23aaa26-389f-4ff2-be69-418d4eb0a3bc"
          defaultValue={'Beste medewerker,\n\nIk heb een vraag over mijn aanvraag.'}
          rows={4}
        />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Een Text Area met een ingevulde waarde van meerdere regels. Hulpsoftware leest de rol, de naam en de waarde voor.',
      },
    },
    status: { type: [] },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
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
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_257_DRAGGING_MOVEMENTS,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_135_IDENTIFY_INPUT_PURPOSE,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
      fail: [],
    },
  },
};

export const TextAreaWithLongValue: Story = {
  name: 'Text Area met een lange waarde',
  render: () => (
    <>
      <div>
        <label htmlFor="288f1080-eb06-4a3a-a796-d5a0581ad989">Bericht</label>
      </div>
      <div>
        <TextArea id="288f1080-eb06-4a3a-a796-d5a0581ad989" defaultValue={LONG_VALUE} rows={4} />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Een Text Area met een waarde die langer is dan de zichtbare ruimte. Je kunt door de waarde scrollen met de muis en met de pijltoetsen van het toetsenbord.',
      },
    },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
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
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_257_DRAGGING_MOVEMENTS,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_135_IDENTIFY_INPUT_PURPOSE,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
      fail: [],
    },
    status: { type: [] },
  },
};

export const TextAreaWithPlaceholder: Story = {
  name: 'Text Area met een placeholder',
  render: () => (
    <>
      <div>
        <label htmlFor="25afdd81-db76-4987-ad47-4473b9dc3483">Bericht</label>
      </div>
      <FormFieldDescription id="25afdd81-db76-4987-ad47-4473b9dc3483-description">
        Beschrijf wat er gebeurd is en wanneer.
      </FormFieldDescription>
      <div>
        <TextArea
          id="25afdd81-db76-4987-ad47-4473b9dc3483"
          aria-describedby="25afdd81-db76-4987-ad47-4473b9dc3483-description"
          placeholder="Op 3 maart is de container niet geleegd."
        />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Een Text Area met een voorbeeld van de waarde als placeholder. De placeholder heeft voldoende contrast met de achtergrond. De uitleg staat in een Form Field Description, want de placeholder verdwijnt zodra je iets invult.',
      },
    },
    status: { type: [] },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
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
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_257_DRAGGING_MOVEMENTS,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_135_IDENTIFY_INPUT_PURPOSE,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
      fail: [],
    },
  },
};

export const TextAreaAutocomplete: Story = {
  name: 'Text Area met autocomplete',
  render: () => (
    <>
      <div>
        <label htmlFor="23c0a7b9-756a-4f9a-84df-45fa1c0fe45c">Adres</label>
      </div>
      <div>
        <TextArea id="23c0a7b9-756a-4f9a-84df-45fa1c0fe45c" autoComplete="street-address" rows={2} />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Een Text Area met het `autocomplete` HTML-attribuut. Met `autocomplete="street-address"` kan de browser het adres over meerdere regels automatisch invullen, en kan hulpsoftware het doel van het veld herkennen.',
      },
    },
    status: { type: [] },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
        WCAG22_134_ORIENTATION,
        WCAG22_135_IDENTIFY_INPUT_PURPOSE,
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
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_257_DRAGGING_MOVEMENTS,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
      fail: [],
    },
  },
};

export const TextAreaRows2: Story = {
  name: 'Text Area met rows 2',
  render: () => (
    <>
      <div>
        <label htmlFor="a95238e9-2b23-4f15-aed5-6e387dd1ea1d">Opmerking</label>
      </div>
      <div>
        <TextArea id="a95238e9-2b23-4f15-aed5-6e387dd1ea1d" rows={2} />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Een Text Area met `rows={2}`, voor een korte waarde zoals een opmerking. De hoogte past bij de verwachte lengte van de waarde.',
      },
    },
    status: { type: [] },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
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
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_257_DRAGGING_MOVEMENTS,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_135_IDENTIFY_INPUT_PURPOSE,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
      fail: [],
    },
  },
};

export const TextAreaRows4: Story = {
  name: 'Text Area met rows 4',
  render: () => (
    <>
      <div>
        <label htmlFor="aeca3004-bdb8-4acc-a06e-f3b75d5a7ec2">Bericht</label>
      </div>
      <div>
        <TextArea id="aeca3004-bdb8-4acc-a06e-f3b75d5a7ec2" rows={4} />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Een Text Area met `rows={4}`, voor een waarde van gemiddelde lengte zoals een bericht.',
      },
    },
    status: { type: [] },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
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
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_257_DRAGGING_MOVEMENTS,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_135_IDENTIFY_INPUT_PURPOSE,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
      fail: [],
    },
  },
};

export const TextAreaRows8: Story = {
  name: 'Text Area met rows 8',
  render: () => (
    <>
      <div>
        <label htmlFor="9156f1f6-bf9f-43c7-acb4-29e62893f0e9">Toelichting</label>
      </div>
      <div>
        <TextArea id="9156f1f6-bf9f-43c7-acb4-29e62893f0e9" rows={8} />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Een Text Area met `rows={8}`, voor een lange waarde zoals een toelichting. De hoogte past bij de verwachte lengte van de waarde.',
      },
    },
    status: { type: [] },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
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
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_257_DRAGGING_MOVEMENTS,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_135_IDENTIFY_INPUT_PURPOSE,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
      fail: [],
    },
  },
};

export const TextAreaHover: Story = {
  name: 'Text Area met hover styling',
  render: () => (
    <>
      <div>
        <label htmlFor="d753f2dd-6e0c-4a3f-9470-cb102dd7c2bb">Bericht</label>
      </div>
      <div>
        <TextArea id="d753f2dd-6e0c-4a3f-9470-cb102dd7c2bb" className="nl-text-area--hover-test" />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Een Text Area zoals die eruitziet als je er met de muis overheen gaat: de rand is dikker.',
      },
    },
    status: { type: [] },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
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
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_257_DRAGGING_MOVEMENTS,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_135_IDENTIFY_INPUT_PURPOSE,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
      fail: [],
    },
  },
};

export const TextAreaFocusVisible: Story = {
  name: 'Text Area met focus-visible styling',
  render: () => (
    <>
      <div>
        <label htmlFor="0bd667ec-ce55-45f3-a547-648a3d36bad6">Bericht</label>
      </div>
      <div>
        <TextArea id="0bd667ec-ce55-45f3-a547-648a3d36bad6" className="nl-text-area--focus-visible-test" />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Een Text Area zoals die eruitziet als die de toetsenbordfocus heeft: er staat een gestreepte focusring om het invoerveld.',
      },
    },
    status: { type: [] },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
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
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_257_DRAGGING_MOVEMENTS,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_135_IDENTIFY_INPUT_PURPOSE,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
      fail: [],
    },
  },
};

export const TextAreaFocusVisibleAndHover: Story = {
  name: 'Text Area met focus-visible en hover styling',
  render: () => (
    <>
      <div>
        <label htmlFor="cc3ca77a-7a33-4c1e-bd68-fcb6b589e13e">Bericht</label>
      </div>
      <div>
        <TextArea
          id="cc3ca77a-7a33-4c1e-bd68-fcb6b589e13e"
          className="nl-text-area--focus-visible-test nl-text-area--hover-test"
          defaultValue="Ik heb een vraag over mijn aanvraag."
        />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Een Text Area met zowel de focus-visible styling (gestreepte focusring) als de hover styling (dikkere rand). De focusring is zichtbaar, ook als de muis eroverheen gaat.',
      },
    },
    status: { type: [] },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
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
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_257_DRAGGING_MOVEMENTS,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_135_IDENTIFY_INPUT_PURPOSE,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
      fail: [],
    },
  },
};

export const TextAreaInvalid: Story = {
  name: 'Text Area invalid',
  render: () => (
    <>
      <div>
        <label htmlFor="909618e5-1f05-4ef6-b82c-1ce0459fff56">Bericht</label>
      </div>
      <FormFieldErrorMessage contentId="909618e5-1f05-4ef6-b82c-1ce0459fff56-error">
        Het bericht is te kort. Beschrijf in minimaal 20 tekens wat er gebeurd is.
      </FormFieldErrorMessage>
      <div>
        <TextArea
          id="909618e5-1f05-4ef6-b82c-1ce0459fff56"
          aria-describedby="909618e5-1f05-4ef6-b82c-1ce0459fff56-error"
          defaultValue="Kapot"
          invalid
        />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Een Text Area met een ongeldige waarde. De Text Area heeft `aria-invalid="true"`, en de foutmelding is gekoppeld via `aria-describedby`. De invalid state is niet alleen aan de kleur te zien, de rand is ook dikker.',
      },
    },
    status: { type: [] },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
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
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_257_DRAGGING_MOVEMENTS,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_135_IDENTIFY_INPUT_PURPOSE,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
      fail: [],
    },
  },
};

export const TextAreaDisabled: Story = {
  name: 'Text Area disabled',
  render: () => (
    <>
      <div>
        <label htmlFor="46cbeb03-aa53-4afc-a65e-c1a9693a9784">Bericht</label>
      </div>
      <div>
        <TextArea
          id="46cbeb03-aa53-4afc-a65e-c1a9693a9784"
          defaultValue="Ik heb een vraag over mijn aanvraag."
          disabled
        />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Een Text Area die je niet kunt gebruiken. De Text Area is niet bereikbaar met het toetsenbord, en heeft bij hover geen andere styling. De muisaanwijzer verandert in een "verboden" symbool, zodat je ziet dat je de Text Area niet kunt gebruiken.',
      },
    },
    status: { type: [] },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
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
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_257_DRAGGING_MOVEMENTS,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_135_IDENTIFY_INPUT_PURPOSE,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
      fail: [],
    },
  },
};

export const TextAreaReadOnly: Story = {
  name: 'Text Area read-only',
  render: () => (
    <>
      <div>
        <label htmlFor="76b992e3-dee1-468d-ab31-e81b616bc01b">Bericht</label>
      </div>
      <div>
        <TextArea
          id="76b992e3-dee1-468d-ab31-e81b616bc01b"
          defaultValue="Ik heb een vraag over mijn aanvraag."
          readOnly
        />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Een Text Area waarvan je de waarde kunt lezen en kopiëren, maar niet aanpassen. De Text Area is wel bereikbaar met het toetsenbord. Bij focus krijgt de Text Area een focusring, maar niet de dikkere rand van een invoerveld waarin je kunt typen.',
      },
    },
    status: { type: [] },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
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
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_257_DRAGGING_MOVEMENTS,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_135_IDENTIFY_INPUT_PURPOSE,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
      fail: [],
    },
  },
};

export const TextAreaRequired: Story = {
  name: 'Text Area required',
  render: () => (
    <>
      <div>
        <label htmlFor="8c6012e8-fbc5-415f-b89d-13270d1490ab">Bericht (verplicht)</label>
      </div>
      <div>
        <TextArea id="8c6012e8-fbc5-415f-b89d-13270d1490ab" required />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story: `Een Text Area die ingevuld moet worden. Hulpsoftware meldt dat het veld verplicht is, via \`aria-required="true"\`. Het label maakt dit ook zichtbaar duidelijk, want \`required\` heeft geen eigen styling.

De Text Area ziet er niet uit als invalid. De Text Area maakt standaard geen gebruik van CSS \`:invalid\` en \`:user-invalid\`.`,
      },
    },
    status: { type: [] },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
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
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_257_DRAGGING_MOVEMENTS,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_135_IDENTIFY_INPUT_PURPOSE,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
      fail: [],
    },
  },
};

export const TextAreaHtmlRequired: Story = {
  name: 'Text Area met htmlRequired',
  render: () => (
    <>
      <div>
        <label htmlFor="60338aa9-c0e5-40d8-922d-b001b60d60d0">Bericht (verplicht)</label>
      </div>
      <div>
        <TextArea id="60338aa9-c0e5-40d8-922d-b001b60d60d0" htmlRequired />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story: `Een Text Area met \`htmlRequired\`, die het \`required\` HTML-attribuut zet. Hulpsoftware meldt dat het veld verplicht is. Het label maakt dit ook zichtbaar duidelijk, want \`required\` heeft geen eigen styling.

De browser controleert de waarde als je het formulier verstuurt. De Text Area ziet er niet uit als invalid, ook niet als de waarde leeg is: de Text Area maakt standaard geen gebruik van CSS \`:invalid\` en \`:user-invalid\`. Gebruik bij voorkeur \`required\` en toon een eigen foutmelding, want de foutmelding van de browser is in de taal van de browser en verdwijnt vanzelf.`,
      },
    },
    status: { type: [] },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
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
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_257_DRAGGING_MOVEMENTS,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_135_IDENTIFY_INPUT_PURPOSE,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
      fail: [],
    },
  },
};

export const TextAreaLangAR: Story = {
  name: 'Text Area in het Arabisch',
  globals: {
    dir: 'rtl',
    lang: 'ar',
  },
  render: () => (
    <>
      <div>
        <label htmlFor="29ff8052-2b42-4918-a5e6-a8db61a2395c">الرسالة</label>
      </div>
      <div>
        <TextArea id="29ff8052-2b42-4918-a5e6-a8db61a2395c" defaultValue="لدي سؤال حول طلبي." />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Een Text Area op een Arabische pagina. De tekst begint aan de rechterkant.',
      },
    },
    status: { type: [] },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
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
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_257_DRAGGING_MOVEMENTS,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_135_IDENTIFY_INPUT_PURPOSE,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
      fail: [],
    },
  },
};

export const TextAreaDirAuto: Story = {
  name: 'Text Area met een Arabische waarde op een Nederlandse pagina',
  render: () => (
    <>
      <div>
        <label htmlFor="e231f129-d9e8-4c93-96a8-92974e2ce68f">Bericht</label>
      </div>
      <div>
        <TextArea id="e231f129-d9e8-4c93-96a8-92974e2ce68f" defaultValue="لدي سؤال حول طلبي." lang="ar" />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Een Text Area met een Arabische waarde op een Nederlandse pagina. Door `dir="auto"` wordt de leesrichting van de waarde automatisch bepaald, zodat de tekst aan de rechterkant begint.',
      },
    },
    status: { type: [] },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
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
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_257_DRAGGING_MOVEMENTS,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_135_IDENTIFY_INPUT_PURPOSE,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
      fail: [],
    },
  },
};

export const TextAreaVerticalText: Story = {
  name: 'Text Area in het Japans',
  globals: {
    dir: 'ltr',
    lang: 'ja',
    writingMode: 'vertical-rl',
  },
  render: () => {
    const TEXT_AREA_ID = 'e287590a-0d78-4c1a-bd45-53847ddaf915';
    const DESCRIPTION_ID = `${TEXT_AREA_ID}-description`;
    return (
      <>
        <div>
          <label htmlFor={TEXT_AREA_ID}>メッセージ</label>
        </div>
        <FormFieldDescription id={DESCRIPTION_ID} lang="ja">
          何が起きたのか、いつ起きたのかを書いてください。
        </FormFieldDescription>
        <div>
          <TextArea id={TEXT_AREA_ID} aria-describedby={DESCRIPTION_ID} />
        </div>
      </>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          'De hele pagina staat in verticale tekstrichting, aangezet via de CSS-eigenschap `writingMode`. Het label, de ondersteunende tekst en de Text Area passen zich allemaal aan de verticale richting aan. De taal is aangegeven met het HTML-attribuut `lang`.',
      },
    },
    status: { type: [] },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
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
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_257_DRAGGING_MOVEMENTS,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_135_IDENTIFY_INPUT_PURPOSE,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
      fail: [],
    },
  },
};

export const TextAreaPlaceholderTextZoom: Story = {
  name: 'Text Area met een placeholder en 200% tekstgrootte',
  globals: { fontSize: '32px' },
  render: () => (
    <>
      <div>
        <label htmlFor="97b9d996-51f2-4de9-9e49-844bb662e50e">Bericht</label>
      </div>
      <div className="nl-form-field-description" id="97b9d996-51f2-4de9-9e49-844bb662e50e-description">
        <p>Beschrijf wat er is gebeurd en vermeld eventueel de datum.</p>
      </div>
      <div>
        <TextArea
          aria-describedby="97b9d996-51f2-4de9-9e49-844bb662e50e-description"
          id="97b9d996-51f2-4de9-9e49-844bb662e50e"
          placeholder="Bijvoorbeeld: Op 3 maart is de container niet geleegd."
        />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'De standaard tekstgrootte van de pagina is vergroot van 16px naar 32px, zoals bij een gebruikersvoorkeur voor grotere tekst ([WCAG-criterium 1.4.4 Herschalen van tekst](https://nldesignsystem.nl/wcag/1.4.4/)). De placeholder blijft in zijn geheel zichtbaar, want de tekst loopt door op de volgende regel. Deze story is alleen los te bekijken, niet op de documentatiepagina, omdat de tekstgrootte op paginaniveau wordt ingesteld.',
      },
      story: { inline: false },
    },
    status: { type: [] },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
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
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_257_DRAGGING_MOVEMENTS,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_135_IDENTIFY_INPUT_PURPOSE,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
      fail: [],
    },
  },
};

export const TextAreaPlaceholderTextSpacing: Story = {
  name: 'Text Area met een placeholder en vergrootte tekstafstand',
  decorators: [TextSpacingDecorator],
  render: () => (
    <>
      <div>
        <label htmlFor="d276482d-7afa-475a-a40c-f2b22d5d6b11">Bericht</label>
      </div>
      <div className="nl-form-field-description" id="d276482d-7afa-475a-a40c-f2b22d5d6b11-description">
        <p>Beschrijf wat er is gebeurd en vermeld eventueel de datum.</p>
      </div>
      <div>
        <TextArea
          aria-describedby="d276482d-7afa-475a-a40c-f2b22d5d6b11-description"
          id="d276482d-7afa-475a-a40c-f2b22d5d6b11"
          placeholder="Bijvoorbeeld: Op 3 maart is de container niet geleegd."
        />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story: `Een Text Area met een placeholder en vergrootte tekstafstand. De placeholder blijft leesbaar.

De tekstafstand is vergroot volgens [WCAG Succescriterium 1.4.12 Tekstafstand](https://nldesignsystem.nl/wcag/1.4.12/):

- Regelafstand: minimaal 150% van de lettergrootte
- Letterafstand: minimaal 12% van de lettergrootte
- Woordafstand: minimaal 16% van de lettergrootte`,
      },
    },
    status: { type: [] },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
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
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_257_DRAGGING_MOVEMENTS,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_135_IDENTIFY_INPUT_PURPOSE,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
      fail: [],
    },
  },
};

export const TextAreaPageZoom: Story = {
  name: 'Text Area met 200% pagina-zoom',
  globals: { zoom: 2 },
  render: () => (
    <>
      <div>
        <label htmlFor="593ffb9e-32c8-43b8-8af8-4a3246f413d0">Bericht</label>
      </div>
      <div>
        <TextArea id="593ffb9e-32c8-43b8-8af8-4a3246f413d0" defaultValue={LONG_VALUE} cols={80} />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'De pagina is gezoomd naar 200% via de browser (paginazoom), waardoor zowel de tekst als de Text Area twee keer zo groot worden. De Text Area wordt niet breder dan de beschikbare ruimte, ook niet met `cols={80}`.',
      },
    },
    status: { type: [] },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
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
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_257_DRAGGING_MOVEMENTS,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_135_IDENTIFY_INPUT_PURPOSE,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
      fail: [],
    },
  },
};

export const TextAreaSmallViewport: Story = {
  name: 'Text Area in een kleine viewport',
  globals: { viewport: { value: 'wcag400' } },
  render: () => (
    <>
      <div>
        <label htmlFor="d21cfd69-8772-41a6-9150-301f5ca07a92">Bericht</label>
      </div>
      <div>
        <TextArea id="d21cfd69-8772-41a6-9150-301f5ca07a92" defaultValue={LONG_VALUE} cols={80} />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Een Text Area met `cols={80}` in een kleine viewport, vergelijkbaar met 400% zoom. De Text Area wordt niet breder dan de viewport, zodat je niet horizontaal hoeft te scrollen.',
      },
    },
    status: { type: [] },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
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
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_257_DRAGGING_MOVEMENTS,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_135_IDENTIFY_INPUT_PURPOSE,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
      fail: [],
    },
  },
};

export const TextAreaForcedColorsMode: Story = {
  name: 'Text Area in Forced Colors mode',
  globals: { forcedColors: 'active' },
  render: () => (
    <>
      <div>
        <label htmlFor="2db884ee-9882-4482-b388-0c532789cf10">Bericht</label>
      </div>
      <div>
        <TextArea
          id="2db884ee-9882-4482-b388-0c532789cf10"
          className="nl-text-area--forced-colors-test"
          defaultValue="Ik heb een vraag over mijn aanvraag."
        />
      </div>
      <div>
        <label htmlFor="a40882aa-7d7a-4171-80e4-dbe7c01988e3">Toelichting</label>
      </div>
      <FormFieldErrorMessage contentId="a40882aa-7d7a-4171-80e4-dbe7c01988e3-error">
        Het bericht is te kort. Beschrijf in minimaal 20 tekens wat er gebeurd is.
      </FormFieldErrorMessage>
      <div>
        <TextArea
          id="a40882aa-7d7a-4171-80e4-dbe7c01988e3"
          aria-describedby="a40882aa-7d7a-4171-80e4-dbe7c01988e3-error"
          className="nl-text-area--forced-colors-test"
          defaultValue="Kapot"
          invalid
        />
      </div>
      <div>
        <label htmlFor="5740e3a5-0033-44d3-9c57-7ccc0a7970f5">Opmerking</label>
      </div>
      <div>
        <TextArea
          id="5740e3a5-0033-44d3-9c57-7ccc0a7970f5"
          className="nl-text-area--forced-colors-test"
          defaultValue="Ik heb een vraag over mijn aanvraag."
          disabled
        />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Een Text Area, een invalid Text Area en een disabled Text Area in de modus voor hoge contrastkleurinstellingen. De invalid Text Area heeft een dikkere rand, zodat de invalid state niet alleen aan de kleur te zien is. De disabled Text Area gebruikt de systeemkleur `GrayText`. Dit is een gesimuleerde weergave binnen Storybook (via de toolbar-knop "Forced Colors"), controleer voor definitieve verificatie ook de echte Forced Colors mode via de browser DevTools of het besturingssysteem.',
      },
    },
    status: { type: [] },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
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
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_257_DRAGGING_MOVEMENTS,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_135_IDENTIFY_INPUT_PURPOSE,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
      fail: [],
    },
  },
};

export const TextAreaHTMLClasses: Story = {
  name: 'Text Area zonder class names met nl-html--text-area',
  render: () => (
    <div className="nl-html--text-area">
      <div>
        <label htmlFor="9dd9ed6d-a8e4-4ea0-a483-9057a9de1b96">Bericht</label>
      </div>
      <div>
        <textarea id="9dd9ed6d-a8e4-4ea0-a483-9057a9de1b96" />
      </div>
      <div>
        <label htmlFor="a958a9f0-ef19-4424-a965-248a4d46b3a4">Toelichting</label>
      </div>
      <div className="nl-form-field-error-message">
        <p id="a958a9f0-ef19-4424-a965-248a4d46b3a4-error" className="nl-form-field-error-message__content">
          Het veld Probleem is niet ingevuld. Dit is een verplicht veld.
        </p>
      </div>
      <div>
        <textarea
          id="a958a9f0-ef19-4424-a965-248a4d46b3a4"
          aria-describedby="a958a9f0-ef19-4424-a965-248a4d46b3a4-error"
          aria-invalid="true"
          defaultValue="Kapot"
        />
      </div>
      <div>
        <label htmlFor="1246d405-a7ea-4d18-8385-90ee213cf55f">Opmerking</label>
      </div>
      <div>
        <textarea id="1246d405-a7ea-4d18-8385-90ee213cf55f" disabled />
      </div>
      <div>
        <label htmlFor="a0e7a014-2176-463f-b611-821c9fddca87">Eerder bericht</label>
      </div>
      <div>
        <textarea
          id="a0e7a014-2176-463f-b611-821c9fddca87"
          defaultValue="Ik heb een vraag over mijn aanvraag."
          readOnly
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Text Areas zonder eigen class names krijgen de styling van de Text Area. De states worden automatisch herkend: de toelichting is invalid, de opmerking is disabled en het eerdere bericht is read-only.',
      },
    },
    status: { type: [] },
    testResult: {
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_133_SENSORY_CHARACTERISTICS,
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
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_257_DRAGGING_MOVEMENTS,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_135_IDENTIFY_INPUT_PURPOSE,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
      fail: [],
    },
  },
};
