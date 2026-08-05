import { describe, expect, it } from 'vitest';
import {
  htmlТеории,
  получитьТеорию,
  списокТеории,
} from '../../src/content/theory';

describe('теория', () => {
  it('возвращает разделы для всех алгоритмов', () => {
    const список = списокТеории();
    expect(список).toHaveLength(3);
    expect(список.map((р) => р.алгоритм)).toEqual([
      'пузырьковая',
      'быстрая',
      'дейкстра',
    ]);
  });

  it('содержит русские заголовки и шаги', () => {
    const теория = получитьТеорию('пузырьковая');
    expect(теория.заголовок).toContain('Пузырьковая');
    expect(теория.какРаботает.length).toBeGreaterThan(2);
    expect(теория.сложность).toMatch(/O\(/);
  });

  it('генерирует html без английских UI-меток', () => {
    const html = htmlТеории();
    expect(html).toContain('Как работает');
    expect(html).toContain('Когда применять');
    expect(html).toContain('Пузырьковая сортировка');
    expect(html).not.toContain('Complexity');
    expect(html).not.toContain('How it works');
  });
});
