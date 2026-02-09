import { Logger } from '@nestjs/common';
import type { ConfigService } from '@nestjs/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';
import { PrismaService } from './prisma.service';

jest.mock('@prisma/adapter-pg', () => ({
  PrismaPg: jest.fn(),
}));

jest.mock('@prisma/client', () => ({
  PrismaClient: jest.fn(),
}));

describe('PrismaService', () => {
  let config: Pick<ConfigService, 'get'>;
  let loggerLogSpy: jest.SpyInstance;
  let loggerErrorSpy: jest.SpyInstance;
  let mockConnect: jest.Mock;
  let mockDisconnect: jest.Mock;

  const mockedPrismaPg = PrismaPg as unknown as jest.Mock;
  const mockedPrismaClient = PrismaClient as unknown as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();

    config = {
      get: jest.fn(() => 'postgresql://localhost:5432/outflow'),
    };

    mockConnect = jest.fn();
    mockDisconnect = jest.fn();
    mockedPrismaClient.mockImplementation(function (this: {
      $connect: jest.Mock;
      $disconnect: jest.Mock;
    }) {
      // Для класса-наследника нельзя возвращать новый объект из super-мока:
      // это заменит инстанс PrismaService и удалит его методы.
      this.$connect = mockConnect;
      this.$disconnect = mockDisconnect;
    });

    loggerLogSpy = jest.spyOn(Logger.prototype, 'log').mockImplementation();
    loggerErrorSpy = jest.spyOn(Logger.prototype, 'error').mockImplementation();
  });

  afterEach(() => {
    loggerLogSpy.mockRestore();
    loggerErrorSpy.mockRestore();
  });

  it('должен подключаться к БД через PrismaClient', async () => {
    const service = new PrismaService(config as ConfigService);

    await service.connect();

    expect(mockedPrismaPg).toHaveBeenCalledWith({
      connectionString: 'postgresql://localhost:5432/outflow',
    });
    expect(mockedPrismaClient).toHaveBeenCalledWith(
      expect.objectContaining({
        errorFormat: 'pretty',
      }),
    );
    expect(mockConnect).toHaveBeenCalledTimes(1);
    expect(loggerLogSpy).toHaveBeenCalledWith('Соединение с БД установлено');
  });

  it('должен логировать ошибку при неуспешном подключении', async () => {
    mockConnect.mockRejectedValueOnce(new Error('Connection failed'));
    const service = new PrismaService(config as ConfigService);

    await expect(service.connect()).rejects.toThrow('Connection failed');

    expect(mockConnect).toHaveBeenCalledTimes(1);
    expect(loggerErrorSpy).toHaveBeenCalledWith(
      'Ошибка подключения к БД: Connection failed',
    );
  });

  it('должен вызывать connect в onModuleInit', async () => {
    const service = new PrismaService(config as ConfigService);
    const connectSpy = jest.spyOn(service, 'connect').mockResolvedValue();

    await service.onModuleInit();

    expect(connectSpy).toHaveBeenCalledTimes(1);
  });

  it('должен логировать отсутствие DATABASE_URL', () => {
    config.get = jest.fn(() => undefined);

    new PrismaService(config as ConfigService);

    expect(loggerErrorSpy).toHaveBeenCalledWith(
      'Отсутствует переменная окружения DATABASE_URL',
    );
  });
});
