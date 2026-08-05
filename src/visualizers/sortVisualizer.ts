import type { СобытиеСортировки } from '../types';

export interface СостояниеСортировки {
  массив: number[];
  активные: number[];
  опоры: number[];
  завершено: boolean;
}

const ЦВЕТА = {
  фон: '#071a14',
  столб: '#2d6a4f',
  активный: '#ffe66d',
  опора: '#f4a261',
  готово: '#95d5b2',
  текст: '#d8f3dc',
};

/** Отрисовка столбчатой диаграммы сортировки на Canvas */
export class ВизуализаторСортировки {
  private холст: HTMLCanvasElement;
  private контекст: CanvasRenderingContext2D;
  private состояние: СостояниеСортировки = {
    массив: [],
    активные: [],
    опоры: [],
    завершено: false,
  };

  constructor(холст: HTMLCanvasElement) {
    const ctx = холст.getContext('2d');
    if (!ctx) {
      throw new Error('Не удалось получить контекст холста');
    }
    this.холст = холст;
    this.контекст = ctx;
  }

  установитьМассив(массив: number[]): void {
    this.состояние = {
      массив: [...массив],
      активные: [],
      опоры: [],
      завершено: false,
    };
    this.отрисовка();
  }

  применитьСобытие(событие: СобытиеСортировки): void {
    this.состояние.массив = [...событие.массив];
    this.состояние.активные =
      событие.тип === 'сравнение' || событие.тип === 'перестановка'
        ? [...событие.индексы]
        : [];
    this.состояние.опоры =
      событие.тип === 'разделитель' ? [...событие.индексы] : [];
    this.состояние.завершено = событие.тип === 'готово';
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
    const { width, height } = this.холст;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const ш = width / dpr;
    const в = height / dpr;
    const ctx = this.контекст;
    const массив = this.состояние.массив;

    ctx.clearRect(0, 0, ш, в);
    ctx.fillStyle = ЦВЕТА.фон;
    ctx.fillRect(0, 0, ш, в);

    if (массив.length === 0) {
      ctx.fillStyle = ЦВЕТА.текст;
      ctx.font = '16px Manrope, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Массив пуст', ш / 2, в / 2);
      return;
    }

    const отступ = 12;
    const доступнаяШирина = ш - отступ * 2;
    const доступнаяВысота = в - отступ * 2 - 20;
    const ширинаСтолбца = доступнаяШирина / массив.length;
    const максимум = Math.max(...массив, 1);

    массив.forEach((значение, индекс) => {
      const высотаСтолбца = (значение / максимум) * доступнаяВысота;
      const x = отступ + индекс * ширинаСтолбца;
      const y = отступ + (доступнаяВысота - высотаСтолбца);

      let цвет = ЦВЕТА.столб;
      if (this.состояние.завершено) {
        цвет = ЦВЕТА.готово;
      } else if (this.состояние.опоры.includes(индекс)) {
        цвет = ЦВЕТА.опора;
      } else if (this.состояние.активные.includes(индекс)) {
        цвет = ЦВЕТА.активный;
      }

      const радиус = Math.min(6, ширинаСтолбца / 4);
      this.скруглённыйПрямоугольник(
        x + 2,
        y,
        Math.max(ширинаСтолбца - 4, 2),
        высотаСтолбца,
        радиус,
        цвет,
      );

      if (ширинаСтолбца > 22) {
        ctx.fillStyle = ЦВЕТА.текст;
        ctx.font = `600 ${Math.min(12, ширинаСтолбца - 4)}px JetBrains Mono, monospace`;
        ctx.textAlign = 'center';
        ctx.fillText(
          String(значение),
          x + ширинаСтолбца / 2,
          в - 8,
        );
      }
    });
  }

  private скруглённыйПрямоугольник(
    x: number,
    y: number,
    w: number,
    h: number,
    r: number,
    цвет: string,
  ): void {
    const ctx = this.контекст;
    const радиус = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + радиус, y);
    ctx.arcTo(x + w, y, x + w, y + h, радиус);
    ctx.arcTo(x + w, y + h, x, y + h, радиус);
    ctx.arcTo(x, y + h, x, y, радиус);
    ctx.arcTo(x, y, x + w, y, радиус);
    ctx.closePath();
    ctx.fillStyle = цвет;
    ctx.fill();
  }
}
