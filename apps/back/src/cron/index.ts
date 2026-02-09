import cron from 'node-cron';

import { ensureMonth } from './ensureMonth';

/**
 * 5 0 * * *
 * │ │ │ │ │
 * │ │ │ │ └─ любой день недели
 * │ │ │ └── любой месяц
 * │ │ └──── любой день месяца
 * │ └────── 0 часов (полночь)
 * └──────── 5 минут
 */

async function runEnsureMonth(source: 'INIT' | 'CRON') {
  try {
    await ensureMonth();
    console.log(`[${source}] Текущий месяц добавлен в базу`);
  } catch (error) {
    console.error(`[${source}] Ошибка добавления месяца`, error);
  }
}

export async function startCronJobs() {
  await runEnsureMonth('INIT');

  // каждый день в 00:05
  cron.schedule('5 0 * * *', async () => {
    await runEnsureMonth('CRON');
  });
}
