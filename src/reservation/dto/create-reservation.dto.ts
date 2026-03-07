import {
  IsDate,
  IsEmail,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  MaxDate,
} from 'class-validator';

export class CreateReservationDto {
  @IsOptional()
  userId?: string;

  @IsString()
  name: string;

  @IsDate()
  @MaxDate(() => {
    const now = new Date();
    const weekOffset = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + 7,
    );
    return weekOffset;
  })
  date: Date;

  @IsNumber()
  @Max(10)
  people: number;

  @IsEmail()
  email: string;

  @IsOptional()
  @IsString()
  additionalInfo?: string;
}
