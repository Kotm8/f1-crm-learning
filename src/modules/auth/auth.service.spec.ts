
import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { UsersService } from 'src/modules/users/users.service';
import { JwtService } from '@nestjs/jwt';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from 'src/modules/users/entities/user.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { UnauthorizedException, BadRequestException } from '@nestjs/common';

jest.mock('bcrypt', () => ({
  compare: jest.fn(),
  hash: jest.fn(),
}));

describe('AuthService', () => {
  let service: AuthService;
  let usersService: UsersService;
  let jwtService: JwtService;
  let userRepository: Repository<User>;

  const mockUsersService = {
    findOne: jest.fn(),
  };

  const mockJwtService = {
    signAsync: jest.fn(),
  };

  const mockUserRepo = {
    create: jest.fn(),
    save: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: UsersService, useValue: mockUsersService },
        { provide: JwtService, useValue: mockJwtService },
        { provide: getRepositoryToken(User), useValue: mockUserRepo },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    usersService = module.get<UsersService>(UsersService);
    jwtService = module.get<JwtService>(JwtService);
    userRepository = module.get(getRepositoryToken(User));

    jest.clearAllMocks();
  });

  it('should throw UnauthorizedException if user not found', async () => {
    mockUsersService.findOne.mockResolvedValue(null);

    await expect(
      service.login({ username: 'wrong', password: '1234' })
    ).rejects.toThrow(UnauthorizedException);
  });

  it('should throw UnauthorizedException if password invalid', async () => {
    mockUsersService.findOne.mockResolvedValue({
      username: 'john',
      password: 'hashed',
      role: 'admin',
    });

    jest.spyOn(bcrypt, 'compare').mockResolvedValue(false);

    await expect(
      service.login({ username: 'john', password: 'bad' })
    ).rejects.toThrow(UnauthorizedException);
  });

  it('should return access_token if login succeeds', async () => {
    mockUsersService.findOne.mockResolvedValue({
      username: 'john',
      password: 'hashed',
      role: 'admin',
    });

    jest.spyOn(bcrypt, 'compare').mockResolvedValue(true);
    mockJwtService.signAsync.mockResolvedValue('testToken');

    const result = await service.login({
      username: 'john',
      password: '1234',
    });

    expect(result).toEqual({ access_token: 'testToken' });
  });

  it('should throw BadRequestException if username already exists', async () => {
    mockUsersService.findOne.mockResolvedValue({ username: 'john' });

    await expect(
      service.register({
        username: 'john',
        password: '1234',
        role: 'admin',
      })
    ).rejects.toThrow(BadRequestException);
  });

  it('should create and save user if new', async () => {
    mockUsersService.findOne.mockResolvedValue(null);

    jest.spyOn(bcrypt, 'hash').mockResolvedValue('hashedPassword');

    mockUserRepo.create.mockReturnValue({
      username: 'john',
      password: 'hashedPassword',
      role: 'admin',
    });

    mockUserRepo.save.mockResolvedValue(undefined);

    const result = await service.register({
      username: 'john',
      password: '1234',
      role: 'admin',
    });

    expect(mockUserRepo.create).toHaveBeenCalled();
    expect(mockUserRepo.save).toHaveBeenCalled();
    expect(result).toEqual({
      message: 'User registered successfully',
      username: 'john',
      password: '1234',
    });
  });
});
