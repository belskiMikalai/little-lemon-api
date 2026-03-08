import { Reflector } from '@nestjs/core';
import { UserRole } from '@/user/entities/user.entities';

export const Roles = Reflector.createDecorator<UserRole[]>();
