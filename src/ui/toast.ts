/** Всплывающие уведомления об ошибках и успехе */

export type ТипУведомления = 'ошибка' | 'успех' | 'инфо';

export class МенеджерУведомлений {
  private контейнер: HTMLElement;

  constructor(контейнер: HTMLElement) {
    this.контейнер = контейнер;
  }

  показать(сообщение: string, тип: ТипУведомления = 'инфо', мс = 4000): void {
    const элемент = document.createElement('div');
    элемент.className = `уведомление уведомление--${тип}`;
    элемент.setAttribute('role', тип === 'ошибка' ? 'alert' : 'status');
    элемент.textContent = сообщение;
    this.контейнер.appendChild(элемент);

    requestAnimationFrame(() => {
      элемент.classList.add('уведомление--видимо');
    });

    window.setTimeout(() => {
      элемент.classList.remove('уведомление--видимо');
      window.setTimeout(() => элемент.remove(), 280);
    }, мс);
  }
}
