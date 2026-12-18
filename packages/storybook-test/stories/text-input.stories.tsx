/* eslint-disable react/no-unescaped-entities */
import { merge } from 'lodash-es';
import { KeyboardEventHandler, useRef, useState } from 'react';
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
import { VerticalWritingModeDecorator } from '@nl-design-system-candidate/storybook-shared/src/VerticalWritingModeDecorator';
import { tussenvoegsels } from './text-input-tussenvoegsel';
import '@nl-design-system-candidate/storybook-shared/src/text-input-example.css';

const InverseThemeDecorator = (Story) => (
  <div
    style={{
      '--nl-text-input-background-color': 'var(--basis-color-default-inverse-bg-default)',
      '--nl-text-input-color': 'var(--basis-color-default-inverse-color-default)',
      '--nl-text-input-border-width': '0px',
      '--nl-text-input-border-color': 'var(--basis-color-default-inverse-bg-default)',
      '--nl-text-input-placeholder-color': 'var(--basis-color-default-inverse-color-subtle)',
      '--nl-text-input-hover-background-color': 'var(--basis-color-default-inverse-bg-hover)',
      '--nl-text-input-hover-border-width': '0px',
      '--nl-text-input-hover-color': 'var(--basis-color-default-inverse-color-hover)',
      '--nl-text-input-active-background-color': 'var(--basis-color-default-inverse-bg-active)',
      '--nl-text-input-active-border-width': '0px',
      '--nl-text-input-active-color': 'var(--basis-color-default-inverse-color-active)',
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
    {Story()}
  </div>
);

const loremIpsum =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.';

/**
 * Simulates a user stylesheet for WCAG 1.4.12 Text Spacing.
 */
const TextSpacingDecorator: Decorator = (Story) => (
  <div className="example-text-spacing">
    <style>
      {`.example-text-spacing {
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
        '97e41aeb-de58-4d5e-adf2-dfc09c0cc168',
        '22c373be-655e-4496-9f15-a3f682b64887',
        '44075c06-7d42-45d9-a0a1-12cb9404bc7f',
        '9acadab4-e8bc-46c5-a7b7-1006760ea01c',
        'ff8df8c2-e4d2-44b2-a2c2-a29ff9c02c50',
        'b5dc4cd8-3461-471d-8d70-37f4da0ab55e',
        'b459074a-2b78-4f0a-9c7f-dad68f1afafa',
        '333cbdb6-d00b-4355-a941-2562a0a4d421',
        '1b185892-56ee-47c4-a2f3-4f2d4838454f',
        'e7c5e770-08ab-4882-a3ce-6b5da83e0c5f',

        // common
        'bd2aa3bb-1f09-4790-b540-5388244100c4',
        '9509f6f4-5718-41d2-b43a-98d5f2451bd2',
        '0094333d-ba14-4a9f-97ed-8fbb4e444707',
        '09041bca-80bd-45a2-bba5-513c84c37c67',
        '644d031a-d2c5-4450-8350-c02aad1b95d9',
        'fa9cd3f7-17e1-4cfb-8593-315a080af636',
        '31fb2885-01a7-429f-9f58-8dda9750b508',
        '9de777b2-8bb2-4d1d-b6f7-6547ec797a4c',
        '9795e029-e479-43a5-9302-c62f4d4984fb',
        '595e805c-f1b4-4cb0-954d-86f52526ae5e',
        '0b3ac415-1bd4-45cd-ab83-7f1336b61aa6',
        '5bae71f8-1832-41f8-ac8c-6bc22c9923a9',
      ],
      fail: [
        // TODO: update test class names to use `test` as prefix instead of as suffix.
        'b090f39b-2477-4f3b-af97-09a3e73007a7',
        // Text Input translated when an `<input>` is used
        '8cf7f96f-b3d8-4fb5-afe8-9940f94dc3f5',
      ],
      notApplicable: [
        '4edefbc9-af2b-4274-a929-99a33493141e',
        '832f5ad7-760b-471e-9c97-05c279c9d793',
        'b306c549-a18d-4ab6-85a2-c4bbebbb9fab',
        '09025312-2f1a-4f30-8f06-8a8ff8d3dc86',
        'fe166d80-113d-4fb5-ae87-abca4d21c992',
      ],
      notTested: [
        'e7acfd25-f12e-4e20-a03e-a66876851f07', // kan alleen in context beoordeeld worden
        '832f5ad7-760b-471e-9c97-05c279c9d793',
        '1bd1ec87-fe8b-4e95-9809-793ea35ce96d',
        '832f5ad7-760b-471e-9c97-05c279c9d793', // kan alleen in context beoordeeld worden
      ],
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
        <label htmlFor="3e85aa34-ebf5-4d21-bbe6-d674a987d744">Naam</label>
      </div>
      <div>
        <TextInput id="3e85aa34-ebf5-4d21-bbe6-d674a987d744" autoComplete="name" defaultValue="Jan Jansen" />
      </div>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: [
        '4edefbc9-af2b-4274-a929-99a33493141e',
        '7d751781-eee2-4cb6-a0e3-3b1002c51fdc',
        '44ae52ea-9572-48fa-baec-40ec5d1ea3cc',
        '7f9b59c6-4464-4184-81c8-39c3fb22d1c1',
      ],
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

export const TextInputWithFormAssociation: Story = {
  name: 'Text Input gekoppeld aan een formulier',
  render: () => {
    const [elementValue, setElementValue] = useState('');
    const [elementName, setElementName] = useState('');

    return (
      <>
        <form
          action="get"
          onSubmit={(evt) => {
            evt.preventDefault();

            const form = evt.target;

            const input = form.elements['8d116cd2-a1b8-4d38-ad76-2559ae06476f'] as HTMLInputElement;

            if (input) {
              setElementName(input.name);
              setElementValue(input.value);
            } else {
              setElementName('');
              setElementValue('');
            }
          }}
        >
          <div>
            <label htmlFor="8d116cd2-a1b8-4d38-ad76-2559ae06476f">Bericht</label>
          </div>
          <div>
            <TextInput id="8d116cd2-a1b8-4d38-ad76-2559ae06476f" name="message" defaultValue="Hallo!" />
          </div>
          <div>
            <button type="submit">Verzenden</button>
          </div>
        </form>
        <p>
          <output lang="en">
            Verstuurde naam is "{elementName}" en verstuurde waarde is "{elementValue}".
          </output>
        </p>
      </>
    );
  },
  parameters: {
    acceptanceCriteriaResult: {
      pass: [
        '1290bb45-d4ea-40c3-8434-c2df485342e9',
        'ff633556-7095-4b5a-be56-d28a06e940bc',
        'd0ba73cd-1bda-4c12-8310-2fe10f552fa2',
      ],
    },
    chromatic: { disableSnapshot: true },
    docs: {
      description: {
        story: `Een Text Input met \`name\` HTML-attribuut. De ingevulde waarde is in JavaScript beschikbaar als waarde in het formulier.

Handmatig testen:
- wanneer je het formulier verstuurt, moet er komen te staan dat de verstuurde naam "message" is.
- Je kunt het formulier versturen met het toetsenbord, door op \`Enter\` te drukken wanneer de Text Input focus heeft.`,
      },
    },
    status: { type: [] },
  },
};

