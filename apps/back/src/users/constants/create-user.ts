export const CREATE_USER_DTO_EXAMPLE = {
  default: {
    summary: 'Пример создания пользователя',
    value: {
      id: '550e8400-e29b-41d4-a716-446655440000',
      email: 'user@example.com',
      password: 'StrongPass123!',
    },
  },
};

export const CREATE_USER_CREATED_RESPONSE = {
  description: 'Пользователь успешно создан',
  schema: {
    type: 'string',
    example: 'Пользователь успешно создан',
  },
};

export const CREATE_USER_BAD_REQUEST_ERROR = {
  description: 'Ошибка валидации входных данных',
  schema: {
    example: {
      statusCode: 400,
      message: ['email должен быть валидным email', 'id должен быть UUID'],
      error: 'Bad Request',
    },
  },
};

export const CREATE_USER_CONFLICT_ERROR = {
  description: 'Пользователь с таким email уже существует',
  schema: {
    example: {
      statusCode: 409,
      message: 'Пользователь с таким email уже существует',
      error: 'Conflict',
    },
  },
};
