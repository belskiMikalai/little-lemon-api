import { UserRole } from '@/user/entities/user.entities';
import { AuthGuard } from '@common/guards/auth.guard';
import { RoleGuard } from '@common/guards/role.guard';
import { applyDecorators, UseGuards } from '@nestjs/common';
import { Roles } from './roles.decorator';

export function Auth(...roles: UserRole[]) {
  return applyDecorators(Roles(roles), UseGuards(AuthGuard, RoleGuard));
}
