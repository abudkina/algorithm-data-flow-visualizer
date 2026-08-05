/** Валидация пользовательского ввода */

export interface РезультатВалидации<T> {
  успешно: boolean;
  значение?: T;
  ошибка?: string;
}

const МАКС_ДЛИНА_МАССИВА = 64;
const МИН_ЗНАЧЕНИЕ = 1;
const МАКС_ЗНАЧЕНИЕ = 999;
const МАКС_РАЗМЕР_ФАЙЛА = 50 * 1024; // 50 КБ

/** Разбор строки с числами через запятую/пробел */
export function разобратьМассив(ввод: string): РезультатВалидации<number[]> {
  const очищенный = ввод.trim();

  if (!очищенный) {
    return {
      успешно: false,
      ошибка: 'Введите хотя бы одно число.',
    };
  }

  if (очищенный.length > 500) {
    return {
      успешно: false,
      ошибка: 'Слишком длинная строка. Сократите список чисел.',
    };
  }

  const части = очищенный.split(/[\s,;]+/).filter(Boolean);

  if (части.length === 0) {
    return {
      успешно: false,
      ошибка: 'Не удалось распознать числа.',
    };
  }

  if (части.length > МАКС_ДЛИНА_МАССИВА) {
    return {
      успешно: false,
      ошибка: `Максимум ${МАКС_ДЛИНА_МАССИВА} чисел.`,
    };
  }

  const числа: number[] = [];

  for (const часть of части) {
    if (!/^-?\d+(\.\d+)?$/.test(часть)) {
      return {
        успешно: false,
        ошибка: `«${часть}» не является числом.`,
      };
    }

    const число = Number(часть);

    if (!Number.isFinite(число)) {
      return {
        успешно: false,
        ошибка: `Число «${часть}» недопустимо.`,
      };
    }

    if (!Number.isInteger(число)) {
      return {
        успешно: false,
        ошибка: 'Допускаются только целые числа.',
      };
    }

    if (число < МИН_ЗНАЧЕНИЕ || число > МАКС_ЗНАЧЕНИЕ) {
      return {
        успешно: false,
        ошибка: `Числа должны быть от ${МИН_ЗНАЧЕНИЕ} до ${МАКС_ЗНАЧЕНИЕ}.`,
      };
    }

    числа.push(число);
  }

  return { успешно: true, значение: числа };
}

/** Проверка URL для режима встраивания */
export function проверитьUrl(url: string): РезультатВалидации<string> {
  const очищенный = url.trim();

  if (!очищенный) {
    return { успешно: false, ошибка: 'Укажите адрес.' };
  }

  try {
    const разобранный = new URL(очищенный, window.location.origin);

    if (!['http:', 'https:'].includes(разобранный.protocol)) {
      return {
        успешно: false,
        ошибка: 'Разрешены только адреса http и https.',
      };
    }

    return { успешно: true, значение: разобранный.href };
  } catch {
    return {
      успешно: false,
      ошибка: 'Некорректный адрес. Проверьте формат URL.',
    };
  }
}

/** Проверка загружаемого JSON-файла с массивом */
export async function проверитьФайлМассива(
  файл: File,
): Promise<РезультатВалидации<number[]>> {
  if (!файл) {
    return { успешно: false, ошибка: 'Файл не выбран.' };
  }

  if (файл.size > МАКС_РАЗМЕР_ФАЙЛА) {
    return {
      успешно: false,
      ошибка: 'Файл слишком большой (макс. 50 КБ).',
    };
  }

  const имя = файл.name.toLowerCase();
  if (!имя.endsWith('.json') && !имя.endsWith('.txt') && файл.type !== 'application/json' && файл.type !== 'text/plain') {
    return {
      успешно: false,
      ошибка: 'Поддерживаются файлы .json и .txt.',
    };
  }

  try {
    const текст = await файл.text();

    if (имя.endsWith('.json') || файл.type === 'application/json') {
      let данные: unknown;
      try {
        данные = JSON.parse(текст);
      } catch {
        return {
          успешно: false,
          ошибка: 'Файл повреждён или содержит некорректный JSON.',
        };
      }

      if (Array.isArray(данные)) {
        return разобратьМассив(данные.join(','));
      }

      if (
        данные &&
        typeof данные === 'object' &&
        'массив' in данные &&
        Array.isArray((данные as { массив: unknown }).массив)
      ) {
        return разобратьМассив(
          ((данные as { массив: unknown[] }).массив).join(','),
        );
      }

      return {
        успешно: false,
        ошибка: 'JSON должен содержать массив чисел или поле «массив».',
      };
    }

    return разобратьМассив(текст);
  } catch {
    return {
      успешно: false,
      ошибка: 'Не удалось прочитать файл.',
    };
  }
}

export function ограничитьСкорость(значение: number): number {
  if (!Number.isFinite(значение)) {
    return 50;
  }
  return Math.min(100, Math.max(1, Math.round(значение)));
}

export function ограничитьРазмерСетки(значение: number): number {
  if (!Number.isFinite(значение)) {
    return 20;
  }
  return Math.min(40, Math.max(8, Math.round(значение)));
}