export const TextInputWithFormAssociationAttributes: Story = {
  name: 'Text Input gekoppeld aan een ander form-element',
  render: () => {
    const [elementValue, setElementValue] = useState('');
    const [elementName, setElementName] = useState('');

    return (
      <>
        <form
          id="f8666646-7a8b-443b-8265-9914263ac813"
          onSubmit={(evt) => {
            evt.preventDefault();

            const form = evt.target;

            const input = form.elements['c8c80ca4-3c91-408f-8e10-dd0dc273152d'] as HTMLInputElement;

            if (input) {
              setElementName(input.name);
              setElementValue(input.value);
            } else {
              setElementName('');
              setElementValue('');
            }
          }}
        ></form>
        <div>
          <label htmlFor="c8c80ca4-3c91-408f-8e10-dd0dc273152d">Bericht</label>
        </div>
        <div>
          <TextInput
            id="c8c80ca4-3c91-408f-8e10-dd0dc273152d"
            name="message"
            defaultValue="Hallo!"
            form="f8666646-7a8b-443b-8265-9914263ac813"
          />
        </div>
        <div>
          <button type="submit" form="f8666646-7a8b-443b-8265-9914263ac813">
            Verzenden
          </button>
        </div>
        <p>
          <output lang="en">
            Verstuurde naam is "{elementName}" en verstuurde waarde is "{elementValue}".
          </output>
        </p>
      </>
    );
  },
  parameters: {
    acceptanceCriteriaResult: {
      pass: [
        '1290bb45-d4ea-40c3-8434-c2df485342e9',
        'ff633556-7095-4b5a-be56-d28a06e940bc',
        '1c6e3d2d-f6a8-45ae-ae0f-7ed0872b972e',
      ],
    },
    chromatic: { disableSnapshot: true },
    docs: {
      description: {
        story: `Een Text Input met \`name\` HTML-attribuut. De \`<input>\` is aan het formulier gekoppeld met het \`form\` HTML-attribuut, in plaats van de \`<input>\` binnen het \`<form>\` HTML-element te plaatsen. De ingevulde waarde is in JavaScript beschikbaar als waarde in het formulier.

Handmatig testen: wanneer je het formulier verstuurt, moet er komen te staan dat de verstuurde naam "message" is.`,
      },
    },
    status: { type: [] },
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
      pass: [
        '23e369bd-7689-497a-956f-2c101bdf6498',
        '1b06ea34-fb37-4b57-9a86-447652763408',
        '8b49d9fb-b10a-4bc3-823f-9f0612d3b0ae',
      ],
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

export const TextInputAutocompleteEmail: Story = {
  name: 'Text Input met autocomplete="email"',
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
      pass: [
        'fed55325-988c-4827-800e-fbd5f04026b6',
        'baf309d9-ade8-4103-b4ee-947ae19b1054',
        'c488e5bc-2c37-484f-9d2d-0a0fc1ccf88d',
      ],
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
    acceptanceCriteriaResult: {
      pass: ['ba133129-1e5c-44de-92f1-0c26a2512c96'],
    },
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
    acceptanceCriteriaResult: {
      pass: ['25c35aab-4783-4c13-a9a7-4a9cd9963bfe', '54df2f46-af8b-4813-a231-299009a2cd72'],
    },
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
    acceptanceCriteriaResult: {
      pass: ['67f77133-842c-4fb2-bd67-d8aac9cc0919', '1b83ff28-2d92-4a8e-8df2-2a2184604732'],
    },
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

export const TextInputTypeText: Story = {
  name: 'Text Input met type="text"',
  render: () => (
    <>
      <div>
        <label htmlFor="2e595abf-73d5-4b2b-8c76-1163bd5e39a1">Bericht</label>
      </div>
      <div>
        <TextInput id="2e595abf-73d5-4b2b-8c76-1163bd5e39a1" type="text" />
      </div>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['5e02b9aa-5538-410e-b1f4-896940af63cc', '31fd2d39-87ce-4dd3-b5cb-286322d03c6c'],
    },
    docs: {
      description: {
        story: 'Een Text Input voor tekst met het HTML-attribuut `type="text"`.',
      },
    },
    status: { type: [] },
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
      pass: ['251665bb-8225-4f6c-b7c4-e2d861fb356c', 'c5babcc3-ccc5-4a05-8279-3059e246ba21'],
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
    acceptanceCriteriaResult: {
      pass: [
        '55452c3c-c442-4541-8443-efd2418e02d3',
        '31fd2d39-87ce-4dd3-b5cb-286322d03c6c',
        'b791d504-d631-4462-99ad-e2aae6877152',
      ],
    },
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
    acceptanceCriteriaResult: {
      pass: [
        '55452c3c-c442-4541-8443-efd2418e02d3',
        '31fd2d39-87ce-4dd3-b5cb-286322d03c6c',
        'baf309d9-ade8-4103-b4ee-947ae19b1054',
        'e0feff22-cce4-4de3-8e1e-a2a7bb8e0224',
      ],
    },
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
    acceptanceCriteriaResult: {
      pass: ['55452c3c-c442-4541-8443-efd2418e02d3'],
    },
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
          <label htmlFor="5ff740c8-290d-42d8-ad2b-44a3f50a2c17">Gebruikersnaam</label>
        </div>
        <div>
          <TextInput id="5ff740c8-290d-42d8-ad2b-44a3f50a2c17" autoComplete="username" defaultValue="example" />
        </div>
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
    acceptanceCriteriaResult: {
      pass: ['55452c3c-c442-4541-8443-efd2418e02d3', '638eb197-f7bd-4a1b-b0a5-98ef44d5551b'],
    },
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
    acceptanceCriteriaResult: {
      pass: ['4d3082e5-cfa9-4b4e-91ea-4280be95ca57'],
    },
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
          className="nl-text-input--test-hover"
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
          className="nl-text-input--test-focus-visible"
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
      pass: [
        'cfd5fd90-1f39-4fba-9541-dd749a9a315a',
        '857a0fe2-8a30-409b-90cf-0242a368329c',
        'd418448e-2656-4fc5-bbe0-37a079a61192',
      ],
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
    acceptanceCriteriaResult: {
      pass: [
        'a245d445-9607-41e5-bdcf-13d076fd5c7c',
        'feb2b18b-7179-4fb8-9ad6-089e0bce2927',
        'd3444545-e6c6-485c-b8b3-6ca71d51cf22',
      ],
    },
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
        <label htmlFor="2d00aeed-2a39-4ee6-9bff-f9a6421a5ed9">Naam</label>
      </div>
      <div>
        <TextInput id="2d00aeed-2a39-4ee6-9bff-f9a6421a5ed9" autoComplete="name" defaultValue="Jan Jansen" readOnly />
      </div>
    </>
  ),
  parameters: {
    acceptanceCriteria: {
      pass: ['cfd5fd90-1f39-4fba-9541-dd749a9a315a', '4d3082e5-cfa9-4b4e-91ea-4280be95ca57'],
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

export const TextInputPattern: Story = {
  name: 'Text Input met "pattern" HTML-attribuut',
  render: () => (
    <>
      <div>
        <label htmlFor="e08a2785-5afc-4228-bb60-cd8ed342dabd">Getal</label>
      </div>
      <div>
        <TextInput id="e08a2785-5afc-4228-bb60-cd8ed342dabd" defaultValue="ABC" pattern="[0-9]+" />
      </div>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['a01e6a62-2aa5-40c4-aeac-153a6647f679', 'a2953247-179c-4ecb-afd3-9142d887368b'],
    },
    docs: {
      description: {
        story: `Een Text Input waarvan de \`pattern\` HTML-attribuut alleen cijfers toestaat.

Het gebruik van "pattern" wordt niet aangeraden, omdat je met eigen validatie betere foutmeldingen kunt geven.

Wanneer je \`pattern\` gebruikt om een numeriek toetsenbord te krijgen op touch devices, dan kun \`pattern\` vervangen door \`inputMode="numeric"\`.`,
      },
    },
    status: { type: [] },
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
    acceptanceCriteriaResult: {
      pass: ['7d0711b9-e418-4580-bac0-38c672da6bc1', 'a3305766-fbbe-4166-b752-3e42e5978a48'],
    },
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
    acceptanceCriteriaResult: {
      pass: ['027f9fcd-25f0-434e-90ee-3b5fca44807e'],
    },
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
    acceptanceCriteriaResult: {
      pass: ['b2ef15f5-883c-4e79-a877-2d4a01e80aea'],
    },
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
    acceptanceCriteriaResult: {
      pass: ['db46b84e-c927-4fe4-9129-6581d369aceb'],
    },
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
  decorators: [VerticalWritingModeDecorator],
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
    acceptanceCriteriaResult: {
      pass: [
        'ef625a00-8dd7-402d-bedd-acfad6311a8e',
        'd418448e-2656-4fc5-bbe0-37a079a61192',
        '8b49d9fb-b10a-4bc3-823f-9f0612d3b0ae',
      ],
    },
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
    acceptanceCriteriaResult: {
      pass: ['728af1d1-f34e-45d3-a958-5ea388a6267b', '1b06ea34-fb37-4b57-9a86-447652763408'],
    },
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
    acceptanceCriteriaResult: {
      pass: [
        'be82def-ff0c-4ab2-91b3-f98809b708e5',
        'fccd71d2-a1db-4a6f-aaa0-504ba1cf6f18',
        '1b06ea34-fb37-4b57-9a86-447652763408',
        '5be82def-ff0c-4ab2-91b3-f98809b708e5',
        'c011e938-7310-4a88-90c0-dce1dad4949f',
      ],
    },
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
          className="nl-text-input--test-forced-colors"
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
          className="nl-text-input--test-forced-colors"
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
          className="nl-text-input--test-forced-colors"
        />
      </div>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['1b06ea34-fb37-4b57-9a86-447652763408'],
    },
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
          className="nl-text-input--test-focus-visible nl-text-input--test-hover"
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
        <input id="0e273b12-d4a7-4051-aaa3-4737f1f27720" type="Text" />
      </div>
      <div>
        <label lang="en" htmlFor="cd6b2837-b604-4eb8-8a59-8fdc3907737e">
          <code>[type="email" i]</code>
        </label>
      </div>
      <div>
        <input id="cd6b2837-b604-4eb8-8a59-8fdc3907737e" type="Email" />
      </div>
      <div>
        <label lang="en" htmlFor="16e952ce-1eeb-4ccb-aed9-34607143a439">
          <code>[type="url" i]</code>
        </label>
      </div>
      <div>
        <input id="16e952ce-1eeb-4ccb-aed9-34607143a439" type="Url" />
      </div>
      <div>
        <label lang="en" htmlFor="d493e133-2b33-449c-a9de-7ec62977c882">
          <code>[type="tel" i]</code>
        </label>
      </div>
      <div>
        <input id="d493e133-2b33-449c-a9de-7ec62977c882" type="Tel" />
      </div>
      <div>
        <label lang="en" htmlFor="2a7e3b18-b45c-43f8-8838-3e0a2f900399">
          <code>[type="search" i]</code>
        </label>
      </div>
      <div>
        <input id="2a7e3b18-b45c-43f8-8838-3e0a2f900399" type="Search" />
      </div>
      <div>
        <label lang="en" htmlFor="77c2ec46-0602-40a9-b55a-55cec85de17d">
          <code>[type="password" i]</code>
        </label>
      </div>
      <div>
        <input id="77c2ec46-0602-40a9-b55a-55cec85de17d" type="Password" />
      </div>
      <div>
        <label lang="en" htmlFor="9d4d7a1a-9771-4c19-9b28-0be3273a5900">
          <code>[type="number" i]</code>
        </label>
      </div>
      <div>
        <input id="9d4d7a1a-9771-4c19-9b28-0be3273a5900" type="Number" />
      </div>
      <div>
        <label lang="en" htmlFor="ff00eaf6-a1b3-48c3-a5df-589b0cc0e13b">
          <code>[type="date" i]</code>
        </label>
      </div>
      <div>
        <input id="ff00eaf6-a1b3-48c3-a5df-589b0cc0e13b" type="Date" />
      </div>
      <div>
        <label lang="en" htmlFor="b0ffde2e-ed10-4bec-ac53-b31f169b6c22">
          <code>[type="month" i]</code>
        </label>
      </div>
      <div>
        <input id="b0ffde2e-ed10-4bec-ac53-b31f169b6c22" type="Month" />
      </div>
      <div>
        <label lang="en" htmlFor="41f647f6-ef89-467b-bc53-6d80c7fdaeaf">
          <code>[type="week" i]</code>
        </label>
      </div>
      <div>
        <input id="41f647f6-ef89-467b-bc53-6d80c7fdaeaf" type="Week" />
      </div>
      <div>
        <label lang="en" htmlFor="72935fe0-57f2-4ad3-bde0-eec97d2c902d">
          <code>[type="time" i]</code>
        </label>
      </div>
      <div>
        <input id="72935fe0-57f2-4ad3-bde0-eec97d2c902d" type="Time" step="0.001" />
      </div>
      <div>
        <label lang="en" htmlFor="23b59e89-b9d0-431f-9b87-bf133fc7a913">
          <code>[type="datetime-local" i]</code>
        </label>
      </div>
      <div>
        <input id="23b59e89-b9d0-431f-9b87-bf133fc7a913" type="Datetime-local" />
      </div>
      <div>
        <label htmlFor="9825f7cf-f406-4772-8c89-8b4d1967b848">
          <code>[type="datetime-local" i]:lang(en-US)</code>
        </label>
      </div>
      <div>
        <input id="9825f7cf-f406-4772-8c89-8b4d1967b848" type="Datetime-local" lang="en-US" />
      </div>
    </div>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: [
        '6f0194b0-afb4-492b-a8dd-37391bb60fac',
        '4b567514-c42f-4aca-bdcf-e36b1b36d836',
        '6ca4a992-fe43-4982-9f0d-8014b762f6e5',
        'ee397b09-d65e-48f4-8960-6c3d57fe3808',
        '5aa21832-1807-41ab-9616-448c08b0146c',
        '6ca4a992-fe43-4982-9f0d-8014b762f6e5',
        '4475bfa6-5024-4e25-975c-733e7619a5b7',
        '1fd06c90-0992-4c33-ba31-6090f01a6622',
        '5e02b9aa-5538-410e-b1f4-896940af63cc',
        'ba133129-1e5c-44de-92f1-0c26a2512c96',
        '55452c3c-c442-4541-8443-efd2418e02d3',
        'f38ae26c-4383-4867-b3c3-3bddf8312dbb',
        '6ca4a992-fe43-4982-9f0d-8014b762f6e5',
        '1fd06c90-0992-4c33-ba31-6090f01a6622',
        '4475bfa6-5024-4e25-975c-733e7619a5b7',
        '158f5731-7e63-412c-b880-b9ba3f0ecf94',
      ],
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
      'nl.text-input.focus.background-color',
      'nl.text-input.focus.border-color',
      'nl.text-input.focus.border-width',
      'nl.text-input.focus.color',
      'nl.text-input.hover.border-width',
    ],
    docs: {
      description: {
        story: `Alle relevante varianten van het \`input\` HTML-element krijgen de styling van de Text Input. Wanneer je met een aanwijzer over de Text Input beweegt, dan zie je de hover state. Wanneer je met het toetsenbord de focus verplaatst naar de Text Input, of wanneer je op het bijbehorende label klikt, dan zie je de focus-visible state. De breedte van de Text Input wordt bepaald door de browser, en die kan verschillen per type.

De varianten date, time en datetime-local falen op WCAG succescriterium 1.4.3 Contrast (minimum), omdat bij focus de tekst onvoldoende leesbaar is. Daarom raden we het gebruik van deze varianten af.

De waarde van elke \`type\` attribute is met een hoofdletter geschreven, om case-insensitivity te testen. Bijvoorbeeld: \`type="Email"\`.`,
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

export const TextInputVanillaHtmlInverse: Story = {
  ...TextInputVanillaHtml,
  name: 'Text Input in vanilla HTML, inverse kleurenschema',
  decorators: [InverseThemeDecorator],
  parameters: {
    docs: {
      description: {
        story: `In dit voorbeeld zijn alle varianten van het \`input\` HTML-element te zien, met een "inverse" kleurenschema.`,
      },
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
      <div>
        <label htmlFor="3efec1a2-9404-4e55-901a-6a7e536ff2a8">
          <code>input type="date"</code>
        </label>
      </div>
      <div>
        <input id="3efec1a2-9404-4e55-901a-6a7e536ff2a8" type="date" />
      </div>
      <div>
        <label htmlFor="82e23f0c-1115-494e-a945-2b7ee034b3ca">
          <code>input type="time"</code>
        </label>
      </div>
      <div>
        <input id="82e23f0c-1115-494e-a945-2b7ee034b3ca" type="time" />
      </div>
      <div>
        <label htmlFor="84f5c47b-a470-4731-aefa-06312856f7ad">
          <code>input type="datetime-local"</code>
        </label>
      </div>
      <div>
        <input id="84f5c47b-a470-4731-aefa-06312856f7ad" type="datetime-local" />
      </div>
    </div>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: [
        '4b567514-c42f-4aca-bdcf-e36b1b36d836',
        '23e369bd-7689-497a-956f-2c101bdf6498',
        '6ca4a992-fe43-4982-9f0d-8014b762f6e5',
        'ee397b09-d65e-48f4-8960-6c3d57fe3808',
        '4475bfa6-5024-4e25-975c-733e7619a5b7',
        '1fd06c90-0992-4c33-ba31-6090f01a6622',
        'f38ae26c-4383-4867-b3c3-3bddf8312dbb',
        '1fd06c90-0992-4c33-ba31-6090f01a6622',
        '4475bfa6-5024-4e25-975c-733e7619a5b7',
        '1b06ea34-fb37-4b57-9a86-447652763408',
      ],
    },
    visibleDesignTokens: ['nl.text-input.placeholder.color'],
    docs: {
      description: {
        story: `Alle placeholder-tekst van \`input\` HTML-elementen krijgt de styling van de Text Input Placeholder.

Niet alle placeholder-teksten van het \`input\` HTML matchen de CSS-selector \`::placeholder\`. Voor bijvoorbeeld datum en tijden invoeren, bestaan er CSS pseudo-element selectors voor WebKit browsers.

Handmatig testen: controleer dat de kleur van placeholders voor datums en tijden hetzelfde is als de kleur van de standaard-placeholder.`,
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
        <label htmlFor="6cd4dd5c-2ca3-49e6-bfb7-15d6cfd3b9f5">
          <code>:disabled</code> met <code>disabled</code> attribuut op het HTML-element <code>input</code>
        </label>
      </div>
      <div>
        <input id="6cd4dd5c-2ca3-49e6-bfb7-15d6cfd3b9f5" disabled />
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
    acceptanceCriteriaResult: {
      pass: ['4b567514-c42f-4aca-bdcf-e36b1b36d836'],
    },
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
        <label htmlFor="8c25c30b-bfa0-4ef2-8813-fba8e9ac8890">
          <code>:read-only</code> met <code>readonly</code> attribuut
        </label>
      </div>
      <div>
        <input id="8c25c30b-bfa0-4ef2-8813-fba8e9ac8890" readOnly defaultValue="1234567890" />
      </div>
    </div>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['4d3082e5-cfa9-4b4e-91ea-4280be95ca57', '4b567514-c42f-4aca-bdcf-e36b1b36d836'],
    },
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
export const TextInputVanillaHtmlHidden: Story = {
  name: 'Text Input in vanilla HTML: hidden',
  render: () => <input hidden />,
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['c94c4733-5390-4412-8e68-64d4500f0a07'],
    },
    docs: {
      description: {
        story: `Een Text Input met het \`hidden\` HTML-attribuut. De Text Input moet niet zichtbaar zijn.`,
      },
    },
    status: { type: [] },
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
    acceptanceCriteriaResult: {
      pass: ['4b567514-c42f-4aca-bdcf-e36b1b36d836'],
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
        <label lang="en" htmlFor="25ff238e-3b29-4a5d-b8a6-cc21d9fe0e62">
          <code>[type="email" i]</code>
        </label>
      </div>
      <div>
        <input id="25ff238e-3b29-4a5d-b8a6-cc21d9fe0e62" type="email" value="info@example.fi" />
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
        <label lang="en" htmlFor="4c70c2c9-8fad-4060-9889-3d0a145bbd27">
          <code>[inputmode="email" i]</code>
        </label>
      </div>
      <div>
        <input id="4c70c2c9-8fad-4060-9889-3d0a145bbd27" inputMode="email" value="info@example.fi" />
      </div>
      <div>
        <label lang="en" htmlFor="f29328b3-fdb7-4653-a7f5-6082d6b4dcd1">
          <code>[inputmode="url" i]</code>
        </label>
      </div>
      <div>
        <input id="f29328b3-fdb7-4653-a7f5-6082d6b4dcd1" inputMode="url" value="https://example.fi/" />
      </div>
    </div>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['4b567514-c42f-4aca-bdcf-e36b1b36d836', 'ba133129-1e5c-44de-92f1-0c26a2512c96'],
    },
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
    acceptanceCriteriaResult: {
      pass: ['4b567514-c42f-4aca-bdcf-e36b1b36d836'],
    },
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
        <label lang="en" htmlFor="149d1951-7593-48f0-a2a2-e2bc74995420">
          <code>[type="radio" i]</code>
        </label>{' '}
        (geen effect)
      </div>
      <div>
        <input id="149d1951-7593-48f0-a2a2-e2bc74995420" type="radio" />
      </div>
      <div>
        <label lang="en" htmlFor="84ecc107-fa66-4cad-ac2a-2f9d3cd79b19">
          <code>[type="file" i]</code>
        </label>{' '}
        (geen effect)
      </div>
      <div>
        <input id="84ecc107-fa66-4cad-ac2a-2f9d3cd79b19" type="file" />
      </div>
      <div>
        <label lang="en" htmlFor="f4d6fb27-0d3e-4c28-a213-67d2f403dc88">
          <code>[type="color" i]</code>
        </label>{' '}
        (geen effect)
      </div>
      <div>
        <input id="f4d6fb27-0d3e-4c28-a213-67d2f403dc88" type="color" />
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
    acceptanceCriteriaResult: {
      pass: ['4b567514-c42f-4aca-bdcf-e36b1b36d836'],
    },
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
    acceptanceCriteriaResult: {
      pass: ['5ec572ea-d6bb-44c4-8a94-0608abcdc574'],
    },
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

export const TextInputTypeNumberStep: Story = {
  name: 'Text Input met type number en step HTML-attribuut',
  render: () => (
    <>
      <div>
        <label htmlFor="46d6db31-f148-406f-854b-6c56f005f440">Even getal</label>
      </div>
      <div>
        <TextInput id="46d6db31-f148-406f-854b-6c56f005f440" type="number" step="2" defaultValue="2" />
      </div>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['5ec572ea-d6bb-44c4-8a94-0608abcdc574', 'ddf2310e-c4b5-4ab6-af69-d1bcae44fc3b'],
    },
    docs: {
      description: {
        story: 'Een Text Input voor een getal. De buttons voor hoger en lager veranderen het getal in stappen van 2.',
      },
    },
    status: { type: [] },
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
    acceptanceCriteriaResult: {
      pass: ['6ca4a992-fe43-4982-9f0d-8014b762f6e5', 'f38ae26c-4383-4867-b3c3-3bddf8312dbb'],
    },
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
        <label htmlFor="9592674d-1aab-427b-881e-efe147c32d84">Datum</label>
      </div>
      <div>
        <button className="nl-text-input" id="9592674d-1aab-427b-881e-efe147c32d84" type="button">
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
        <label htmlFor="d4ef1238-c17f-42cd-9b3e-ec002f1e4d95">Datum</label>
      </div>
      <div>
        <button className="nl-text-input" id="d4ef1238-c17f-42cd-9b3e-ec002f1e4d95" type="button">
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
      pass: ['2fa23865-2a0a-4bdf-973b-fb44cc8bcb45', 'a3305766-fbbe-4166-b752-3e42e5978a48'],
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
    acceptanceCriteriaResult: {
      pass: ['7eb4a112-4a17-45d1-a178-7ab973cb3a5d'],
      fail: ['333cbdb6-d00b-4355-a941-2562a0a4d421'],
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

export const TextInputSpanValue: Story = {
  name: 'Text Input als span met value',
  render: () => (
    <>
      <div>
        <label htmlFor="d596a901-b7c9-4bdf-8912-945e4b10991c">Datum</label>
      </div>
      <div>
        <span className="nl-text-input" id="d596a901-b7c9-4bdf-8912-945e4b10991c" role="button" tabIndex={0}>
          <span className="nl-text-input__value">1 januari 2000</span>
        </span>
      </div>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['7eb4a112-4a17-45d1-a178-7ab973cb3a5d'],
      fail: ['333cbdb6-d00b-4355-a941-2562a0a4d421'],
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
      pass: [
        '7eb4a112-4a17-45d1-a178-7ab973cb3a5d',
        '2fa23865-2a0a-4bdf-973b-fb44cc8bcb45',
        '982229f0-d889-472b-acb4-4e61961405ba',
        'a3305766-fbbe-4166-b752-3e42e5978a48',
      ],
      fail: ['333cbdb6-d00b-4355-a941-2562a0a4d421'],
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

export const TextInputSpanContentEditable: Story = {
  name: 'Text Input als span met contentEditable',
  render: () => (
    <>
      <div>
        <span className="nl-text-input" id="10e86861-6794-41c8-a853-269e0553659e">
          <span className="nl-text-input__value" contentEditable="plaintext-only">
            {loremIpsum}
          </span>
        </span>
      </div>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: [
        '7eb4a112-4a17-45d1-a178-7ab973cb3a5d',
        '2fa23865-2a0a-4bdf-973b-fb44cc8bcb45',
        '982229f0-d889-472b-acb4-4e61961405ba',
        'a3305766-fbbe-4166-b752-3e42e5978a48',
      ],
      fail: ['333cbdb6-d00b-4355-a941-2562a0a4d421'],
    },
    docs: {
      description: {
        story:
          'Een `span` HTML-element die eruit ziet als een Text Input, waarvan de waarde te bewerken is door `contenteditable="plaintext-only"`.',
      },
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
    acceptanceCriteriaResult: {
      fail: ['333cbdb6-d00b-4355-a941-2562a0a4d421'],
    },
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
    acceptanceCriteriaResult: {
      fail: ['333cbdb6-d00b-4355-a941-2562a0a4d421'],
    },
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
      pass: ['2fa23865-2a0a-4bdf-973b-fb44cc8bcb45', '982229f0-d889-472b-acb4-4e61961405ba'],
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

export const TextInputTextAreaFieldSizing: Story = {
  name: 'Text Input als textarea met field-sizing: content',
  render: () => (
    <div>
      <div>
        <label htmlFor="bfbf3065-71d1-4be2-b47c-094d41e9fcf5">Bericht</label>
      </div>
      <div>
        <textarea
          className="nl-text-input"
          id="bfbf3065-71d1-4be2-b47c-094d41e9fcf5"
          defaultValue={loremIpsum}
          style={{
            fieldSizing: 'content',
          }}
        ></textarea>
      </div>
    </div>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: [],
    },
    visibleDesignTokens: [],
    docs: {
      description: {
        story: `TODO`,
      },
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
        <label htmlFor="e928157f-c5d6-4c3e-83b6-3091dce32f48">{'De snelheid is '}</label>
        <TextInput
          id="e928157f-c5d6-4c3e-83b6-3091dce32f48"
          defaultValue="24"
          aria-describedby="f392bbdf-f692-404e-8cf3-30b40a617486"
          inputMode="numeric"
          valueSize="xs"
        />
        <span id="f392bbdf-f692-404e-8cf3-30b40a617486"> (kilometer per huur)</span>
      </div>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['7eadb29f-370c-422f-9023-b1fc84c6d4ea', 'a32bdb00-7770-4407-95cc-bf3d88e24e36'],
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
          aria-describedby="be742cd6-95fd-44ae-910c-20b5f7d22a52"
          inputMode="numeric"
          size="2"
          autoComplete="off"
          style={{
            '--nl-text-input-autocomplete-button-inline-size': '0px',
          }}
        />
        <span id="be742cd6-95fd-44ae-910c-20b5f7d22a52"> (kilometer per huur)</span>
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
  decorators: [InverseThemeDecorator],
  render: () => (
    <>
      <div>
        <label htmlFor="dbb8facf-5f9d-4493-86b2-c97c857c5798">Onderwerp</label>
      </div>
      <div>
        <TextInput id="dbb8facf-5f9d-4493-86b2-c97c857c5798" defaultValue="Text Input" />
      </div>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['7eadb29f-370c-422f-9023-b1fc84c6d4ea', 'c6f49611-8335-4931-80c1-5feb0f6c3bba'],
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
  name: 'Text Input met box-shadow',
  render: () => (
    <div
      style={{
        '--nl-text-input-hover-border-width': '3px',
        '--nl-text-input-box-shadow':
          '0 3px 5px rgba(9,49,142,.04),0 0 18px rgba(9,49,142,.04),0 6px 10px rgba(9,49,142,.04),0 -4px 4px rgba(9,49,142,.04)',
      }}
    >
      <div>
        <label htmlFor="c6a830bc-d792-49d2-aeec-ef8894801758">Onderwerp</label>
      </div>
      <div>
        <TextInput id="c6a830bc-d792-49d2-aeec-ef8894801758" />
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
        story: `Een Text Input met een box shadow en een dikkere border bij hover.

Handmatig controleren: bij hover moet de border dikker worden.`,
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
  name: 'Text Input met inset box-shadow',
  render: () => (
    <div
      style={{
        '--nl-text-input-hover-border-width': '3px',
        '--nl-text-input-box-shadow':
          '0 2px 4px rgba(9,49,142,.08) inset,0 0 10px rgba(9,49,142,.04) inset,0 4px 5px rgba(9,49,142,.04) inset,0 -4px 4px rgba(9,49,142,.04) inset',
      }}
    >
      <div>
        <label htmlFor="66ca1d44-b064-4c5b-9c97-9b5b696c4655">Onderwerp</label>
      </div>
      <div>
        <TextInput id="66ca1d44-b064-4c5b-9c97-9b5b696c4655" />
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
        story: `Een Text Input met een inset box shadow en een dikkere border bij hover.

Handmatig controleren: bij hover moet de border dikker worden.`,
      },
    },
    status: { type: [] },
  },
};

export const TextInputTargetSize: Story = {
  name: 'Text Input met minimale pointer target size',
  render: () => (
    <div>
      <div>
        <label htmlFor="e0401271-e4f4-42eb-b8c0-75ae8fc1c723">Favoriete letter</label>
      </div>
      <div
        style={{
          maxInlineSize: '1px',
          maxBlockSize: '1px',
        }}
      >
        <TextInput id="e0401271-e4f4-42eb-b8c0-75ae8fc1c723" size={1} defaultValue="Q" />
      </div>
    </div>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: [],
    },
    visibleDesignTokens: ['nl.text-input.min-block-size', 'nl.text-input.min-inline-size'],
    docs: {
      description: {
        story: `TODO

Handmatig controleren: de Text Input moet tenminste 44 x 44px zijn. `,
      },
    },
    status: { type: [] },
  },
};

export const TextInputAbsoluteMinimumTargetSize: Story = {
  name: 'Text Input met absoluut minimum voor pointer target size',
  render: () => (
    <div
      style={{
        '--nl-text-input-min-inline-size': '1px',
        '--nl-text-input-min-block-size': '1px',
        '--nl-text-input-padding-block-start': '0px',
        '--nl-text-input-padding-block-end': '0px',
        '--nl-text-input-padding-inline-end': '0px',
        '--nl-text-input-padding-inline-start': '0px',
      }}
    >
      <div>
        <label htmlFor="2c8e4cc2-f070-457d-bae5-f9d3d0f3fd01">Favoriete letter</label>
      </div>
      <div
        style={{
          maxInlineSize: '1px',
          maxBlockSize: '1px',
        }}
      >
        <TextInput id="2c8e4cc2-f070-457d-bae5-f9d3d0f3fd01" size={1} defaultValue="Q" />
      </div>
    </div>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['a897be30-519a-4df5-8541-f95d714a5721'],
    },
    visibleDesignTokens: ['nl.text-input.min-block-size', 'nl.text-input.min-inline-size'],
    docs: {
      description: {
        story: `De Text Input is heel klein, omdat hij geplaatst is in een element van 1 bij 1 pixel. Zelfs als er niet voldoende beschikbare ruimte is, blijft de Text Input voldoende groot om te voldoen aan [WCAG-succescriterium 2.5.8 Grootte van het aanwijsgebied (minimum)](https://nldesignsystem.nl/wcag/2.5.8/).

In dit voorbeeld zijn de design tokens voor \`padding\` ingesteld op \`0px\`, zodat de Text Input zo klein mogelijk kan worden.

De design tokens voor \`min-block-size\` en \`min-inline-size\` zijn ingesteld op \`1px\`, maar alle waarden kleiner dan \`24px\` moeten geen effect hebben.

Handmatig controleren: de afmeting van de Text Input moet tenminste 24 x 24px zijn.`,
      },
    },
    status: { type: [] },
  },
};
export const TextInputExcess: Story = {
  name: 'Text Input met minimum size die niet past bij WCAG 400% zoom',
  render: () => (
    <div
      style={{
        '--nl-text-input-min-inline-size': '100ch',
      }}
    >
      <div>
        <label htmlFor="0c704ec2-8c69-4572-bfe7-51a42ee395bc">Eerste 100 decimalen van Pi</label>
      </div>
      <div>
        <TextInput
          id="0c704ec2-8c69-4572-bfe7-51a42ee395bc"
          inputMode="numeric"
          defaultValue="1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679"
        />
      </div>
    </div>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['213f5716-8d91-4b83-ad50-31ae9ed11610'],
    },
    visibleDesignTokens: ['nl.text-input.min-inline-size'],
    docs: {
      description: {
        story: `De Text Input is heeft een minimum-breedte van 620 pixels. Bij 400% zoom past dat niet, omdat de schermbreedte dan slechts 320 pixels is..

Handmatig controleren: bij 400% blijft de Text Input kleiner dan 620px, de Text Input past helemaal in beeld en je hoeft niet in de breedte te scrollen.`,
      },
    },
    status: { type: [] },
  },
};

export const TextInputBoxFieldSizing: Story = {
  name: 'Text Input met field-sizing: content',
  render: () => (
    <div>
      <div>
        <label htmlFor="104f1ac3-3274-4824-ab3a-fd8541965c31">Onderwerp</label>
      </div>
      <div>
        <TextInput
          id="104f1ac3-3274-4824-ab3a-fd8541965c31"
          style={{
            fieldSizing: 'content',
          }}
        />
      </div>
      <div>
        <label htmlFor="f8ee5e36-9ca1-4276-baa2-7de4b81b5f72">Tussenvoegsel</label>
      </div>
      <div>
        <TextInput
          id="f8ee5e36-9ca1-4276-baa2-7de4b81b5f72"
          size={10}
          style={{
            fieldSizing: 'content',
          }}
        />
      </div>
      <div>
        <label htmlFor="4a3f00e5-dd2c-4c04-8302-8643d1a72f97">Voorbeeldtekst</label>
      </div>
      <div>
        <TextInput
          id="4a3f00e5-dd2c-4c04-8302-8643d1a72f97"
          size={10}
          defaultValue={loremIpsum}
          style={{
            fieldSizing: 'content',
          }}
        />
      </div>
      <div>
        <label htmlFor="972863c5-3e67-48bc-b631-a495e3e530fe">Textarea</label>
      </div>
      <div>
        <textarea
          className="nl-text-input"
          id="972863c5-3e67-48bc-b631-a495e3e530fe"
          defaultValue={loremIpsum}
          style={{
            fieldSizing: 'content',
          }}
        ></textarea>
      </div>
    </div>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: [],
    },
    visibleDesignTokens: [],
    docs: {
      description: {
        story: `TODO`,
      },
    },
    status: { type: [] },
  },
};

export const TextInputAriaInvalid: Story = {
  name: 'Text Input met aria-invalid="true"',
  render: () => (
    <>
      <div>
        <label htmlFor="d7f65312-1cad-40d5-ab80-bedcbfe53253">Onderwerp</label>
      </div>
      <div>
        <TextInput id="d7f65312-1cad-40d5-ab80-bedcbfe53253" aria-invalid="true" />
      </div>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['857a0fe2-8a30-409b-90cf-0242a368329c'],
    },
    docs: {
      description: {
        story:
          'Deze Text Input is gemarkeerd als "invalid" voor hulpsoftware. Het is ook mogelijk het HTML-attribuut `aria-invalid` te gebruiken voor de Text Input, zonder gebruik te maken van de `invalid` variant, zodat je zelf de styling kan bepalen.',
      },
    },
    status: { type: [] },
  },
};

export const TextInputAriaRequired: Story = {
  name: 'Text Input met aria-required="true"',
  render: () => (
    <>
      <div>
        <label htmlFor="6e92aecf-7399-4b12-83cf-998e8608fcc7">Onderwerp</label>
      </div>
      <div>
        <TextInput id="6e92aecf-7399-4b12-83cf-998e8608fcc7" aria-required="true" />
      </div>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['a7ba11f0-3577-4b6c-8435-0ba8c7b29ce1'],
    },
    docs: {
      description: {
        story:
          'Deze Text Input is gemarkeerd als "required" voor hulpsoftware. Het is ook mogelijk het HTML-attribuut `aria-required` te gebruiken voor de Text Input, zonder gebruik te maken van de `inputRequired` API.',
      },
    },
    status: { type: [] },
  },
};

export const TextInputCombobox: Story = {
  name: 'Text Input met aria-attributen voor een combobox',
  render: () => (
    <>
      <div>
        <label htmlFor="6e92aecf-7399-4b12-83cf-998e8608fcc7">Onderwerp</label>
      </div>
      <div role="combobox">
        <TextInput
          id="6e92aecf-7399-4b12-83cf-998e8608fcc7"
          autoComplete="off"
          aria-autocomplete="list"
          aria-controls="513e6588-d457-4fb4-a528-de2f77c22213"
          aria-haspopup="listbox"
          aria-activedescendant="a1f5ccf4-3496-4346-9751-c56c384bb395"
          aria-expanded="true"
        />
      </div>
      <ul role="listbox" id="513e6588-d457-4fb4-a528-de2f77c22213">
        <li role="option" id="6fd88b3d-bfb2-43f0-80f8-c1041900bba5" aria-selected="true">
          <b>optie 1 (geselecteerd)</b>
        </li>
        <li role="option" aria-selected="false">
          optie 2
        </li>
        <li role="option" aria-selected="false">
          optie 3
        </li>
      </ul>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: [
        'a7ba11f0-3577-4b6c-8435-0ba8c7b29ce1',
        '4ac9297b-5b7f-4280-9b4e-fcad359f7b97',
        '6f9d86d5-bd03-4af0-92cd-32e61ae04cad',
        'a350ce7c-f7cc-4278-83e7-bb2b0ff5e7b0',
        '23fdf14a-a1ab-4d2e-a476-b0e02e56221d',
        'baf309d9-ade8-4103-b4ee-947ae19b1054',
        '77f8cd33-676e-4b9b-af49-0912d40d8370',
      ],
    },
    docs: {
      description: {
        story: `Deze Text Input is gekoppeld aan een combobox (tijdelijk zonder visuele opmaak). De combobox is in dit voorbeeld niet interactief. Er zijn meerdere \`aria-*\` HTML-attributen ingesteld voor hulpsoftware.

Dat zijn:

- \`aria-haspopup="listbox"\`
- \`aria-activedescendant="..."\`
- \`aria-expanded="true"\`
`,
      },
    },
    status: { type: [] },
  },
};

export const TextInputSpellcheckOff: Story = {
  name: 'Text Input zonder spellingscontrole',
  render: () => (
    <>
      <div>
        <label htmlFor="4be85baf-51da-4b7f-a7b9-4b0faf9c1e98">Vertaal "Wat is het?" naar het Frans</label>
      </div>
      <div>
        <TextInput
          id="4be85baf-51da-4b7f-a7b9-4b0faf9c1e98"
          spellCheck={false}
          lang="fr"
          defaultValue="Qu'est-ce que c'est?"
        />
      </div>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: [
        '4edefbc9-af2b-4274-a929-99a33493141e',
        '7d751781-eee2-4cb6-a0e3-3b1002c51fdc',
        'aede28c6-3f6d-470d-8864-175b69cc489d',
        'a16f3cf7-a582-4796-8231-5418694f2d1e',
      ],
    },
    docs: {
      description: {
        story:
          'Een Text Input met als ingevulde waarde een vertaling in het Frans. Spellingscontrole is uitgeschakeld, zodat bij een quiz er op die manier geen hulp is om naar het Frans te vertalen.',
      },
    },
    status: { type: [] },
  },
};

export const TextInputHidden: Story = {
  name: 'Text Input met hidden',
  render: () => <TextInput id="422b45af-b927-4854-9855-c485d1501276" hidden />,
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['c94c4733-5390-4412-8e68-64d4500f0a07'],
    },
    docs: {
      description: {
        story: `Een Text Input met het \`hidden\` HTML-attribuut. De Text Input moet niet zichtbaar zijn.`,
      },
    },
    status: { type: [] },
  },
};

export const TextInputList: Story = {
  name: 'Text Input met list-attribuut',
  render: () => (
    <>
      <div>
        <label htmlFor="8075ba04-ac9b-458a-85fd-f4eaf75d03cf">Tussenvoegsel</label>
      </div>
      <div>
        <TextInput
          id="8075ba04-ac9b-458a-85fd-f4eaf75d03cf"
          list="4ea973f2-7bc9-4c1a-8fc6-e1e7deeb0c34"
          maxLength={10}
        />
        <datalist id="4ea973f2-7bc9-4c1a-8fc6-e1e7deeb0c34">
          {tussenvoegsels.map((value) => (
            <option key={value}>{value}</option>
          ))}
        </datalist>
      </div>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['70760a02-cb29-44ee-ad67-a3ec02b1a845'],
    },
    docs: {
      description: {
        story: `Een Text Input met het \`list\` HTML-attribuut, voor een koppeling met een \`<datalist>\` HTML-element met alle officiële opties voor een tussenvoegsel in Nederland.

Handmatig testen: wanneer je begint met typen, bijvoorbeeld de letter "v", dan krijg je de keuze uit gerelateerde opties, zoals "van der".`,
      },
    },
    status: { type: [] },
  },
};

export const TextInputNoCssVariables: Story = {
  name: 'Text Input zonder CSS variables',
  globals: {
    lang: 'nl',
    dir: 'ltr',
    // Do not configure CSS variables by overriding the default theme class name with an empty string.
    storyRootClassname: '',
  },
  render: () => (
    <>
      <fieldset>
        <legend>Met value</legend>
        <div>
          <label htmlFor="5942bcec-a338-4a17-925f-decf558cc903">Text Input</label>
        </div>
        <div>
          <TextInput id="5942bcec-a338-4a17-925f-decf558cc903" defaultValue="Jan Jansen" />
        </div>
        <div>
          <label htmlFor="3a27fe22-e74d-4bb6-b7db-769aab958a5a">Standaard in de browser</label>
        </div>
        <div>
          <input id="3a27fe22-e74d-4bb6-b7db-769aab958a5a" defaultValue="Jan Jansen" />
        </div>
      </fieldset>
      <fieldset>
        <legend>Disabled</legend>
        <div>
          <label htmlFor="b32eb136-9043-4afc-b8c6-b463b5420c98">Text Input</label>
        </div>
        <div>
          <TextInput id="b32eb136-9043-4afc-b8c6-b463b5420c98" autoComplete="name" defaultValue="Jan Jansen" disabled />
        </div>
        <div>
          <label htmlFor="dd41d0f6-5c76-4d02-b182-7ac2575af6e3">Standaard in de browser</label>
        </div>
        <div>
          <input id="dd41d0f6-5c76-4d02-b182-7ac2575af6e3" autoComplete="name" defaultValue="Jan Jansen" disabled />
        </div>
      </fieldset>
      <fieldset>
        <legend>Placeholder</legend>
        <div>
          <label htmlFor="66201341-f18a-4846-ad82-0ac60f451ebc">Text Input</label>
        </div>
        <div>
          <TextInput id="66201341-f18a-4846-ad82-0ac60f451ebc" placeholder="Placeholder" />
        </div>
        <div>
          <label htmlFor="273b5ffa-4532-4113-be33-43493db1ae72">Standaard in de browser</label>
        </div>
        <div>
          <input id="273b5ffa-4532-4113-be33-43493db1ae72" placeholder="Placeholder" />
        </div>
      </fieldset>

      <fieldset>
        <legend>Disabled met placeholder</legend>
        <div>
          <label htmlFor="7046b26a-6acc-417c-b08c-61bfb2699141">Text Input</label>
        </div>
        <div>
          <TextInput id="7046b26a-6acc-417c-b08c-61bfb2699141" placeholder="Placeholder" disabled />
        </div>
        <div>
          <label htmlFor="eb5f7068-047c-4971-9aa1-89a4cda74248">Standaard in de browser</label>
        </div>
        <div>
          <input id="eb5f7068-047c-4971-9aa1-89a4cda74248" placeholder="Placeholder" disabled />
        </div>{' '}
      </fieldset>

      <fieldset>
        <legend>date</legend>
        <div>
          <label htmlFor="fb7c9093-81c1-4972-8a7a-0faceb9cf73b">
            Text Input
            <code>[type="date" i]</code>
          </label>
        </div>
        <div>
          <TextInput id="fb7c9093-81c1-4972-8a7a-0faceb9cf73b" type="date" />
        </div>
        <div>
          <label htmlFor="f2d1e8e5-8df1-476a-895e-8bc837c9ead7">
            <code>[type="date" i]</code>
          </label>
        </div>
        <div>
          <TextInput id="f2d1e8e5-8df1-476a-895e-8bc837c9ead7" type="date" />
        </div>
        <div>
          <label htmlFor="02a03f07-c40b-42cd-9119-7552164a0a27">
            Standaard in de browser
            <code>[type="date" i]</code>
          </label>
        </div>
        <div>
          <input id="02a03f07-c40b-42cd-9119-7552164a0a27" type="date" />
        </div>
      </fieldset>
      <fieldset>
        <legend>Month</legend>
        <div>
          <label htmlFor="8e3d90f0-4d94-4314-9164-193b7214cdaa">
            Text Input
            <code>[type="month" i]</code>
          </label>
        </div>
        <div>
          <TextInput id="8e3d90f0-4d94-4314-9164-193b7214cdaa" type="month" />
        </div>
        <div>
          <label htmlFor="fc8ed0e4-7aac-4207-a247-435a36b909e3">
            Standaard in de browser
            <code>[type="month" i]</code>
          </label>
        </div>
        <div>
          <input id="fc8ed0e4-7aac-4207-a247-435a36b909e3" type="month" />
        </div>
      </fieldset>

      <fieldset>
        <legend>Week</legend>
        <div>
          <label htmlFor="33f6d4c2-79c6-4b0f-8098-7662d0b17cbe">
            Text Input
            <code>[type="week" i]</code>
          </label>
        </div>
        <div>
          <TextInput id="33f6d4c2-79c6-4b0f-8098-7662d0b17cbe" type="week" />
        </div>
        <div>
          <label htmlFor="acc69ecb-013b-4f85-be36-27457649c4ee">
            Standaard in de browser
            <code>[type="week" i]</code>
          </label>
        </div>
        <div>
          <input id="acc69ecb-013b-4f85-be36-27457649c4ee" type="week" />
        </div>
      </fieldset>
      <fieldset>
        <legend>Time seconden en milliseconden</legend>
        <div>
          <label htmlFor="72935fe0-57f2-4ad3-bde0-eec97d2c902d">
            Text Input
            <code>[type="time" i]</code>
          </label>
        </div>
        <div>
          <TextInput id="72935fe0-57f2-4ad3-bde0-eec97d2c902d" type="time" step="0.001" />
        </div>
        <div>
          <label htmlFor="72935fe0-57f2-4ad3-bde0-eec97d2c902d">
            Standaard in de browser
            <code>[type="time" i]</code>
          </label>
        </div>
        <div>
          <input id="72935fe0-57f2-4ad3-bde0-eec97d2c902d" type="time" step="0.001" />
        </div>
      </fieldset>
      <fieldset>
        <legend>Datetime-local met seconden en milliseconden</legend>
        <div>
          <label htmlFor="d459270e-9ce5-4c21-ad72-55bfdea63107">
            Text Input
            <code>[type="datetime-local" i]</code>
          </label>
        </div>
        <div>
          <TextInput id="d459270e-9ce5-4c21-ad72-55bfdea63107" type="datetime-local" step="0.001" />
        </div>
        <div>
          <label htmlFor="275bd3a4-c45f-46d3-8c07-83337b82fdaf">
            Standaard in de browser
            <code>[type="datetime-local" i]</code>
          </label>
        </div>
        <div>
          <input id="275bd3a4-c45f-46d3-8c07-83337b82fdaf" type="datetime-local" step="0.001" />
        </div>
      </fieldset>
      <fieldset>
        <legend>Readonly</legend>
        <div>
          <label htmlFor="cd981ca9-a33b-4665-b3af-3704513bb3eb">Text Input</label>
        </div>
        <div>
          <TextInput id="cd981ca9-a33b-4665-b3af-3704513bb3eb" readOnly defaultValue="Jan Jansen" />
        </div>
        <div>
          <label htmlFor="ca72c081-7add-4681-9b9c-88d2fc49ad4c">Standaard in de browser</label>
        </div>
        <div>
          <input id="ca72c081-7add-4681-9b9c-88d2fc49ad4c" readOnly defaultValue="Jan Jansen" />
        </div>
      </fieldset>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: [
        'c94c4733-5390-4412-8e68-64d4500f0a07',
        '499b34bb-359f-41f9-906e-325ec4661dbf',
        '010391a6-90e2-4ebb-90a8-3f6b2ac1c599',
        'd0f97da6-9c70-45fb-b825-b71d651942da',
        '1bcd2cb3-be9d-45e6-95da-a44a86dc2aa2',
      ],
    },
    docs: {
      description: {
        story: `Een Text Input met het \`hidden\` HTML-attribuut. De Text Input moet niet zichtbaar zijn.

Handmatige controle: bekijk het voorbeeld in forced colors mode.`,
      },
    },
    status: { type: [] },
  },
};

export const TextInputEscape: Story = {
  name: 'Text Input in dialog',
  render: () => {
    const dialogRef = useRef<HTMLDialogElement>(null);
    return (
      <div>
        <p>
          <Button type="button" popoverTarget="f6cc2e5c-355f-43ac-b485-11749490504d">
            Inloggen
          </Button>
        </p>
        <dialog id="f6cc2e5c-355f-43ac-b485-11749490504d" popover="" ref={dialogRef}>
          <form
            onSubmit={(evt) => {
              evt.preventDefault();
              dialogRef.current?.hidePopover();
            }}
            method="post"
          >
            <div>
              <label htmlFor="7142092d-6dcb-484e-9bed-fd4ce92a0a02">Eenmalige code</label>
            </div>
            <div>
              <TextInput id="7142092d-6dcb-484e-9bed-fd4ce92a0a02" autoComplete="one-time-code" required />
            </div>
            <Button type="submit">OK</Button>
          </form>
        </dialog>
      </div>
    );
  },
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['8ea417a2-5cce-4864-9a50-f07de9864718', '48d95573-5942-4a62-96bc-207105a40e13'],
    },
    docs: {
      description: {
        story: `In dit voorbeeld kun je een Dialog openen, en terwijl de Text Input focus heeft de Dialog sluiten met \`Escape\`.

Wanneer je in JavaScript een keyboard event handler maakt, gebruik \`evt.preventDefault()\` en \`evt.stopPropagation()\` alleen voor in situaties waar de Text Input een eigen handeling doet. Bijvoorbeeld: wanneer de Text Input focus heeft, dan kun je met \`Escape\` een combobox sluiten. Wanneer de combobox open is, dan sluit \`Escape\` de combobox, en dan gebruik je \`preventDefault()\` en \`stopPropgation()\`. Wanneer de combobox al dicht is, dan gebruik je géén \`preventDefault()\` of \`stopPropagation()\`, zodat het mogelijk blijft om met \`Escape\` bijvoorbeeld een Dialog te sluiten.`,
      },
    },
    status: { type: [] },
  },
};

export const TextInputAutocompleteCreditcard: Story = {
  name: 'Text Input met autocomplete voor creditcard',
  render: () => (
    <>
      <fieldset>
        <legend>Creditcard</legend>
        <div>
          <label htmlFor="23d46b03-2005-42ef-b7fa-13387d8e033a">Kaartnummer</label>
        </div>
        <div>
          <TextInput id="23d46b03-2005-42ef-b7fa-13387d8e033a" autoComplete="cc-number" />
        </div>
        <div>
          <label htmlFor="97416568-2640-4df8-8df7-ea92e00dc39e">Naam</label>
        </div>
        <div>
          <TextInput id="97416568-2640-4df8-8df7-ea92e00dc39e" autoComplete="cc-name" />
        </div>
        <div>
          <label htmlFor="fbb65e73-2dd5-468d-9f45-449725f0d14e">Security Code</label>
        </div>
        <div>
          <TextInput id="fbb65e73-2dd5-468d-9f45-449725f0d14e" autoComplete="cc-csc" />
        </div>
        <div>
          <label htmlFor="51840508-e880-4f24-b935-5e74f5457bd7">Verloopdatum, maand</label>
        </div>
        <div>
          <TextInput id="51840508-e880-4f24-b935-5e74f5457bd7" autoComplete="cc-exp-month" />
        </div>
        <div>
          <label htmlFor="91e7575c-331e-4fba-9239-6aec7d4e7cb1">Verloopdatum, jaar</label>
        </div>
        <div>
          <TextInput id="91e7575c-331e-4fba-9239-6aec7d4e7cb1" autoComplete="cc-exp-year" />
        </div>
        <div>
          <label htmlFor="4dc00d24-2440-431b-9e76-ab0ea720e16e">Type</label>
        </div>
        <div>
          <TextInput id="4dc00d24-2440-431b-9e76-ab0ea720e16e" autoComplete="cc-type" />
        </div>
      </fieldset>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: [
        'b41aafb0-9214-4046-949b-0dd3f89140ad',
        '45c02429-96fc-4e7e-8de0-acf4c054aaca',
        '40b6e7fb-5197-40f5-8e30-aaa9d49437f3',
        'e9e28158-ad8b-480f-b19b-9cf869172bcd',
        'c4cd381e-83e9-4411-ab3c-a48017bab70c',
        '471eaff6-9d11-41d7-8fcf-e1974ddc2483',
        '4222773c-05bc-450f-b44a-4ebf8e949b2a',
      ],
    },
    docs: {
      description: {
        story: 'TODO. Behalve `cc-type` werkt het goed in Safari en 1Password',
      },
    },
    status: { type: [] },
  },
};

export const TextInputAutocompleteTelTokens: Story = {
  name: 'Text Input met autocomplete voor telefoonnummer-onderdelen',
  render: () => (
    <>
      <fieldset>
        <legend>Telefoonnummer</legend>
        <div>
          <label htmlFor="e0284f1a-a662-41db-a599-82c31cdea57b">Landcode</label>
        </div>
        <div>
          <TextInput id="e0284f1a-a662-41db-a599-82c31cdea57b" autoComplete="tel-country-code" />
        </div>
        <div>
          <label htmlFor="ed71177d-4838-49f3-bf38-fc655540da37">Landelijke code</label>
        </div>
        <div>
          <TextInput id="ed71177d-4838-49f3-bf38-fc655540da37" autoComplete="tel-national" />
        </div>
        <div>
          <label htmlFor="47213a95-61bf-47f9-95a4-5c03521d9898">Gebieds-code</label>
        </div>
        <div>
          <TextInput id="47213a95-61bf-47f9-95a4-5c03521d9898" autoComplete="tel-area-code" />
        </div>
        <div>
          <label htmlFor="c6be0d96-ff5e-4fc6-b8c1-5f7bc1c00d73">Lokaal nummer</label>
        </div>
        <div>
          <TextInput id="c6be0d96-ff5e-4fc6-b8c1-5f7bc1c00d73" autoComplete="tel-local" />
        </div>
        <div>
          <label htmlFor="fc06817f-1b4e-4196-8336-6c381876c070">Uitgang</label>
        </div>
        <div>
          <TextInput id="fc06817f-1b4e-4196-8336-6c381876c070" autoComplete="tel-extension" />
        </div>
      </fieldset>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: [
        'b41aafb0-9214-4046-949b-0dd3f89140ad',
        '134cec10-2bae-40ad-895b-b2634efc3f86',
        '705dafba-430f-4332-8632-8cbe264eedc5',
        '7ee230ef-af55-4054-b38b-743e50416e7b',
        '16e3e7e7-b1b9-4d6d-8a9b-490f5c085c51',
        '9b8a6766-1715-4203-b47b-5f59b03bcb4c',
      ],
    },
    docs: {
      description: {
        story: `In dit voorbeeld kan een telefoonnummer automatisch ingevuld worden, in browsers die dit ondersteunen, op apparaten waar deze informatie beschikbaar is.

Het telefoonnummer moet ingevoerd worden in 5 losse onderdelen.`,
      },
    },
    status: { type: [] },
  },
};

