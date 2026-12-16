import { useOf } from '@storybook/addon-docs/blocks';
import { getMetaAcceptanceCriteria } from './acceptance-criteria-data';
import type { AcceptanceCriterium as AcceptanceCriteriumReference } from './TestReport';

export interface AcceptanceCriterium {
  id: string;
  context: string[];
  sc: string;
  status: string;
  tags: string[];
  title: string;
  description?: string;
}

export function AcceptanceCriteriaOverviewChecklist() {
  const meta = useOf<'meta'>('meta');
  const acceptanceCriteriaData = getMetaAcceptanceCriteria(meta.csfFile?.meta?.parameters);

  if (acceptanceCriteriaData.size === 0) {
    return null;
  }
  const stories = Object.values(meta.csfFile?.stories || {});

  // A criterion is covered when a story lists it, or when a story's test result says it passes
  const storyAcceptanceCriteria = new Set<string>(
    stories.flatMap((story) => [
      ...((story.parameters && story.parameters['acceptanceCriteriaList']) || []),
      ...((story.parameters && story.parameters['acceptanceCriteriaResult']?.pass) || []),
    ]),
  );

  return (
    <div>
      <h2>Acceptatiecriteria ({acceptanceCriteriaData.size})</h2>
      <ul>
        {Array.from(acceptanceCriteriaData.values(), ({ id, title }) => {
          const isSuccess = storyAcceptanceCriteria.has(id);
          return (
            <li key={id}>
              {isSuccess ? '✅' : '☑️'}{' '}
              <a href={`https://nldesignsystem.nl/button#${id}`} target="_new">
                {title}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export interface AcceptanceCriteriaStoryChecklistProps {
  acceptanceCriteriaData: Map<string, AcceptanceCriteriumReference>;
  storyAcceptanceCriteria: string[];
  headingLevel: number;
}

export const AcceptanceCriteriaStoryChecklist = ({
  acceptanceCriteriaData,
  storyAcceptanceCriteria,
  headingLevel,
}: AcceptanceCriteriaStoryChecklistProps) => {
  const Heading = `h${headingLevel}` as 'h1';
  return (
    <div>
      <Heading>Acceptatiecriteria</Heading>
      {acceptanceCriteriaData.size > 0 ? (
        <ul>
          {[...new Set(storyAcceptanceCriteria)].map((id) => {
            const data = acceptanceCriteriaData.get(id);
            return (
              <li key={id}>
                {data ? (
                  <a href={`https://nldesignsystem.nl/button#${id}`} target="_new">
                    {data.title}
                  </a>
                ) : (
                  `Onbekend criterium: ${id}`
                )}
              </li>
            );
          })}
        </ul>
      ) : (
        <p>Geen acceptatiecriteria bekend.</p>
      )}
    </div>
  );
};
