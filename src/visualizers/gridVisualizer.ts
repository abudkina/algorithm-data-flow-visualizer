import type { РежимСетки, ЯчейкаСетки } from '../types';
import { создатьПустуюСетку } from '../algorithms/dijkstra';

const ЦВЕТА = {
  фон: '#071a14',
  сетка: '#1b4332',
  стена: '#081c15',
  стенаОбводка: '#2d6a4f',
  старт: '#52b788',
  финиш: '#e76f51',
  посещённая: '#1d3557',
  рассмотрение: '#457b9d',
  путь: '#ffe66d',
  текущая: '#f4a261',
};

export interface СостояниеВизуализатораСетки {
  стены: boolean[][];
  старт: ЯчейкаСетки;
  финиш: ЯчейкаСетки;
  посещённые: Set<string>;
  рассмотренные: Set<string>;
  путь: Set<string>;
  текущая: ЯчейкаСетки | null;
  расстояния: Map<string, number>;
}

function ключ(я: ЯчейкаСетки): string {
  return `${я.строка},${я.столбец}`;
}

/** Визуализация сетки поиска пути */
export class ВизуализаторСетки {
  private холст: HTMLCanvasElement;
  private контекст: CanvasRenderingContext2D;
  private состояние: СостояниеВизуализатораСетки;
  private режим: РежимСетки = 'стена';
  private рисование = false;
  private значениеРисования = true;
  private слушатели: Array<() => void> = [];

  constructor(холст: HTMLCanvasElement, размер: number) {
    const ctx = холст.getContext('2d');
    if (!ctx) {
      throw new Error('Не удалось получить контекст холста');
    }
    this.холст = холст;
    this.контекст = ctx;
    this.состояние = {
      стены: создатьПустуюСетку(размер),
      старт: { строка: 1, столбец: 1 },
      финиш: { строка: размер - 2, столбец: размер - 2 },
      посещённые: new Set(),
      рассмотренные: new Set(),
      путь: new Set(),
      текущая: null,
      расстояния: new Map(),
    };
    this.привязатьСобытия();
  }

  уничтожить(): void {
    this.слушатели.forEach((отписка) => отписка());
    this.слушатели = [];
  }

  установитьРежим(режим: РежимСетки): void {
    this.режим = режим;
  }

  сброситьСетку(размер?: number): void {
    const р = размер ?? this.состояние.стены.length;
    this.состояние = {
      стены: создатьПустуюСетку(р),
      старт: { строка: 1, столбец: 1 },
      финиш: { строка: р - 2, столбец: р - 2 },
      посещённые: new Set(),
      рассмотренные: new Set(),
      путь: new Set(),
      текущая: null,
      расстояния: new Map(),
    };
    this.отрисовка();
  }

  очиститьПоиск(): void {
    this.состояние.посещённые.clear();
    this.состояние.рассмотренные.clear();
    this.состояние.путь.clear();
    this.состояние.текущая = null;
    this.состояние.расстояния.clear();
    this.отрисовка();
  }

  получитьСтены(): boolean[][] {
    return this.состояние.стены.map((ряд) => [...ряд]);
  }

  получитьСтарт(): ЯчейкаСетки {
    return { ...this.состояние.старт };
  }

  получитьФиниш(): ЯчейкаСетки {
    return { ...this.состояние.финиш };
  }

  отметитьПосещение(ячейка: ЯчейкаСетки, расстояние?: number): void {
    this.состояние.текущая = ячейка;
    this.состояние.посещённые.add(ключ(ячейка));
    if (расстояние !== undefined && Number.isFinite(расстояние)) {
      this.состояние.расстояния.set(ключ(ячейка), расстояние);
    }
    this.отрисовка();
  }

  отметитьРассмотрение(ячейка: ЯчейкаСетки, расстояние?: number): void {
    this.состояние.рассмотренные.add(ключ(ячейка));
    if (
      расстояние !== undefined &&
      Number.isFinite(расстояние) &&
      !this.состояние.расстояния.has(ключ(ячейка))
    ) {
      this.состояние.расстояния.set(ключ(ячейка), расстояние);
    }
    this.отрисовка();
  }

