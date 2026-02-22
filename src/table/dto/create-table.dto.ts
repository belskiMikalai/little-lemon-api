import { IsInt, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateTableDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsInt()
  seats: number;

  @IsOptional()
  @IsString()
  description?: string;
}
