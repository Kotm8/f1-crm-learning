import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from './entities/user.entity';

const mockUserRepository = {
  findOne: jest.fn(),
};

describe('UsersService', () => {
  let service: UsersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: getRepositoryToken(User),
          useValue: mockUserRepository,
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('findOne should call repository', async () => {
    const expectedUser = { username: 'john', password: '1234' };
    mockUserRepository.findOne.mockResolvedValue(expectedUser);

    const result = await service.findOne('john');

    expect(mockUserRepository.findOne).toHaveBeenCalledWith({
      where: { username: 'john' },
    });

    expect(result).toEqual(expectedUser);
  });
});
