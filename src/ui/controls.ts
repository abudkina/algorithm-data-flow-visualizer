import type { НастройкиПриложения, ТипАлгоритма } from '../types';
import { АЛГОРИТМЫ_ПОДПИСИ } from '../types';
import { htmlТеории } from '../content/theory';
import {
  ПЛЕЙЛИСТ_ПО_УМОЛЧАНИЮ,
  подписьПлейлиста,
} from '../playlist/playlist';

export type СтраницаПриложения = 'визуализация' | 'теория';

export interface ОбработчикиUI {
  наСменуАлгоритма: (алгоритм: ТипАлгоритма) => void;
  наСменуСкорости: (скорость: number) => void;
  наПереключениеЗвука: (включён: boolean) => void;
  наПрименитьМассив: (текст: string) => void;
  наЗагрузитьФайл: (файл: File) => void;
  наСлучайныйМассив: () => void;
  наСтарт: () => void;
  наПауза: () => void;
  наСброс: () => void;
  наШаг: () => void;
  наРежимСетки: (режим: 'стена' | 'старт' | 'финиш') => void;
  наОчиститьСетку: () => void;
  наСменитьРазмерСетки: (размер: number) => void;
  наКопироватьВстройку: () => void;
  наСменуСтраницы: (страница: СтраницаПриложения) => void;
  наИзменениеПлейлиста: (элементы: ТипАлгоритма[]) => void;
  наЗапускПлейлиста: () => void;
  наОстановкуПлейлиста: () => void;
}

function разметкаПунктовПлейлиста(элементы: ТипАлгоритма[]): string {
  const все: ТипАлгоритма[] = ['пузырьковая', 'быстрая', 'дейкстра'];
  return все
    .map((алгоритм) => {
      const вПлейлисте = элементы.includes(алгоритм);
      const позиция = элементы.indexOf(алгоритм);
      return `
        <label class="плейлист__пункт">
          <input
            type="checkbox"
            class="плейлист__чекбокс"
            data-алгоритм="${алгоритм}"
            ${вПлейлисте ? 'checked' : ''}
            aria-label="Включить в плейлист: ${АЛГОРИТМЫ_ПОДПИСИ[алгоритм]}"
          />
          <span>
            ${вПлейлисте ? `<strong class="плейлист__номер">${позиция + 1}.</strong> ` : ''}
            ${АЛГОРИТМЫ_ПОДПИСИ[алгоритм]}
          </span>
        </label>
      `;
    })
    .join('');
}