export const TextInputAutocompleteName: Story = {
  name: 'Text Input met autocomplete voor naam-onderdelen',
  render: () => (
    <>
      <div>
        <label htmlFor="e9778490-5b24-42cd-be77-eff2eb796a83">Titel (voor de naam)</label>
      </div>
      <div>
        <TextInput id="e9778490-5b24-42cd-be77-eff2eb796a83" autoComplete="honorific-prefix" />
      </div>
      <div>
        <label htmlFor="c2c78cfb-e435-467a-8962-fcf359896ac4">Voornaam</label>
      </div>
      <div>
        <TextInput id="c2c78cfb-e435-467a-8962-fcf359896ac4" autoComplete="given-name" />
      </div>
      <div>
        <label htmlFor="b4a29086-b15c-423e-a68d-715b4c49649e">Extra namen</label>
      </div>
      <div>
        <TextInput id="b4a29086-b15c-423e-a68d-715b4c49649e" autoComplete="additional-name" />
      </div>
      <div>
        <label htmlFor="8c90a8a9-c4de-4eae-a024-48113d9d4b50">Achternaam</label>
      </div>
      <div>
        <TextInput id="8c90a8a9-c4de-4eae-a024-48113d9d4b50" autoComplete="family-name" />
      </div>
      <div>
        <label htmlFor="84dc4daa-2fe1-4fd0-bab3-6cb83967d76d">Titel (achter naam)</label>
      </div>
      <div>
        <TextInput id="84dc4daa-2fe1-4fd0-bab3-6cb83967d76d" autoComplete="honorific-suffix" />
      </div>
      <div>
        <label htmlFor="4de5db6c-df87-4850-b105-fa17c55afe8d">Roepnaam</label>
      </div>
      <div>
        <TextInput id="4de5db6c-df87-4850-b105-fa17c55afe8d" autoComplete="nickname" />
      </div>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: [
        'dbe0fe5f-043c-46ab-9ddb-d489ddc0de16',
        '7041043b-e4fb-4516-9b1d-53f718fa3298',
        '05d5c773-d0f6-41ff-9f66-f9aa36ce2f55',
        'b3802c14-ab7a-4581-8417-7d50b044f28f',
        '7a46e155-feec-4618-886b-8f4b2e4ad4b8',
        '01e497fb-3b0e-4670-8731-9f0c9fef5a68',
      ],
    },
    docs: {
      description: {
        story: `In dit voorbeeld kan een naam automatisch ingevuld worden, in browsers die dit ondersteunen, op apparaten waar deze informatie beschikbaar is.`,
      },
    },
    status: { type: [] },
  },
};

