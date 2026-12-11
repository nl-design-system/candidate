import { Decorator } from '@storybook/react-vite';

export const VerticalWritingModeDecorator: Decorator = (Story) => (
  <div style={{ blockSize: '100%', writingMode: 'vertical-rl' }}>{Story()}</div>
);
