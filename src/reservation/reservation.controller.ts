import {
  Body,
  Controller,
  Delete,
  Param,
  Post,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { ReservationService } from './reservation.service';
import { CreateReservationDto } from './dto/create-reservation.dto';
import { Reservation } from './entities/reservation.entities';

@Controller('reservation')
@UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
export class ReservationController {
  constructor(private reservationService: ReservationService) {}

  @Post('/')
  reserveTable(
    @Body() createReservation: CreateReservationDto,
  ): Promise<Reservation> {
    return this.reservationService.create(createReservation);
  }

  @Delete('/')
  cancelReservation(@Param('id') id: string): Promise<boolean> {
    return this.reservationService.delete(id);
  }
}