export const TextInputOrganisationRole: Story = {
  name: 'Text Input met autocomplete voor rol in een organisatie',
  render: () => (
    <>
      <div>
        <label htmlFor="bb554029-2f1c-4625-bdf9-3d9dfa9afdf1">Organisatie</label>
      </div>
      <div>
        <TextInput id="bb554029-2f1c-4625-bdf9-3d9dfa9afdf1" autoComplete="organization" />
      </div>
      <div>
        <label htmlFor="57d762f9-1c73-4c50-b56b-889a10de5d6d">Functie</label>
      </div>
      <div>
        <TextInput id="57d762f9-1c73-4c50-b56b-889a10de5d6d" autoComplete="organization-title" />
      </div>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['9997cf89-bc2e-42c9-b310-dd9daff39f45', 'd294af25-ef0c-4359-b49e-d007d6613da6'],
    },
    docs: {
      description: {
        story: `In dit voorbeeld kan een naam automatisch ingevuld worden, in browsers die dit ondersteunen, op apparaten waar deze informatie beschikbaar is.`,
      },
    },
    status: { type: [] },
  },
};

export const TextInputInternationalAddress: Story = {
  name: 'Text Input met autocomplete voor een adres',
  render: () => (
    <>
      <div>
        <label htmlFor="00acd24a-9da2-4dc8-bdc8-db87c525f4c1">Adresregel 1</label>
      </div>
      <div>
        <TextInput id="00acd24a-9da2-4dc8-bdc8-db87c525f4c1" autoComplete="address-line1" />
      </div>
      <div>
        <label htmlFor="e568fefc-f8bc-44df-b284-2acdacc0dd88">Adresregel 2</label>
      </div>
      <div>
        <TextInput id="e568fefc-f8bc-44df-b284-2acdacc0dd88" autoComplete="address-line2" />
      </div>
      <div>
        <label htmlFor="30ffa7b3-2766-47cc-831d-d172e45dca7e">Adresregel 3</label>
      </div>
      <div>
        <TextInput id="30ffa7b3-2766-47cc-831d-d172e45dca7e" autoComplete="address-line3" />
      </div>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: [
        'c1ca600f-0890-4812-aa67-f8104aa9dc96',
        '41b99b53-6029-402f-a3da-59afa742e506',
        '6f943c32-ebd4-42c7-98f1-0930371fd352',
      ],
    },
    docs: {
      description: {
        story: `In dit voorbeeld kan een adres automatisch ingevuld worden, in browsers die dit ondersteunen, op apparaten waar deze informatie beschikbaar is.`,
      },
    },
    status: { type: [] },
  },
};

