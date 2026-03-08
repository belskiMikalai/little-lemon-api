import { UserRole } from 'src/user/entities/user.entities';
import { AuthGuard } from '../guards/auth.guard';
import { RoleGuard } from '../guards/role.guard';
import { applyDecorators, UseGuards } from '@nestjs/common';
import { Roles } from './roles.decorator';

export function Auth(...roles: UserRole[]) {
  return applyDecorators(Roles(roles), UseGuards(AuthGuard, RoleGuard));
}
