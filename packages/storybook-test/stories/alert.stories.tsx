import { merge } from 'lodash-es';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconAlertCircle, IconCircleCheck, IconInfoCircle, IconAlertTriangle } from '@tabler/icons-react';
import type { CSSProperties, PropsWithChildren, ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import packageJSON from '../../components-react/alert-react/package.json';
import { Alert as AlertComponent } from '../../components-react/alert-react/src/alert';
import { Code } from '../../components-react/code-react/src/code';
import { Icon } from '../../components-react/icon-react/src/icon';
import { Heading } from '../../components-react/heading-react/src/heading';
import { Paragraph } from '../../components-react/paragraph-react/src/paragraph';
import acceptanceCriteria from '../../docs/alert-docs/docs/acceptance-criteria.md?raw';
import componentMarkdown from '../../docs/alert-docs/docs/component.md?raw';
import reactMeta from '../../docs/alert-docs/stories/alert.react.meta';
import tokens from '../../tokens/alert-tokens/tokens.json';
import '../../components-css/alert-css/src/alert.scss';
import '../../components-css/alert-css/src/test.scss';
import '../../components-css/code-css/src/code.scss';
import '../../components-css/icon-css/src/icon.scss';
import '../../components-css/button-css/src/button.scss';
import '../../components-css/paragraph-css/src/paragraph.scss';
import { ExampleBodyTextDecorator } from '@nl-design-system-candidate/storybook-shared/src/ExampleBodyTextDecorator';
import { CustomDocsStory } from '@nl-design-system-candidate/storybook-shared/src/custom-docs';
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
import { Button } from '../../components-react/button-react/src/button';

type ElementName = 'div' | 'p' | 'span';

/**
 * Bouwt de HTML van de Alert na met andere HTML-elementen, om te testen dat de CSS
 * niet afhankelijk is van het HTML-element `div`.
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

const purposeIcons = {
  error: errorIcon,
  info: (
    <Icon>
      <IconInfoCircle />
    </Icon>
  ),
  success: (
    <Icon>
      <IconCircleCheck />
    </Icon>
  ),
  warning: (
    <Icon>
      <IconAlertTriangle />
    </Icon>
  ),
};

const LONG_TEXT =
  'Uw aanvraag voor een parkeervergunning kon niet worden verwerkt, omdat er op dit moment een storing is in ons systeem. Uw gegevens zijn niet verloren gegaan. Probeer het over een uur opnieuw. Lukt het dan nog steeds niet? Neem dan contact op met de gemeente via telefoonnummer 14 020.';

const meta = {
  ...merge({
    ...reactMeta,

    args: {
      children: 'Uw aanvraag is ontvangen.',
      purpose: 'info',
    },
    component: AlertComponent,
    decorators: [ExampleBodyTextDecorator],
    globals: {
      dir: 'ltr',
      lang: 'nl',
    },
    parameters: {
      // TODO: When component is implemented, enable Chromatic
      chromatic: { disableSnapshot: true },
      acceptanceCriteria,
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
          url: 'https://nldesignsystem.nl/alert',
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
          WCAG22_135_IDENTIFY_INPUT_PURPOSE,
          WCAG22_145_IMAGES_OF_TEXT,
          WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
          WCAG22_214_CHARACTER_KEY_SHORTCUTS,
          WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
          WCAG22_241_BYPASS_BLOCKS,
          WCAG22_242_PAGE_TITLED,
          WCAG22_245_MULTIPLE_WAYS,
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
        notTested: [
          WCAG22_111_NON_TEXT_CONTENT,
          WCAG22_131_INFO_AND_RELATIONSHIPS,
          WCAG22_132_MEANINGFUL_SEQUENCE,
          WCAG22_133_SENSORY_CHARACTERISTICS,
          WCAG22_134_ORIENTATION,
          WCAG22_141_USE_OF_COLOR,
          WCAG22_142_AUDIO_CONTROL,
          WCAG22_143_CONTRAST_MINIMUM,
          WCAG22_144_RESIZE_TEXT,
          WCAG22_246_HEADINGS_AND_LABELS,
          WCAG22_1410_REFLOW,
          WCAG22_1411_NON_TEXT_CONTRAST,
          WCAG22_1412_TEXT_SPACING,
          WCAG22_211_KEYBOARD,
          WCAG22_212_NO_KEYBOARD_TRAP,
          WCAG22_221_TIMING_ADJUSTABLE,
          WCAG22_222_PAUSE_STOP_HIDE,
          WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
          WCAG22_243_FOCUS_ORDER,
          WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
          WCAG22_312_LANGUAGE_OF_PARTS,
          WCAG22_413_STATUS_MESSAGES,
        ],
      },
      tokens,
    },
  }),
  title: 'Componenten/Alert',
} satisfies Meta<typeof AlertComponent>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Alert: Story = {
  name: 'Alert',
  args: {},
  parameters: {
    docs: {
      description: {
        story: 'Alert',
      },
    },
    testResult: {
      date: '2026-12-04',
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
  },
};

export const AlertShort: Story = {
  name: 'Alert met een korte tekst',
  args: {
    children: 'Uw aanvraag is ontvangen.',
    purpose: 'success',
  },
  parameters: {
    docs: {
      description: {
        story: 'Een Alert met alleen een korte tekst in de body, zonder heading, icoon of footer.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
        WCAG22_133_SENSORY_CHARACTERISTICS,
        WCAG22_134_ORIENTATION,
        WCAG22_142_AUDIO_CONTROL,
        WCAG22_143_CONTRAST_MINIMUM,
        WCAG22_144_RESIZE_TEXT,
        WCAG22_1410_REFLOW,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
  },
};

export const AlertLongBodyText: Story = {
  name: 'Alert met een lange tekst in de body',
  args: {
    children: LONG_TEXT,
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story: 'De tekst in de body loopt over meerdere regels en blijft leesbaar.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
  },
};

export const AlertLongHeadingText: Story = {
  name: 'Alert met een lange tekst in de heading die over meerdere regels valt',
  args: {
    children: 'Probeer het over een uur opnieuw.',
    heading:
      'Uw aanvraag voor een parkeervergunning kon niet worden verwerkt omdat er op dit moment een storing is in ons systeem',
    headingLevel: 2,
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story: 'De tekst in de heading loopt over meerdere regels en blijft leesbaar.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [WCAG22_111_NON_TEXT_CONTENT, WCAG22_244_LINK_PURPOSE_IN_CONTEXT, WCAG22_312_LANGUAGE_OF_PARTS],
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
  },
};

export const AlertMultiple: Story = {
  name: "Alert met meerdere alinea's",
  args: {
    children: (
      <>
        <p>Uw aanvraag voor een parkeervergunning kon niet worden verwerkt.</p>
        <p>Er is op dit moment een storing in ons systeem. Uw gegevens zijn niet verloren gegaan.</p>
        <p>Probeer het over een uur opnieuw.</p>
      </>
    ),
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story: "De body van de Alert bestaat uit meerdere alinea's. De alinea's zijn visueel van elkaar gescheiden.",
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
  },
};

export const AlertWithParagraphComponent: Story = {
  name: 'Alert met een NL Paragraph-component',
  args: {
    children: <Paragraph>Uw aanvraag is ontvangen. U krijgt binnen 5 werkdagen een reactie.</Paragraph>,
    purpose: 'success',
  },
  parameters: {
    docs: {
      description: {
        story:
          'De body bestaat uit één NL Paragraph-component. De kleur en typografie van de tekst komen overeen met het design van de Alert.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
  },
};

export const AlertWithHeadingComponent: Story = {
  name: 'Alert met NL Heading-component',
  args: {
    children:
      'Uw aanvraag voor een parkeervergunning kon niet worden verwerkt omdat er op dit moment een storing is in ons systeem.',
    header: <Heading level={2}>Probeer het over een uur opnieuw.</Heading>,
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story:
          'De heading bestaat uit een NL Heading-component meegegeven aan de component, in plaats van de heading die word weergegeven bij het gebruik van de `header`.',
      },
    },
    testResult: {
      date: '2026-12-22',
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
    status: { type: [] },
  },
};

export const AlertWithTwoParagraphComponent: Story = {
  name: 'Alert met twee NL Paragraph-componenten',
  args: {
    children: (
      <>
        <Paragraph>Uw aanvraag is ontvangen.</Paragraph>
        <Paragraph>U krijgt binnen 5 werkdagen een reactie.</Paragraph>
      </>
    ),
    purpose: 'success',
  },
  parameters: {
    docs: {
      description: {
        story:
          'De body bestaat uit twee NL Paragraph-componenten met duidelijke ruimte ertussen. De kleur en typografie van de tekst komen overeen met het design van de Alert.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
    // TODO: Remove when story is no longer (TODO) because NL Component support is implemented
    chromatic: { disableSnapshot: true },
  },
};

export const AlertList: Story = {
  name: 'Alert met een lijst',
  args: {
    children: (
      <>
        <p>Het ingevulde wachtwoord voldoet niet aan de eisen. Een wachtwoord moet voldoen aan de volgende eisen:</p>
        <ul>
          <li>Minimaal 8 karakters.</li>
          <li>Minimaal 1 hoofdletter.</li>
          <li>Minimaal 1 nummer.</li>
        </ul>
      </>
    ),
    purpose: 'warning',
  },
  parameters: {
    docs: {
      description: {
        story: 'Een lijst als onderdeel van een Alert. Let op: ieder item sluit af met een punt.',
      },
    },
    status: { type: [] },
  },
};

export const AlertLangLTR: Story = {
  name: 'Alert in het Engels',
  globals: { dir: 'ltr', lang: 'en' },
  args: {
    children: 'Your application has been received.',
    lang: 'en',
    purpose: 'success',
  },
  parameters: {
    docs: {
      description: {
        story:
          'De Alert staat in het Engels, terwijl de rest van de pagina in het Nederlands is. De afwijkende taal is aangegeven met het HTML-attribuut `lang`, zodat een screenreader de tekst correct uitspreekt.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
      ],
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
  },
};

export const AlertLangRTL: Story = {
  name: 'Alert in het Arabisch',
  globals: { dir: 'ltr', lang: 'ar' },
  args: {
    children: 'تم استلام طلبك.',
    dir: 'rtl',
    icon: purposeIcons.success,
    lang: 'ar',
    purpose: 'success',
  },
  parameters: {
    docs: {
      description: {
        story:
          'De Alert is in het Arabisch, een taal die van rechts naar links wordt geschreven. De taal is aangegeven met het HTML-attribuut `lang` en de richting met het HTML-attribuut `dir`. Het icoon staat aan de rechterkant, aan het begin van de regel.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [WCAG22_132_MEANINGFUL_SEQUENCE, WCAG22_244_LINK_PURPOSE_IN_CONTEXT, WCAG22_246_HEADINGS_AND_LABELS],
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_131_INFO_AND_RELATIONSHIPS,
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
  },
};

export const AlertVerticalText: Story = {
  name: 'Alert in het Japans',
  globals: { dir: 'ltr', lang: 'ja', writingMode: 'vertical-rl' },
  args: {
    children: 'お申し込みを受け付けました。',
    lang: 'ja',
    purpose: 'success',
  },
  parameters: {
    docs: {
      description: {
        story:
          'De hele pagina staat in verticale tekstrichting, aangezet via de CSS-eigenschap `writingMode`. De Alert past zich aan de verticale richting aan. De taal is aangegeven met het HTML-attribuut `lang`.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
      ],
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
  },
};

export const AlertVerticalTextWithIcon: Story = {
  name: 'Alert in het Japans met een icoon',
  globals: { dir: 'ltr', lang: 'ja', writingMode: 'vertical-rl' },
  args: {
    children: 'お申し込みを受け付けました。',
    icon: purposeIcons.success,
    lang: 'ja',
    purpose: 'success',
  },
  parameters: {
    docs: {
      description: {
        story:
          'De hele pagina staat in verticale tekstrichting. Het icoon blijft correct gepositioneerd naast de tekst wanneer de Alert verticaal wordt weergegeven.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [WCAG22_132_MEANINGFUL_SEQUENCE, WCAG22_244_LINK_PURPOSE_IN_CONTEXT, WCAG22_246_HEADINGS_AND_LABELS],
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_131_INFO_AND_RELATIONSHIPS,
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
  },
};

export const AlertLargeText: Story = {
  name: 'Alert met 200% pagina-zoom',
  globals: { zoom: 2 },
  args: {
    children: LONG_TEXT,
    heading: 'Er is een storing',
    headingLevel: 2,
    icon: errorIcon,
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story:
          'De pagina is gezoomd naar 200% via de browser (paginazoom). De Alert blijft goed leesbaar en de tekst loopt niet buiten de ruimte van het element.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [WCAG22_244_LINK_PURPOSE_IN_CONTEXT, WCAG22_312_LANGUAGE_OF_PARTS],
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
  },
};

export const AlertTextZoom: Story = {
  name: 'Alert met 200% tekstgrootte',
  globals: { fontSize: '32px' },
  args: {
    children: LONG_TEXT,
    heading: 'Er is een storing',
    headingLevel: 2,
    icon: errorIcon,
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story:
          'De standaard tekstgrootte van de pagina is vergroot van 16px naar 32px, zoals bij een gebruikersvoorkeur voor grotere tekst ([WCAG-criterium 1.4.4 Herschalen van tekst](https://nldesignsystem.nl/wcag/1.4.4/)). De Alert blijft goed leesbaar en de tekst loopt niet buiten de ruimte van het element.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [WCAG22_244_LINK_PURPOSE_IN_CONTEXT, WCAG22_312_LANGUAGE_OF_PARTS],
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
  },
};

export const AlertWordBreak: Story = {
  name: 'Alert met woorden die niet op 1 regel passen',
  args: {
    children:
      'De onvolledigheidscontrolemechanismevalidatieprocedure heeft geconstateerd dat uw aanvraag niet is verwerkt. Dit resulteert in een gegevensverwerkingsfoutmelding binnen ons geïntegreerde automatiseringsplatform voor klantgegevensbeheer.',
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story:
          'De Alert bevat buitengewoon lange woorden. Woorden worden afgebroken aan het einde van de regel en vervolgd op de volgende regel. Tekst valt niet buiten beeld.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
  },
};

export const AlertSmallViewport: Story = {
  name: 'Alert in een kleine viewport',
  globals: { viewport: { value: 'wcag400' } },
  args: {
    children: LONG_TEXT,
    footer: <a href="https://example.com/contact">Neem contact op</a>,
    heading: 'Er is een storing',
    headingLevel: 2,
    icon: errorIcon,
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story:
          'De Alert is in een kleine viewport te zien zonder dat er tekst buiten het beeld valt. De kleine viewport is vergelijkbaar met 400% zoom. Er valt geen tekst buiten beeld aan de rechterkant, en aan de onderkant is scrollen mogelijk.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [WCAG22_312_LANGUAGE_OF_PARTS],
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
  },
};

export const AlertLargeViewport: Story = {
  name: 'Alert in een grote viewport',
  globals: { viewport: { value: 'wcag100' } },
  args: {
    children: LONG_TEXT,
    footer: <a href="https://example.com/contact">Neem contact op</a>,
    heading: 'Er is een storing',
    headingLevel: 2,
    icon: errorIcon,
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story: 'De Alert is te zien in een viewport van 1280 bij 1024 pixels.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [WCAG22_312_LANGUAGE_OF_PARTS],
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
  },
};

export const AlertLargeViewportWith400Zoom: Story = {
  name: 'Alert in een viewport 1280 bij 1024 met 400% zoom',
  globals: { viewport: { value: 'wcag100' }, zoom: 4 },
  args: {
    children: LONG_TEXT,
    footer: <a href="https://example.com/contact">Neem contact op</a>,
    heading: 'Er is een storing',
    headingLevel: 2,
    icon: errorIcon,
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story:
          'De Alert is te zien in een viewport van 1280 bij 1024 pixels met 400% zoom. Er valt geen tekst buiten beeld aan de rechterkant, en aan de onderkant is scrollen mogelijk.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [WCAG22_312_LANGUAGE_OF_PARTS],
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
  },
};

export const AlertForcedColorsMode: Story = {
  name: 'Alert in Forced Colors mode',
  globals: { forcedColors: 'active' },
  args: {
    children: 'Probeer het over een uur opnieuw.',
    heading: 'Er is een storing',
    headingLevel: 2,
    icon: errorIcon,
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story:
          'De Alert blijft goed leesbaar in de modus voor hoge contrastkleurinstellingen. De rand en de tekst gebruiken systeemkleuren. Dit is een gesimuleerde weergave binnen Storybook (via de toolbar-knop "Forced Colors"), controleer voor definitieve verificatie ook de echte Forced Colors mode via de browser DevTools of het besturingssysteem.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [WCAG22_244_LINK_PURPOSE_IN_CONTEXT, WCAG22_312_LANGUAGE_OF_PARTS],
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
  },
};

export const AlertWithCode: Story = {
  name: 'Alert met een code fragment',
  args: {
    children: (
      <Paragraph>
        Er ging iets mis:{' '}
        <Code lang="en" dir="ltr">
          SyntaxError: JSON.parse: unexpected end of data at line 1 column 1 of the JSON data
        </Code>
      </Paragraph>
    ),
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story:
          'De body bevat Code binnen een Paragraph. De tekst wordt verspreid over meerdere regels en de regelafstand is voldoende.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [WCAG22_132_MEANINGFUL_SEQUENCE, WCAG22_244_LINK_PURPOSE_IN_CONTEXT, WCAG22_246_HEADINGS_AND_LABELS],
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_131_INFO_AND_RELATIONSHIPS,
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
  },
};

export const AlertWithIcon: Story = {
  name: 'Alert met een icoon',
  args: {
    children: 'Probeer het over een uur opnieuw.',
    icon: errorIcon,
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story:
          'De Alert heeft een icoon voor de tekst. Het icoon is decoratief: de tekst brengt de volledige boodschap over.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_131_INFO_AND_RELATIONSHIPS,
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
  },
};

export const AlertWithHeader: Story = {
  name: 'Alert met header',
  args: {
    children: 'Probeer het over een uur opnieuw.',
    heading: 'Er is een storing',
    headingLevel: 2,
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story: 'De header is optioneel. Deze Alert heeft eigen inhoud in de header.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [WCAG22_111_NON_TEXT_CONTENT, WCAG22_244_LINK_PURPOSE_IN_CONTEXT, WCAG22_312_LANGUAGE_OF_PARTS],
      pass: [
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_413_STATUS_MESSAGES,
      ],
      fail: [WCAG22_131_INFO_AND_RELATIONSHIPS],
    },
  },
};

export const AlertWithHeaderChildren: Story = {
  name: 'Alert met een eigen heading in de header',
  args: {
    children: 'Probeer het over een uur opnieuw.',
    header: <h2 className="nl-alert__heading">Er is een storing</h2>,
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Je kunt kiezen tussen eigen inhoud in `header`, of `heading` met `headingLevel`. Deze Alert heeft een eigen HTML-element `h2` met de class `nl-alert__heading` in de header.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [WCAG22_111_NON_TEXT_CONTENT, WCAG22_244_LINK_PURPOSE_IN_CONTEXT, WCAG22_312_LANGUAGE_OF_PARTS],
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
  },
};

export const AlertWithHeadingTextAndLevel: Story = {
  name: 'Alert met heading en headingLevel',
  args: {
    children: 'Probeer het over een uur opnieuw.',
    heading: 'Er is een storing',
    headingLevel: 2,
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Je kunt kiezen tussen eigen inhoud in `header`, of `heading` met `headingLevel`. Deze Alert gebruikt `heading` met `headingLevel={2}`, waardoor de Heading component een HTML-element `h2` maakt.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [WCAG22_111_NON_TEXT_CONTENT, WCAG22_244_LINK_PURPOSE_IN_CONTEXT, WCAG22_312_LANGUAGE_OF_PARTS],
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
  },
};

export const AlertWithFooter: Story = {
  name: 'Alert met footer',
  args: {
    children: 'Uw sessie verloopt over 2 minuten.',
    footer: <a href="https://example.com/verlengen">Sessie verlengen</a>,
    heading: 'Uw sessie verloopt bijna',
    headingLevel: 2,
    purpose: 'warning',
  },
  parameters: {
    docs: {
      description: {
        story: 'De footer is optioneel. Deze Alert heeft een link in de footer.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [WCAG22_111_NON_TEXT_CONTENT, WCAG22_312_LANGUAGE_OF_PARTS],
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
  },
};

export const AlertWithActionGroupOneButton: Story = {
  name: '(TODO) Alert met Action Group-component en Button-component in footer',
  args: {
    children: 'Uw sessie verloopt over 2 minuten.',
    footer: (
      <div className="nl-action-group">
        <Button>Sessie verlengen</Button>
      </div>
    ),
    heading: 'Uw sessie verloopt bijna',
    headingLevel: 2,
    purpose: 'warning',
  },
  parameters: {
    docs: {
      description: {
        story:
          'De footer is optioneel. Deze Alert heeft een Action Group-component met een Button-component in de footer.',
      },
    },
    testResult: {
      date: '2026-12-22',
      notTested: [WCAG22_111_NON_TEXT_CONTENT, WCAG22_244_LINK_PURPOSE_IN_CONTEXT, WCAG22_312_LANGUAGE_OF_PARTS],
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
    status: { type: [] },
  },
};

export const AlertWithActionGroupTwoButtons: Story = {
  name: '(TODO) Alert met Action Group-component en twee Button-componenten in footer',
  args: {
    children: 'Uw sessie verloopt over 2 minuten.',
    footer: (
      <div className="nl-action-group">
        <Button>Sessie verlengen</Button>
        <Button>Sessie afsluiten</Button>
      </div>
    ),
    heading: 'Uw sessie verloopt bijna',
    headingLevel: 2,
    purpose: 'warning',
  },
  parameters: {
    docs: {
      description: {
        story:
          'De footer is optioneel. Deze Alert heeft een Action Group-component met twee Button-componenten in de footer.',
      },
    },
    testResult: {
      date: '2026-12-022',
      notTested: [WCAG22_111_NON_TEXT_CONTENT, WCAG22_244_LINK_PURPOSE_IN_CONTEXT, WCAG22_312_LANGUAGE_OF_PARTS],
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
    status: { type: [] },
  },
};

export const AlertPurposeInfo: Story = {
  name: 'Alert met purpose info',
  args: {
    children: 'Op 1 januari verandert het tarief voor afvalstoffenheffing.',
    heading: 'Nieuw tarief',
    headingLevel: 2,
    icon: purposeIcons.info,
    purpose: 'info',
  },
  parameters: {
    docs: {
      description: {
        story: 'Een Alert met `purpose="info"`. De Alert krijgt de class `nl-alert--info` en `role="status"`.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [WCAG22_244_LINK_PURPOSE_IN_CONTEXT, WCAG22_312_LANGUAGE_OF_PARTS],
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
  },
};

export const AlertPurposeError: Story = {
  name: 'Alert met purpose error',
  args: {
    children: 'Probeer het over een uur opnieuw.',
    heading: 'Er is een storing',
    headingLevel: 2,
    icon: purposeIcons.error,
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story: 'Een Alert met `purpose="error"`. De Alert krijgt de class `nl-alert--error` en `role="alert"`.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [WCAG22_244_LINK_PURPOSE_IN_CONTEXT, WCAG22_312_LANGUAGE_OF_PARTS],
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
  },
};

export const AlertPurposeSuccess: Story = {
  name: 'Alert met purpose success',
  args: {
    children: 'U krijgt binnen 5 werkdagen een reactie.',
    heading: 'Uw aanvraag is ontvangen',
    headingLevel: 2,
    icon: purposeIcons.success,
    purpose: 'success',
  },
  parameters: {
    docs: {
      description: {
        story: 'Een Alert met `purpose="success"`. De Alert krijgt de class `nl-alert--success` en `role="status"`.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [WCAG22_132_MEANINGFUL_SEQUENCE, WCAG22_244_LINK_PURPOSE_IN_CONTEXT, WCAG22_312_LANGUAGE_OF_PARTS],
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
  },
};

export const AlertPurposeWarning: Story = {
  name: 'Alert met purpose warning',
  args: {
    children: 'Uw sessie verloopt over 2 minuten.',
    heading: 'Uw sessie verloopt bijna',
    headingLevel: 2,
    icon: purposeIcons.warning,
    purpose: 'warning',
  },
  parameters: {
    docs: {
      description: {
        story: 'Een Alert met `purpose="warning"`. De Alert krijgt de class `nl-alert--warning` en `role="alert"`.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [WCAG22_244_LINK_PURPOSE_IN_CONTEXT, WCAG22_312_LANGUAGE_OF_PARTS],
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
  },
};

export const AlertRoleStatus: Story = {
  name: 'Alert met role status',
  args: {
    children: 'Uw wijzigingen zijn opgeslagen.',
    contentRole: 'status',
    purpose: 'success',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Een Alert met `role="status"` op `nl-alert__message`. Een screenreader leest de inhoud voor op een rustig moment, zonder de gebruiker te onderbreken.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
  },
};

export const AlertRoleAlert: Story = {
  name: 'Alert met role alert',
  args: {
    children: 'Uw wijzigingen zijn niet opgeslagen. Probeer het opnieuw.',
    contentRole: 'alert',
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Een Alert met `role="alert"` op `nl-alert__message`. Een screenreader onderbreekt de gebruiker en leest de inhoud direct voor.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      pass: [
        WCAG22_131_INFO_AND_RELATIONSHIPS,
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
  },
};

export const AlertAriaHiddenTrue: Story = {
  name: 'Alert met een icoon met aria-hidden="true"',
  args: {
    children: 'Uw wijzigingen zijn niet opgeslagen. Probeer het opnieuw.',
    heading: 'Er is een fout opgetreden',
    headingLevel: 2,
    icon: (
      <Icon aria-hidden={true}>
        <IconAlertCircle />
      </Icon>
    ),
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Het icoon is verborgen voor hulptechnologie met `aria-hidden="true"`. De heading en de `role="alert"` geven al aan dat het om een foutmelding gaat, dus het icoon voegt voor screenreadergebruikers geen informatie toe.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [WCAG22_244_LINK_PURPOSE_IN_CONTEXT, WCAG22_312_LANGUAGE_OF_PARTS],
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
  },
};

// https://www.figma.com/design/fy08SZpZmqx6ljLwvA3Woe/NL-Design-System---Schetsboek?node-id=12284-28187&t=DLrVgWn11TNXXj4d-4
export const AlertAltTextIcon: Story = {
  name: 'Alert met een icoon met toegankelijke tekst',
  args: {
    children: 'Uw wijzigingen zijn niet opgeslagen. Probeer het opnieuw.',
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
          'Het icoon heeft een toegankelijke naam met `role="img"` en `aria-label="Fout"`. Een screenreader leest "Fout" voor het bericht. Het icoon staat buiten `nl-alert__message`, dus de naam wordt niet voorgelezen als onderdeel van de live region.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_131_INFO_AND_RELATIONSHIPS,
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
  },
};

const elementDescription = (part: string, element: ElementName) =>
  `De kleur en typografie van de component komen overeen met het design van de Alert. ${part} is opgebouwd uit het HTML-element \`${element}\`. De kleur, typografie en de witruimte boven en onder de Alert is niet anders dan wanneer het HTML-element \`div\` wordt gebruikt.`;

export const AlertParagraphElementWrapper: Story = {
  name: 'Alert waarvan de component bestaat uit het HTML-element p',
  render: () => (
    <AlternativeHTMLAlert Component="p" IconComponent="span" ContentComponent="span" icon={errorIcon}>
      Uw wijzigingen zijn niet opgeslagen. Probeer het opnieuw.
    </AlternativeHTMLAlert>
  ),
  parameters: {
    docs: {
      description: {
        story: `${elementDescription('De Alert', 'p')} De onderdelen binnen de Alert zijn HTML-elementen \`span\`.`,
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_131_INFO_AND_RELATIONSHIPS,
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
  },
};

export const AlertParagraphElementIcon: Story = {
  name: 'Alert waarvan de Icon bestaat uit het HTML-element p',
  render: () => (
    <AlternativeHTMLAlert IconComponent="p" icon={errorIcon}>
      Uw wijzigingen zijn niet opgeslagen. Probeer het opnieuw.
    </AlternativeHTMLAlert>
  ),
  parameters: {
    docs: {
      description: {
        story: elementDescription('Het icoon', 'p'),
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_131_INFO_AND_RELATIONSHIPS,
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
  },
};

export const AlertParagraphElementContent: Story = {
  name: 'Alert waarvan de Content bestaat uit het HTML-element p',
  render: () => (
    <AlternativeHTMLAlert ContentComponent="p" icon={errorIcon}>
      Uw wijzigingen zijn niet opgeslagen. Probeer het opnieuw.
    </AlternativeHTMLAlert>
  ),
  parameters: {
    docs: {
      description: {
        story: elementDescription('De content', 'p'),
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_131_INFO_AND_RELATIONSHIPS,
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
  },
};

export const AlertSpanElementWrapper: Story = {
  name: 'Alert waarvan de component bestaat uit het HTML-element span',
  render: () => (
    <AlternativeHTMLAlert Component="span" IconComponent="span" ContentComponent="span" icon={errorIcon}>
      Uw wijzigingen zijn niet opgeslagen. Probeer het opnieuw.
    </AlternativeHTMLAlert>
  ),
  parameters: {
    docs: {
      description: {
        story: elementDescription('De Alert', 'span'),
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_131_INFO_AND_RELATIONSHIPS,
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
  },
};

export const AlertSpanElementIcon: Story = {
  name: 'Alert waarvan de Icon bestaat uit het HTML-element span',
  render: () => (
    <AlternativeHTMLAlert IconComponent="span" icon={errorIcon}>
      Uw wijzigingen zijn niet opgeslagen. Probeer het opnieuw.
    </AlternativeHTMLAlert>
  ),
  parameters: {
    docs: {
      description: {
        story: elementDescription('Het icoon', 'span'),
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_131_INFO_AND_RELATIONSHIPS,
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
  },
};

export const AlertSpanElementContent: Story = {
  name: 'Alert waarvan de Content bestaat uit het HTML-element span',
  render: () => (
    <AlternativeHTMLAlert ContentComponent="span" icon={errorIcon}>
      Uw wijzigingen zijn niet opgeslagen. Probeer het opnieuw.
    </AlternativeHTMLAlert>
  ),
  parameters: {
    docs: {
      description: {
        story: elementDescription('De content', 'span'),
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_131_INFO_AND_RELATIONSHIPS,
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
  },
};

// Als je tabindex gebruikt, geen role alert
export const AlertFocusable: Story = {
  name: 'Alert met tabindex="-1"',
  args: {
    children: 'Uw wijzigingen zijn niet opgeslagen. Probeer het opnieuw.',
    heading: 'Er is een fout opgetreden',
    headingLevel: 2,
    purpose: 'error',
    tabIndex: -1,
  },
  parameters: {
    docs: {
      description: {
        story:
          'De Alert heeft `tabindex="-1"`, zodat de Alert via code de focus kan krijgen. De Alert staat niet in de tabvolgorde. Omdat de focus naar de Alert gaat, krijgt `nl-alert__message` geen `role`: anders wordt de inhoud twee keer voorgelezen.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [WCAG22_244_LINK_PURPOSE_IN_CONTEXT, WCAG22_312_LANGUAGE_OF_PARTS],
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
  },
};

// Ik submit → ik krijg een foutmelding → ik heb geen role="alert" → en de focus gebeurt
export const AlertProgrammaticFocus: Story = {
  name: 'Alert krijgt programmatisch focus na verzenden',
  render: function Render(args) {
    // storybook-test has no `DOM` lib in its tsconfig, so `HTMLDivElement` is the empty stub from @types/react
    const alertRef = useRef<HTMLDivElement & { focus: () => void }>(null);
    const [submitCount, setSubmitCount] = useState(0);

    useEffect(() => {
      if (submitCount > 0) {
        alertRef.current?.focus();
      }
    }, [submitCount]);

    return (
      <>
        {submitCount > 0 && (
          <AlertComponent
            {...args}
            ref={alertRef}
            heading="Er is een fout opgetreden"
            headingLevel={2}
            purpose="error"
            tabIndex={-1}
          >
            Uw wijzigingen zijn niet opgeslagen. Probeer het opnieuw.
          </AlertComponent>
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
          'Na het klikken op "Opslaan" verschijnt de Alert en krijgt de Alert programmatisch de focus, met `tabindex="-1"`. Een screenreader leest de inhoud voor omdat de focus naar de Alert gaat. De Alert heeft daarom geen `role`, zodat de inhoud niet twee keer wordt voorgelezen.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [WCAG22_244_LINK_PURPOSE_IN_CONTEXT, WCAG22_312_LANGUAGE_OF_PARTS],
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
  },
};

export const AlertBorderStart: Story = {
  name: 'Alert met een dikke rand aan de inline start kant',
  args: {
    children: 'Op 1 januari verandert het tarief voor afvalstoffenheffing.',
    className: 'nl-alert--test-border-inline-start',
    icon: purposeIcons.info,
    purpose: 'info',
  },
  parameters: {
    docs: {
      description: {
        story:
          'De rand aan het begin van de regel is dikker dan de andere randen, met de design token `--nl-alert-border-inline-start-width`. De Storybook test class `nl-alert--test-border-inline-start` zet de design token.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_131_INFO_AND_RELATIONSHIPS,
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
  },
};

// https://nl-design-system.github.io/denhaag/?path=/story/components-alert--warning
export const AlertOneColor: Story = {
  name: 'Alert in één kleur',
  args: {
    children: 'Uw sessie verloopt over 2 minuten.',
    heading: 'Uw sessie verloopt bijna',
    headingLevel: 2,
    icon: purposeIcons.warning,
    purpose: 'warning',
    style: {
      '--nl-alert-content-background-color': 'var(--nl-alert-warning-background-color)',
      '--nl-alert-warning-border-color': 'var(--nl-alert-warning-background-color)',
    } as CSSProperties,
  },
  parameters: {
    docs: {
      description: {
        story:
          'De achtergrond en de rand van de Alert hebben dezelfde kleur. Dezelfde CSS als de standaard Alert, alleen met andere design tokens.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [WCAG22_244_LINK_PURPOSE_IN_CONTEXT, WCAG22_312_LANGUAGE_OF_PARTS],
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
  },
};

// https://designsystem.amsterdam/?path=/docs/components-feedback-alert--docs
export const AlertTwoColor: Story = {
  name: 'Alert in twee kleuren, met een icoon-kolom',
  args: {
    children: 'Uw wijzigingen zijn niet opgeslagen. Probeer het opnieuw.',
    className: 'nl-alert--test-icon-column nl-alert--test-icon-column-error',
    heading: 'Er is een fout opgetreden',
    headingLevel: 2,
    icon: purposeIcons.error,
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Het icoon heeft een eigen kolom in de kleur van de purpose, de content heeft een witte achtergrond. Dezelfde CSS als de standaard Alert, alleen met andere design tokens. De Storybook test classes `nl-alert--test-icon-column` en `nl-alert--test-icon-column-error` zetten de design tokens.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [WCAG22_244_LINK_PURPOSE_IN_CONTEXT, WCAG22_312_LANGUAGE_OF_PARTS],
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
  },
};

// https://nl-design-system.github.io/tilburg/?path=/docs/tilburg-alert--docs
export const AlertDifferentBorderColor: Story = {
  name: 'Alert met een andere kleur voor de rand',
  args: {
    children: 'Op 1 januari verandert het tarief voor afvalstoffenheffing.',
    icon: purposeIcons.info,
    purpose: 'info',
    style: {
      '--nl-alert-info-border-color': 'var(--basis-color-default-border-default)',
    } as CSSProperties,
  },
  parameters: {
    docs: {
      description: {
        story:
          'De rand heeft een andere kleur dan de kleur die bij de purpose hoort. Dezelfde CSS als de standaard Alert, alleen met andere design tokens.',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [
        WCAG22_132_MEANINGFUL_SEQUENCE,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
        WCAG22_131_INFO_AND_RELATIONSHIPS,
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
  },
};

// Optionele story, als dit uitzoekwerk is gelukt: https://github.com/nl-design-system/candidate/issues/1851
export const AlertIconSizeAlongHeading: Story = {
  name: 'Alert met een icoon naast de heading (TODO)',
  args: {
    children: 'Probeer het over een uur opnieuw.',
    heading: 'Er is een storing',
    headingLevel: 2,
    icon: errorIcon,
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Het icoon heeft dezelfde grootte als de tekst in de heading en staat op dezelfde regel. Zie [issue #1851](https://github.com/nl-design-system/candidate/issues/1851).',
      },
    },
    status: { type: [] },
    testResult: {
      date: '2026-12-04',
      notTested: [WCAG22_244_LINK_PURPOSE_IN_CONTEXT, WCAG22_312_LANGUAGE_OF_PARTS],
      pass: [
        WCAG22_111_NON_TEXT_CONTENT,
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
        WCAG22_221_TIMING_ADJUSTABLE,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_413_STATUS_MESSAGES,
      ],
    },
    // TODO: Remove when story is no longer (TODO) because issue #1851 is resolved
    chromatic: { disableSnapshot: true },
  },
};

// TODO: Alert die closeable is. Dit bestaat binnen de Community maar hebben we niet meegenomen in de Candidate component.
// Community implementatie, dus met CSS in de Storybook. Staat op de backlog.

// TODO: Alert met een maxWidth, om te laten zien dat je de component kan uitbreiden.
// Community implementatie, dus met CSS in de Storybook. Staat op de backlog.

// TODO: Title met toegankelijke tekst zoals in Figma
// https://www.figma.com/design/fy08SZpZmqx6ljLwvA3Woe/NL-Design-System---Schetsboek?node-id=12284-28187&t=DLrVgWn11TNXXj4d-4
