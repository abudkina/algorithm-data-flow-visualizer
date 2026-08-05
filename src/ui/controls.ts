import type { НастройкиПриложения, ТипАлгоритма } from '../types';
import { АЛГОРИТМЫ_ПОДПИСИ } from '../types';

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
}

/** Построение DOM интерфейса на русском языке */
export function создатьИнтерфейс(
  корень: HTMLElement,
  настройки: НастройкиПриложения,
  встройка: boolean,
  обработчики: ОбработчикиUI,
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
} {
  корень.innerHTML = `
    <div class="оболочка ${встройка ? 'оболочка--встройка' : ''}">
      <header class="шапка" ${встройка ? 'hidden' : ''}>
        <div class="шапка__бренд">
          <img src="./favicon.svg" width="40" height="40" alt="Логотип визуализатора алгоритмов" />
          <div>
            <p class="шапка__метка">Алгоритмы и потоки данных</p>
            <h1>Визуализатор алгоритмов</h1>
          </div>
        </div>
        <p class="шапка__описание">
          Оживите компьютерные науки: сортировки и поиск пути с звуком и пошаговой анимацией.
        </p>
      </header>

      <main id="основной-контент" class="основное">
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
            <span><i class="лег лег--опора"></i> Опора</span>
            <span><i class="лег лег--готово"></i> Готово</span>
          </div>
          <div class="легенда" id="легенда-сетка" hidden>
            <span><i class="лег лег--старт"></i> Старт</span>
            <span><i class="лег лег--финиш"></i> Финиш</span>
            <span><i class="лег лег--стена"></i> Стена</span>
            <span><i class="лег лег--посещение"></i> Посещено</span>
            <span><i class="лег лег--путь"></i> Путь</span>
          </div>
        </section>
      </main>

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

  обновитьВидимостьПанелей(настройки.алгоритм);

  return {
    холст,
    обновитьСчётчики,
    обновитьСтатус,
    обновитьВидимостьПанелей,
    установитьСостояниеКнопок,
    получитьПолеМассива: () => полеМассива,
  };
}

export function кодВстраивания(базовыйUrl: string): string {
  const url = `${базовыйUrl}#встройка=1`;
  return `<iframe src="${url}" title="Визуализатор алгоритмов" width="100%" height="640" style="border:0;border-radius:16px;overflow:hidden" loading="lazy" allow="autoplay"></iframe>`;
}
