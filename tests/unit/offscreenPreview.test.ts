import { describe, expect, it } from 'vitest';
import { создатьПревьюКадра } from '../../src/utils/offscreenPreview';

describe('создатьПревьюКадра', () => {
  it('создаёт PNG-blob через OffscreenCanvas или возвращает null', async () => {
    const результат = await создатьПревьюКадра(120, 80, '#071a14', '#ffe66d');
    if (typeof OffscreenCanvas === 'undefined') {
      expect(результат).toBeNull();
    } else {
      expect(результат).toBeInstanceOf(Blob);
      expect(результат?.type).toBe('image/png');
    }
  });
});
