<!-- @license CC0-1.0 -->

# Acceptatiecriteria tonen in Storybook Test

Op de documentatiepagina van een component kan Storybook Test tonen welke acceptatiecriteria al met een story worden aangetoond. Button en Text Input gebruiken dit al.

## 1. Maak het databestand

Maak `packages/docs/<component>-docs/stories/acceptance-criteria.ts`. Neem de criteria over uit `docs/componenten/<component>/_acceptatiecriteria.tsx` in de [documentatie-repository](https://github.com/nl-design-system/documentatie):

- Verwijder de property `component`.
- Voeg een unieke `id` toe (een UUID, bijvoorbeeld met `uuidgen`).
- Voeg de lijsten `usage` en `component` samen tot één lijst en zet bij elk criterium `context: ['usage']` of `context: ['component']`.

```ts
const data: AcceptanceCriterium[] = [
  {
    id: 'c9f4644e-ca78-4286-bae8-23a423a94ea1',
    context: ['usage'],
    sc: '1.3.1',
    status: '',
    tags: ['developer'],
    title: 'Het label van de Text Input is gekoppeld aan de Text Input.',
  },
];

export default data;
```

## 2. Koppel de data aan de stories

In `packages/storybook-test/stories/<component>.stories.tsx`:

```tsx
import acceptanceCriteriaData from '../../docs/<component>-docs/stories/acceptance-criteria';
import { CustomDocsStory } from '@nl-design-system-candidate/storybook-shared/src/config/custom-docs';

const meta = {
  parameters: {
    acceptanceCriteriaData,
    docs: {
      components: {
        DocsStory: CustomDocsStory,
      },
    },
  },
};
```

Gebruik `common-acceptance-criteria.ts` alleen als de criteria daarin echt bij jouw component horen. De criteria die er nu in staan, zijn geschreven voor Button.

## 3. Koppel criteria aan een story

Zet bij een story de `id`'s van de criteria die de story aantoont:

```tsx
export const MetLabel: Story = {
  parameters: {
    acceptanceCriteriaList: ['c9f4644e-ca78-4286-bae8-23a423a94ea1'],
  },
};
```

## Resultaat

- Bovenaan de documentatiepagina staat een overzicht van alle criteria: ✅ als minstens één story het criterium aantoont, ☑️ als nog geen story dat doet.
- Onder elke story staan de criteria van die story en de testresultaten van de toegankelijkheidsspecialist (`testResult`).
