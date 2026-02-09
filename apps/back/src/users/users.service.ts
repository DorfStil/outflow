import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import type { CreateUserDto } from './dto/create-user';
import { genSalt, hash } from 'bcryptjs';

@Injectable()
export class UsersService {
  constructor(private readonly prismaService: PrismaService) {}

  async findAll() {
    return this.prismaService.user.findMany({
      omit: {
        password: true,
      }
    });
  }

  async findById(userId: string, hasPassword: boolean) {
    return this.prismaService.user.findUnique({
      where: {
        id: userId,
      },
      omit: {
        password: !hasPassword,
      }
    });
  }

  async create(userDto: CreateUserDto) {
    const salt = await genSalt(10);
    return this.prismaService.user.create({
      data: {
        email: userDto.email,
        password: await hash(userDto.password, salt),
      },
    });
  }

  async delete(userId: string) {
    await this.prismaService.user.delete({
      where: {
        id: userId,
      },
    });
  }
}
