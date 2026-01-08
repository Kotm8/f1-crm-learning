import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';

const mockAuthService = {
  register: jest.fn(),
  login: jest.fn(),
};

describe('AuthController', () => {
  let controller: AuthController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        { provide: AuthService, useValue: mockAuthService },
      ],
    })
      .overrideGuard(JwtAuthGuard).useValue({ canActivate: () => true })
      .overrideGuard(RolesGuard).useValue({ canActivate: () => true })
      .compile();

    controller = module.get<AuthController>(AuthController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should call authService.register', async () => {
    mockAuthService.register.mockResolvedValue({ message: 'ok' });

    const dto = { username: 'test', password: '123', role: 'admin' };
    const result = await controller.register(dto as any);

    expect(result).toEqual({ message: 'ok' });
    expect(mockAuthService.register).toHaveBeenCalledWith(dto);
  });

  it('should call authService.login', async () => {
    mockAuthService.login.mockResolvedValue({ access_token: 'token' });

    const dto = { username: 'test', password: 'pass' };
    const result = await controller.login(dto as any);

    expect(result).toEqual({ access_token: 'token' });
    expect(mockAuthService.login).toHaveBeenCalledWith(dto);
  });
});
