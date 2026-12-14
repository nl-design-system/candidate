import { DocsHeader } from './DocsHeader';
import { Controls, Description, Stories, Subtitle, Title, Primary } from '@storybook/addon-docs/blocks';
import { AcceptanceCriteria } from './AcceptanceCriteria';
import { DesignTokens } from './DesignTokens';
import { AcceptanceCriteriaOverviewChecklist } from './AcceptanceCriteriaChecklist';
import { DesignTokensCoverage } from './DesignTokensCoverage';
import { TranscriptDocs } from './TranscriptDocs';

export const DocsPage = () => (
  <>
    <DocsHeader />
    <Title />
    <Subtitle />
    <Description />
    <Controls />
    <Primary />
    <Stories includePrimary={false} />
  </>
);

export const TestDocsPage = () => (
  <>
    <AcceptanceCriteriaOverviewChecklist />
    <DocsHeader />
    <Description />
    <Stories />
    <DesignTokens />
    <AcceptanceCriteria />
    <AcceptanceCriteriaOverviewChecklist />
    <TranscriptDocs />
    <DesignTokensCoverage />
  </>
);

export const NonConformingDocsPage = () => (
  <>
    <DocsHeader />
    <Description />
    <Stories />
  </>
);
