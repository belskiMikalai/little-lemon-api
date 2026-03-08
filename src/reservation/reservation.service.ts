import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Reservation } from './entities/reservation.entities';
import { Model } from 'mongoose';
import { CreateReservationDto } from './dto/create-reservation.dto';
import { UpdateReservationDto } from './dto/update-reservation.dto';
import { JwtPayload } from 'src/auth/auth.service';
import { UserRole } from 'src/user/entities/user.entities';

@Injectable()
export class ReservationService {
  constructor(
    @InjectModel(Reservation.name) private reservationModel: Model<Reservation>,
  ) {}

  async find(): Promise<Reservation[]> {
    return await this.reservationModel.find();
  }

  async findOne(id: string): Promise<Reservation> {
    const reservation = await this.reservationModel.findById(id);

    if (!reservation) {
      throw new NotFoundException(`Reservation with _id ${id} is not found`);
    }
    return reservation;
  }

  async create(createReservation: CreateReservationDto): Promise<Reservation> {
    return await this.reservationModel.create(createReservation);
  }

  async update(
    updateReservation: UpdateReservationDto & { id: string },
  ): Promise<Reservation> {
    const reservation = await this.reservationModel
      .findOne({
        _id: updateReservation.id,
      })
      .exec();

    if (!reservation) {
      throw new NotFoundException(
        `Reservation with _id ${updateReservation.id} is not found`,
      );
    }

    Object.assign(reservation, updateReservation);
    await reservation.save();

    return reservation;
  }

  async delete(id: string, user: JwtPayload): Promise<boolean> {
    const reservation = await this.findOne(id);

    if (
      user.role !== UserRole.admin &&
      reservation.userId?.toString() !== user.sub
    ) {
      throw new NotFoundException('');
    }
    const { deletedCount } = await this.reservationModel
      .deleteOne({ _id: id })
      .exec();

    if (deletedCount === 0) {
      throw new NotFoundException(`Reservation with _id ${id} is not found`);
    }

    return true;
  }
}
