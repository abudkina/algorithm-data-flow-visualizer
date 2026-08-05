import { describe, expect, it } from 'vitest';
import { кодВстраивания } from '../../src/ui/controls';

describe('кодВстраивания', () => {
  it('возвращает iframe с русским title и параметром встройки', () => {
    const код = кодВстраивания('https://example.com/viz/');
    expect(код).toContain('<iframe');
    expect(код).toContain('title="Визуализатор алгоритмов"');
    expect(код).toContain('встройка=1');
    expect(код).toContain('https://example.com/viz/');
  });
});
