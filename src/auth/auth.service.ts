import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { compare, hash } from 'bcrypt';
import { CreateUserDto } from 'src/user/dto/create-user.dto';
import { UserService } from 'src/user/user.service';
import { LoginUserDto } from './dto/login-user.dto';
import { UserRole } from 'src/user/entities/user.entities';

export interface JwtPayload {
  sub: string;
  email: string;
  role: UserRole;
}

@Injectable()
export class AuthService {
  constructor(
    private jwtService: JwtService,
    private userService: UserService,
  ) {}

  async login(loginUserDto: LoginUserDto) {
    const { email, password } = loginUserDto;
    const user = await this.userService.findByEmail(email);

    if (!(user && (await compare(password, user.password)))) {
      throw new UnauthorizedException('Invalid password or email');
    }
    const jwtPayload: JwtPayload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };
    const accessToken = await this.jwtService.signAsync(jwtPayload);

    return {
      name: user.name,
      email: user.email,
      role: user.role,
      accessToken,
    };
  }

  async signup(createUserDto: CreateUserDto) {
    const passwordHash = await this.hashPassword(createUserDto.password);
    createUserDto.password = passwordHash;
    return await this.userService.create(createUserDto);
  }

  hashPassword(password: string) {
    return hash(password, 10);
  }
}
