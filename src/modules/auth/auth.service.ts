import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { CreateUserRequestDto } from './dto/create-user.request.dto';
import { CreateUserResponseDto } from './dto/create-user.response.dto';
import { LoginUserRequestDto } from './dto/login-user.request.dto';
import { LoginUserResponseDto } from './dto/login-user.response.dto';
import { UsersService } from 'src/modules/users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/modules/users/entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class AuthService {
  constructor(private usersService: UsersService, private jwtService: JwtService,
    @InjectRepository(User)
    private userRepository: Repository<User>,) { }

  async login(dto: LoginUserRequestDto): Promise<LoginUserResponseDto> {
    const user = await this.usersService.findOne(dto.username);
    if (!user) {
      throw new UnauthorizedException('Invalid username or password');
    }

    const passwordValid = await bcrypt.compare(dto.password, user.password);

    if (!passwordValid) {
      throw new UnauthorizedException('Invalid username or password');
    }
    const payload = { username: user.username, role: user.role };
    const token = await this.jwtService.signAsync(payload);
    return new LoginUserResponseDto(token);
  }

  async register(dto: CreateUserRequestDto): Promise<CreateUserResponseDto> {
    const existingUser = await this.usersService.findOne(dto.username);
    if (existingUser) throw new BadRequestException('Username is taken');

    const hashedPassword = await bcrypt.hash(dto.password, 10);

    const user = this.userRepository.create({
      username: dto.username,
      role: dto.role,
      password: hashedPassword,
    });
    const saved = await this.userRepository.save(user);

    return new CreateUserResponseDto({
      username: saved.username,
      role: saved.role,
    });
  }
}
