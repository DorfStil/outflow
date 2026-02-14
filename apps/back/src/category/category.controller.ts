import { Controller, Get, Param } from '@nestjs/common';

@Controller('categories')
export class CategoryController {
  @Get()
  async findAll() {
    return await Promise.resolve(1);
  }

  @Get(':id')
  async findById(@Param('id') id: string) {
    return await Promise.resolve(id);
  }
}
