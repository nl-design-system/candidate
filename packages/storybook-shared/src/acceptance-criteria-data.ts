import type { AcceptanceCriterium } from './TestReport';

export type AcceptanceCriteriaInput = AcceptanceCriterium[] | Map<string, AcceptanceCriterium> | undefined;

export const toAcceptanceCriteriaMap = (input: AcceptanceCriteriaInput): Map<string, AcceptanceCriterium> =>
  input instanceof Map ? input : new Map((input ?? []).map((criterium) => [criterium.id, criterium]));

/**
 * Meta parameters can supply the acceptance criteria in two ways:
 * an `acceptanceCriteriaList` (preferred) or `acceptanceCriteriaData`, each as an array or a `Map`.
 */
export const getMetaAcceptanceCriteria = (
  parameters: Record<string, unknown> = {},
): Map<string, AcceptanceCriterium> => {
  const list = toAcceptanceCriteriaMap(parameters['acceptanceCriteriaList'] as AcceptanceCriteriaInput);

  return list.size > 0
    ? list
    : toAcceptanceCriteriaMap(parameters['acceptanceCriteriaData'] as AcceptanceCriteriaInput);
};
