import { DocsStory, useOf, type DocsStoryProps } from '@storybook/addon-docs/blocks';
import { getMetaAcceptanceCriteria } from './acceptance-criteria-data';
import { AcceptanceCriteriaStoryChecklist } from './AcceptanceCriteriaChecklist';
import { AcceptanceCriterium, createTestResult, StoryFailReport, StoryTestReport } from './TestReport';
import { TestResult } from './TestResult';
import { successCriteriaMap as wcagAcceptanceCriteria } from './wcag22';
import { TranscriptDocs } from './TranscriptDocs';

export interface CustomDocsStoryParameters {
  /**
   * There are two ways to supply data in the meta parameters: an `acceptanceCriteriaList` or `acceptanceCriteriaData`.
   * `acceptanceCriteriaList` takes precedence.
   *
   * In the story parameters, `acceptanceCriteriaList` is a list of acceptance criteria IDs.
   */
  acceptanceCriteriaData?: AcceptanceCriterium[] | Map<string, AcceptanceCriterium>;
  acceptanceCriteriaList?: AcceptanceCriterium[] | string[];
  testResult?: Partial<TestResult>;
  acceptanceCriteriaResult?: Partial<TestResult>;
}

const resultKeys = ['cannotTell', 'fail', 'notApplicable', 'notTested', 'pass'] as const;

/**
 * Combine test results without mutating the inputs: lists are concatenated, not merged by index.
 */
const combineTestResults = (...results: Partial<TestResult>[]): Partial<TestResult> =>
  Object.fromEntries(
    resultKeys.map((key) => [key, [...new Set(results.flatMap((result) => result[key] ?? []))]]),
  ) as Partial<TestResult>;

export const CustomDocsStory = (props: DocsStoryProps) => {
  const meta = useOf<'meta'>('meta');
  const story = useOf<'story'>(props.of).story;

  const metaParameters: CustomDocsStoryParameters = meta.csfFile?.meta?.parameters || {};
  const storyParameters: CustomDocsStoryParameters = story?.parameters || {};

  // WCAG test results
  const metaWcagResult: Partial<TestResult> = createTestResult(metaParameters['testResult'] || {});
  const storyWcagResult = storyParameters['testResult'] || {};

  // Acceptance criteria QA test results
  const metaAcceptanceCriteriaResult: Partial<TestResult> = createTestResult(
    metaParameters['acceptanceCriteriaResult'] || {},
  );
  const storyAcceptanceCriteriaResult = storyParameters['acceptanceCriteriaResult'];

  // Acceptance criteria QA requirements
  const metaAcceptanceCriteriaData = getMetaAcceptanceCriteria(metaParameters as Record<string, unknown>);

  // Stories that have not been migrated to `acceptanceCriteriaResult` yet only list the IDs of the criteria they show
  const storyAcceptanceCriteriaList = (storyParameters['acceptanceCriteriaList'] || []) as string[];

  return (
    <div style={{ marginBlockEnd: '10em' }}>
      <DocsStory {...props} />
      <StoryTestReport
        story={story}
        acceptanceCriteria={metaAcceptanceCriteriaData}
        baseAudit={metaAcceptanceCriteriaResult}
        partialAudit={storyAcceptanceCriteriaResult || {}}
        heading="Testresultaten van NL Design System acceptatiecriteria"
        headingLevel={4}
      />
      {!storyAcceptanceCriteriaResult && storyAcceptanceCriteriaList.length > 0 ? (
        <AcceptanceCriteriaStoryChecklist
          acceptanceCriteriaData={metaAcceptanceCriteriaData}
          storyAcceptanceCriteria={storyAcceptanceCriteriaList}
          headingLevel={4}
        />
      ) : null}
      <StoryTestReport
        acceptanceCriteria={wcagAcceptanceCriteria}
        baseAudit={metaWcagResult}
        partialAudit={storyWcagResult}
        story={story}
        heading="Testresultaten van toegankelijkheidsspecialist"
        headingLevel={4}
      />
      <TranscriptDocs {...props} />
    </div>
  );
};

export const NonConformingDocsStory = (props: DocsStoryProps) => {
  const meta = useOf<'meta'>('meta');
  const story = useOf<'story'>(props.of).story;

  const metaParameters: CustomDocsStoryParameters = meta.csfFile?.meta?.parameters || {};
  const storyParameters: CustomDocsStoryParameters = story?.parameters || {};

  const storyWcagResult = storyParameters['testResult'] || {};

  // Acceptance criteria QA test results
  const metaAcceptanceCriteriaResult: Partial<TestResult> = createTestResult(
    metaParameters['acceptanceCriteriaResult'] || {},
  );
  const storyAcceptanceCriteriaResult = storyParameters['acceptanceCriteriaResult'] || {};

  // Acceptance criteria QA requirements
  const metaAcceptanceCriteriaData = getMetaAcceptanceCriteria(metaParameters as Record<string, unknown>);

  return (
    <div style={{ marginBlockEnd: '10em' }}>
      <DocsStory {...props} />
      <StoryFailReport
        story={story}
        acceptanceCriteria={new Map([...metaAcceptanceCriteriaData.entries(), ...wcagAcceptanceCriteria.entries()])}
        baseAudit={metaAcceptanceCriteriaResult}
        partialAudit={combineTestResults(storyWcagResult, storyAcceptanceCriteriaResult)}
        heading="Gevonden problemen"
        headingLevel={4}
      />
    </div>
  );
};
