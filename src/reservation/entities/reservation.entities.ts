import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type ReservationDocument = HydratedDocument<Reservation>;

@Schema({ timestamps: true })
export class Reservation {
  @Prop({ type: Types.ObjectId, ref: 'User' })
  userId?: Types.ObjectId;
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  date: Date;

  @Prop({ required: true })
  people: number;

  @Prop()
  email: string;

  @Prop()
  additionalInfo: string;
}

export const ReservationSchema = SchemaFactory.createForClass(Reservation);