export const TextInputAddressLevels: Story = {
  name: 'Text Input met autocomplete voor een internationaal adres',
  render: () => (
    <>
      <div>
        <label htmlFor="5bc15743-fb3d-47aa-a322-05497072c505">Land</label>
      </div>
      <div>
        <TextInput id="5bc15743-fb3d-47aa-a322-05497072c505" autoComplete="country-name" />
      </div>
      <div>
        <label htmlFor="47d054f1-2fd9-4675-9246-9bcffb530278">Locatie, niveau 1</label>
      </div>
      <div>
        <p>Bijvoorbeeld: provincie, staat of kanton.</p>
      </div>
      <div>
        <TextInput id="47d054f1-2fd9-4675-9246-9bcffb530278" autoComplete="address-level1" />
      </div>
      <div>
        <label htmlFor="8384b184-5334-48b3-a2d8-580db10cfa97">Locatie, niveau 2</label>
      </div>
      <div>
        <p>Bijvoorbeeld: stad of dorp.</p>
      </div>
      <div>
        <TextInput id="8384b184-5334-48b3-a2d8-580db10cfa97" autoComplete="address-level2" />
      </div>
      <div>
        <label htmlFor="7134e522-fb3e-4050-9e1b-03055a327ec2">Locatie, niveau 3</label>
      </div>
      <div>
        <p>Bijvoorbeeld: gebied binnen een stad of dorp. Optioneel.</p>
      </div>
      <div>
        <TextInput id="7134e522-fb3e-4050-9e1b-03055a327ec2" autoComplete="address-level3" />
      </div>
      <div>
        <label htmlFor="41431c8d-d55b-43c3-a1ec-b260d2ecadc3">Locatie, niveau 1</label>
      </div>
      <div>
        <p>Bijvoorbeeld: nog nauwkeuriger aangegeven gebied. Optioneel.</p>
      </div>
      <div>
        <TextInput id="41431c8d-d55b-43c3-a1ec-b260d2ecadc3" autoComplete="address-level4" />
      </div>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: [
        '657ee5a1-717d-4ad5-a5df-09ab950c8a0e',
        'e4ca052e-4a28-4f34-8b8d-4366103fa887',
        'cafbf0ff-8350-47b4-8e91-6591fd9d9bda',
        '460a932b-0a70-4358-8c7b-33252ccbbf9d',
        'cfac626c-7dfe-4e47-b0ea-bf7791795219',
        '3993b924-1656-4ceb-943a-e4e5fbd126b5',
      ],
    },
    docs: {
      description: {
        story: `In dit voorbeeld kan een adres automatisch ingevuld worden, in browsers die dit ondersteunen, op apparaten waar deze informatie beschikbaar is.`,
      },
    },
    status: { type: [] },
  },
};

