/* eslint-disable react/no-unescaped-entities */
import { merge } from 'lodash-es';
import { useState } from 'react';
import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { ExampleBodyTextDecorator } from '@nl-design-system-candidate/storybook-shared/src/ExampleBodyTextDecorator';
import '../../components-css/button-css/src/button.scss';
import '../../components-css/form-field-description-css/src/form-field-description.scss';
import '../../components-css/form-field-error-message-css/src/form-field-error-message.scss';
import '../../components-css/paragraph-css/src/paragraph.scss';
// import '../../components-css/text-input-css/src/text-input.scss';
import '../../components-css/text-input-css/src/html/text-input.scss';
import '../../components-css/text-input-css/src/test.scss';
import { Button } from '../../components-react/button-react/src/button';
import { Paragraph } from '../../components-react/paragraph-react/src/paragraph';
import { FormFieldErrorMessage } from '../../components-react/form-field-error-message-react/src/form-field-error-message';
import packageJSON from '../../components-react/text-input-react/package.json';
import { TextInput } from '../../components-react/text-input-react/src/text-input';
import acceptanceCriteria from '../../docs/text-input-docs/docs/acceptance-criteria.md?raw';
import componentMarkdown from '../../docs/text-input-docs/docs/component.md?raw';
import reactMeta from '../../docs/text-input-docs/stories/text-input.react.meta';
import acceptanceCriteriaData from '../../docs/text-input-docs/stories/acceptance-criteria';
import commonAcceptanceCriteriaData from '@nl-design-system-candidate/storybook-shared/src/common-acceptance-criteria';
import { CustomDocsStory } from '@nl-design-system-candidate/storybook-shared/src/custom-docs';
import tokens from '../../tokens/text-input-tokens/tokens.json';
import { FormFieldDescription } from '../../components-react/form-field-description-react/src/form-field-description';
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

const loremIpsum =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.';