  показатьПуть(путь: ЯчейкаСетки[]): void {
    this.состояние.путь = new Set(путь.map(ключ));
    this.состояние.текущая = null;
    this.отрисовка();
  }

  изменитьРазмер(ширина: number, высота: number): void {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.холст.width = Math.floor(ширина * dpr);
    this.холст.height = Math.floor(высота * dpr);
    this.холст.style.width = `${ширина}px`;
    this.холст.style.height = `${высота}px`;
    this.контекст.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.отрисовка();
  }

  отрисовка(): void {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const ш = this.холст.width / dpr;
    const в = this.холст.height / dpr;
    const размер = this.состояние.стены.length;
    const ячейкаШ = ш / размер;
    const ячейкаВ = в / размер;
    const ctx = this.контекст;

    ctx.clearRect(0, 0, ш, в);
    ctx.fillStyle = ЦВЕТА.фон;
    ctx.fillRect(0, 0, ш, в);

    for (let r = 0; r < размер; r++) {
      for (let c = 0; c < размер; c++) {
        const x = c * ячейкаШ;
        const y = r * ячейкаВ;
        const к = `${r},${c}`;

        let цвет = ЦВЕТА.фон;
        if (this.состояние.стены[r]![c]) {
          цвет = ЦВЕТА.стена;
        } else if (this.состояние.путь.has(к)) {
          цвет = ЦВЕТА.путь;
        } else if (
          this.состояние.текущая?.строка === r &&
          this.состояние.текущая?.столбец === c
        ) {
          цвет = ЦВЕТА.текущая;
        } else if (this.состояние.посещённые.has(к)) {
          цвет = ЦВЕТА.посещённая;
        } else if (this.состояние.рассмотренные.has(к)) {
          цвет = ЦВЕТА.рассмотрение;
        }

        ctx.fillStyle = цвет;
        ctx.fillRect(x, y, ячейкаШ + 0.5, ячейкаВ + 0.5);

        if (this.состояние.стены[r]![c]) {
          ctx.strokeStyle = ЦВЕТА.стенаОбводка;
          ctx.strokeRect(x + 1, y + 1, ячейкаШ - 2, ячейкаВ - 2);
        }

        const дистанция = this.состояние.расстояния.get(к);
        if (
          дистанция !== undefined &&
          !this.состояние.стены[r]![c] &&
          ячейкаШ >= 16 &&
          ячейкаВ >= 16
        ) {
          ctx.fillStyle = this.состояние.путь.has(к) ? '#04110c' : '#e9f5ef';
          ctx.font = `600 ${Math.min(12, ячейкаШ * 0.42)}px JetBrains Mono, monospace`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(String(дистанция), x + ячейкаШ / 2, y + ячейкаВ / 2);
        }
      }
    }

    this.нарисоватьМаркер(this.состояние.старт, ЦВЕТА.старт, ячейкаШ, ячейкаВ, 'С');
    this.нарисоватьМаркер(this.состояние.финиш, ЦВЕТА.финиш, ячейкаШ, ячейкаВ, 'Ф');

    ctx.strokeStyle = ЦВЕТА.сетка;
    ctx.lineWidth = 1;
    for (let i = 0; i <= размер; i++) {
      ctx.beginPath();
      ctx.moveTo(i * ячейкаШ, 0);
      ctx.lineTo(i * ячейкаШ, в);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * ячейкаВ);
      ctx.lineTo(ш, i * ячейкаВ);
      ctx.stroke();
    }

