import { Module } from '@nestjs/common';
import { AuthModule } from '@/auth/auth.module';
import { AuthGuard } from './guards/auth.guard';
import { RoleGuard } from './guards/role.guard';

@Module({
  imports: [AuthModule],
  providers: [AuthGuard, RoleGuard],
  exports: [AuthModule, AuthGuard, RoleGuard],
})
export class CommonModule {}
