import { Injectable } from '@nestjs/common';
import { PrismaService } from '~/prisma/prisma.service';

@Injectable()
export class MonthService {
  constructor(private readonly prismaService: PrismaService) { }

  async upsertMonth() {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;

    await this.prismaService.month.upsert({
      where: {
        year_month: { year, month },
      },
      update: {},
      create: { year, month },
    });
  }
}
