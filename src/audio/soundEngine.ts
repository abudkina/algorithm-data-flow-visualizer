/** Звуковой движок на Web Audio API */

export type ТипЗвука = 'тик' | 'свист' | 'динь' | 'ошибка';

export class ЗвуковойДвижок {
  private контекст: AudioContext | null = null;
  private включён = true;
  private последнийТик = 0;

  установитьВключён(значение: boolean): void {
    this.включён = значение;
  }

  async разблокировать(): Promise<void> {
    const ctx = this.получитьКонтекст();
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
  }

  private получитьКонтекст(): AudioContext {
    if (!this.контекст) {
      this.контекст = new AudioContext();
    }
    return this.контекст;
  }

  воспроизвести(тип: ТипЗвука): void {
    if (!this.включён) {
      return;
    }

    try {
      const ctx = this.получитьКонтекст();
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }

      const сейчас = ctx.currentTime;

      // Ограничение частоты тиков, чтобы не перегружать звук
      if (тип === 'тик' && сейчас - this.последнийТик < 0.03) {
        return;
      }
      if (тип === 'тик') {
        this.последнийТик = сейчас;
      }

      switch (тип) {
        case 'тик':
          this.тон(ctx, 880, 0.025, 0.03, 'square');
          break;
        case 'свист':
          this.свист(ctx);
          break;
        case 'динь':
          this.победный(ctx);
          break;
        case 'ошибка':
          this.тон(ctx, 180, 0.08, 0.12, 'sawtooth');
          break;
      }
    } catch {
      // Звук необязателен — молча игнорируем сбои AudioContext
    }
  }

  private тон(
    ctx: AudioContext,
    частота: number,
    длительность: number,
    громкость: number,
    тип: OscillatorType,
  ): void {
    const осц = ctx.createOscillator();
    const усиление = ctx.createGain();
    осц.type = тип;
    осц.frequency.value = частота;
    усиление.gain.setValueAtTime(громкость, ctx.currentTime);
    усиление.gain.exponentialRampToValueAtTime(
      0.001,
      ctx.currentTime + длительность,
    );
    осц.connect(усиление);
    усиление.connect(ctx.destination);
    осц.start();
    осц.stop(ctx.currentTime + длительность);
  }

  private свист(ctx: AudioContext): void {
    const осц = ctx.createOscillator();
    const усиление = ctx.createGain();
    осц.type = 'sine';
    осц.frequency.setValueAtTime(420, ctx.currentTime);
    осц.frequency.exponentialRampToValueAtTime(920, ctx.currentTime + 0.08);
    усиление.gain.setValueAtTime(0.06, ctx.currentTime);
    усиление.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
    осц.connect(усиление);
    усиление.connect(ctx.destination);
    осц.start();
    осц.stop(ctx.currentTime + 0.1);
  }

  private победный(ctx: AudioContext): void {
    const ноты = [523.25, 659.25, 783.99];
    ноты.forEach((частота, индекс) => {
      const старт = ctx.currentTime + индекс * 0.09;
      const осц = ctx.createOscillator();
      const усиление = ctx.createGain();
      осц.type = 'triangle';
      осц.frequency.value = частота;
      усиление.gain.setValueAtTime(0.001, старт);
      усиление.gain.exponentialRampToValueAtTime(0.1, старт + 0.02);
      усиление.gain.exponentialRampToValueAtTime(0.001, старт + 0.18);
      осц.connect(усиление);
      усиление.connect(ctx.destination);
      осц.start(старт);
      осц.stop(старт + 0.2);
    });
  }
}

export const звук = new ЗвуковойДвижок();
