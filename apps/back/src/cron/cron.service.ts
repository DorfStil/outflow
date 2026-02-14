import { Injectable } from '@nestjs/common';
import { MonthService } from '~/month/month.service';
import cron from 'node-cron';

@Injectable()
export class CronService {
  constructor(private readonly monthService: MonthService) {}

  /**
   * 5 0 * * *
   * │ │ │ │ │
   * │ │ │ │ └─ любой день недели
   * │ │ │ └── любой месяц
   * │ │ └──── любой день месяца
   * │ └────── 0 часов (полночь)
   * └──────── 5 минут
   */

  private async runEnsureMonth(source: 'INIT' | 'CRON') {
    try {
      await this.monthService.upsertMonth();
      console.log(`[${source}] Текущий месяц добавлен в базу`);
    } catch (error) {
      console.error(`[${source}] Ошибка добавления месяца`, error);
    }
  }

  async startCronJobs() {
    await this.runEnsureMonth('INIT');

    // каждый день в 00:05
    cron.schedule('5 0 * * *', async () => {
      await this.runEnsureMonth('CRON');
    });
  }
}
