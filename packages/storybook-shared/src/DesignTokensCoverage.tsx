import { useOf } from '@storybook/addon-docs/blocks';
import { addPath, treeToArray } from '@nl-design-system-unstable/tokens-lib/dist/ExampleTokensCSS';

export const DesignTokensCoverage = (props: DocsStoryProps) => {
  const meta = useOf<'meta'>('meta');
  const story = useOf<'story'>(props.of).story;

  const metaParameters: CustomDocsStoryParameters = meta.csfFile?.meta?.parameters || {};
  const storyParameters: CustomDocsStoryParameters = story?.parameters || {};

  const stories = Object.values(meta.csfFile?.stories || {});
  const allVisibleDesignTokens = new Set<string>(
    stories.flatMap((story) => [...((story.parameters && story.parameters['visibleDesignTokens']) || [])]),
  );

  // Design tokens
  const designTokens = [...allVisibleDesignTokens];

  const isDesignTokenDefinition = (token: unknown) => !!token && Object.hasOwn(token, '$type');

  // const tokensMap = treeToMap(addPath(metaParameters.tokens || {}, isDesignTokenDefinition), isDesignTokenDefinition);
  const tokensSet = new Set(
    treeToArray(addPath(metaParameters.tokens || {}, isDesignTokenDefinition), isDesignTokenDefinition).map(
      ({ path }) => path.join('.'),
    ),
  );
  console.log(tokensSet.intersection(allVisibleDesignTokens));
  return (
    <div style={{ marginBlockEnd: '10em' }}>
      {designTokens.length > 0 ? (
        <>
          <h4>All Visible Design Tokens</h4>
          <ul>
            {designTokens.map((x) => (
              <li key={x}>
                <code>{x}</code>
              </li>
            ))}
          </ul>
          <h4>All Defined Design Tokens</h4>
          <ul>
            {[...tokensSet].map((x) => (
              <li key={x}>
                <code>{x}</code>
              </li>
            ))}
          </ul>
          <h4>Untested Design Tokens</h4>
          <ul>
            {[...tokensSet.difference(allVisibleDesignTokens)].map((x) => (
              <li key={x}>
                <code>{x}</code>
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </div>
  );
};
