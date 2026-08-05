/** Предпросмотр кадра через OffscreenCanvas (если доступен) */

export async function создатьПревьюКадра(
  ширина: number,
  высота: number,
  цветФона: string,
  цветАкцента: string,
): Promise<Blob | null> {
  try {
    if (typeof OffscreenCanvas === 'undefined') {
      return null;
    }

    const холст = new OffscreenCanvas(ширина, высота);
    const ctx = холст.getContext('2d');
    if (!ctx) {
      return null;
    }

    ctx.fillStyle = цветФона;
    ctx.fillRect(0, 0, ширина, высота);

    const столбцы = 8;
    for (let i = 0; i < столбцы; i++) {
      const h = 20 + ((i * 37) % (высота - 40));
      ctx.fillStyle = i === 3 ? цветАкцента : '#2d6a4f';
      ctx.fillRect(12 + i * ((ширина - 24) / столбцы), высота - h - 10, 18, h);
    }

    return await холст.convertToBlob({ type: 'image/png' });
  } catch {
    return null;
  }
}
