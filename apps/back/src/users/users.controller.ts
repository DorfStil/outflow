import { Controller, Get, Param, Post } from '@nestjs/common';

@Controller({
  path: 'users',
  version: '1',
})
export class UsersController {
  @Get()
  findAll() {
    return 'user list';
  }

  @Get(':id')
  findById(@Param('id') id: string) {
    return `user ${id}`;
  }

  @Post()
  create(body: string) {
    return ``;
  }
}