export const TextInputAutocompleteVarious: Story = {
  name: 'Text Input met overige autocomplete opties',
  render: () => (
    <>
      <div>
        <label htmlFor="73e5fdb5-7ff7-4b9c-af96-d30f2235bdce">Kaartnummer</label>
      </div>
      <div>
        <TextInput id="73e5fdb5-7ff7-4b9c-af96-d30f2235bdce" autoComplete="cc-number" />
      </div>
      <div>
        <label htmlFor="73e5fdb5-7ff7-4b9c-af96-d30f2235bdce">Naam</label>
      </div>
      <div>
        <TextInput id="73e5fdb5-7ff7-4b9c-af96-d30f2235bdce" autoComplete="cc-name" />
      </div>
      <div>
        <label htmlFor="79379ef0-2106-48cd-bc5c-e60425ab4748">Security Code</label>
      </div>
      <div>
        <TextInput id="79379ef0-2106-48cd-bc5c-e60425ab4748" autoComplete="cc-csc" />
      </div>
      <div>
        <label htmlFor="41464e4a-c102-4e5c-ae4f-e9d07ffeb663">Verloopdatum, maand</label>
      </div>
      <div>
        <TextInput id="41464e4a-c102-4e5c-ae4f-e9d07ffeb663" autoComplete="cc-exp-month" />
      </div>
      <div>
        <label htmlFor="1f3ceb9a-0ec4-466a-a318-7973030817a6">Verloopdatum, jaar</label>
      </div>
      <div>
        <TextInput id="1f3ceb9a-0ec4-466a-a318-7973030817a6" autoComplete="cc-exp-year" />
      </div>
      <div>
        <label htmlFor="4dc00d24-2440-431b-9e76-ab0ea720e16e">Type</label>
      </div>
      <div>
        <TextInput id="4dc00d24-2440-431b-9e76-ab0ea720e16e" autoComplete="cc-type" />
      </div>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: [
        //
      ],
    },
    docs: {
      description: {
        story: 'TODO. Overige autocomplete opties',
      },
    },
    status: { type: [] },
  },
};

