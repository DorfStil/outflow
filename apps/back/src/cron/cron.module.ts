import { Module } from '@nestjs/common';
import { CronService } from './cron.service';
import { MonthModule } from '~/month/month.module';

@Module({
  imports: [MonthModule],
  providers: [CronService],
  exports: [CronService],
})
export class CronModule {}
