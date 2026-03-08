import { OmitType } from '@nestjs/mapped-types';
import { CreateUserDto } from 'src/user/dto/create-user.dto';

export class LoginUserDto extends OmitType(CreateUserDto, ['name'] as const) {}