export const TextInputAutocompleteTokens: Story = {
  name: 'Text Input met autocomplete meerdere tokens',
  render: () => (
    <>
      <fieldset>
        <legend>Privé</legend>
        <div>
          <label htmlFor="5da334ac-dbd1-4c6f-9fdf-3a3a69130fd3">Telefoonnummer</label>
        </div>
        <div>
          <TextInput id="5da334ac-dbd1-4c6f-9fdf-3a3a69130fd3" autoComplete="home tel" type="tel" />
        </div>
      </fieldset>
      <fieldset>
        <legend>Werk</legend>
        <div>
          <label htmlFor="15f21105-2cee-4f2d-b2c2-64e911a14c7a">Telefoonnummer</label>
        </div>
        <div>
          <TextInput id="15f21105-2cee-4f2d-b2c2-64e911a14c7a" autoComplete="work tel" type="tel" />
        </div>
      </fieldset>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['e69e07fd-b3a4-4c8f-8aac-b5da11dbd878', 'b41aafb0-9214-4046-949b-0dd3f89140ad'],
    },
    docs: {
      description: {
        story: 'TODO. Browser support lijkt nog niet voldoende te zijn.',
      },
    },
    status: { type: [] },
  },
};

export const TextInputAutocompleteSectionTokens: Story = {
  name: 'Text Input met autocomplete section-tokens',
  render: () => (
    <>
      <fieldset>
        <legend>Partner 1</legend>
        <div>
          <label htmlFor="04bdcc33-8cc1-4988-8ba4-98ec6b6f46be">Naam</label>
        </div>
        <div>
          <TextInput id="04bdcc33-8cc1-4988-8ba4-98ec6b6f46be" autoComplete="section-partner1 name" />
        </div>
        <div>
          <label htmlFor="039590cc-4df7-44e9-a18b-62fcec78faa6">Telefoonnummer</label>
        </div>
        <div>
          <TextInput id="039590cc-4df7-44e9-a18b-62fcec78faa6" autoComplete="section-partner1 tel" type="tel" />
        </div>
      </fieldset>
      <fieldset>
        <legend>Partner 2</legend>
        <div>
          <label htmlFor="69982277-3843-481c-aa99-2bd2fad05990">Naam</label>
        </div>
        <div>
          <TextInput id="69982277-3843-481c-aa99-2bd2fad05990" autoComplete="section-partner2 name" />
        </div>
        <div>
          <label htmlFor="5c67c1df-4b72-445d-a103-4f9dcd454f77">Telefoonnummer</label>
        </div>
        <div>
          <TextInput id="5c67c1df-4b72-445d-a103-4f9dcd454f77" autoComplete="section-partner2 tel" type="tel" />
        </div>
      </fieldset>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['e69e07fd-b3a4-4c8f-8aac-b5da11dbd878', 'b41aafb0-9214-4046-949b-0dd3f89140ad'],
    },
    docs: {
      description: {
        story: `In dit voorbeeld kan een naam en telefoonnummer automatisch ingevuld worden, in browsers die dit ondersteunen, op apparaten waar deze informatie beschikbaar is.

Wanneer de gebruiker van het formulier 1 van de partners is, dan is het gebruik van \`autocomplete\` verplicht voor [WCAG-succescriterium 1.3.5 Identificeer het doel van de input](https://nldesignsystem.nl/wcag/1.3.5/).

Voor persoonsgegevens van andere personen kan \`autocomplete\` alsnog de gebruiksvriendelijkheid verbeteren, omdat sommige browers informatie kunnen invullen uit een adresboek.`,
      },
    },
    status: { type: [] },
  },
};

export const TextInputAutocompleteBirthday: Story = {
  name: 'Text Input met autocomplete voor geboortedatum',
  render: () => (
    <>
      <div>
        <label htmlFor="9d5ac1b8-af66-4f0a-8f94-79ac5531db9b">Geboortedatum</label>
      </div>
      <div>
        <TextInput id="9d5ac1b8-af66-4f0a-8f94-79ac5531db9b" autoComplete="bday" />
      </div>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['79803870-ad2f-427a-b7d4-fa4647244c42'],
    },
    docs: {
      description: {
        story: `In dit voorbeeld kan een geboortedatum automatisch ingevuld worden, in browsers die dit ondersteunen, op apparaten waar deze informatie beschikbaar is.

Dit patroon wordt afgeraden, omdat het gebruiksvriendlijker is om een geboortedatum in te vullen met een [Input Group](https://nldesignsystem.nl/input-group/) component.`,
      },
    },
    status: { type: [] },
  },
};

export const TextInputAutocompleteBirthdayParts: Story = {
  name: 'Text Input met autocomplete voor Input Group geboortedatum',
  render: () => (
    <>
      <fieldset>
        <legend>Geboortedatum</legend>
        <div>
          <label htmlFor="afa179fa-fb3f-4398-bc56-25d48383ea01">Dag</label>
        </div>
        <div>
          <TextInput id="afa179fa-fb3f-4398-bc56-25d48383ea01" autoComplete="bday-day" />
        </div>
        <div>
          <label htmlFor="9e1d28a5-d3da-4088-8c6b-0d13748d698c">Maand</label>
        </div>
        <div>
          <TextInput id="9e1d28a5-d3da-4088-8c6b-0d13748d698c" autoComplete="bday-month" />
        </div>
        <div>
          <label htmlFor="7e6fccaa-90ab-4107-a81e-f8426f63bca6">Jaar</label>
        </div>
        <div>
          <TextInput id="7e6fccaa-90ab-4107-a81e-f8426f63bca6" autoComplete="bday-year" />
        </div>
      </fieldset>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: [
        'b41aafb0-9214-4046-949b-0dd3f89140ad',
        'c3c6e9f8-27b9-44f3-8357-f6e365bf48f1',
        '05134120-e217-4367-a6d8-efbd6ddd6c07',
        '60783b0b-cd9b-4151-9ca3-8f53dfafd924',
      ],
    },
    docs: {
      description: {
        story: `In dit voorbeeld kan een geboortedatum automatisch ingevuld worden, in browsers die dit ondersteunen, op apparaten waar deze informatie beschikbaar is.`,
      },
    },
    status: { type: [] },
  },
};

