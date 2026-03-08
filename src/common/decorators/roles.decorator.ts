import { Reflector } from '@nestjs/core';
import { UserRole } from 'src/user/entities/user.entities';

export const Roles = Reflector.createDecorator<UserRole[]>();