    // Подпись режима
    ctx.fillStyle = '#95d5b2';
    ctx.font = '700 13px Manrope, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText('Поиск пути (Дейкстра) · цифры = расстояние от старта', 8, 16);
  }

  private нарисоватьМаркер(
    ячейка: ЯчейкаСетки,
    цвет: string,
    ячейкаШ: number,
    ячейкаВ: number,
    метка: string,
  ): void {
    const ctx = this.контекст;
    const cx = ячейка.столбец * ячейкаШ + ячейкаШ / 2;
    const cy = ячейка.строка * ячейкаВ + ячейкаВ / 2;
    const радиус = Math.min(ячейкаШ, ячейкаВ) * 0.28;
    ctx.beginPath();
    ctx.fillStyle = цвет;
    ctx.arc(cx, cy, радиус, 0, Math.PI * 2);
    ctx.fill();
    if (ячейкаШ >= 18) {
      ctx.fillStyle = '#04110c';
      ctx.font = `700 ${Math.min(11, радиус)}px Manrope, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(метка, cx, cy);
    }
  }

  private привязатьСобытия(): void {
    const поКоординатам = (событие: PointerEvent): ЯчейкаСетки | null => {
      const прямоугольник = this.холст.getBoundingClientRect();
      const x = событие.clientX - прямоугольник.left;
      const y = событие.clientY - прямоугольник.top;
      const размер = this.состояние.стены.length;
      const столбец = Math.floor((x / прямоугольник.width) * размер);
      const строка = Math.floor((y / прямоугольник.height) * размер);
      if (
        строка < 0 ||
        столбец < 0 ||
        строка >= размер ||
        столбец >= размер
      ) {
        return null;
      }
      return { строка, столбец };
    };

    const применить = (ячейка: ЯчейкаСетки): void => {
      if (this.режим === 'старт') {
        if (
          ячейка.строка === this.состояние.финиш.строка &&
          ячейка.столбец === this.состояние.финиш.столбец
        ) {
          return;
        }
        this.состояние.стены[ячейка.строка]![ячейка.столбец] = false;
        this.состояние.старт = ячейка;
        this.очиститьПоиск();
        return;
      }

      if (this.режим === 'финиш') {
        if (
          ячейка.строка === this.состояние.старт.строка &&
          ячейка.столбец === this.состояние.старт.столбец
        ) {
          return;
        }
        this.состояние.стены[ячейка.строка]![ячейка.столбец] = false;
        this.состояние.финиш = ячейка;
        this.очиститьПоиск();
        return;
      }

      if (
        (ячейка.строка === this.состояние.старт.строка &&
          ячейка.столбец === this.состояние.старт.столбец) ||
        (ячейка.строка === this.состояние.финиш.строка &&
          ячейка.столбец === this.состояние.финиш.столбец)
      ) {
        return;
      }

      this.состояние.стены[ячейка.строка]![ячейка.столбец] =
        this.значениеРисования;
      this.очиститьПоиск();
    };

    const вниз = (событие: PointerEvent) => {
      событие.preventDefault();
      this.холст.setPointerCapture(событие.pointerId);
      const ячейка = поКоординатам(событие);
      if (!ячейка) return;
      this.рисование = true;
      if (this.режим === 'стена') {
        this.значениеРисования = !this.состояние.стены[ячейка.строка]![ячейка.столбец];
      }
      применить(ячейка);
    };

    const движение = (событие: PointerEvent) => {
      if (!this.рисование || this.режим !== 'стена') return;
      const ячейка = поКоординатам(событие);
      if (!ячейка) return;
      применить(ячейка);
    };

    const вверх = () => {
      this.рисование = false;
    };

    this.холст.addEventListener('pointerdown', вниз);
    this.холст.addEventListener('pointermove', движение);
    this.холст.addEventListener('pointerup', вверх);
    this.холст.addEventListener('pointercancel', вверх);
    this.холст.addEventListener('pointerleave', вверх);

    this.слушатели.push(() => {
      this.холст.removeEventListener('pointerdown', вниз);
      this.холст.removeEventListener('pointermove', движение);
      this.холст.removeEventListener('pointerup', вверх);
      this.холст.removeEventListener('pointercancel', вверх);
      this.холст.removeEventListener('pointerleave', вверх);
    });
  }
}