/**
 * Simulates a user stylesheet for WCAG 1.4.12 Text Spacing, like the bookmarklets used to test it.
 * A user stylesheet sets the text spacing on every element, because `input` elements don't inherit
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
      acceptanceCriteriaData: [...acceptanceCriteriaData, ...commonAcceptanceCriteriaData],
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
          url: 'https://nldesignsystem.nl/text-input',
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
          WCAG22_133_SENSORY_CHARACTERISTICS,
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
          WCAG22_257_DRAGGING_MOVEMENTS,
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
          WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
          WCAG22_243_FOCUS_ORDER,
          WCAG22_246_HEADINGS_AND_LABELS,
          WCAG22_247_FOCUS_VISIBLE,
          WCAG22_253_LABEL_IN_NAME,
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
  title: 'Componenten/Text Input',
} satisfies Meta<typeof TextInput>;

export default meta;

type Story = StoryObj<typeof meta>;

export const TextInputDefault: Story = {
  name: 'Text Input',
  render: () => (
    <>
      <div>
        <label htmlFor="64099010-9164-448b-a733-fcdfe551f2f2">Onderwerp</label>
      </div>
      <div>
        <TextInput id="64099010-9164-448b-a733-fcdfe551f2f2" />
      </div>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: [
        'c9f4644e-ca78-4286-bae8-23a423a94ea1',
        '1ca589c8-ea22-4581-8eb8-599a1017cc7c',
        '765b0ae9-34b9-4ecc-bdb6-db81751e53bc',
        'b7bb9cc0-83dc-452a-9d79-ad60070f10be',
        '39ceeffa-b838-4d0d-968c-15724abb797c',
        'c9549067-ada3-43b0-b22d-5443faa26f8d',
        '41f37384-d644-4071-a2e3-e79880eb67c3',
        'b643bbf7-b54a-458c-af1b-e69d2f5963f7',
        '45744e54-bfca-4b67-804b-613a87b1b5d2',
        '45d12c8a-4d88-46bf-ac7f-5ac461026123',
        '078978cd-5d08-4084-a5cd-28368328f68a',

        // common
        'bd2aa3bb-1f09-4790-b540-5388244100c4',
      ],
      notApplicable: ['4edefbc9-af2b-4274-a929-99a33493141e', '832f5ad7-760b-471e-9c97-05c279c9d793'],
    },
    visibleDesignTokens: [
      'nl.text-input.background-color',
      'nl.text-input.border-color',
      'nl.text-input.border-width',
      'nl.text-input.border-radius',
      'nl.text-input.border-width',
      'nl.text-input.color',
      'nl.text-input.font-family',
      'nl.text-input.font-size',
      'nl.text-input.font-weight',
      'nl.text-input.line-height',
      'nl.text-input.padding-inline-start',
      'nl.text-input.padding-inline-end',
      'nl.text-input.padding-block-end',
      'nl.text-input.padding-block-start',
      // TODO: 'nl.text-input.min-block-size',
      // TODO: 'nl.text-input.min-inline-size',
    ],
    docs: {
      description: {
        story:
          'Een Text Input met een label. Een screenreader noemt de naam van het label, "Onderwerp", als de Text Input de focus krijgt. Als je op het label klikt, krijgt de Text Input de focus. De browser kan je naam automatisch invullen. De breedte van de Text Input wordt bepaald door de browser.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-11-27',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputWithValue: Story = {
  name: 'Text Input met een waarde',
  render: () => (
    <>
      <div>
        <label htmlFor="c8c80ca4-3c91-408f-8e10-dd0dc273152d">Naam</label>
      </div>
      <div>
        <TextInput id="c8c80ca4-3c91-408f-8e10-dd0dc273152d" autoComplete="name" defaultValue="Jan Jansen" />
      </div>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['4edefbc9-af2b-4274-a929-99a33493141e'],
    },
    docs: {
      description: {
        story: 'Een Text Input met een ingevulde waarde. Hulpsoftware leest de rol, de naam en de waarde voor.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-11-27',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputWithLongValue: Story = {
  name: 'Text Input met een lange waarde',
  render: () => (
    <>
      <div>
        <label htmlFor="5b023795-bcd3-4c8a-bf8f-357dd8e4a720">Voornaam</label>
      </div>
      <div>
        <TextInput
          id="5b023795-bcd3-4c8a-bf8f-357dd8e4a720"
          autoComplete="given-name"
          defaultValue="Willem-Alexander Claus George Ferdinand"
        />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Een Text Input met een ingevulde waarde die zo lang is dat niet de hele tekst zichtbaar is. Het is mogelijk de inhoud van de Text Input te scrollen, om de volledige waarde te lezen.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-11-27',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputWithPlaceholder: Story = {
  name: 'Text Input met een placeholder',
  render: () => (
    <>
      <div>
        <label htmlFor="25afdd81-db76-4987-ad47-4473b9dc3483">Postcode</label>
      </div>
      <FormFieldDescription id="25afdd81-db76-4987-ad47-4473b9dc3483-description">
        Een postcode bestaat uit 4 cijfers en 2 letters, bijvoorbeeld 1234 AB.
      </FormFieldDescription>
      <div>
        <TextInput
          id="25afdd81-db76-4987-ad47-4473b9dc3483"
          aria-describedby="25afdd81-db76-4987-ad47-4473b9dc3483-description"
          autoComplete="postal-code"
          placeholder="1234 AB"
          valueSize="xs"
        />
      </div>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['23e369bd-7689-497a-956f-2c101bdf6498'],
    },
    visibleDesignTokens: ['nl.text-input.placeholder.color'],
    docs: {
      description: {
        story:
          'Een Text Input met een voorbeeld van de waarde als placeholder. De placeholder heeft voldoende contrast met de achtergrond. De uitleg staat in een Form Field Description, want de placeholder verdwijnt zodra je iets invult.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-18',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputAutocomplete: Story = {
  name: 'Text Input met autocomplete',
  render: () => (
    <>
      <div>
        <label htmlFor="23c0a7b9-756a-4f9a-84df-45fa1c0fe45c">E-mailadres</label>
      </div>
      <div>
        <TextInput id="23c0a7b9-756a-4f9a-84df-45fa1c0fe45c" autoComplete="email" type="email" />
      </div>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['fed55325-988c-4827-800e-fbd5f04026b6'],
    },
    docs: {
      description: {
        story:
          'Een Text Input met het `autocomplete` HTML-attribuut. De browser kan het veld automatisch invullen, en hulpsoftware kan het doel van het veld herkennen.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-11-27',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputTypeEmail: Story = {
  name: 'Text Input met type email',
  render: () => (
    <>
      <div>
        <label htmlFor="31a99b09-3a48-4867-bc3d-f5376f01ebf3">E-mailadres</label>
      </div>
      <div>
        <TextInput
          id="31a99b09-3a48-4867-bc3d-f5376f01ebf3"
          autoComplete="email"
          defaultValue="jan.jansen@example.fi"
          type="email"
        />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Een Text Input voor een e-mailadres. Elk teken wordt afzonderlijk weergegeven. Zo blijven ook combinaties van letters, zoals `fi`, zichtbaar als twee losse letters en worden ze niet samengevoegd tot één teken (`ﬁ`).',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-11-27',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputTypeUrl: Story = {
  name: 'Text Input met type url',
  render: () => (
    <>
      <div>
        <label htmlFor="d32c9ae9-9723-4d2c-a64a-806ea8fe3b1c">Website</label>
      </div>
      <div>
        <TextInput
          id="d32c9ae9-9723-4d2c-a64a-806ea8fe3b1c"
          autoComplete="url"
          defaultValue="https://example.fi"
          type="url"
        />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Een Text Input voor een webadres. Elk teken wordt afzonderlijk weergegeven, zodat je het webadres teken voor teken kunt controleren. Combinaties van letters, zoals `fi`, worden niet samengevoegd tot één teken (`ﬁ`).',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-03',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputTypeTel: Story = {
  name: 'Text Input met type tel',
  render: () => (
    <>
      <div>
        <label htmlFor="97bea9ee-9bb7-461b-a25f-8f6eea9ed8de">Telefoonnummer</label>
      </div>
      <div>
        <TextInput id="97bea9ee-9bb7-461b-a25f-8f6eea9ed8de" autoComplete="tel" defaultValue="0612345678" type="tel" />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Een Text Input voor een telefoonnummer. Alle cijfers zijn even hoog en even breed, zodat je het nummer makkelijk kunt controleren.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-03',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputInputModeNumeric: Story = {
  name: 'Text Input met inputmode numeric',
  render: () => (
    <>
      <div>
        <label htmlFor="16809ae1-9f36-4cd9-bd0b-21411193a838">Huisnummer</label>
      </div>
      <div>
        <TextInput id="16809ae1-9f36-4cd9-bd0b-21411193a838" defaultValue="1011" inputMode="numeric" valueSize="xs" />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Een Text Input voor een getal met `inputmode="numeric"`. Op een mobiel apparaat verschijnt een numeriek toetsenbord, en alle cijfers zijn even hoog en even breed.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-03',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputFontFeatureSettings: Story = {
  name: 'Text Input met OpenType-instellingen van de pagina',
  render: () => (
    <div style={{ fontFeatureSettings: '"pnum"' }}>
      <Paragraph>Je klantnummer is 1111 0000.</Paragraph>
      <div>
        <label htmlFor="0363c50b-fb82-4873-a786-4cef40f21feb">Klantnummer</label>
      </div>
      <div>
        <TextInput id="0363c50b-fb82-4873-a786-4cef40f21feb" defaultValue="1111 0000" />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'De pagina gebruikt cijfers met een eigen breedte: een 1 is smaller dan een 0. De Text Input neemt die instelling over, zodat de cijfers in de Text Input er hetzelfde uitzien als in de tekst erboven.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-11-27',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputFontFeatureSettingsNumeric: Story = {
  name: 'Text Input met inputmode numeric en OpenType-instellingen van de pagina',
  render: () => (
    <div style={{ fontFeatureSettings: '"pnum"' }}>
      <Paragraph>Je klantnummer is 1111 0000.</Paragraph>
      <div>
        <label htmlFor="aaaf9734-bf2d-48c6-a3cc-e3b71bd2576f">Klantnummer</label>
      </div>
      <div>
        <TextInput id="aaaf9734-bf2d-48c6-a3cc-e3b71bd2576f" defaultValue="1111 0000" inputMode="numeric" />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'De pagina gebruikt cijfers met een eigen breedte: een 1 is smaller dan een 0. De Text Input is voor een nummer, en daarin zijn alle cijfers even breed, ook al gebruikt de pagina andere cijfers. Zo kun je het nummer cijfer voor cijfer controleren.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-11-27',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputTypeSearch: Story = {
  name: 'Text Input met type search',
  render: () => (
    <>
      <div>
        <label htmlFor="e03d4729-c52c-44ea-88cf-96fb723d252e">Zoeken</label>
      </div>
      <div>
        <TextInput id="e03d4729-c52c-44ea-88cf-96fb723d252e" type="search" placeholder="Zoeken" />
      </div>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['251665bb-8225-4f6c-b7c4-e2d861fb356c'],
    },
    docs: {
      description: {
        story: 'Een Text Input voor een zoekterm.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-03',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputTypePassword: Story = {
  name: 'Text Input met type password',
  render: () => (
    <>
      <div>
        <label htmlFor="fe2314f1-b197-4f75-b4d9-05f701995919">Wachtwoord</label>
      </div>
      <div>
        <TextInput
          id="fe2314f1-b197-4f75-b4d9-05f701995919"
          autoComplete="current-password"
          defaultValue="geheim"
          type="password"
        />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Een Text Input voor een wachtwoord. De ingevulde tekens worden niet getoond.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-03',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputTypePasswordAndAutocompleteNewPassword: Story = {
  name: 'Text Input met type password en autocomplete new-password',
  render: () => (
    <>
      <div>
        <label htmlFor="3c92f5b8-9eda-4ef5-9593-bcafa18f3eb5">Nieuw wachtwoord</label>
      </div>
      <div>
        <TextInput
          id="3c92f5b8-9eda-4ef5-9593-bcafa18f3eb5"
          autoComplete="new-password"
          defaultValue="geheim"
          type="password"
        />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Een Text Input voor een nieuw wachtwoord. De ingevulde tekens worden niet getoond. De browser kan het veld automatisch invullen.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-11-27',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputPasswordVisible: Story = {
  name: 'Text Input met een zichtbaar wachtwoord',
  render: () => (
    <>
      <div>
        <label htmlFor="16625ba4-5337-462a-8b3c-8ed4de926509">Wachtwoord</label>
      </div>
      <div>
        <TextInput
          id="16625ba4-5337-462a-8b3c-8ed4de926509"
          autoComplete="current-password"
          defaultValue="O0Il1fi"
          passwordVisible
          type="password"
        />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Een wachtwoord dat zichtbaar is gemaakt. Alle tekens worden afzonderlijk weergegeven, zodat combinaties van letters, zoals `fi`, niet worden samengevoegd tot één teken. Als het lettertype dit ondersteunt, wordt de nul met een streep weergegeven om verwarring met de letter `O` te voorkomen. Het lettertype van dit thema (Noto Sans) ondersteunt deze functie niet.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-03',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputPasswordToggle: Story = {
  name: 'Text Input met een knop om het wachtwoord te tonen',
  render: () => {
    const [passwordVisible, setPasswordVisible] = useState(false);
    return (
      <div>
        <div>
          <label htmlFor="3e65fe89-4b45-491d-867c-974512c959ae">Wachtwoord</label>
        </div>
        <div>
          <TextInput
            id="3e65fe89-4b45-491d-867c-974512c959ae"
            autoComplete="current-password"
            defaultValue="O0Il1fi"
            passwordVisible={passwordVisible}
            type="password"
          />
        </div>
        <p>
          <Button
            aria-controls="3e65fe89-4b45-491d-867c-974512c959ae"
            pressed={passwordVisible}
            purpose="secondary"
            toggle
            type="button"
            onClick={() => setPasswordVisible(!passwordVisible)}
          >
            Toon wachtwoord
          </Button>
        </p>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          'Een Text Input voor een wachtwoord, met een knop om het wachtwoord te tonen of te verbergen. De knop geeft aan hulpsoftware door of deze is ingedrukt. Wanneer het wachtwoord zichtbaar is, worden alle tekens afzonderlijk weergegeven en worden combinaties van letters, zoals `fi`, niet samengevoegd tot één teken (`ﬁ`).',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-03',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputUnmistakable: Story = {
  name: 'Text Input met tekens die je niet kunt verwarren',
  render: () => (
    <>
      <div>
        <label htmlFor="807427e6-a615-433c-9910-8c7c72bc8d28">Code</label>
      </div>
      <div>
        <TextInput
          id="807427e6-a615-433c-9910-8c7c72bc8d28"
          className="nl-text-input--unmistakable"
          defaultValue="Ofi0"
        />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Een Text Input voor een waarde waarin elk teken telt, zoals een code. Elk teken wordt afzonderlijk weergegeven: de letters `f` en `i` blijven losse letters en worden niet samengevoegd tot één teken (`ﬁ`). Als het lettertype dit ondersteunt, wordt de nul met een streep weergegeven, zodat je het cijfer `0` kunt onderscheiden van de letter `O`.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-03',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputUnmistakableReadOnly: Story = {
  name: 'Text Input read-only met een "access token"',
  render: () => (
    <>
      <div lang="en">
        <label htmlFor="97a03dbe-4fe4-4e52-8d0e-f8299552475e">Access token</label>
      </div>
      <div>
        <TextInput
          id="97a03dbe-4fe4-4e52-8d0e-f8299552475e"
          className="nl-text-input--unmistakable"
          defaultValue="tok_8O0Il1rnmfi5S2Z"
          readOnly
          valueSize="lg"
          style={{ fontFamily: 'var(--basis-text-font-family-monospace)' }}
        />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Een read-only Text Input met een toegangstoken dat je kunt bekijken en kopiëren. Het token bevat tekens die gemakkelijk met elkaar verward kunnen worden, zoals `O` en `0`, `I`, `l` en `1`, of `rn` en `m`. Een lettertype met gelijke tekenbreedtes en een nul met een streep helpt om de tekens goed van elkaar te onderscheiden. Elk teken wordt afzonderlijk weergegeven en combinaties van letters worden niet samengevoegd tot één teken.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-03',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputHover: Story = {
  name: 'Text Input met hover styling',
  render: () => (
    <>
      <div>
        <label htmlFor="d753f2dd-6e0c-4a3f-9470-cb102dd7c2bb">Naam</label>
      </div>
      <div>
        <TextInput
          id="d753f2dd-6e0c-4a3f-9470-cb102dd7c2bb"
          autoComplete="name"
          className="nl-text-input--hover-test"
        />
      </div>
    </>
  ),
  parameters: {
    visibleDesignTokens: ['nl.text-input.hover.border-width'],
    docs: {
      description: {
        story: 'Een Text Input zoals die eruitziet als je er met de muis overheen gaat: de rand is dikker.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-03',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputFocusVisible: Story = {
  name: 'Text Input met focus-visible styling',
  render: () => (
    <>
      <div>
        <label htmlFor="0bd667ec-ce55-45f3-a547-648a3d36bad6">Naam</label>
      </div>
      <div>
        <TextInput
          id="0bd667ec-ce55-45f3-a547-648a3d36bad6"
          autoComplete="name"
          className="nl-text-input--focus-visible-test"
        />
      </div>
    </>
  ),
  parameters: {
    visibleDesignTokens: [
      'nl.text-input.focus.background-color',
      'nl.text-input.focus.border-color',
      'nl.text-input.focus.border-width',
      'nl.text-input.focus.color',
    ],
    docs: {
      description: {
        story:
          'Een Text Input zoals die eruitziet als die de toetsenbordfocus heeft: er staat een gestreepte focusring om het invoerveld.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-03',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputInvalid: Story = {
  name: 'Text Input invalid',
  render: () => (
    <>
      <div>
        <label htmlFor="909618e5-1f05-4ef6-b82c-1ce0459fff56">E-mailadres</label>
      </div>
      <FormFieldErrorMessage contentId="909618e5-1f05-4ef6-b82c-1ce0459fff56-error">
        Het e-mailadres is niet compleet. Vul een e-mailadres in zoals naam@example.com.
      </FormFieldErrorMessage>
      <div>
        <TextInput
          id="909618e5-1f05-4ef6-b82c-1ce0459fff56"
          aria-describedby="909618e5-1f05-4ef6-b82c-1ce0459fff56-error"
          autoComplete="email"
          defaultValue="jan.jansen"
          invalid
          type="email"
        />
      </div>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['cfd5fd90-1f39-4fba-9541-dd749a9a315a'],
    },
    visibleDesignTokens: [
      'nl.text-input.invalid.background-color',
      'nl.text-input.invalid.border-color',
      'nl.text-input.invalid.border-width',
      'nl.text-input.invalid.color',
    ],
    docs: {
      description: {
        story:
          'Een Text Input met een ongeldige waarde. De Text Input heeft `aria-invalid="true"`, en de foutmelding is gekoppeld via `aria-describedby`. De invalid state is niet alleen aan de kleur te zien, de rand is ook dikker.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-03',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputDisabled: Story = {
  name: 'Text Input disabled',
  render: () => (
    <>
      <div>
        <label htmlFor="46cbeb03-aa53-4afc-a65e-c1a9693a9784">Naam</label>
      </div>
      <div>
        <TextInput id="46cbeb03-aa53-4afc-a65e-c1a9693a9784" autoComplete="name" defaultValue="Jan Jansen" disabled />
      </div>
    </>
  ),
  parameters: {
    visibleDesignTokens: [
      'nl.text-input.disabled.background-color',
      'nl.text-input.disabled.border-color',
      'nl.text-input.disabled.color',
    ],
    docs: {
      description: {
        story:
          'Een Text Input die je niet kunt gebruiken. De Text Input is niet bereikbaar met het toetsenbord, en heeft bij hover geen andere styling. De muisaanwijzer verandert in een "verboden" symbool, zodat je ziet dat je de Text Input niet kunt gebruiken.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-03',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputReadOnly: Story = {
  name: 'Text Input read-only',
  render: () => (
    <>
      <div>
        <label htmlFor="76b992e3-dee1-468d-ab31-e81b616bc01b">Naam</label>
      </div>
      <div>
        <TextInput id="76b992e3-dee1-468d-ab31-e81b616bc01b" autoComplete="name" defaultValue="Jan Jansen" readOnly />
      </div>
    </>
  ),
  parameters: {
    acceptanceCriteria: {
      pass: 'cfd5fd90-1f39-4fba-9541-dd749a9a315a',
    },
    visibleDesignTokens: [
      'nl.text-input.read-only.background-color',
      'nl.text-input.read-only.border-color',
      'nl.text-input.read-only.color',
    ],
    docs: {
      description: {
        story:
          'Een Text Input waarvan je de waarde kunt lezen en kopiëren, maar niet aanpassen. De Text Input is wel bereikbaar met het toetsenbord. Bij focus krijgt de Text Input een focusring, maar niet de dikkere rand van een invoerveld waarin je kunt typen.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-03',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputReadOnlyLongContent: Story = {
  name: 'Text Input read-only',
  render: () => (
    <>
      <div>
        <label htmlFor="76b992e3-dee1-468d-ab31-e81b616bc01b">Naam</label>
      </div>
      <div>
        <TextInput id="76b992e3-dee1-468d-ab31-e81b616bc01b" autoComplete="name" defaultValue={loremIpsum} readOnly />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Een Text Input waarvan je de waarde kunt lezen en kopiëren, maar niet aanpassen. De Text Input is wel bereikbaar met het toetsenbord. Bij focus krijgt de Text Input een focusring, maar niet de dikkere rand van een invoerveld waarin je kunt typen. Je kunt met het toetsenbord scrollen om de volledige inhoud te lezen.',
      },
    },
    testResult: {
      date: '2026-12-18',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
    status: { type: [] },
  },
};

export const TextInputRequired: Story = {
  name: 'Text Input required',
  render: () => (
    <>
      <div>
        <label htmlFor="8c6012e8-fbc5-415f-b89d-13270d1490ab">Naam (verplicht)</label>
      </div>
      <div>
        <TextInput id="8c6012e8-fbc5-415f-b89d-13270d1490ab" autoComplete="name" required />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story: `Een Text Input die ingevuld moet worden. Hulpsoftware meldt dat het veld verplicht is. Het label maakt dit ook zichtbaar duidelijk, want \`required\` heeft geen eigen styling.

De Text Input ziet er niet uit als invalid. De Text Input maakt standaard geen gebruik van CSS \`:invalid\` en \`:user-invalid\`.`,
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-03',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputSizeAttribute: Story = {
  name: 'Text Input met size HTML-attribuut',
  render: () => (
    <>
      <div>
        <label htmlFor="400ef6b3-1c52-41f9-9f7b-ef65c0da7111">IBAN</label>
      </div>
      <div>
        <TextInput id="400ef6b3-1c52-41f9-9f7b-ef65c0da7111" defaultValue="NL91ABNA0417164300" size={20} />
      </div>
      <div>
        <label htmlFor="b3e4f30e-71ea-4c65-8235-edfb22d46f1c">Voornaam</label>
      </div>
      <div>
        <TextInput id="b3e4f30e-71ea-4c65-8235-edfb22d46f1c" autoComplete="given-name" />
      </div>
      <div>
        <label htmlFor="56b49c77-99c5-46a4-bc59-f9ecc0f934d0">Straatnaam</label>
      </div>
      <div>
        <TextInput id="56b49c77-99c5-46a4-bc59-f9ecc0f934d0" autoComplete="address-line1" size={30} />
      </div>
      <div>
        <label htmlFor="2e401c22-3ea6-4e6b-9650-a31734ac023b">Huisnummer</label>
      </div>
      <div>
        <TextInput id="2e401c22-3ea6-4e6b-9650-a31734ac023b" size={5} />
      </div>
      <div>
        <label htmlFor="26e20f57-e176-4efc-9ee2-d78ebe9a3c72">Plaats</label>
      </div>
      <div>
        <TextInput id="26e20f57-e176-4efc-9ee2-d78ebe9a3c72" autoComplete="address-level2" size={999} />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Text Inputs met het `size` HTML-attribuut. De breedte past bij de verwachte lengte van de waarde: een IBAN (`size="20"`), een straatnaam (`size="30"`) en een huisnummer (`size="5"`). Zonder `size` gebruikt de browser een standaardbreedte van 20 tekens, net als bij het IBAN. Ook met een heel grote `size` (`999`) wordt de Text Input niet breder dan de beschikbare ruimte.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-03',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputLangAR: Story = {
  name: 'Text Input in het Arabisch',
  globals: {
    dir: 'rtl',
    lang: 'ar',
  },
  render: () => (
    <>
      <div>
        <label htmlFor="29ff8052-2b42-4918-a5e6-a8db61a2395c">الاسم</label>
      </div>
      <div>
        <TextInput id="29ff8052-2b42-4918-a5e6-a8db61a2395c" autoComplete="name" defaultValue="علي" />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Een Text Input op een Arabische pagina. De tekst begint aan de rechterkant.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-03',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputDirAuto: Story = {
  name: 'Text Input met een Arabische waarde op een Nederlandse pagina',
  render: () => (
    <>
      <div>
        <label htmlFor="e231f129-d9e8-4c93-96a8-92974e2ce68f">Naam</label>
      </div>
      <div>
        <TextInput id="e231f129-d9e8-4c93-96a8-92974e2ce68f" autoComplete="name" defaultValue="علي" />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Een Text Input met een Arabische waarde op een Nederlandse pagina. Door `dir="auto"` wordt de leesrichting van de waarde automatisch bepaald, zodat de tekst aan de rechterkant begint.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-03',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputVerticalText: Story = {
  name: 'Text Input in het Japans',
  globals: {
    dir: 'ltr',
    lang: 'ja',
    writingMode: 'vertical-rl',
  },
  render: () => {
    const INPUT_ID = '18E35B1D-57D3-414C-9485-5C8542FC962D10987654';
    const DESCRIPTION_ID = `${INPUT_ID}-description`;
    return (
      <>
        <div>
          <label htmlFor={INPUT_ID}>郵便番号</label>
        </div>
        <FormFieldDescription id={DESCRIPTION_ID} lang="ja">
          郵便番号は、4桁の数字、スペース、2文字のアルファベットで構成されています。例：1234 AB。
        </FormFieldDescription>
        <div>
          <TextInput id={INPUT_ID} aria-describedby={DESCRIPTION_ID} type="text" autoComplete="postal-code" />
        </div>
      </>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          'De hele pagina staat in verticale tekstrichting, aangezet via de CSS-eigenschap `writingMode`. Het label, de ondersteunende tekst en het invoerveld passen zich allemaal aan de verticale richting aan. De taal is aangegeven met het HTML-attribuut `lang`.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-03',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputPlaceholderTextZoom: Story = {
  name: 'Text Input met een placeholder en 200% tekstgrootte',
  globals: { fontSize: '32px' },
  render: () => (
    <>
      <div>
        <label htmlFor="97b9d996-51f2-4de9-9e49-844bb662e50e">Postcode</label>
      </div>
      <FormFieldDescription id="8ac33242-f7e2-4b3d-9151-f279443dc5b6-description">
        Een postcode bestaat uit 4 cijfers en 2 letters, bijvoorbeeld 1234 AB.
      </FormFieldDescription>
      <div>
        <TextInput
          id="97b9d996-51f2-4de9-9e49-844bb662e50e"
          autoComplete="postal-code"
          aria-describedby="8ac33242-f7e2-4b3d-9151-f279443dc5b6-description"
          placeholder="1234 AB"
          valueSize="xs"
        />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'De standaard tekstgrootte van de pagina is vergroot van 16px naar 32px, zoals bij een gebruikersvoorkeur voor grotere tekst ([WCAG-criterium 1.4.4 Herschalen van tekst](https://nldesignsystem.nl/wcag/1.4.4/)). De placeholder blijft in zijn geheel zichtbaar. Deze story is alleen los te bekijken, niet op de documentatiepagina, omdat de tekstgrootte op paginaniveau wordt ingesteld.',
      },
      story: { inline: false },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-18',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputPlaceholderTextSpacing: Story = {
  name: 'Text Input met een placeholder en vergrootte tekstafstand',
  decorators: [TextSpacingDecorator],
  render: () => (
    <>
      <div>
        <label htmlFor="d276482d-7afa-475a-a40c-f2b22d5d6b11">Postcode</label>
      </div>
      <FormFieldDescription id="450aa612-f07e-4d4f-ad93-b5de70110d80-description">
        Een postcode bestaat uit 4 cijfers en 2 letters, bijvoorbeeld 1234 AB.
      </FormFieldDescription>
      <div>
        <TextInput
          id="d276482d-7afa-475a-a40c-f2b22d5d6b11"
          autoComplete="postal-code"
          placeholder="1234 AB"
          aria-describedby="450aa612-f07e-4d4f-ad93-b5de70110d80-description"
          valueSize="sm"
        />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story: `Een Text Input met een placeholder en vergrootte tekstafstand. De placeholder blijft leesbaar.

De tekstafstand is vergroot volgens [WCAG Succescriterium 1.4.12 Tekstafstand](https://nldesignsystem.nl/wcag/1.4.12/):

- Regelafstand: minimaal 150% van de lettergrootte
- Letterafstand: minimaal 12% van de lettergrootte
- Woordafstand: minimaal 16% van de lettergrootte`,
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-18',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputPageZoom: Story = {
  name: 'Text Input met 200% pagina-zoom',
  globals: { zoom: 2 },
  render: () => (
    <>
      <div>
        <label htmlFor="593ffb9e-32c8-43b8-8af8-4a3246f413d0">Naam</label>
      </div>
      <div>
        <TextInput
          id="593ffb9e-32c8-43b8-8af8-4a3246f413d0"
          autoComplete="name"
          defaultValue="Jan Jansen"
          valueSize="xl"
        />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'De pagina is gezoomd naar 200% via de browser (paginazoom), waardoor zowel de tekst als de Text Input twee keer zo groot worden. De Text Input wordt niet breder dan de beschikbare ruimte.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-03',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputSmallViewport: Story = {
  name: 'Text Input in een kleine viewport',
  globals: { viewport: { value: 'wcag400' } },
  render: () => (
    <>
      <div>
        <label htmlFor="d21cfd69-8772-41a6-9150-301f5ca07a92">Naam</label>
      </div>
      <div>
        <TextInput
          id="d21cfd69-8772-41a6-9150-301f5ca07a92"
          autoComplete="name"
          defaultValue="Jan Jansen"
          valueSize="xl"
        />
      </div>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['90c30b05-f4b9-48fd-850a-fbedd8821990'],
    },
    docs: {
      description: {
        story:
          'Een Text Input met breedte `xl` in een kleine viewport, vergelijkbaar met 400% zoom. De Text Input wordt niet breder dan de viewport, zodat je niet horizontaal hoeft te scrollen.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-03',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputForcedColorsMode: Story = {
  name: 'Text Input in Forced Colors mode',
  globals: { forcedColors: 'active' },
  render: () => (
    <>
      <div>
        <label htmlFor="2db884ee-9882-4482-b388-0c532789cf10">Naam</label>
      </div>
      <div>
        <TextInput
          id="2db884ee-9882-4482-b388-0c532789cf10"
          autoComplete="name"
          className="nl-text-input--forced-colors-test"
          defaultValue="Jan Jansen"
        />
      </div>
      <div>
        <label htmlFor="5740e3a5-0033-44d3-9c57-7ccc0a7970f5">Naam</label>
      </div>
      <div>
        <TextInput
          id="5740e3a5-0033-44d3-9c57-7ccc0a7970f5"
          autoComplete="name"
          className="nl-text-input--forced-colors-test"
          defaultValue="Jan Jansen"
          disabled
        />
      </div>
      <div>
        <label htmlFor="668c1604-2237-4f3d-befd-148f930fe92e">Zoekterm</label>
      </div>
      <div>
        <TextInput
          id="668c1604-2237-4f3d-befd-148f930fe92e"
          placeholder="Placeholder"
          className="nl-text-input--forced-colors-test"
        />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Een Text Input en een disabled Text Input in de modus voor hoge contrastkleurinstellingen. De disabled Text Input gebruikt de systeemkleur `GrayText`. Dit is een gesimuleerde weergave binnen Storybook (via de toolbar-knop "Forced Colors"), controleer voor definitieve verificatie ook de echte Forced Colors mode via de browser DevTools of het besturingssysteem.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-03',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputFocusVisibleAndHover: Story = {
  name: 'Text Input met focus-visible en hover styling',
  render: () => (
    <>
      <div>
        <label htmlFor="cc3ca77a-7a33-4c1e-bd68-fcb6b589e13e">Naam</label>
      </div>
      <div>
        <TextInput
          id="cc3ca77a-7a33-4c1e-bd68-fcb6b589e13e"
          autoComplete="name"
          className="nl-text-input--focus-visible-test nl-text-input--hover-test"
          defaultValue="Jan Jansen"
        />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Een Text Input met zowel de focus-visible styling (gestreepte focusring) als de hover styling (dikkere rand). De focusring is zichtbaar, ook als de muis eroverheen gaat.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-03',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputVanillaHtml: Story = {
  name: 'Text Input in vanilla HTML',
  render: () => (
    <div className="nl-html nl-html--text-input">
      <div>
        <label lang="en" htmlFor="5a39eaa1-d096-4fb0-a824-94ada6df7ef9">
          <code>:not([type])</code>
        </label>
      </div>
      <div>
        <input id="5a39eaa1-d096-4fb0-a824-94ada6df7ef9" />
      </div>
      <div>
        <label lang="en" htmlFor="0e273b12-d4a7-4051-aaa3-4737f1f27720">
          <code>[type="text" i]</code>
        </label>
      </div>
      <div>
        <input id="0e273b12-d4a7-4051-aaa3-4737f1f27720" type="text" />
      </div>
      <div>
        <label lang="en" htmlFor="cd6b2837-b604-4eb8-8a59-8fdc3907737e">
          <code>[type="email" i]</code>
        </label>
      </div>
      <div>
        <input id="cd6b2837-b604-4eb8-8a59-8fdc3907737e" type="email" />
      </div>
      <div>
        <label lang="en" htmlFor="16e952ce-1eeb-4ccb-aed9-34607143a439">
          <code>[type="url" i]</code>
        </label>
      </div>
      <div>
        <input id="16e952ce-1eeb-4ccb-aed9-34607143a439" type="url" />
      </div>
      <div>
        <label lang="en" htmlFor="d493e133-2b33-449c-a9de-7ec62977c882">
          <code>[type="tel" i]</code>
        </label>
      </div>
      <div>
        <input id="d493e133-2b33-449c-a9de-7ec62977c882" type="tel" />
      </div>
      <div>
        <label lang="en" htmlFor="2a7e3b18-b45c-43f8-8838-3e0a2f900399">
          <code>[type="search" i]</code>
        </label>
      </div>
      <div>
        <input id="2a7e3b18-b45c-43f8-8838-3e0a2f900399" type="search" />
      </div>
      <div>
        <label lang="en" htmlFor="77c2ec46-0602-40a9-b55a-55cec85de17d">
          <code>[type="password" i]</code>
        </label>
      </div>
      <div>
        <input id="77c2ec46-0602-40a9-b55a-55cec85de17d" type="password" />
      </div>
      <div>
        <label lang="en" htmlFor="9d4d7a1a-9771-4c19-9b28-0be3273a5900">
          <code>[type="number" i]</code>
        </label>
      </div>
      <div>
        <input id="9d4d7a1a-9771-4c19-9b28-0be3273a5900" type="number" />
      </div>
      <div>
        <label lang="en" htmlFor="469e4cd0-cf34-485d-8864-d2e9499857a9">
          <code>[type="date" i]</code>
        </label>
      </div>
      <div>
        <input id="469e4cd0-cf34-485d-8864-d2e9499857a9" type="date" />
      </div>
      <div>
        <label lang="en" htmlFor="b0ffde2e-ed10-4bec-ac53-b31f169b6c22">
          <code>[type="month" i]</code>
        </label>
      </div>
      <div>
        <input id="b0ffde2e-ed10-4bec-ac53-b31f169b6c22" type="month" />
      </div>
      <div>
        <label lang="en" htmlFor="41f647f6-ef89-467b-bc53-6d80c7fdaeaf">
          <code>[type="week" i]</code>
        </label>
      </div>
      <div>
        <input id="41f647f6-ef89-467b-bc53-6d80c7fdaeaf" type="week" />
      </div>
      <div>
        <label lang="en" htmlFor="72935fe0-57f2-4ad3-bde0-eec97d2c902d">
          <code>[type="time" i]</code>
        </label>
      </div>
      <div>
        <input id="72935fe0-57f2-4ad3-bde0-eec97d2c902d" type="time" />
      </div>
      <div>
        <label lang="en" htmlFor="88abf0a6-1cb6-49b3-8926-26975f6014cd">
          <code>[type="datetime-local" i]</code>
        </label>
      </div>
      <div>
        <input id="88abf0a6-1cb6-49b3-8926-26975f6014cd" type="datetime-local" />
      </div>
    </div>
  ),
  parameters: {
    acceptanceCriteriaResult: ['4b567514-c42f-4aca-bdcf-e36b1b36d836'],
    visibleDesignTokens: [
      'nl.text-input.background-color',
      'nl.text-input.border-color',
      'nl.text-input.border-width',
      'nl.text-input.border-radius',
      'nl.text-input.border-width',
      'nl.text-input.color',
      'nl.text-input.font-family',
      'nl.text-input.font-size',
      'nl.text-input.font-weight',
      'nl.text-input.line-height',
      'nl.text-input.padding-inline-start',
      'nl.text-input.padding-inline-end',
      'nl.text-input.padding-block-end',
      'nl.text-input.padding-block-start',
      'nl.text-input.focus.background-color',
      'nl.text-input.focus.border-color',
      'nl.text-input.focus.border-width',
      'nl.text-input.focus.color',
      'nl.text-input.hover.border-width',
    ],
    docs: {
      description: {
        story:
          'Alle relevante varianten van het `input` HTML-element krijgen de styling van de Text Input. Wanneer je met een aanwijzer over de Text Input beweegt, dan zie je de hover state. Wanneer je met het toetsenbord de focus verplaatst naar de Text Input, of wanneer je op het bijbehorende label klikt, dan zie je de focus-visible state. De breedte van de Text Input wordt bepaald door de browser, en die kan verschillen per type. De varianten date, time en datetime-local falen op WCAG succescriterium 1.4.3 Contrast (minimum), omdat bij focus de tekst onvoldoende leesbaar is. Daarom raden we het gebruik van deze varianten af.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-18',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_134_ORIENTATION,
        WCAG22_135_IDENTIFY_INPUT_PURPOSE,
        WCAG22_141_USE_OF_COLOR,
        WCAG22_142_AUDIO_CONTROL,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
      fail: [WCAG22_143_CONTRAST_MINIMUM],
    },
  },
};

export const TextInputVanillaHtmlPlaceholder: Story = {
  name: 'Text Input in vanilla HTML: placeholder',
  render: () => (
    <div className="nl-html nl-html--text-input">
      <div>
        <label lang="en" htmlFor="c4209f84-332c-4169-aa34-dd25e3e808d0">
          <code>::placeholder</code>
        </label>
      </div>
      <div>
        <input id="c4209f84-332c-4169-aa34-dd25e3e808d0" placeholder="Placeholder" />
      </div>
    </div>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['4b567514-c42f-4aca-bdcf-e36b1b36d836', '23e369bd-7689-497a-956f-2c101bdf6498'],
    },
    visibleDesignTokens: ['nl.text-input.placeholder.color'],
    docs: {
      description: {
        story: 'Alle placeholder-tekst van `input` HTML-elementen krijgt de styling van de Text Input Placeholder.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-18',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputVanillaHtmlDisabled: Story = {
  name: 'Text Input in vanilla HTML: disabled state',
  render: () => (
    <div className="nl-html nl-html--text-input">
      <div>
        <label htmlFor="a958a9f0-ef19-4424-a965-248a4d46b3a4">
          <code>:disabled</code> met <code>disabled</code> attribuut op het HTML-element <code>input</code>
        </label>
      </div>
      <div>
        <input id="a958a9f0-ef19-4424-a965-248a4d46b3a4" disabled />
      </div>
      <fieldset disabled>
        <div>
          <label htmlFor="a34428d1-34e6-40a6-b207-4b0ed160a97f">
            <code>:disabled</code> met <code>disabled</code> attribuut op het HTML-element <code>fieldset</code>
          </label>
        </div>
        <div>
          <input id="a34428d1-34e6-40a6-b207-4b0ed160a97f" />
        </div>
      </fieldset>
    </div>
  ),
  parameters: {
    acceptanceCriteriaResult: ['4b567514-c42f-4aca-bdcf-e36b1b36d836'],
    visibleDesignTokens: [
      'nl.text-input.disabled.background-color',
      'nl.text-input.disabled.border-color',
      'nl.text-input.disabled.color',
    ],
    docs: {
      description: {
        story:
          'Alle Text Input componenten in dit voorbeeld zijn disabled. Alle relevante `input` HTML-elementen krijgen de Disabled styling van de Text Input. De CSS selector is gemaakt met `:disabled` in plaats van `[disabled]`, zodat de Disabled state ook werkt wanneer de `input` indirect disabled is, door een `disabled` HTML-attribut op een `fieldset` HTML-element. Disabled componenten hebben geen hover-effect.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-18',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputVanillaHtmlReadOnly: Story = {
  name: 'Text Input in vanilla HTML: readonly',
  render: () => (
    <div className="nl-html nl-html--text-input">
      <div>
        <label htmlFor="a958a9f0-ef19-4424-a965-248a4d46b3a4">
          <code>:read-only</code> met <code>readonly</code> attribuut
        </label>
      </div>
      <div>
        <input id="a958a9f0-ef19-4424-a965-248a4d46b3a4" readOnly defaultValue="1234567890" />
      </div>
    </div>
  ),
  parameters: {
    acceptanceCriteriaResult: ['4b567514-c42f-4aca-bdcf-e36b1b36d836'],
    visibleDesignTokens: [
      'nl.text-input.read-only.background-color',
      'nl.text-input.read-only.border-color',
      'nl.text-input.read-only.color',
    ],
    docs: {
      description: {
        story:
          'Alle relevante `input` HTML-elementen krijgen de styling van de Text Input. De states worden automatisch herkend: het e-mailadres is invalid, het telefoonnummer is disabled en het klantnummer is read-only.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-03', // TODO: Opnieuw testen
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputVanillaHtmlInvalid: Story = {
  name: 'Text Input in vanilla HTML: invalid',
  render: () => (
    <div className="nl-html nl-html--text-input">
      <div>
        <label lang="en" htmlFor="a958a9f0-ef19-4424-a965-248a4d46b3a4">
          <code>[aria-invalid="true"]</code>
        </label>
      </div>
      <div>
        <input id="a958a9f0-ef19-4424-a965-248a4d46b3a4" aria-invalid="true" />
      </div>
      <div>
        <label lang="en" htmlFor="a958a9f0-ef19-4424-a965-248a4d46b3a4">
          <code>:user-invalid</code>
        </label>{' '}
        (verplaats focus naar de Text Input en dan naar buiten de Text Input, en dan moet het invalid eruit zien)
      </div>
    </div>
  ),
  parameters: {
    acceptanceCriteriaResult: ['4b567514-c42f-4aca-bdcf-e36b1b36d836'],
    visibleDesignTokens: [
      'nl.text-input.invalid.background-color',
      'nl.text-input.invalid.border-color',
      'nl.text-input.invalid.border-width',
      'nl.text-input.invalid.color',
    ],
    docs: {
      description: {
        story:
          'Alle relevante `input` HTML-elementen krijgen de styling van de Text Input. De states worden automatisch herkend: het e-mailadres is invalid, het telefoonnummer is disabled en het klantnummer is read-only.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-18',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputVanillaHtmlURL: Story = {
  name: 'Text Input in vanilla HTML: URL weergave',
  render: () => (
    <div className="nl-html nl-html--text-input">
      <div>
        <label lang="en" htmlFor="54a9e56e-fb98-42ae-a6d5-1fcd4ebab7dd">
          <code>[type="email" i]</code>
        </label>
      </div>
      <div>
        <input id="54a9e56e-fb98-42ae-a6d5-1fcd4ebab7dd" type="email" value="info@example.fi" />
      </div>
      <div>
        <label lang="en" htmlFor="54a9e56e-fb98-42ae-a6d5-1fcd4ebab7dd">
          <code>[type="url" i]</code>
        </label>
      </div>
      <div>
        <input id="54a9e56e-fb98-42ae-a6d5-1fcd4ebab7dd" type="url" value="https://example.fi/" />
      </div>
      <div>
        <label lang="en" htmlFor="53d2842c-106a-4920-8bf7-93c08f44b95b">
          <code>[inputmode="email" i]</code>
        </label>
      </div>
      <div>
        <input id="53d2842c-106a-4920-8bf7-93c08f44b95b" inputMode="email" value="info@example.fi" />
      </div>
      <div>
        <label lang="en" htmlFor="53d2842c-106a-4920-8bf7-93c08f44b95b">
          <code>[inputmode="url" i]</code>
        </label>
      </div>
      <div>
        <input id="53d2842c-106a-4920-8bf7-93c08f44b95b" inputMode="url" value="https://example.fi/" />
      </div>
    </div>
  ),
  parameters: {
    acceptanceCriteriaResult: ['4b567514-c42f-4aca-bdcf-e36b1b36d836'],
    docs: {
      description: {
        story:
          'Alle relevante `input` HTML-elementen krijgen de styling van de Text Input. De states worden automatisch herkend: het e-mailadres is invalid, het telefoonnummer is disabled en het klantnummer is read-only.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-18',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputVanillaHtmlNumeric: Story = {
  name: 'Text Input in vanilla HTML: numerieke weergave',
  render: () => (
    <div className="nl-html nl-html--text-input">
      <div>
        <label lang="en" htmlFor="24ca9e62-a73a-4260-b269-85e5b57e2e4e">
          <code>[type="number" i]</code>
        </label>
      </div>
      <div>
        <input id="24ca9e62-a73a-4260-b269-85e5b57e2e4e" type="number" defaultValue="1234567890" />
      </div>
      <div>
        <label lang="en" htmlFor="b23da4c6-a0dd-424f-b7b7-51b15aaa0ce2">
          <code>[type="tel" i]</code>
        </label>
      </div>
      <div>
        <input id="b23da4c6-a0dd-424f-b7b7-51b15aaa0ce2" type="tel" defaultValue="1234567890" />
      </div>
      <div>
        <label lang="en" htmlFor="1246d405-a7ea-4d18-8385-90ee213cf55f">
          <code>[pattern="\\d*"]</code>
        </label>
      </div>
      <div>
        <input id="1246d405-a7ea-4d18-8385-90ee213cf55f" pattern="\d*" defaultValue="1234567890" />
      </div>
      <div>
        <label lang="en" htmlFor="1d99898e-18d1-4dc9-9540-cf23cf71ed45">
          <code>[pattern="[0-9]*"]</code>
        </label>
      </div>
      <div>
        <input id="1d99898e-18d1-4dc9-9540-cf23cf71ed45" pattern="[0-9]*" defaultValue="1234567890" />
      </div>
      <div>
        <label lang="en" htmlFor="e02d4337-f114-4636-849a-8d1c610784cc">
          <code>[inputmode="numeric" i]</code>
        </label>
      </div>
      <div>
        <input id="e02d4337-f114-4636-849a-8d1c610784cc" inputMode="numeric" defaultValue="1234567890" />
      </div>
      <div>
        <label lang="en" htmlFor="687e8935-3bc5-4b25-a925-b64f6698df8e">
          <code>[inputmode="decimal" i]</code>
        </label>
      </div>
      <div>
        <input id="687e8935-3bc5-4b25-a925-b64f6698df8e" inputMode="decimal" defaultValue="1234567890" />
      </div>
      <div>
        <label lang="en" htmlFor="21488d44-81b2-4b67-b090-e66c0c3a42b6">
          <code>[inputmode="tel" i]</code>
        </label>
      </div>
      <div>
        <input lang="en" id="21488d44-81b2-4b67-b090-e66c0c3a42b6" inputMode="tel" defaultValue="1234567890" />
      </div>
    </div>
  ),
  parameters: {
    acceptanceCriteriaResult: ['4b567514-c42f-4aca-bdcf-e36b1b36d836'],
    docs: {
      description: {
        story:
          'De vanilla HTML `input` elementen die bedoeld zijn voor numerieke input, zijn ingesteld zodat de cijfers beter leesbaar en controleerbaar zijn, wanneer het lettertype dit ondersteunt. Je kunt het volgende controleren: alle cijfers zijn even breed, dus de 1 is niet smaller dan de 0.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-18',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputHTMLClassesNoEffect: Story = {
  name: 'Text Input zonder class names met nl-html--text-input: geen effect',
  render: () => (
    <div className="nl-html nl-html--text-input">
      <div>
        <label lang="en" htmlFor="69fe50d5-f68b-4537-aeab-b8622e4369a5">
          <code>[type="checkbox" i]</code>
        </label>{' '}
        (geen effect)
      </div>
      <div>
        <input id="69fe50d5-f68b-4537-aeab-b8622e4369a5" type="checkbox" />
      </div>
      <div>
        <label lang="en" htmlFor="d96c0d2c-22c9-48dd-971f-65e06b446b24">
          <code>[type="radio" i]</code>
        </label>{' '}
        (geen effect)
      </div>
      <div>
        <input id="d96c0d2c-22c9-48dd-971f-65e06b446b24" type="radio" />
      </div>
      <div>
        <label lang="en" htmlFor="d96c0d2c-22c9-48dd-971f-65e06b446b24">
          <code>[type="file" i]</code>
        </label>{' '}
        (geen effect)
      </div>
      <div>
        <input lang="en" id="d96c0d2c-22c9-48dd-971f-65e06b446b24" type="file" />
      </div>
      <div>
        <label lang="en" htmlFor="c4209f84-332c-4169-aa34-dd25e3e808d0">
          <code>::placeholder</code>
        </label>
      </div>
      <p>Niet disabled:</p>
      <div>
        <label lang="en" htmlFor="c1af99e3-4030-4ba7-a0cd-2f46e86b37c9">
          <code>[aria-disabled="true"]</code>
        </label>
        (zou geen effect moeten hebben)
      </div>
      <div>
        <input id="c1af99e3-4030-4ba7-a0cd-2f46e86b37c9" aria-disabled="true" />
      </div>
    </div>
  ),
  parameters: {
    acceptanceCriteriaResult: ['4b567514-c42f-4aca-bdcf-e36b1b36d836'],
    docs: {
      description: {
        story:
          'Alle relevante `input` HTML-elementen krijgen de styling van de Text Input. De states worden automatisch herkend: het e-mailadres is invalid, het telefoonnummer is disabled en het klantnummer is read-only.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-18',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputWithoutType: Story = {
  name: 'Text Input zonder type HTML-attribuut (niet aangeraden)',
  render: () => (
    <>
      <div>
        <label htmlFor="001f1787-b753-4518-a871-24e2b92fac49">Naam</label>
      </div>
      <div>
        <input id="001f1787-b753-4518-a871-24e2b92fac49" autoComplete="name" className="nl-text-input" />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Een `input` zonder `type` HTML-attribuut is een tekstveld. Dit wordt ondersteund, maar zet bij voorkeur `type="text"`.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-03',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputTypeNumber: Story = {
  name: 'Text Input met type number (niet aangeraden)',
  render: () => (
    <>
      <div>
        <label htmlFor="711a3fbf-8e58-4ad3-a92c-7a32885e9e0c">Aantal</label>
      </div>
      <div>
        <TextInput id="711a3fbf-8e58-4ad3-a92c-7a32885e9e0c" defaultValue="3" valueSize="xs" type="number" />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Een Text Input met `type="number"`. Dit wordt ondersteund, maar raden we niet aan: de waarde verandert onbedoeld bij scrollen, en de knoppen om de waarde te verhogen zijn klein. Gebruik `inputmode="numeric"` in plaats daarvan.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-03',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputTypeDate: Story = {
  name: 'Text Input met type date (niet aangeraden)',
  render: () => (
    <>
      <div>
        <label htmlFor="5b8c8fd1-2b94-4753-a15c-18c9aa35588b">Geboortedatum</label>
      </div>
      <FormFieldDescription id="5b8c8fd1-2b94-4753-a15c-18c9aa35588b-description">
        Vul de datum in waarop je geboren bent.
      </FormFieldDescription>
      <div>
        <TextInput
          id="5b8c8fd1-2b94-4753-a15c-18c9aa35588b"
          aria-describedby="5b8c8fd1-2b94-4753-a15c-18c9aa35588b-description"
          autoComplete="bday"
          type="date"
        />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Een Text Input met `type="date"`. Dit wordt ondersteund door de Text Input, maar voor optimale gebruiksvriendelijkheid en toegankelijkheid raden we aan om een Date Picker of een Date Input Group te gebruiken. De volgorde van dag, maand en jaar hangt af van de taal van de browser, niet van de taal van de pagina.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-03',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputValueSizeXs: Story = {
  name: 'Text Input met valueSize xs',
  render: () => (
    <>
      <div>
        <label htmlFor="8ee70812-e47a-450f-a8a5-f589b264bba6">Huisnummer</label>
      </div>
      <FormFieldDescription id="8ee70812-e47a-450f-a8a5-f589b264bba6-description">
        Met toevoeging, bijvoorbeeld 12a.
      </FormFieldDescription>
      <div>
        <TextInput
          id="8ee70812-e47a-450f-a8a5-f589b264bba6"
          aria-describedby="8ee70812-e47a-450f-a8a5-f589b264bba6-description"
          defaultValue="12a"
          valueSize="xs"
        />
      </div>
    </>
  ),
  parameters: {
    visibleDesignTokens: ['nl.text-input.value.xs.inline-size'],
    docs: {
      description: {
        story:
          'Een Text Input met `valueSize="xs"`, voor een heel korte waarde zoals een huisnummer. De breedte past bij de verwachte lengte van de waarde.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-03',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputValueSizeSm: Story = {
  name: 'Text Input met valueSize sm',
  render: () => (
    <>
      <div>
        <label htmlFor="b83a479e-dd17-4379-9214-d6b540292901">Postcode</label>
      </div>
      <FormFieldDescription id="b83a479e-dd17-4379-9214-d6b540292901-description">
        Een postcode bestaat uit 4 cijfers en 2 letters, bijvoorbeeld 1234 AB.
      </FormFieldDescription>
      <div>
        <TextInput
          id="b83a479e-dd17-4379-9214-d6b540292901"
          aria-describedby="b83a479e-dd17-4379-9214-d6b540292901-description"
          autoComplete="postal-code"
          defaultValue="1234 AB"
          valueSize="sm"
        />
      </div>
    </>
  ),
  parameters: {
    visibleDesignTokens: ['nl.text-input.value.sm.inline-size'],
    docs: {
      description: {
        story:
          'Een Text Input met `valueSize="sm"`, voor een korte waarde zoals een postcode. De breedte past bij de verwachte lengte van de waarde.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-03',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputValueSizeMd: Story = {
  name: 'Text Input met valueSize md',
  render: () => (
    <>
      <div>
        <label htmlFor="34abd294-1188-4d3a-ab6e-ab3c46db2f9e">Telefoonnummer</label>
      </div>
      <div>
        <TextInput
          id="34abd294-1188-4d3a-ab6e-ab3c46db2f9e"
          autoComplete="tel"
          defaultValue="06 12345678"
          type="tel"
          valueSize="md"
        />
      </div>
    </>
  ),
  parameters: {
    visibleDesignTokens: ['nl.text-input.value.md.inline-size'],
    docs: {
      description: {
        story:
          'Een Text Input met `valueSize="md"`, voor een waarde van gemiddelde lengte zoals een telefoonnummer. De breedte past bij de verwachte lengte van de waarde.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-03',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputValueSizeLg: Story = {
  name: 'Text Input met valueSize lg',
  render: () => (
    <>
      <div>
        <label htmlFor="4384a6c6-2466-46ec-880f-74dc41010217">E-mailadres</label>
      </div>
      <div>
        <TextInput
          id="4384a6c6-2466-46ec-880f-74dc41010217"
          autoComplete="email"
          defaultValue="jan.jansen@example.fi"
          type="email"
          valueSize="lg"
        />
      </div>
    </>
  ),
  parameters: {
    visibleDesignTokens: ['nl.text-input.value.lg.inline-size'],
    docs: {
      description: {
        story:
          'Een Text Input met `valueSize="lg"`, voor een langere waarde zoals een e-mailadres. De breedte past bij de verwachte lengte van de waarde.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-03',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputValueSizeXl: Story = {
  name: 'Text Input met valueSize xl',
  render: () => (
    <>
      <div>
        <label htmlFor="b88edf40-6dba-4dcf-8d4f-566f518fc903">Website</label>
      </div>
      <div>
        <TextInput
          id="b88edf40-6dba-4dcf-8d4f-566f518fc903"
          autoComplete="url"
          defaultValue="https://www.example.fi"
          type="url"
          valueSize="xl"
        />
      </div>
    </>
  ),
  parameters: {
    visibleDesignTokens: ['nl.text-input.value.xl.inline-size'],
    docs: {
      description: {
        story:
          'Een Text Input met `valueSize="xl"`, voor een lange waarde zoals het adres van een website. De breedte past bij de verwachte lengte van de waarde.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-03',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputValueSizeStretch: Story = {
  name: 'Text Input met valueSize stretch',
  render: () => (
    <>
      <div>
        <label htmlFor="ac752af2-9407-4b5a-ae9d-e02d7a7df048">Naam van de organisatie</label>
      </div>
      <div>
        <TextInput
          id="ac752af2-9407-4b5a-ae9d-e02d7a7df048"
          autoComplete="organization"
          defaultValue="Stichting Voorbeeld voor Toegankelijke Digitale Dienstverlening"
          valueSize="stretch"
        />
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Een Text Input met `valueSize="stretch"`, voor een waarde waarvan de lengte heel verschillend kan zijn, zoals de naam van een organisatie. De Text Input is zo breed als de beschikbare ruimte.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-03',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
  },
};

export const TextInputButton: Story = {
  name: 'Text Input als button',
  render: () => (
    <>
      <div>
        <label htmlFor="98fa7bb4-f931-4f0a-931c-eb21e1491153">Datum</label>
      </div>
      <div>
        <button className="nl-text-input" id="98fa7bb4-f931-4f0a-931c-eb21e1491153" type="button">
          <span className="nl-text-input__placeholder">Kies een datum</span>
        </button>
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Een `button` element die eruit ziet als een Text Input.',
      },
    },
    testResult: {
      date: '2026-12-18',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
    status: { type: [] },
  },
};

export const TextInputButtonValue: Story = {
  name: 'Text Input als button met value',
  render: () => (
    <>
      <div>
        <label htmlFor="98fa7bb4-f931-4f0a-931c-eb21e1491153">Datum</label>
      </div>
      <div>
        <button className="nl-text-input" id="98fa7bb4-f931-4f0a-931c-eb21e1491153" type="button">
          <span className="nl-text-input__value">1 januari 2000</span>
        </button>
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Een `button` element die eruit ziet als een Text Input.',
      },
    },
    testResult: {
      date: '2026-12-18',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
    status: { type: [] },
  },
};

// TODO: user-select: text toevoegen
export const TextInputButtonValueLongContent: Story = {
  name: 'Text Input als button met lange value',
  render: () => (
    <>
      <div>
        <label htmlFor="98fa7bb4-f931-4f0a-931c-eb21e1491153">Datum</label>
      </div>
      <div>
        <button className="nl-text-input" id="98fa7bb4-f931-4f0a-931c-eb21e1491153" type="button">
          <span className="nl-text-input__value">{loremIpsum}</span>
        </button>
      </div>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['2fa23865-2a0a-4bdf-973b-fb44cc8bcb45'],
    },
    docs: {
      description: {
        story: 'Een `button` element die eruit ziet als een Text Input.',
      },
    },
    status: { type: [] },
  },
};

export const TextInputSpan: Story = {
  name: 'Text Input als span',
  render: () => (
    <>
      <div>
        <label htmlFor="d17b0e1a-eeaa-4c97-8e9a-b3a69dccd2ed">Datum</label>
      </div>
      <div>
        <span className="nl-text-input" id="d17b0e1a-eeaa-4c97-8e9a-b3a69dccd2ed" role="button" tabIndex={0}>
          <span className="nl-text-input__placeholder">Kies een datum</span>
        </span>
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Een `button` element die eruit ziet als een Text Input.',
      },
    },
    testResult: {
      date: '2026-12-18',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
    status: { type: [] },
  },
};

export const TextInputSpanValue: Story = {
  name: 'Text Input als span met value',
  render: () => (
    <>
      <div>
        <label htmlFor="2bf5d5cd-b5dc-4202-907a-997b5a833f31">Datum</label>
      </div>
      <div>
        <span className="nl-text-input" id="2bf5d5cd-b5dc-4202-907a-997b5a833f31" role="button" tabIndex={0}>
          <span className="nl-text-input__value">1 januari 2000</span>
        </span>
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Een `button` element die eruit ziet als een Text Input.',
      },
    },
    testResult: {
      date: '2026-12-18',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
    status: { type: [] },
  },
};

export const TextInputSpanValueLongContent: Story = {
  name: 'Text Input als span met lange value',
  render: () => (
    <>
      <div>
        <label htmlFor="2bf5d5cd-b5dc-4202-907a-997b5a833f31">Datum</label>
      </div>
      <div>
        <span className="nl-text-input" id="2bf5d5cd-b5dc-4202-907a-997b5a833f31" role="button" tabIndex={0}>
          <span className="nl-text-input__value">{loremIpsum}</span>
        </span>
      </div>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['2fa23865-2a0a-4bdf-973b-fb44cc8bcb45'],
    },
    docs: {
      description: {
        story: 'Een `button` element die eruit ziet als een Text Input.',
      },
    },
    testResult: {
      date: '2026-12-18',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
    status: { type: [] },
  },
};

export const TextInputSpanPlaceholder: Story = {
  name: 'Text Input als span met placeholder',
  render: () => (
    <>
      <div>
        <label htmlFor="5eb7b2fe-c239-43f1-b413-572fc2e52f9c">Datum</label>
      </div>
      <div>
        <span className="nl-text-input" id="5eb7b2fe-c239-43f1-b413-572fc2e52f9c" role="button" tabIndex={0}>
          <span className="nl-text-input__placeholder">1 januari 2000</span>
        </span>
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story: `Handmatig controleren: in forced-colors mode moet de Placeholder de systeemkleur hebben van \`GrayText\`.`,
      },
    },
    testResult: {
      date: '2026-12-18',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
    status: { type: [] },
  },
};

export const TextInputSpanDisabled: Story = {
  name: 'Text Input als span: disabled',
  render: () => (
    <>
      <div>
        <label htmlFor="f5aff0af-fd9a-47ff-9c6c-d857ce2e04d0">Datum</label>
      </div>
      <div>
        <span className="nl-text-input nl-text-input--disabled" id="f5aff0af-fd9a-47ff-9c6c-d857ce2e04d0" role="button">
          <span className="nl-text-input__value">1 januari 2000</span>
        </span>
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story: `Handmatig controleren: in forced-colors mode moet de border en de tekst van de Text Input de systeemkleur hebben van \`GrayText\`.`,
      },
    },
    testResult: {
      date: '2026-12-18',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
    status: { type: [] },
  },
};

export const TextInputTextarea: Story = {
  name: 'Text Input als textarea',
  render: () => (
    <>
      <div>
        <label htmlFor="76f2ddcc-b126-49ca-b5c3-5cf74fdd76da">Datum</label>
      </div>
      <div>
        <textarea className="nl-text-input" id="76f2ddcc-b126-49ca-b5c3-5cf74fdd76da"></textarea>
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story: `Een \`textarea\` element die eruit ziet als een Text Input. Dit is een ongebruikelijke situatie, maar de CSS van Text Input wordt soms hergebruikt voor Text Area om minder CSS in te laden.

Handmatig testen:

- Het moet mogelijk zijn om te scrollen om de volledige tekst te zien.`,
      },
    },
    testResult: {
      date: '2026-12-18',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
    status: { type: [] },
  },
};

export const TextInputTextareaValue: Story = {
  name: 'Text Input als textarea met value',
  render: () => (
    <>
      <div>
        <label htmlFor="c7c183b2-b018-4520-a408-82a5a65bf9dc">Bericht</label>
      </div>
      <div>
        <textarea
          className="nl-text-input"
          id="c7c183b2-b018-4520-a408-82a5a65bf9dc"
          defaultValue="Ik meld me af."
        ></textarea>
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Een `button` element die eruit ziet als een Text Input.',
      },
    },
    testResult: {
      date: '2026-12-18',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
    status: { type: [] },
  },
};

export const TextInputTextareaValueLongContent: Story = {
  name: 'Text Input als textarea met lange value',
  render: () => (
    <>
      <div>
        <label htmlFor="cd24d0e2-21ca-48cf-88dc-a6d79543e89f">Bericht</label>
      </div>
      <div>
        <textarea
          className="nl-text-input"
          id="cd24d0e2-21ca-48cf-88dc-a6d79543e89f"
          defaultValue={loremIpsum}
        ></textarea>
      </div>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['2fa23865-2a0a-4bdf-973b-fb44cc8bcb45'],
    },
    docs: {
      description: {
        story: `Een \`textarea\` element die eruit ziet als een Text Input.

Handmatig testen:

- Het moet mogelijk zijn om te scrollen om de volledige tekst te zien.`,
      },
    },
    testResult: {
      date: '2026-12-18',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
    status: { type: [] },
  },
};

export const TextInputTextRendering: Story = {
  name: 'Text Input: gebruik de text-rendering van de pagina',
  render: () => (
    <>
      <div
        style={{
          '--nl-text-input-font-family': '"Times New Roman"',
          textRendering: 'optimizeSpeed',
        }}
      >
        <div>
          <label htmlFor="19ec69ef-db3e-4f5a-923e-e5843714d0b5">
            Voorbeeldtekst voor <code>text-rendering: optimizeSpeed</code>
          </label>
        </div>
        <div>
          <TextInput id="19ec69ef-db3e-4f5a-923e-e5843714d0b5" defaultValue="LYoWAT - ff fi fl ffl" />
        </div>
      </div>
      <div
        style={{
          '--nl-text-input-font-family': '"Times New Roman"',
          textRendering: 'optimizeLegibility',
        }}
      >
        <div>
          <label htmlFor="30a7275d-a67d-4acf-b4ee-55178c818db8">
            Voorbeeldtekst voor <code>text-rendering: optimizeLegibility</code>
          </label>
        </div>
        <div>
          <TextInput id="30a7275d-a67d-4acf-b4ee-55178c818db8" defaultValue="LYoWAT - ff fi fl ffl" />
        </div>
      </div>
    </>
  ),
  parameters: {
    docs: {
      description: {
        story: `Twee Text Input componenten met een label. De weergave van de tekst in de Text Input verschilt tussen de voorbeelden, in browsers die dit ondersteunen.

Handmatig testen: bekijk dit voorbeeld in browsers die verschillende \`text-rendering\` ondersteunt voor het lettertype Times New Roman, zoals Safari. De Text Input met \`optimizeLegibility\` moet er dan beter uit zien dan het voorbeeld met \`optimizeSpeed\`. In andere browsers kunnen beide varianten er identiek uit zien.

Lees meer over [text-rendering bij MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-rendering).`,
      },
    },
    testResult: {
      date: '2026-12-18',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
    status: { type: [] },
  },
};

export const TextInputInline: Story = {
  name: 'Text Input in een inline layout',
  render: () => (
    <>
      <div>
        <label htmlFor="309a47fd-c28f-481e-a93e-336edd9aea36">{'De snelheid is '}</label>
        <TextInput
          id="309a47fd-c28f-481e-a93e-336edd9aea36"
          defaultValue="24"
          aria-describedby="c23ee2fa-6243-416f-aa47-88421bf15fb9"
          inputMode="numeric"
          valueSize="xs"
        />
        <span id="c23ee2fa-6243-416f-aa47-88421bf15fb9"> (kilometer per huur)</span>
      </div>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['7eadb29f-370c-422f-9023-b1fc84c6d4ea'],
    },
    docs: {
      description: {
        story: `De Text Input kan op dezelfde regel staan als andere tekst. Net als een \`input\` HTML-element is de Text Input standaard \`display: inline-block\`.`,
      },
    },
    testResult: {
      date: '2026-12-18',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
    status: { type: [] },
  },
};

export const TextInputNoAutocompleteButton: Story = {
  name: 'Text Input zonder ruimte voor een Autocomplete Button',
  render: () => (
    <>
      <div>
        <label htmlFor="309a47fd-c28f-481e-a93e-336edd9aea36">{'De snelheid is '}</label>
        <TextInput
          id="309a47fd-c28f-481e-a93e-336edd9aea36"
          defaultValue="24"
          aria-describedby="c23ee2fa-6243-416f-aa47-88421bf15fb9"
          inputMode="numeric"
          size="2"
          autoComplete="off"
          style={{
            '--nl-text-input-autocomplete-button-inline-size': '0px',
          }}
        />
        <span id="c23ee2fa-6243-416f-aa47-88421bf15fb9"> (kilometer per huur)</span>
      </div>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['7eadb29f-370c-422f-9023-b1fc84c6d4ea'],
    },
    docs: {
      description: {
        story: `In dit voorbeeld heeft de Text Input \`size="2"\`. De Text Input is precies zo groot dat de tekst past. Er is geen signifcante ongebruikte witruimte.

De Text Input heeft standaard 44px lege ruimte gereserveerd voor een Autocomplete Button van de browser. Met een CSS variable is het mogelijk de ruimte weg te halen, door de afmeting in te stellen op \`0px\`.

In dit voorbeeld is ook \`autocomplete="off"\` gebruikt, om te garanderen dat er geen Autocomplete Button over de tekst heen staat, waardoor de informatie ontoegankelijk zou worden.`,
      },
    },
    testResult: {
      date: '2026-12-18',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
    status: { type: [] },
  },
};

export const TextInputInverse: Story = {
  name: 'Text Input met inverse design zonder border',
  render: () => (
    <div
      style={{
        '--nl-text-input-background-color': 'var(--basis-color-default-inverse-bg-default)',
        '--nl-text-input-color': 'var(--basis-color-default-inverse-color-default)',
        '--nl-text-input-border-width': '0px',
        '--nl-text-input-border-color': 'var(--basis-color-default-inverse-bg-default)',
        '--nl-text-input-placeholder-color': 'var(--basis-color-default-inverse-color-subtle)',
        '--nl-text-input-hover-border-width': '0px',
        '--nl-text-input-focus-background-color': 'var(--basis-color-default-inverse-bg-default)',
        '--nl-text-input-focus-border-color': 'var(--basis-color-default-inverse-bg-default)',
        '--nl-text-input-focus-border-width': '0px',
        '--nl-text-input-focus-color': 'var(--basis-color-default-inverse-color-default)',
        '--nl-text-input-invalid-background-color': 'var(--basis-color-negative-inverse-bg-default)',
        '--nl-text-input-invalid-border-color': 'var(--basis-color-negative-inverse-bg-default)',
        '--nl-text-input-invalid-border-width': '0px',
        '--nl-text-input-invalid-color': 'var(--basis-color-negative-text-default)',
        '--nl-text-input-read-only-background-color': 'var(--basis-color-disabled-inverse-bg-default)',
        '--nl-text-input-read-only-border-color': 'var(--basis-color-disabled-inverse-bg-default)',
        '--nl-text-input-read-only-color': 'var(--basis-color-disabled-inverse-text-default)',
        '--nl-text-input-disabled-background-color': 'var(--basis-color-disabled-inverse-bg-default)',
        '--nl-text-input-disabled-border-color': 'var(--basis-color-disabled-inverse-bg-default)',
        '--nl-text-input-disabled-color': 'var(--basis-color-disabled-inverse-text-default)',
      }}
    >
      <div>
        <label htmlFor="dbb8facf-5f9d-4493-86b2-c97c857c5798">Onderwerp</label>
      </div>
      <div>
        <TextInput id="dbb8facf-5f9d-4493-86b2-c97c857c5798" defaultValue="Text Input" />
      </div>
    </div>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['7eadb29f-370c-422f-9023-b1fc84c6d4ea'],
    },
    docs: {
      description: {
        story: `De Text Input kan op dezelfde regel staan als andere tekst. Net als een \`input\` HTML-element is de Text Input standaard \`display: inline-block\` of een vergelijkbare \`inline-*\` waarde.

Handmatige test: bekijk dit voorbeeld in forced-colors mode. De Text Input moet nog duidelijk te herkennen zijn door een border.
        `,
      },
    },
    testResult: {
      date: '2026-12-18',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
    status: { type: [] },
  },
};

export const TextInputBoxShadow: Story = {
  name: 'Text Input met box-shadow als uitbreiding',
  render: () => (
    <div
      style={{
        '--nl-text-input-hover-border-width': '3px',
        '--nl-text-input-box-shadow':
          '0 3px 5px rgba(9,49,142,.04),0 0 18px rgba(9,49,142,.04),0 6px 10px rgba(9,49,142,.04),0 -4px 4px rgba(9,49,142,.04)',
      }}
    >
      <div>
        <label htmlFor="64099010-9164-448b-a733-fcdfe551f2f2">Onderwerp</label>
      </div>
      <div>
        <TextInput id="64099010-9164-448b-a733-fcdfe551f2f2" />
      </div>
    </div>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['d2bb4453-a531-4133-a4e1-858f464a7109'],
    },
    visibleDesignTokens: ['nl.text-input.box-shadow'],
    docs: {
      description: {
        story: 'Een Text Input met een box shadow en een dikkere border bij hover.',
      },
    },
    testResult: {
      date: '2026-12-18',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
    status: { type: [] },
  },
};

export const TextInputBoxInsetShadow: Story = {
  name: 'Text Input met inset box-shadow als uitbreiding',
  render: () => (
    <div
      style={{
        '--nl-text-input-hover-border-width': '3px',
        '--nl-text-input-box-shadow':
          '0 2px 4px rgba(9,49,142,.08) inset,0 0 10px rgba(9,49,142,.04) inset,0 4px 5px rgba(9,49,142,.04) inset,0 -4px 4px rgba(9,49,142,.04) inset',
      }}
    >
      <div>
        <label htmlFor="64099010-9164-448b-a733-fcdfe551f2f2">Onderwerp</label>
      </div>
      <div>
        <TextInput id="64099010-9164-448b-a733-fcdfe551f2f2" />
      </div>
    </div>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['d2bb4453-a531-4133-a4e1-858f464a7109'],
    },
    visibleDesignTokens: ['nl.text-input.box-shadow'],
    docs: {
      description: {
        story: 'Een Text Input met een inset box shadow en een dikkere border bij hover.',
      },
    },
    testResult: {
      date: '2026-12-18',
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_132_MEANINGFUL_SEQUENCE,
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
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_322_ON_INPUT,
        WCAG22_332_LABELS_OR_INSTRUCTIONS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
      notTested: [
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_324_CONSISTENT_IDENTIFICATION,
        WCAG22_331_ERROR_IDENTIFICATION,
        WCAG22_333_ERROR_SUGGESTION,
        WCAG22_337_REDUNDANT_ENTRY,
      ],
    },
    status: { type: [] },
  },
};
