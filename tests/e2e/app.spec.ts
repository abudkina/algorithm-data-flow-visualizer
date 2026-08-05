import { test, expect } from '@playwright/test';

test.describe('Критические сценарии', () => {
  test('главная страница открывается на русском', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Визуализатор алгоритмов' })).toBeVisible();
    await expect(page.getByLabel('Выбор алгоритма')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Запустить визуализацию' })).toBeVisible();
  });

  test('применяет пользовательский массив и запускает пузырьковую сортировку', async ({
    page,
  }) => {
    await page.goto('/');
    await page.getByLabel('Выбор алгоритма').selectOption('пузырьковая');
    await page.getByLabel('Ввод пользовательского массива').fill('5, 1, 4, 2');
    await page.getByRole('button', { name: 'Применить массив' }).click();
    await expect(page.getByText('Массив применён')).toBeVisible();

    await page.getByLabel('Ползунок скорости анимации').fill('100');
    await page.getByRole('button', { name: 'Запустить визуализацию' }).click();

    await expect(page.getByRole('status').filter({ hasText: /Сортировка завершена|Воспроизведение|Сравнение|Перестановка|Готово/ })).toBeVisible({
      timeout: 20_000,
    });
    await expect(page.locator('#счётчик-шаги')).not.toHaveText('0', { timeout: 20_000 });
  });

  test('валидирует некорректный массив на русском', async ({ page }) => {
    await page.goto('/');
    await page.getByLabel('Ввод пользовательского массива').fill('1, abc, 3');
    await page.getByRole('button', { name: 'Применить массив' }).click();
    await expect(page.getByRole('alert')).toContainText('не является числом');
  });

  test('переключает алгоритм на Дейкстру и запускает поиск пути', async ({
    page,
  }) => {
    await page.goto('/');
    await page.getByLabel('Выбор алгоритма').selectOption('дейкстра');
    await expect(page.getByRole('heading', { name: 'Сетка' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Режим стены' })).toBeVisible();

    await page.getByLabel('Ползунок скорости анимации').fill('100');
    await page.getByRole('button', { name: 'Запустить визуализацию' }).click();

    await expect(page.locator('#статус')).toContainText(/Путь найден|Готово|Обход/, {
      timeout: 30_000,
    });
  });

  test('кнопки паузы, шага и сброса работают', async ({ page }) => {
    await page.goto('/');
    await page.getByLabel('Ползунок скорости анимации').fill('1');
    await page.getByRole('button', { name: 'Запустить визуализацию' }).click();
    await page.getByRole('button', { name: 'Пауза' }).click();
    await expect(page.locator('#статус')).toHaveText('Пауза');

    await page.getByRole('button', { name: 'Один шаг' }).click();
    await page.getByRole('button', { name: 'Сбросить' }).click();
    await expect(page.locator('#статус')).toContainText('Сброшено');
    await expect(page.locator('#счётчик-шаги')).toHaveText('0');
  });

  test('копирует код встраиваемого виджета', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/');
    await page.getByRole('button', { name: 'Скопировать код встраивания' }).click();
    await expect(page.getByText('Код виджета скопирован')).toBeVisible();
  });

  test('адаптивность на ширине 320px', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 720 });
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Визуализатор алгоритмов' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Запустить визуализацию' })).toBeVisible();
    const панель = page.locator('.панель');
    await expect(панель).toBeVisible();
  });

  test('открывает страницу Теория / Описание', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Открыть теорию и описание' }).click();
    await expect(page.getByRole('heading', { name: 'Теория / Описание' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Пузырьковая сортировка' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Быстрая сортировка' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Поиск пути (Дейкстра)' })).toBeVisible();
    await page.getByRole('button', { name: 'Вернуться к визуализации' }).click();
    await expect(page.getByRole('button', { name: 'Запустить визуализацию' })).toBeVisible();
  });

  test('плейлист показывает сайдбар и валидирует пустой список', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Плейлист алгоритмов' })).toBeVisible();

    for (const имя of [
      'Включить в плейлист: Пузырьковая сортировка',
      'Включить в плейлист: Быстрая сортировка',
      'Включить в плейлист: Поиск пути (Дейкстра)',
    ]) {
      const чек = page.getByLabel(имя);
      if (await чек.isChecked()) {
        await чек.uncheck();
      }
    }

    await page.getByRole('button', { name: 'Запустить плейлист' }).click();
    await expect(page.getByRole('alert')).toContainText('Плейлист пуст');
  });

  test('плейлист автоматически запускает отмеченные алгоритмы', async ({ page }) => {
    await page.goto('/');
    await page.getByLabel('Ползунок скорости анимации').fill('100');

    for (const имя of [
      'Включить в плейлист: Пузырьковая сортировка',
      'Включить в плейлист: Быстрая сортировка',
      'Включить в плейлист: Поиск пути (Дейкстра)',
    ]) {
      const чек = page.getByLabel(имя);
      if (await чек.isChecked()) {
        await чек.uncheck();
      }
    }

    await page.getByLabel('Включить в плейлист: Пузырьковая сортировка').check();
    await page.getByLabel('Ввод пользовательского массива').fill('3, 1, 2');
    await page.getByRole('button', { name: 'Применить массив' }).click();
    await page.getByRole('button', { name: 'Запустить плейлист' }).click();

    await expect(page.getByText('Плейлист запущен')).toBeVisible();
    await expect(page.locator('#плейлист-статус')).toContainText('Сейчас:');
    await expect(page.locator('#статус')).toContainText(/Плейлист|Сортировка|Сравнение|Перестановка|Готово|завершена/, {
      timeout: 25_000,
    });
    await expect(page.locator('#уведомления')).toContainText('Плейлист завершён', {
      timeout: 30_000,
    });
  });
});
