import '@testing-library/jest-dom/vitest';
import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { TextArea } from './css';

afterEach(() => {
  cleanup();
});

describe('TextArea (css import)', () => {
  it('injects a <style> block into the document', () => {
    render(<TextArea />);
    const style = document.querySelector('style');

    expect(style).toBeInTheDocument();
  });
});
