import { Module } from '@nestjs/common';
import { MonthService } from './month.service';
import { PrismaModule } from '~/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  providers: [MonthService],
  exports: [MonthService],
})
export class MonthModule {}
