import { merge } from 'lodash-es';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconAlertCircle, IconCircleCheck, IconInfoCircle, IconAlertTriangle } from '@tabler/icons-react';
import type { CSSProperties, PropsWithChildren, ReactNode } from 'react';
import packageJSON from '../../components-react/note-react/package.json';
import { Note as NoteComponent } from '../../components-react/note-react/src/note';
import { Code } from '../../components-react/code-react/src/code';
import { Icon } from '../../components-react/icon-react/src/icon';
import { Heading } from '../../components-react/heading-react/src/heading';
import { Paragraph } from '../../components-react/paragraph-react/src/paragraph';
import acceptanceCriteria from '../../docs/note-docs/docs/acceptance-criteria.md?raw';
import componentMarkdown from '../../docs/note-docs/docs/component.md?raw';
import reactMeta from '../../docs/note-docs/stories/note.react.meta';
import tokens from '../../tokens/note-tokens/tokens.json';
import '../../components-css/note-css/src/note.scss';
import '../../components-css/note-css/src/test.scss';
import '@nl-design-system-candidate/storybook-shared/src/note-test.scss';
import '../../components-css/code-css/src/code.scss';
import '../../components-css/icon-css/src/icon.scss';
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

type ElementName = 'div' | 'p' | 'span';

/**
 * Bouwt de HTML van de Note na met andere HTML-elementen, om te testen dat de CSS
 * niet afhankelijk is van het HTML-element `div`.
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
  'De aanvraagperiode voor de subsidie voor zonnepanelen is gesloten, omdat het budget voor dit jaar op is. Heeft u al een aanvraag ingediend? Dan krijgt u uiterlijk op 1 december een brief met de beslissing. Vanaf 1 januari kunt u een nieuwe aanvraag indienen. Heeft u vragen? Neem dan contact op met de gemeente via telefoonnummer 14 020.';

const meta = {
  ...merge({
    ...reactMeta,

    args: {
      children: 'Het stadskantoor is op maandag gesloten.',
      purpose: 'info',
    },
    component: NoteComponent,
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
          url: 'https://nldesignsystem.nl/note',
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
          WCAG22_214_CHARACTER_KEY_SHORTCUTS,
          WCAG22_221_TIMING_ADJUSTABLE,
          WCAG22_241_BYPASS_BLOCKS,
          WCAG22_242_PAGE_TITLED,
          WCAG22_245_MULTIPLE_WAYS,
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
          WCAG22_132_MEANINGFUL_SEQUENCE,
          WCAG22_133_SENSORY_CHARACTERISTICS,
          WCAG22_134_ORIENTATION,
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
          WCAG22_222_PAUSE_STOP_HIDE,
          WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
          WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
          WCAG22_243_FOCUS_ORDER,
          WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
          WCAG22_246_HEADINGS_AND_LABELS,
          WCAG22_247_FOCUS_VISIBLE,
          WCAG22_252_POINTER_CANCELLATION,
          WCAG22_253_LABEL_IN_NAME,
          WCAG22_258_TARGET_SIZE_MINIMUM,
          WCAG22_312_LANGUAGE_OF_PARTS,
          WCAG22_321_ON_FOCUS,
          WCAG22_412_NAME_ROLE_VALUE,
        ],
      },
      tokens,
    },
  }),
  title: 'Componenten/Note',
} satisfies Meta<typeof NoteComponent>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Note: Story = {
  name: 'Note',
  args: {},
  parameters: {
    docs: {
      description: {
        story: 'Note',
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
    },
  },
};

export const NoteShort: Story = {
  name: 'Note met een korte tekst',
  args: {
    children: 'Het stadskantoor is op maandag gesloten.',
    purpose: 'info',
  },
  parameters: {
    docs: {
      description: {
        story: 'Een Note met alleen een korte tekst in de body, zonder heading of icoon.',
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
    },
    status: { type: [] },
  },
};

export const NoteLongBodyText: Story = {
  name: 'Note met een lange tekst in de body',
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
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
    },
    status: { type: [] },
  },
};

export const NoteLongHeadingText: Story = {
  name: 'Note met een lange tekst in de heading die over meerdere regels valt',
  args: {
    children: 'De aanvraagperiode voor deze subsidie is gesloten.',
    heading:
      'U kunt dit jaar geen subsidie voor zonnepanelen meer aanvragen omdat het budget dat de gemeente beschikbaar heeft gesteld al op is',
    headingLevel: 2,
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story: 'De tekst in de heading loopt over meerdere regels en blijft leesbaar.',
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_246_HEADINGS_AND_LABELS,
      ],
    },
    status: { type: [] },
  },
};

export const NoteMultiple: Story = {
  name: "Note met meerdere alinea's",
  args: {
    children: (
      <>
        <p>De aanvraagperiode voor deze subsidie is gesloten.</p>
        <p>Heeft u al een aanvraag ingediend? Dan krijgt u uiterlijk op 1 december een brief met de beslissing.</p>
        <p>Vanaf 1 januari kunt u een nieuwe aanvraag indienen.</p>
      </>
    ),
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story: "De body van de Note bestaat uit meerdere alinea's. De alinea's zijn visueel van elkaar gescheiden.",
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
    },
    status: { type: [] },
  },
};

export const NoteWithParagraphComponent: Story = {
  name: 'Note met een NL Paragraph-component',
  args: {
    children: <Paragraph>Uw parkeervergunning wordt automatisch verlengd. U hoeft niets te doen.</Paragraph>,
    purpose: 'success',
  },
  parameters: {
    docs: {
      description: {
        story:
          'De body bestaat uit één NL Paragraph-component. De kleur en typografie van de tekst komen overeen met het design van de Note.',
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
    },
    status: { type: [] },
  },
};

export const NoteWithHeadingComponent: Story = {
  name: 'Note met NL Heading-component',
  args: {
    children: 'De aanvraagperiode voor deze subsidie is gesloten.',
    header: <Heading level={2}>Aanvragen is niet meer mogelijk</Heading>,
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story:
          'De heading is een NL Heading-component die is meegegeven via `header`, in plaats van de heading die de Note zelf maakt met `heading` en `headingLevel`.',
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_246_HEADINGS_AND_LABELS,
      ],
    },
    status: { type: [] },
  },
};

export const NoteWithTwoParagraphComponent: Story = {
  name: 'Note met twee NL Paragraph-componenten',
  args: {
    children: (
      <>
        <Paragraph>Uw parkeervergunning wordt automatisch verlengd.</Paragraph>
        <Paragraph>U hoeft niets te doen.</Paragraph>
      </>
    ),
    purpose: 'success',
  },
  parameters: {
    docs: {
      description: {
        story:
          'De body bestaat uit twee NL Paragraph-componenten met duidelijke ruimte ertussen. De kleur en typografie van de tekst komen overeen met het design van de Note.',
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
    },
    status: { type: [] },
    // TODO: Remove when story is no longer (TODO) because NL Component support is implemented
    chromatic: { disableSnapshot: true },
  },
};

export const NoteList: Story = {
  name: 'Note met een lijst',
  args: {
    children: (
      <>
        <p>Neem het volgende mee naar uw afspraak:</p>
        <ul>
          <li>Uw huidige paspoort of identiteitskaart.</li>
          <li>Een recente pasfoto.</li>
          <li>Een betaalpas.</li>
        </ul>
      </>
    ),
    purpose: 'info',
  },
  parameters: {
    docs: {
      description: {
        story: 'Een lijst als onderdeel van een Note. Let op: ieder item sluit af met een punt.',
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
    },
    status: { type: [] },
  },
};

export const NoteLangLTR: Story = {
  name: 'Note in het Engels',
  globals: { dir: 'ltr', lang: 'en' },
  args: {
    children: 'The city office is closed on Mondays.',
    lang: 'en',
    purpose: 'info',
  },
  parameters: {
    docs: {
      description: {
        story:
          'De Note staat in het Engels, terwijl de rest van de pagina in het Nederlands is. De afwijkende taal is aangegeven met het HTML-attribuut `lang`, zodat een screenreader de tekst correct uitspreekt.',
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
    },
    status: { type: [] },
  },
};

export const NoteLangRTL: Story = {
  name: 'Note in het Arabisch',
  globals: { dir: 'ltr', lang: 'ar' },
  args: {
    children: 'مكتب البلدية مغلق يوم الاثنين.',
    dir: 'rtl',
    icon: purposeIcons.info,
    lang: 'ar',
    purpose: 'info',
  },
  parameters: {
    docs: {
      description: {
        story:
          'De Note is in het Arabisch, een taal die van rechts naar links wordt geschreven. De taal is aangegeven met het HTML-attribuut `lang` en de richting met het HTML-attribuut `dir`. Het icoon staat aan de rechterkant, aan het begin van de regel.',
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
    },
    status: { type: [] },
  },
};

export const NoteVerticalText: Story = {
  name: 'Note in het Japans',
  globals: { dir: 'ltr', lang: 'ja', writingMode: 'vertical-rl' },
  args: {
    children: '市役所は月曜日が休みです。',
    lang: 'ja',
    purpose: 'info',
  },
  parameters: {
    docs: {
      description: {
        story:
          'De hele pagina staat in verticale tekstrichting, aangezet via de CSS-eigenschap `writingMode`. De Note past zich aan de verticale richting aan. De taal is aangegeven met het HTML-attribuut `lang`.',
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
    },
    status: { type: [] },
  },
};

export const NoteVerticalTextWithIcon: Story = {
  name: 'Note in het Japans met een icoon',
  globals: { dir: 'ltr', lang: 'ja', writingMode: 'vertical-rl' },
  args: {
    children: '市役所は月曜日が休みです。',
    icon: purposeIcons.info,
    lang: 'ja',
    purpose: 'info',
  },
  parameters: {
    docs: {
      description: {
        story:
          'De hele pagina staat in verticale tekstrichting. Het icoon blijft correct gepositioneerd naast de tekst wanneer de Note verticaal wordt weergegeven.',
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
    },
    status: { type: [] },
  },
};

export const NoteLargeText: Story = {
  name: 'Note met 200% pagina-zoom',
  globals: { zoom: 2 },
  args: {
    children: LONG_TEXT,
    heading: 'Aanvragen is niet meer mogelijk',
    headingLevel: 2,
    icon: errorIcon,
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story:
          'De pagina is gezoomd naar 200% via de browser (paginazoom). De Note blijft goed leesbaar en de tekst loopt niet buiten de ruimte van het element.',
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_246_HEADINGS_AND_LABELS,
      ],
    },
    status: { type: [] },
  },
};

export const NoteTextZoom: Story = {
  name: 'Note met 200% tekstgrootte',
  globals: { fontSize: '32px' },
  args: {
    children: LONG_TEXT,
    heading: 'Aanvragen is niet meer mogelijk',
    headingLevel: 2,
    icon: errorIcon,
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story:
          'De standaard tekstgrootte van de pagina is vergroot van 16px naar 32px, zoals bij een gebruikersvoorkeur voor grotere tekst ([WCAG-criterium 1.4.4 Herschalen van tekst](https://nldesignsystem.nl/wcag/1.4.4/)). De Note blijft goed leesbaar en de tekst loopt niet buiten de ruimte van het element.',
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_246_HEADINGS_AND_LABELS,
      ],
    },
    status: { type: [] },
  },
};

export const NoteWordBreak: Story = {
  name: 'Note met woorden die niet op 1 regel passen',
  args: {
    children:
      'Voor deze regeling geldt de aansprakelijkheidswaardevaststellingsveranderingsprocedure. Vraag uw arbeidsongeschiktheidsverzekeringsmaatschappij om meer informatie.',
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story:
          'De Note bevat buitengewoon lange woorden. Woorden worden afgebroken aan het einde van de regel en vervolgd op de volgende regel. Tekst valt niet buiten beeld.',
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
    },
    status: { type: [] },
  },
};

export const NoteSmallViewport: Story = {
  name: 'Note in een kleine viewport',
  globals: { viewport: { value: 'wcag400' } },
  args: {
    children: LONG_TEXT,
    heading: 'Aanvragen is niet meer mogelijk',
    headingLevel: 2,
    icon: errorIcon,
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story:
          'De Note is in een kleine viewport te zien zonder dat er tekst buiten het beeld valt. De kleine viewport is vergelijkbaar met 400% zoom. Er valt geen tekst buiten beeld aan de rechterkant, en aan de onderkant is scrollen mogelijk.',
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_246_HEADINGS_AND_LABELS,
      ],
    },
    status: { type: [] },
  },
};

export const NoteLargeViewport: Story = {
  name: 'Note in een grote viewport',
  globals: { viewport: { value: 'wcag100' } },
  args: {
    children: LONG_TEXT,
    heading: 'Aanvragen is niet meer mogelijk',
    headingLevel: 2,
    icon: errorIcon,
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story: 'De Note is te zien in een viewport van 1280 bij 1024 pixels.',
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_246_HEADINGS_AND_LABELS,
      ],
    },
    status: { type: [] },
  },
};

export const NoteLargeViewportWith400Zoom: Story = {
  name: 'Note in een viewport 1280 bij 1024 met 400% zoom',
  globals: { viewport: { value: 'wcag100' }, zoom: 4 },
  args: {
    children: LONG_TEXT,
    heading: 'Aanvragen is niet meer mogelijk',
    headingLevel: 2,
    icon: errorIcon,
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story:
          'De Note is te zien in een viewport van 1280 bij 1024 pixels met 400% zoom. Er valt geen tekst buiten beeld aan de rechterkant, en aan de onderkant is scrollen mogelijk.',
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_246_HEADINGS_AND_LABELS,
      ],
    },
    status: { type: [] },
  },
};

export const NoteForcedColorsMode: Story = {
  name: 'Note in Forced Colors mode',
  globals: { forcedColors: 'active' },
  args: {
    children: 'De aanvraagperiode voor deze subsidie is gesloten.',
    heading: 'Aanvragen is niet meer mogelijk',
    headingLevel: 2,
    icon: errorIcon,
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story:
          'De Note blijft goed leesbaar in de modus voor hoge contrastkleurinstellingen. De rand en de tekst gebruiken systeemkleuren. Dit is een gesimuleerde weergave binnen Storybook (via de toolbar-knop "Forced Colors"), controleer voor definitieve verificatie ook de echte Forced Colors mode via de browser DevTools of het besturingssysteem.',
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_246_HEADINGS_AND_LABELS,
      ],
    },
    status: { type: [] },
  },
};

export const NoteWithCode: Story = {
  name: 'Note met een code fragment',
  args: {
    children: (
      <Paragraph>
        U installeert de component met dit commando:{' '}
        <Code lang="en" dir="ltr">
          pnpm add @nl-design-system-candidate/note-css @nl-design-system-candidate/note-react
        </Code>
      </Paragraph>
    ),
    purpose: 'info',
  },
  parameters: {
    docs: {
      description: {
        story:
          'De body bevat Code binnen een Paragraph. De tekst wordt verspreid over meerdere regels en de regelafstand is voldoende.',
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_312_LANGUAGE_OF_PARTS,
      ],
    },
    status: { type: [] },
  },
};

export const NoteWithIcon: Story = {
  name: 'Note met een icoon',
  args: {
    children: 'De aanvraagperiode voor deze subsidie is gesloten.',
    icon: errorIcon,
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story:
          'De Note heeft een icoon voor de tekst. Het icoon is decoratief: de tekst brengt de volledige boodschap over.',
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
    },
    status: { type: [] },
  },
};

export const NoteWithHeader: Story = {
  name: 'Note met header',
  args: {
    children: 'De aanvraagperiode voor deze subsidie is gesloten.',
    header: 'Aanvragen is niet meer mogelijk',
    headingLevel: 3,
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story: 'De header is optioneel. Deze Note heeft eigen inhoud in de header, als Heading van niveau 3.',
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_246_HEADINGS_AND_LABELS,
      ],
    },
    status: { type: [] },
  },
};

export const NoteWithHeaderChildren: Story = {
  name: 'Note met een eigen heading in de header',
  args: {
    children: 'De aanvraagperiode voor deze subsidie is gesloten.',
    header: <h2 className="nl-note__heading">Aanvragen is niet meer mogelijk</h2>,
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Je kunt kiezen tussen eigen inhoud in `header`, of `heading` met `headingLevel`. Deze Note heeft een eigen HTML-element `h2` met de class `nl-note__heading` in de header.',
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_246_HEADINGS_AND_LABELS,
      ],
    },
    status: { type: [] },
  },
};

export const NoteWithHeadingTextAndLevel: Story = {
  name: 'Note met heading en headingLevel',
  args: {
    children: 'De aanvraagperiode voor deze subsidie is gesloten.',
    heading: 'Aanvragen is niet meer mogelijk',
    headingLevel: 2,
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Je kunt kiezen tussen eigen inhoud in `header`, of `heading` met `headingLevel`. Deze Note gebruikt `heading` met `headingLevel={2}`, waardoor de Heading component een HTML-element `h2` maakt.',
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_246_HEADINGS_AND_LABELS,
      ],
    },
    status: { type: [] },
  },
};

export const NotePurposeInfo: Story = {
  name: 'Note met purpose info',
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
        story: 'Een Note met `purpose="info"`. De Note krijgt de class `nl-note--info`.',
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_246_HEADINGS_AND_LABELS,
      ],
    },
    status: { type: [] },
  },
};

export const NotePurposeError: Story = {
  name: 'Note met purpose error',
  args: {
    children: 'De aanvraagperiode voor deze subsidie is gesloten.',
    heading: 'Aanvragen is niet meer mogelijk',
    headingLevel: 2,
    icon: purposeIcons.error,
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story: 'Een Note met `purpose="error"`. De Note krijgt de class `nl-note--error`.',
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_246_HEADINGS_AND_LABELS,
      ],
    },
    status: { type: [] },
  },
};

export const NotePurposeSuccess: Story = {
  name: 'Note met purpose success',
  args: {
    children: 'Uw parkeervergunning wordt automatisch verlengd.',
    heading: 'U hoeft niets te doen',
    headingLevel: 2,
    icon: purposeIcons.success,
    purpose: 'success',
  },
  parameters: {
    docs: {
      description: {
        story: 'Een Note met `purpose="success"`. De Note krijgt de class `nl-note--success`.',
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_246_HEADINGS_AND_LABELS,
      ],
    },
    status: { type: [] },
  },
};

export const NotePurposeWarning: Story = {
  name: 'Note met purpose warning',
  args: {
    children: 'In de zomer duurt het langer voordat uw paspoort klaar is.',
    heading: 'Vraag uw paspoort op tijd aan',
    headingLevel: 2,
    icon: purposeIcons.warning,
    purpose: 'warning',
  },
  parameters: {
    docs: {
      description: {
        story: 'Een Note met `purpose="warning"`. De Note krijgt de class `nl-note--warning`.',
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_246_HEADINGS_AND_LABELS,
      ],
    },
    status: { type: [] },
  },
};

export const NotePurposeAccent1: Story = {
  name: 'Note met purpose accent-1',
  args: {
    children: 'U kunt veel zaken ook online regelen.',
    heading: 'Wist u dat?',
    headingLevel: 2,
    icon: purposeIcons.info,
    purpose: 'accent-1',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Een Note met `purpose="accent-1"`. De Note krijgt de class `nl-note--accent-1`. De accentkleur heeft geen vaste betekenis.',
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_246_HEADINGS_AND_LABELS,
      ],
    },
    status: { type: [] },
  },
};

export const NotePurposeAccent2: Story = {
  name: 'Note met purpose accent-2',
  args: {
    children: 'U kunt veel zaken ook online regelen.',
    heading: 'Wist u dat?',
    headingLevel: 2,
    icon: purposeIcons.info,
    purpose: 'accent-2',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Een Note met `purpose="accent-2"`. De Note krijgt de class `nl-note--accent-2`. De accentkleur heeft geen vaste betekenis.',
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_246_HEADINGS_AND_LABELS,
      ],
    },
    status: { type: [] },
  },
};

export const NotePurposeAccent3: Story = {
  name: 'Note met purpose accent-3',
  args: {
    children: 'U kunt veel zaken ook online regelen.',
    heading: 'Wist u dat?',
    headingLevel: 2,
    icon: purposeIcons.info,
    purpose: 'accent-3',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Een Note met `purpose="accent-3"`. De Note krijgt de class `nl-note--accent-3`. De accentkleur heeft geen vaste betekenis.',
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_246_HEADINGS_AND_LABELS,
      ],
    },
    status: { type: [] },
  },
};

// Toevoegen: notitie over dat deze rol momenteel niet goed ondersteund wordt, maar het wel nice to have is deze toe te voegen
export const NoteRole: Story = {
  name: 'Note met role note',
  args: {
    children: 'Het stadskantoor is op maandag gesloten.',
    purpose: 'info',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Een Note heeft `role="note"` op het root-element `nl-note`, bij iedere `purpose`. De Note is geen live region: een screenreader leest de inhoud voor op de plek waar de Note in de pagina staat.',
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
    },
    status: { type: [] },
  },
};

export const NoteAriaHiddenTrue: Story = {
  name: 'Note met een icoon met aria-hidden="true"',
  args: {
    children: 'De aanvraagperiode voor deze subsidie is gesloten.',
    heading: 'Aanvragen is niet meer mogelijk',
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
          'Het icoon is verborgen voor hulptechnologie met `aria-hidden="true"`. De heading en de tekst brengen de volledige boodschap over, dus het icoon voegt voor screenreadergebruikers geen informatie toe.',
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_246_HEADINGS_AND_LABELS,
      ],
    },
    status: { type: [] },
  },
};

export const NoteAltTextIcon: Story = {
  name: 'Note met een icoon met toegankelijke tekst',
  args: {
    children: 'De aanvraagperiode voor deze subsidie is gesloten.',
    icon: (
      <Icon role="img" aria-label="Let op">
        <IconAlertCircle />
      </Icon>
    ),
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Het icoon heeft een toegankelijke naam met `role="img"` en `aria-label="Let op"`. Een screenreader leest "Let op" voor de tekst van de Note. Het icoon staat buiten `nl-note__message`.',
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_246_HEADINGS_AND_LABELS,
      ],
    },
    status: { type: [] },
  },
};

const elementDescription = (part: string, element: ElementName) =>
  `De kleur en typografie van de component komen overeen met het design van de Note. ${part} is opgebouwd uit het HTML-element \`${element}\`. De kleur, typografie en de witruimte boven en onder de Note is niet anders dan wanneer het HTML-element \`div\` wordt gebruikt.`;

export const NoteParagraphElementWrapper: Story = {
  name: 'Note waarvan de component bestaat uit het HTML-element p',
  render: () => (
    <AlternativeHTMLNote Component="p" IconComponent="span" ContentComponent="span" icon={errorIcon}>
      De aanvraagperiode voor deze subsidie is gesloten.
    </AlternativeHTMLNote>
  ),
  parameters: {
    docs: {
      description: {
        story: `${elementDescription('De Note', 'p')} De onderdelen binnen de Note zijn HTML-elementen \`span\`.`,
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
    },
    status: { type: [] },
  },
};

export const NoteParagraphElementIcon: Story = {
  name: 'Note waarvan de Icon bestaat uit het HTML-element p',
  render: () => (
    <AlternativeHTMLNote IconComponent="p" icon={errorIcon}>
      De aanvraagperiode voor deze subsidie is gesloten.
    </AlternativeHTMLNote>
  ),
  parameters: {
    docs: {
      description: {
        story: elementDescription('Het icoon', 'p'),
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
    },
    status: { type: [] },
  },
};

export const NoteParagraphElementContent: Story = {
  name: 'Note waarvan de Content bestaat uit het HTML-element p',
  render: () => (
    <AlternativeHTMLNote ContentComponent="p" icon={errorIcon}>
      De aanvraagperiode voor deze subsidie is gesloten.
    </AlternativeHTMLNote>
  ),
  parameters: {
    docs: {
      description: {
        story: elementDescription('De content', 'p'),
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
    },
    status: { type: [] },
  },
};

export const NoteSpanElementWrapper: Story = {
  name: 'Note waarvan de component bestaat uit het HTML-element span',
  render: () => (
    <AlternativeHTMLNote Component="span" IconComponent="span" ContentComponent="span" icon={errorIcon}>
      De aanvraagperiode voor deze subsidie is gesloten.
    </AlternativeHTMLNote>
  ),
  parameters: {
    docs: {
      description: {
        story: elementDescription('De Note', 'span'),
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
    },
    status: { type: [] },
  },
};

export const NoteSpanElementIcon: Story = {
  name: 'Note waarvan de Icon bestaat uit het HTML-element span',
  render: () => (
    <AlternativeHTMLNote IconComponent="span" icon={errorIcon}>
      De aanvraagperiode voor deze subsidie is gesloten.
    </AlternativeHTMLNote>
  ),
  parameters: {
    docs: {
      description: {
        story: elementDescription('Het icoon', 'span'),
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
    },
    status: { type: [] },
  },
};

export const NoteSpanElementContent: Story = {
  name: 'Note waarvan de Content bestaat uit het HTML-element span',
  render: () => (
    <AlternativeHTMLNote ContentComponent="span" icon={errorIcon}>
      De aanvraagperiode voor deze subsidie is gesloten.
    </AlternativeHTMLNote>
  ),
  parameters: {
    docs: {
      description: {
        story: elementDescription('De content', 'span'),
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
    },
    status: { type: [] },
  },
};

export const NoteBorderStart: Story = {
  name: 'Note met een dikke rand aan de inline start kant',
  args: {
    children: 'Op 1 januari verandert het tarief voor afvalstoffenheffing.',
    className: 'nl-note--test-border-inline-start',
    icon: purposeIcons.info,
    purpose: 'info',
  },
  parameters: {
    docs: {
      description: {
        story:
          'De rand aan het begin van de regel is dikker dan de andere randen, met de design token `--nl-note-border-inline-start-width`. De Storybook test class `nl-note--test-border-inline-start` zet de design token.',
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
    },
    status: { type: [] },
  },
};

export const NoteOneColor: Story = {
  name: 'Note in één kleur',
  args: {
    children: 'In de zomer duurt het langer voordat uw paspoort klaar is.',
    heading: 'Vraag uw paspoort op tijd aan',
    headingLevel: 2,
    icon: purposeIcons.warning,
    purpose: 'warning',
    style: {
      '--nl-note-content-background-color': 'var(--nl-note-warning-background-color)',
      '--nl-note-warning-border-color': 'var(--nl-note-warning-background-color)',
    } as CSSProperties,
  },
  parameters: {
    docs: {
      description: {
        story:
          'De achtergrond en de rand van de Note hebben dezelfde kleur. Dezelfde CSS als de standaard Note, alleen met andere design tokens.',
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_246_HEADINGS_AND_LABELS,
      ],
    },
    status: { type: [] },
  },
};

export const NoteTwoColor: Story = {
  name: 'Note in twee kleuren, met een icoon-kolom',
  args: {
    children: 'De aanvraagperiode voor deze subsidie is gesloten.',
    className: 'nl-note--test-icon-column nl-note--test-icon-column-error',
    heading: 'Aanvragen is niet meer mogelijk',
    headingLevel: 2,
    icon: purposeIcons.error,
    purpose: 'error',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Het icoon heeft een eigen kolom in de kleur van de purpose, de content heeft een witte achtergrond. Dezelfde CSS als de standaard Note, alleen met andere design tokens. De Storybook test classes `nl-note--test-icon-column` en `nl-note--test-icon-column-error` zetten de design tokens.',
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
        WCAG22_246_HEADINGS_AND_LABELS,
      ],
    },
    status: { type: [] },
  },
};

export const NoteDifferentBorderColor: Story = {
  name: 'Note met een andere kleur voor de rand',
  args: {
    children: 'Op 1 januari verandert het tarief voor afvalstoffenheffing.',
    icon: purposeIcons.info,
    purpose: 'info',
    style: {
      '--nl-note-info-border-color': 'var(--basis-color-default-border-default)',
    } as CSSProperties,
  },
  parameters: {
    docs: {
      description: {
        story:
          'De rand heeft een andere kleur dan de kleur die bij de purpose hoort. Dezelfde CSS als de standaard Note, alleen met andere design tokens.',
      },
    },
    testResult: {
      date: '2026-12-18',
      notTested: [
        WCAG22_145_IMAGES_OF_TEXT,
        WCAG22_1411_NON_TEXT_CONTRAST,
        WCAG22_1413_CONTENT_ON_HOVER_OR_FOCUS,
        WCAG22_2411_FOCUS_NOT_OBSCURED_MINIMUM,
        WCAG22_244_LINK_PURPOSE_IN_CONTEXT,
        WCAG22_246_HEADINGS_AND_LABELS,
        WCAG22_247_FOCUS_VISIBLE,
        WCAG22_252_POINTER_CANCELLATION,
        WCAG22_253_LABEL_IN_NAME,
        WCAG22_258_TARGET_SIZE_MINIMUM,
        WCAG22_312_LANGUAGE_OF_PARTS,
        WCAG22_321_ON_FOCUS,
        WCAG22_412_NAME_ROLE_VALUE,
      ],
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
        WCAG22_1412_TEXT_SPACING,
        WCAG22_211_KEYBOARD,
        WCAG22_212_NO_KEYBOARD_TRAP,
        WCAG22_222_PAUSE_STOP_HIDE,
        WCAG22_231_THREE_FLASHES_OR_BELOW_THRESHOLD,
        WCAG22_243_FOCUS_ORDER,
      ],
    },
    status: { type: [] },
  },
};
