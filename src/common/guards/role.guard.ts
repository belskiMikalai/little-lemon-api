import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { Roles } from '@common/decorators/roles.decorator';
import { AuthRequest } from '@common/guards/auth.guard';
import { UserRole } from '@/user/entities/user.entities';

@Injectable()
export class RoleGuard implements CanActivate {
  constructor(private reflector: Reflector) {}
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const routeRoles = this.reflector.get(Roles, context.getHandler());
    const request = context.switchToHttp().getRequest<AuthRequest>();

    if (!request.user) {
      throw new UnauthorizedException();
    }

    const userRole = request.user.role;
    return userRole === UserRole.Admin || routeRoles.includes(userRole);
  }
}
