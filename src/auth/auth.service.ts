import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { compare, hash } from 'bcrypt';
import { CreateUserDto } from 'src/user/dto/create-user.dto';
import { User } from 'src/user/entities/user.entities';
import { UserService } from 'src/user/user.service';
import { LoginUserDto } from './dto/login-user.dto';

export interface JwtPayload {
  sub: string;
  email: string;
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

    if (!(await this.verifyPassword(user, password))) {
      return {
        message: 'Invalid password or email',
      };
    }
    const accessToken = await this.jwtService.signAsync({
      sub: user?._id,
      email: user?.email,
    });

    return {
      ...user,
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

  async verifyPassword(user: User | null, password: string): Promise<boolean> {
    return user !== null && (await compare(password, user.password));
  }
}
