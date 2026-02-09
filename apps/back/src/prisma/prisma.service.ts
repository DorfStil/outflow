import {
  Injectable,
  Logger,
  type OnModuleDestroy,
  type OnModuleInit,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  private readonly logger = new Logger(PrismaService.name);

  constructor(private readonly config: ConfigService) {
    const connectionString = config.get<string>('DATABASE_URL');
    const adapter = new PrismaPg({ connectionString });
    super({ adapter, errorFormat: 'pretty' });

    if (!connectionString) {
      this.logger.error('Отсутствует переменная окружения DATABASE_URL');
    }
  }

  async connect() {
    try {
      await this.$connect();
      /* Тестирование подключения из-за lazy-loading в PG-ADAPTER */
      await this.$queryRawUnsafe('SELECT 1');
      this.logger.log('Соединение с БД установлено');
    } catch (error) {
      if (error instanceof Error) {
        this.logger.error('Ошибка подключения к БД: ' + error.message);
        throw error;
      }

      this.logger.error('Ошибка подключения к БД: неизвестная ошибка');
      throw new Error('Неизвестная ошибка подключения к БД');
    }
  }

  async disconnect() {
    await this.$disconnect();
    this.logger.log('Соединение с БД отключено');
  }

  async onModuleInit() {
    await this.connect();
  }

  async onModuleDestroy() {
    await this.disconnect();
  }
}