/** Построение DOM интерфейса на русском языке */
export function создатьИнтерфейс(
  корень: HTMLElement,
  настройки: НастройкиПриложения,
  встройка: boolean,
  обработчики: ОбработчикиUI,
  начальныйПлейлист: ТипАлгоритма[] = [...ПЛЕЙЛИСТ_ПО_УМОЛЧАНИЮ],
): {
  холст: HTMLCanvasElement;
  обновитьСчётчики: (шаги: number, сравнения: number, перестановки: number) => void;
  обновитьСтатус: (текст: string) => void;
  обновитьВидимостьПанелей: (алгоритм: ТипАлгоритма) => void;
  установитьСостояниеКнопок: (состояние: {
    идёт: boolean;
    пауза: boolean;
  }) => void;
  получитьПолеМассива: () => HTMLInputElement;
  показатьСтраницу: (страница: СтраницаПриложения) => void;
  обновитьПлейлист: (элементы: ТипАлгоритма[], текущийИндекс: number, активен: boolean) => void;
  синхронизироватьВыборАлгоритма: (алгоритм: ТипАлгоритма) => void;
} {
  корень.innerHTML = `
    <div class="оболочка ${встройка ? 'оболочка--встройка' : ''}">
      <header class="шапка" ${встройка ? 'hidden' : ''}>
        <div class="шапка__бренд">
          <span class="логотип">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="44" height="44" role="img" aria-label="Логотип визуализатора алгоритмов">
              <rect width="64" height="64" rx="12" fill="#0b3d2e"/>
              <rect x="10" y="36" width="8" height="18" fill="#7dcea0"/>
              <rect x="22" y="24" width="8" height="30" fill="#52b788"/>
              <rect x="34" y="16" width="8" height="38" fill="#40916c"/>
              <rect x="46" y="28" width="8" height="26" fill="#95d5b2"/>
              <path d="M12 14h40" stroke="#d8f3dc" stroke-width="3" stroke-linecap="round"/>
              <circle cx="48" cy="14" r="4" fill="#ffe66d"/>
            </svg>
          </span>
          <div>
            <p class="шапка__метка">Алгоритмы и потоки данных</p>
            <h1>Визуализатор алгоритмов</h1>
          </div>
        </div>
        <p class="шапка__описание">
          Оживите компьютерные науки: сортировки и поиск пути с звуком и пошаговой анимацией.
        </p>
        <nav class="навигация" aria-label="Разделы приложения">
          <button type="button" id="нав-визуализация" class="навигация__кнопка навигация__кнопка--активна" aria-current="page" aria-label="Открыть визуализацию">
            Визуализация
          </button>
          <button type="button" id="нав-теория" class="навигация__кнопка" aria-label="Открыть теорию и описание">
            Теория / Описание
          </button>
        </nav>
      </header>

      <div id="страница-визуализация" class="страница">
        <main id="основной-контент" class="основное основное--с-плейлистом">
          <aside class="панель" aria-label="Панель управления">
            <section class="блок" aria-labelledby="заголовок-алгоритм">
              <h2 id="заголовок-алгоритм">Алгоритм</h2>
              <label class="поле">
                <span class="поле__метка">Выберите алгоритм</span>
                <select id="выбор-алгоритма" aria-label="Выбор алгоритма">
                  <option value="пузырьковая">${АЛГОРИТМЫ_ПОДПИСИ.пузырьковая}</option>
                  <option value="быстрая">${АЛГОРИТМЫ_ПОДПИСИ.быстрая}</option>
                  <option value="дейкстра">${АЛГОРИТМЫ_ПОДПИСИ.дейкстра}</option>
                </select>
              </label>
            </section>

            <section class="блок" aria-labelledby="заголовок-скорость">
              <h2 id="заголовок-скорость">Скорость</h2>
              <label class="поле">
                <span class="поле__метка">
                  Скорость анимации:
                  <strong id="значение-скорости">${настройки.скорость}</strong>
                </span>
                <input
                  id="ползунок-скорости"
                  type="range"
                  min="1"
                  max="100"
                  value="${настройки.скорость}"
                  aria-label="Ползунок скорости анимации"
                />
              </label>
              <label class="переключатель">
                <input
                  id="переключатель-звука"
                  type="checkbox"
                  ${настройки.звукВключён ? 'checked' : ''}
                  aria-label="Включить звуковые эффекты"
                />
                <span>Звуковые эффекты</span>
              </label>
            </section>

            <section class="блок блок--сортировка" aria-labelledby="заголовок-массив">
              <h2 id="заголовок-массив">Массив</h2>
              <label class="поле">
                <span class="поле__метка">Свои числа (через запятую)</span>
                <input
                  id="поле-массива"
                  type="text"
                  value="${настройки.массив.join(', ')}"
                  placeholder="Например: 5, 3, 8, 1, 2"
                  aria-label="Ввод пользовательского массива"
                  autocomplete="off"
                />
              </label>
              <div class="ряд-кнопок">
                <button type="button" id="кнопка-применить-массив" class="кнопка кнопка--вторичная" aria-label="Применить массив">
                  Применить
                </button>
                <button type="button" id="кнопка-случайный" class="кнопка кнопка--вторичная" aria-label="Сгенерировать случайный массив">
                  Случайный
                </button>
              </div>
              <label class="поле поле--файл">
                <span class="поле__метка">Загрузить из файла (.json / .txt)</span>
                <input
                  id="поле-файла"
                  type="file"
                  accept=".json,.txt,application/json,text/plain"
                  aria-label="Загрузить массив из файла"
                />
              </label>
            </section>

            <section class="блок блок--сетка" hidden aria-labelledby="заголовок-сетка">
              <h2 id="заголовок-сетка">Сетка</h2>
              <p class="подсказка">Кликайте по клеткам, чтобы ставить стены. Перетаскивание рисует стену.</p>
              <div class="ряд-кнопок" role="group" aria-label="Режим редактирования сетки">
                <button type="button" id="режим-стена" class="кнопка кнопка--вторичная кнопка--активна" aria-pressed="true" aria-label="Режим стены">
                  Стены
                </button>
                <button type="button" id="режим-старт" class="кнопка кнопка--вторичная" aria-pressed="false" aria-label="Поставить старт">
                  Старт
                </button>
                <button type="button" id="режим-финиш" class="кнопка кнопка--вторичная" aria-pressed="false" aria-label="Поставить финиш">
                  Финиш
                </button>
              </div>
              <label class="поле">
                <span class="поле__метка">Размер сетки: <strong id="значение-сетки">${настройки.размерСетки}</strong></span>
                <input
                  id="ползунок-сетки"
                  type="range"
                  min="8"
                  max="40"
                  value="${настройки.размерСетки}"
                  aria-label="Размер сетки"
                />
              </label>
              <button type="button" id="кнопка-очистить-сетку" class="кнопка кнопка--вторичная" aria-label="Очистить сетку">
                Очистить сетку
              </button>
            </section>

            <section class="блок" aria-labelledby="заголовок-управление">
              <h2 id="заголовок-управление">Управление</h2>
              <div class="ряд-кнопок ряд-кнопок--основное">
                <button type="button" id="кнопка-старт" class="кнопка кнопка--основная" aria-label="Запустить визуализацию">
                  Запустить
                </button>
                <button type="button" id="кнопка-пауза" class="кнопка кнопка--вторичная" aria-label="Пауза" disabled>
                  Пауза
                </button>
                <button type="button" id="кнопка-шаг" class="кнопка кнопка--вторичная" aria-label="Один шаг">
                  Шаг
                </button>
                <button type="button" id="кнопка-сброс" class="кнопка кнопка--вторичная" aria-label="Сбросить">
                  Сброс
                </button>
              </div>
            </section>

            <section class="блок" aria-labelledby="заголовок-встройка">
              <h2 id="заголовок-встройка">Встраивание</h2>
              <p class="подсказка">Скопируйте код виджета для образовательной платформы.</p>
              <button type="button" id="кнопка-встройка" class="кнопка кнопка--вторичная" aria-label="Скопировать код встраивания">
                Скопировать код виджета
              </button>
            </section>
          </aside>

          <section class="сцена" aria-label="Область визуализации">
            <div class="счётчики" role="status" aria-live="polite">
              <div class="счётчик">
                <span class="счётчик__метка">Шаги</span>
                <strong id="счётчик-шаги">0</strong>
              </div>
              <div class="счётчик">
                <span class="счётчик__метка">Сравнения</span>
                <strong id="счётчик-сравнения">0</strong>
              </div>
              <div class="счётчик">
                <span class="счётчик__метка">Перестановки</span>
                <strong id="счётчик-перестановки">0</strong>
              </div>
            </div>
            <p id="статус" class="статус" role="status" aria-live="polite">Готов к запуску</p>
            <div class="холст-обёртка">
              <canvas id="холст" role="img" aria-label="Холст визуализации алгоритма"></canvas>
            </div>
            <div class="легенда" id="легенда-сортировка">
              <span><i class="лег лег--столб"></i> Элемент</span>
              <span><i class="лег лег--активный"></i> Сравнение</span>
              <span><i class="лег лег--опора"></i> Опора (быстрая)</span>
              <span><i class="лег лег--готово"></i> Уже на месте</span>
            </div>
            <div class="легенда" id="легенда-сетка" hidden>
              <span><i class="лег лег--старт"></i> Старт</span>
              <span><i class="лег лег--финиш"></i> Финиш</span>
              <span><i class="лег лег--стена"></i> Стена</span>
              <span><i class="лег лег--посещение"></i> Посещено</span>
              <span><i class="лег лег--путь"></i> Путь</span>
              <span>Цифры — расстояние от старта</span>
            </div>
          </section>

          <aside class="плейлист" aria-label="Плейлист алгоритмов" ${встройка ? 'hidden' : ''}>
            <h2 id="заголовок-плейлист">Плейлист алгоритмов</h2>
            <p class="подсказка">Отметьте алгоритмы — они прогонятся подряд автоматически.</p>
            <div id="плейлист-список" class="плейлист__список" role="group" aria-labelledby="заголовок-плейлист">
              ${разметкаПунктовПлейлиста(начальныйПлейлист)}
            </div>
            <p id="плейлист-порядок" class="плейлист__порядок" aria-live="polite">
              ${подписьПлейлиста(начальныйПлейлист)}
            </p>
            <p id="плейлист-статус" class="плейлист__статус" role="status" aria-live="polite">
              Плейлист готов
            </p>
            <div class="ряд-кнопок">
              <button type="button" id="кнопка-плейлист-старт" class="кнопка кнопка--основная" aria-label="Запустить плейлист">
                Запустить плейлист
              </button>
              <button type="button" id="кнопка-плейлист-стоп" class="кнопка кнопка--вторичная" aria-label="Остановить плейлист" disabled>
                Остановить
              </button>
            </div>
          </aside>
        </main>
      </div>

      <div id="страница-теория" class="страница" hidden>
        <main class="теория" aria-label="Теория и описание алгоритмов">
          <h2>Теория / Описание</h2>
          <p class="теория__вводная">
            Краткие объяснения алгоритмов визуализатора: идея, шаги, сложность и что смотреть на анимации.
          </p>
          <div class="теория__содержание">
            ${htmlТеории()}
          </div>
          <button type="button" id="кнопка-к-визуализации" class="кнопка кнопка--основная" aria-label="Вернуться к визуализации">
            К визуализации
          </button>
        </main>
      </div>

      <div id="уведомления" class="уведомления" aria-live="polite"></div>
    </div>
  `;

  const выбор = корень.querySelector('#выбор-алгоритма') as HTMLSelectElement;
  const ползунок = корень.querySelector('#ползунок-скорости') as HTMLInputElement;
  const значениеСкорости = корень.querySelector('#значение-скорости') as HTMLElement;
  const звук = корень.querySelector('#переключатель-звука') as HTMLInputElement;
  const полеМассива = корень.querySelector('#поле-массива') as HTMLInputElement;
  const полеФайла = корень.querySelector('#поле-файла') as HTMLInputElement;
  const ползунокСетки = корень.querySelector('#ползунок-сетки') as HTMLInputElement;
  const значениеСетки = корень.querySelector('#значение-сетки') as HTMLElement;
  const холст = корень.querySelector('#холст') as HTMLCanvasElement;
  const страницаВиз = корень.querySelector('#страница-визуализация') as HTMLElement;
  const страницаТеория = корень.querySelector('#страница-теория') as HTMLElement;
  const навВиз = корень.querySelector('#нав-визуализация') as HTMLButtonElement;
  const навТеория = корень.querySelector('#нав-теория') as HTMLButtonElement;

  выбор.value = настройки.алгоритм;

  выбор.addEventListener('change', () => {
    обработчики.наСменуАлгоритма(выбор.value as ТипАлгоритма);
  });

  ползунок.addEventListener('input', () => {
    значениеСкорости.textContent = ползунок.value;
    обработчики.наСменуСкорости(Number(ползунок.value));
  });

  звук.addEventListener('change', () => {
    обработчики.наПереключениеЗвука(звук.checked);
  });

  корень.querySelector('#кнопка-применить-массив')!.addEventListener('click', () => {
    обработчики.наПрименитьМассив(полеМассива.value);
  });

  корень.querySelector('#кнопка-случайный')!.addEventListener('click', () => {
    обработчики.наСлучайныйМассив();
  });

  полеФайла.addEventListener('change', () => {
    const файл = полеФайла.files?.[0];
    if (файл) {
      обработчики.наЗагрузитьФайл(файл);
      полеФайла.value = '';
    }
  });

  полеМассива.addEventListener('keydown', (событие) => {
    if (событие.key === 'Enter') {
      обработчики.наПрименитьМассив(полеМассива.value);
    }
  });

  const режимы = [
    ['режим-стена', 'стена'],
    ['режим-старт', 'старт'],
    ['режим-финиш', 'финиш'],
  ] as const;

  режимы.forEach(([id, режим]) => {
    корень.querySelector(`#${id}`)!.addEventListener('click', () => {
      режимы.forEach(([другойId]) => {
        const кнопка = корень.querySelector(`#${другойId}`) as HTMLButtonElement;
        const активна = другойId === id;
        кнопка.classList.toggle('кнопка--активна', активна);
        кнопка.setAttribute('aria-pressed', активна ? 'true' : 'false');
      });
      обработчики.наРежимСетки(режим);
    });
  });

  корень.querySelector('#кнопка-очистить-сетку')!.addEventListener('click', () => {
    обработчики.наОчиститьСетку();
  });

  ползунокСетки.addEventListener('input', () => {
    значениеСетки.textContent = ползунокСетки.value;
    обработчики.наСменитьРазмерСетки(Number(ползунокСетки.value));
  });

  корень.querySelector('#кнопка-старт')!.addEventListener('click', () => {
    обработчики.наСтарт();
  });
  корень.querySelector('#кнопка-пауза')!.addEventListener('click', () => {
    обработчики.наПауза();
  });
  корень.querySelector('#кнопка-шаг')!.addEventListener('click', () => {
    обработчики.наШаг();
  });
  корень.querySelector('#кнопка-сброс')!.addEventListener('click', () => {
    обработчики.наСброс();
  });
  корень.querySelector('#кнопка-встройка')!.addEventListener('click', () => {
    обработчики.наКопироватьВстройку();
  });

  const собратьПлейлистИзЧекбоксов = (): ТипАлгоритма[] => {
    const все: ТипАлгоритма[] = ['пузырьковая', 'быстрая', 'дейкстра'];
    return все.filter((алгоритм) => {
      const чек = корень.querySelector(
        `.плейлист__чекбокс[data-алгоритм="${алгоритм}"]`,
      ) as HTMLInputElement | null;
      return Boolean(чек?.checked);
    });
  };

  const привязатьЧекбоксыПлейлиста = () => {
    корень.querySelectorAll('.плейлист__чекбокс').forEach((элемент) => {
      элемент.addEventListener('change', () => {
        обработчики.наИзменениеПлейлиста(собратьПлейлистИзЧекбоксов());
      });
    });
  };
  привязатьЧекбоксыПлейлиста();

  корень.querySelector('#кнопка-плейлист-старт')!.addEventListener('click', () => {
    обработчики.наЗапускПлейлиста();
  });
  корень.querySelector('#кнопка-плейлист-стоп')!.addEventListener('click', () => {
    обработчики.наОстановкуПлейлиста();
  });

  const показатьСтраницу = (страница: СтраницаПриложения) => {
    const теория = страница === 'теория';
    страницаВиз.hidden = теория;
    страницаТеория.hidden = !теория;
    навВиз.classList.toggle('навигация__кнопка--активна', !теория);
    навТеория.classList.toggle('навигация__кнопка--активна', теория);
    навВиз.setAttribute('aria-current', теория ? 'false' : 'page');
    навТеория.setAttribute('aria-current', теория ? 'page' : 'false');
  };

  навВиз.addEventListener('click', () => обработчики.наСменуСтраницы('визуализация'));
  навТеория.addEventListener('click', () => обработчики.наСменуСтраницы('теория'));
  корень.querySelector('#кнопка-к-визуализации')!.addEventListener('click', () => {
    обработчики.наСменуСтраницы('визуализация');
  });

  const обновитьСчётчики = (
    шаги: number,
    сравнения: number,
    перестановки: number,
  ) => {
    (корень.querySelector('#счётчик-шаги') as HTMLElement).textContent =
      String(шаги);
    (корень.querySelector('#счётчик-сравнения') as HTMLElement).textContent =
      String(сравнения);
    (корень.querySelector('#счётчик-перестановки') as HTMLElement).textContent =
      String(перестановки);
  };

  const обновитьСтатус = (текст: string) => {
    (корень.querySelector('#статус') as HTMLElement).textContent = текст;
  };

  const обновитьВидимостьПанелей = (алгоритм: ТипАлгоритма) => {
    const сортировка = алгоритм !== 'дейкстра';
    (корень.querySelector('.блок--сортировка') as HTMLElement).hidden = !сортировка;
    (корень.querySelector('.блок--сетка') as HTMLElement).hidden = сортировка;
    (корень.querySelector('#легенда-сортировка') as HTMLElement).hidden = !сортировка;
    (корень.querySelector('#легенда-сетка') as HTMLElement).hidden = сортировка;
  };

  const установитьСостояниеКнопок = (состояние: {
    идёт: boolean;
    пауза: boolean;
  }) => {
    const старт = корень.querySelector('#кнопка-старт') as HTMLButtonElement;
    const пауза = корень.querySelector('#кнопка-пауза') as HTMLButtonElement;
    старт.disabled = состояние.идёт && !состояние.пауза;
    пауза.disabled = !состояние.идёт;
    пауза.textContent = состояние.пауза ? 'Продолжить' : 'Пауза';
    старт.textContent =
      состояние.идёт && состояние.пауза ? 'Продолжить' : 'Запустить';
  };

  const обновитьПлейлист = (
    элементы: ТипАлгоритма[],
    текущийИндекс: number,
    активен: boolean,
  ) => {
    const список = корень.querySelector('#плейлист-список') as HTMLElement;
    список.innerHTML = разметкаПунктовПлейлиста(элементы);
    привязатьЧекбоксыПлейлиста();

    (корень.querySelector('#плейлист-порядок') as HTMLElement).textContent =
      подписьПлейлиста(элементы);

    const статус = корень.querySelector('#плейлист-статус') as HTMLElement;
    if (активен && текущийИндекс >= 0 && элементы[текущийИндекс]) {
      статус.textContent = `Сейчас: ${АЛГОРИТМЫ_ПОДПИСИ[элементы[текущийИндекс]!]} (${текущийИндекс + 1}/${элементы.length})`;
    } else if (активен) {
      статус.textContent = 'Плейлист воспроизводится…';
    } else {
      статус.textContent = 'Плейлист готов';
    }

    const стартПл = корень.querySelector('#кнопка-плейлист-старт') as HTMLButtonElement;
    const стопПл = корень.querySelector('#кнопка-плейлист-стоп') as HTMLButtonElement;
    стартПл.disabled = активен;
    стопПл.disabled = !активен;

    список.querySelectorAll('.плейлист__пункт').forEach((пункт) => {
      const алгоритм = (пункт.querySelector('.плейлист__чекбокс') as HTMLInputElement)
        .dataset['алгоритм'] as ТипАлгоритма | undefined;
      if (!алгоритм) return;
      const индексВПлейлисте = элементы.indexOf(алгоритм);
      пункт.classList.toggle(
        'плейлист__пункт--текущий',
        активен && индексВПлейлисте === текущийИндекс,
      );
    });
  };

  const синхронизироватьВыборАлгоритма = (алгоритм: ТипАлгоритма) => {
    выбор.value = алгоритм;
  };

  обновитьВидимостьПанелей(настройки.алгоритм);

  return {
    холст,
    обновитьСчётчики,
    обновитьСтатус,
    обновитьВидимостьПанелей,
    установитьСостояниеКнопок,
    получитьПолеМассива: () => полеМассива,
    показатьСтраницу,
    обновитьПлейлист,
    синхронизироватьВыборАлгоритма,
  };
}

export function кодВстраивания(базовыйUrl: string): string {
  const url = `${базовыйUrl}#встройка=1`;
  return `<iframe src="${url}" title="Визуализатор алгоритмов" width="100%" height="640" style="border:0;border-radius:16px;overflow:hidden" loading="lazy" allow="autoplay"></iframe>`;
}