export const TextInputFocusKeyCombo: Story = {
  name: 'Text Input met krijgt focus met sneltoets',
  render: () => {
    const id = 'af38e700-e233-4a0e-a83b-195a7e78eabe';
    const handleKeyDown: KeyboardEventHandler<HTMLElement> = (evt) => {
      if (!(evt.metaKey && evt.key === 's')) {
        return;
      }

      evt.preventDefault();
      evt.target.ownerDocument?.querySelector(`#${id}`)?.focus();
    };
    return (
      <div tabIndex={0} role="region" aria-label="Voorbeeld-applicatie met zoekfunctie" onKeyDown={handleKeyDown}>
        <div>
          <label htmlFor={id}>Zoeken</label>
        </div>
        <div id="906c8558-0cd3-4327-90b1-51b672b6c51a">
          <p>
            Gebruik <kbd>⌘S</kbd> om te zoeken
          </p>
        </div>
        <div>
          <TextInput id={id} type="search" aria-describedby="906c8558-0cd3-4327-90b1-51b672b6c51a" />
        </div>
      </div>
    );
  },
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['e1a883ea-f6eb-415a-a557-a0ed294e39f5'],
    },
    docs: {
      description: {
        story: `In dit voorbeeld kun je gemakkelijk de focus naar de Text Input verplaatsen met de sneltoets \`⌘S\` (Command+S). De focus verplaatst alleen bij het gebruiken van een toetsencombinatie.

De sneltoets werkt alleen wanneer het voorbeeld zelf focus heeft. Je kunt op meerdere manieren dit voorbeeld focus geven:

- Klik binnen het voorbeeld, maar buiten de Text Input.
- Verplaats meet het toetsenbord focus naar de region waarin het voorbeeld staat, die komt in focusvolgorde vóór de Text Input.

Wanneer je in JavaScript een keyboard event handler maakt, gebruik \`evt.key\` altijd in combinatie met \`evt.metaKey\`, \`evt.ctrlKey\`, \`evt.altKey\` of \`evt.shiftKey\`.

Sneltoetsen met één teken zijn niet toegestaan volgens [WCAG-succescriterium 2.1.4 Enkel teken sneltoetsen](https://nldesignsystem.nl/wcag/2.1.4/).`,
      },
    },
    status: { type: [] },
  },
};

export const TextInputMaxLength: Story = {
  name: 'Text Input met maxlength="2"',
  render: () => (
    <>
      <form method="post">
        <div>
          <label htmlFor="8a52aed7-33cf-4e43-a8fd-8ae3f19ebb4b">Maximaal 2 tekens</label>
        </div>
        <div>
          <TextInput id="8a52aed7-33cf-4e43-a8fd-8ae3f19ebb4b" maxLength={2} defaultValue="👍" />
        </div>
        <div>
          <button type="submit">Verzenden</button>
        </div>
      </form>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['202f8503-d327-41cc-a567-f32a500db88d'],
    },
    docs: {
      description: {
        story: `Een Text Input met het \`maxlength="2"\` HTML-attribuut.

Het gebruik van dit attribuut wordt afgeraden. Wanneer je de limiet bereikt, dan verdwijnt de tekst die wordt ingetypt. Voor screenreader-gebruikers is het erg onduidelijk dat dit gebeurt.

Wanneer \`maxlength\` wordt gebruikt in combinatie met \`autocomplete\`, dan is het mogelijk dat de gebruiker niet gebruik kan maken van de mogelijkheid om bijvoorbeeld een lang adres automatisch in te vullen.

Soms werkt de berekening van \`maxlength\` op een onverwachte manier. Emoji's tellen bijvoorbeeld als 2 tekens, waardoor in dit voorbeeld de limiet van 2 al bereikt is met 1 emoji. De oorzaak is "Unicode surrogate pairs". Lees meer over dit fenomeen: [JavaScript has a Unicode problem — Mathias Bynens](https://mathiasbynens.be/notes/javascript-unicode).

Wanneer je te lange gegevens plakt in een veld, dan verwdijnt ook automatisch een gedeelte van de tekst. Soms herkent de gebruiker niet dat er tekst is verdwenen.

Geef gebruikers liever de mogelijk om een langere tekst in te voeren. Wanneer de tekst te lang is, dan kan de gebruiker zelf beslissen welk gedeelte van de tekst verwijderd wordt.

Gebruik liever alternatieven voor de validatie:

- validatie van de lengte door een server, na het verzenden van het formulier
- validatie van de lengte met JavaScript, bij het verzenden van het formulier
- toon een foutmelding in een Form Field Error Message`,
      },
    },
    status: { type: [] },
  },
};

export const TextInputMinLength: Story = {
  name: 'Text Input met minlength="10"',
  render: () => (
    <>
      <form method="post">
        <div>
          <label htmlFor="324f7168-646c-4d14-86bf-b27806a96157">Minimaal 10 tekens</label>
        </div>
        <div>
          <TextInput id="324f7168-646c-4d14-86bf-b27806a96157" required minLength={2} />
        </div>
        <div>
          <button type="submit">Verzenden</button>
        </div>
      </form>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['f6f59c2b-7b46-4bcd-a0be-15c0ede23548'],
    },
    docs: {
      description: {
        story: `Een Text Input met het \`minlength="2"\` HTML-attribuut. Alleen wanneer \`minlength\` gebruikt wordt in combinatie met \`required\` wordt een leeg veld als fout beoordeeld.

Gebruik liever alternatieven voor de validatie:

- validatie van de lengte door een server, na het verzenden van het formulier
- validatie van de lengte met JavaScript, bij het verzenden van het formulier
- toon een foutmelding in een Form Field Error Message`,
      },
    },
    status: { type: [] },
  },
};

export const TextInputAriaLabel: Story = {
  name: 'Text Input met aria-label',
  render: () => (
    <>
      <div>
        <TextInput aria-label="Zoekterm" placeholder="Zoeken" />
      </div>
      <div>
        <button type="submit">Zoek</button>
      </div>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['1523fee9-c78a-42af-84bb-251857507e55'],
    },
    docs: {
      description: {
        story: `Een Text Input met het \`aria-label\` HTML-attribuut.

Het gebruik van \`aria-label\` wordt afgeraden, omdat het regelmatig de oorzaak is dat de Text Input niet voldoet aan [WCAG-succescriterium 2.5.3 Label in Naam](https://nldesignsystem.nl/wcag/2.5.3/). Soms begint code met een toegankelijk \`aria-label\`, maar dan wordt het zichtbare label aangepast zonder de wijziging ook te doen in \`aria-label\`.

Gebruik liever een zichtbaar label, dat gekoppeld is met een \`label\` HTML-element of met \`aria-labelledby\`.`,
      },
    },
    status: { type: [] },
  },
};

export const TextInputInputGroupAriaLabelledby: Story = {
  name: 'Text Input met aria-labelledby',
  render: () => (
    <>
      <div>
        <h2 id="433cee44-3951-436f-88ef-61f289f1e003">Geboortedatum</h2>
        <div>
          <label id="104d8426-65fa-4b39-955d-f17b10aefc2b" htmlFor="ff1d99d9-16cf-45a1-a387-25b50c569142">
            Dag
          </label>
        </div>
        <div>
          <TextInput
            id="ff1d99d9-16cf-45a1-a387-25b50c569142"
            autoComplete="bday-day"
            aria-labelledby="433cee44-3951-436f-88ef-61f289f1e003 104d8426-65fa-4b39-955d-f17b10aefc2b"
          />
        </div>
        <div>
          <label id="c5490259-9524-4c40-8299-643859b48def" htmlFor="2f9f1bc2-7d76-4f32-a412-e861d9b9bd4b">
            Maand
          </label>
        </div>
        <div>
          <TextInput
            id="2f9f1bc2-7d76-4f32-a412-e861d9b9bd4b"
            autoComplete="bday-month"
            aria-labelledby="433cee44-3951-436f-88ef-61f289f1e003 c5490259-9524-4c40-8299-643859b48def"
          />
        </div>
        <div>
          <label id="5c615301-cdc9-465b-9367-b23e905bc8fc" htmlFor="08bc6e81-d292-4310-bb02-b8510ac8b04c">
            Jaar
          </label>
        </div>
        <div>
          <TextInput
            id="08bc6e81-d292-4310-bb02-b8510ac8b04c"
            autoComplete="bday-year"
            aria-labelledby="433cee44-3951-436f-88ef-61f289f1e003 5c615301-cdc9-465b-9367-b23e905bc8fc"
          />
        </div>
      </div>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: [
        '41d44f43-5965-4413-803a-f70274a68653',
        'c3c6e9f8-27b9-44f3-8357-f6e365bf48f1',
        '05134120-e217-4367-a6d8-efbd6ddd6c07',
        '60783b0b-cd9b-4151-9ca3-8f53dfafd924',
      ],
    },
    docs: {
      description: {
        story: `In dit voorbeeld zijn alle velden gekoppeld aan het label direct boven de Text Input, maar ook aan het kopje "Geboortedatum". Beide labels zijn gekoppeld met het HTML-attribuut \`aria-labelledby\`.`,
      },
    },
    status: { type: [] },
  },
};

export const TextInputDir: Story = {
  name: 'Text Input met een "dir" HTML-attribuut',
  render: () => (
    <>
      <div>
        <label htmlFor="bc18b465-1e81-4d9e-9ea5-31853d2b5f74">Naam van het URL-segment</label>
      </div>
      <div id="77fd781a-3be7-49ed-a8a5-d18ab3a11fe6">
        Een URL segment is bijvoorbeeld: "contact" in "https://example.com/contact/".
      </div>
      <div>
        <TextInput
          id="bc18b465-1e81-4d9e-9ea5-31853d2b5f74"
          inputMode="url"
          dir="ltr"
          defaultValue="اتصل بنا"
          className="nl-text-input--example-code"
          aria-describedby="77fd781a-3be7-49ed-a8a5-d18ab3a11fe6"
        />
      </div>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: [
        'd6347521-8bc4-4f55-becb-df100828ce63',
        'd418448e-2656-4fc5-bbe0-37a079a61192',
        'e7c1c1b8-f6b2-41bb-83ce-998a54d78963',
      ],
    },
    docs: {
      description: {
        story: `Een Text Input met het \`dir\` HTML-attribuut. In sommige situaties is het de tekst-richting te gebruiken die past bij de soort informatie. Bij URLs is de schrijfrichting bijvoorbeeld altijd left-to-right, dus \`dir="ltr"\`.`,
      },
    },
    status: { type: [] },
  },
};

export const TextInputAutofocus: Story = {
  name: 'Text Input met een "autofocus" HTML-attribuut',
  render: () => (
    <form>
      <div>
        <label htmlFor="b197ffd9-0b05-4754-a5d0-95695d1e6f7b">Eenmalige code</label>
      </div>
      <div>
        <TextInput id="b197ffd9-0b05-4754-a5d0-95695d1e6f7b" type="text" autoComplete="one-time-code" autoFocus />
      </div>
      <div>
        <button type="submit">Inloggen</button>
      </div>
    </form>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: ['a842c358-51c5-4666-aded-150e5b3e4e5d'],
    },
    docs: {
      description: {
        story: `Een Text Input met het \`autofocus\` HTML-attribuut.

Gebruik dit HTML-attribuut alleen in situaties waar het gebruiken van andere functionaliteit op de pagina niet waarschijnlijk is.

Wanneer \`autofocus\` wordt gebruikt in andere situaties, dan kan het zijn dat de pagina niet voldoet aan [WCAG-succescriterium 2.4.3 Focus volgorde](https://nldesignsystem.nl/wcag/2.4.3/).`,
      },
    },
    status: { type: [] },
  },
};

export const TextInputTransition: Story = {
  name: 'Text Input met een custom CSS "transition"',
  render: () => (
    <>
      <div>
        <label htmlFor="b96ef9cd-7d23-4abe-9129-44442552a1e3">Onderwerp</label>
      </div>
      <div>
        <TextInput id="b96ef9cd-7d23-4abe-9129-44442552a1e3" className="nl-text-input--example-transition" />
      </div>
    </>
  ),
  parameters: {
    acceptanceCriteriaResult: {
      pass: [],
    },
    docs: {
      description: {
        story: `Een Text Input met een CSS transition, gemaakt met een custom class name.

Niet-essentiële animaties kunnen het best alleen gebruikt worden in de volgende media query: \`@media (prefers-reduced-motion: no-preference)\`.

Wanneer er in dit voorbeeld geen animatie zichtbaar is bij hover en focus, controleer dan of je besturinggsysteem is ingesteld op "Reduce motion".`,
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
