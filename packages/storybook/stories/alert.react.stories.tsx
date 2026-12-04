import type { Meta } from '@storybook/react-vite';
import { merge } from 'lodash-es';
import packageJSON from '../../components-react/alert-react/package.json';
import { Alert as AlertComponent } from '@nl-design-system-candidate/alert-react';
import alertMeta from '@nl-design-system-candidate/alert-docs/stories/alert.react.meta';
import * as Stories from '@nl-design-system-candidate/alert-docs/stories/alert.stories';
import '../../components-css/alert-css/src/test.scss';
import { getExternalLinks } from '../src/helpers/external-links';
import description from '@nl-design-system-candidate/alert-docs/docs/description.md?raw';

const externalLinks = getExternalLinks(
  'https://nldesignsystem.nl/alert',
  packageJSON.homepage,
  'https://www.npmjs.com/package/@nl-design-system-candidate/alert-react',
);

const meta = {
  ...merge(alertMeta, externalLinks, {
    parameters: {
      docs: {
        subtitle: description,
      },
    },
  }),
  title: 'In Progress/React Componenten/Alert',
  id: 'alert',
} satisfies Meta<typeof AlertComponent>;

export default meta;

export const Alert = Stories.Alert;
export const AlertIconColumn = Stories.AlertIconColumn;
export const AlertBorderInlineStart = Stories.AlertBorderInlineStart;
