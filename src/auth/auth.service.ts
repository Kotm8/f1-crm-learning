import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { LoginUserDto } from './dto/login-user.dto';
import { UsersService } from 'src/users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/users/entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class AuthService {
  constructor(private usersService: UsersService, private jwtService: JwtService, 
    @InjectRepository(User)
    private userRepo: Repository<User>, ) { }

  async login(dto: LoginUserDto): Promise<{ access_token: string }> {
    const user = await this.usersService.findOne(dto.username);
    if (!user) {
      throw new UnauthorizedException('Invalid username or password');
    } 
    
    const passwordValid = await bcrypt.compare(dto.password, user.password);

    if (!passwordValid) {
      throw new UnauthorizedException('Invalid username or password');
    }
    const payload = { username: user.username, role: user.role };
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }

  async register(dto: CreateUserDto): Promise<any> {
    const existingUser = await this.usersService.findOne(dto.username);
    if (existingUser?.username == dto.username) {
      throw new BadRequestException('Username is taken');
    }
    
		const hashedPassword = await bcrypt.hash(dto.password, 10);

    const user = this.userRepo.create({
			username: dto.username,
      role: dto.role,
			password: hashedPassword,
		});
    await this.userRepo.save(user); 
    //TODO can return login like or something like that
    return {
      message: 'User registered successfully',
      username: dto.username,
      password: dto.password
    };
  }
}
