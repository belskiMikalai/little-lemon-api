import {
  Body,
  Controller,
  Delete,
  Param,
  Post,
  Req,
  UseGuards,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { ReservationService } from './reservation.service';
import { CreateReservationDto } from './dto/create-reservation.dto';
import { Reservation } from './entities/reservation.entities';
import { AuthGuard, type AuthRequest } from 'src/common/guards/auth.guard';
import { UserRole } from 'src/user/entities/user.entities';
import { Auth } from 'src/common/decorators/auth.decorator';

@Controller('reservation')
@UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
export class ReservationController {
  constructor(private reservationService: ReservationService) {}

  @Post('/')
  @UseGuards(AuthGuard)
  reserveTable(
    @Body() createReservation: CreateReservationDto,
    @Req() request: AuthRequest,
  ): Promise<Reservation> {
    createReservation.userId = request?.user?.sub;
    return this.reservationService.create(createReservation);
  }

  @Delete('/')
  @Auth(UserRole.user)
  cancelReservation(
    @Param('id') id: string,
    @Req() request: AuthRequest,
  ): Promise<boolean> {
    return this.reservationService.delete(id, request.user);
  }
}
