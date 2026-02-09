import {
  Controller,
  Get,
  Param,
  Post,
  ParseUUIDPipe,
  Body,
  Delete,
  HttpCode,
  HttpStatus,
  NotFoundException,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBody,
  ApiCreatedResponse,
  ApiConflictResponse,
  ApiNotFoundResponse,
  ApiNoContentResponse,
  ApiResponse,
} from '@nestjs/swagger';
import { CreateUserDto } from './dto/create-user';
import {
  CREATE_USER_BAD_REQUEST_ERROR,
  CREATE_USER_CONFLICT_ERROR,
  CREATE_USER_CREATED_RESPONSE,
  CREATE_USER_DTO_EXAMPLE,
} from './constants/create-user';
import { USER_NOT_FOUND_ERROR } from './constants/find-user';
import { UsersService } from './users.service';
import { USER_SUCCESSFULY_DELETED_EXAMPLE } from './constants/delete-user';

@Controller({
  path: 'users',
  version: '1',
})
export class UsersController {
  constructor(private readonly userService: UsersService) {}

  @Get()
  async findAll() {
    return await this.userService.findAll();
  }

  @Get(':id')
  @ApiNotFoundResponse(USER_NOT_FOUND_ERROR)
  async findById(@Param('id', new ParseUUIDPipe()) id: string) {
    const user = await this.userService.findById(id, false);
    if (!user) throw new NotFoundException(USER_NOT_FOUND_ERROR.description);
    return user;
  }

  @Post()
  @ApiBody({
    type: CreateUserDto,
    examples: CREATE_USER_DTO_EXAMPLE,
  })
  @ApiCreatedResponse(CREATE_USER_CREATED_RESPONSE)
  @ApiBadRequestResponse(CREATE_USER_BAD_REQUEST_ERROR)
  @ApiConflictResponse(CREATE_USER_CONFLICT_ERROR)
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CreateUserDto) {
    await this.userService.create(dto);
    return CREATE_USER_CREATED_RESPONSE.description;
  }

  @Delete(':id')
  @ApiNotFoundResponse(USER_NOT_FOUND_ERROR)
  @ApiResponse(USER_SUCCESSFULY_DELETED_EXAMPLE)
  @HttpCode(HttpStatus.OK)
  async delete(@Param('id', new ParseUUIDPipe()) id: string) {
    try {
      await this.userService.delete(id);
      return USER_SUCCESSFULY_DELETED_EXAMPLE.description;
    } catch {
      throw new NotFoundException('Пользователь не найден');
    }
  }
}
