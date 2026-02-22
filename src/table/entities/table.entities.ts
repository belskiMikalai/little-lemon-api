import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type TableDocument = HydratedDocument<Table>;

@Schema()
export class Table {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  seats: number;

  @Prop()
  description?: string;
}

export const TableSchema = SchemaFactory.createForClass(Table);
