import { Test, TestingModule } from '@nestjs/testing';
import { TeamsController } from './teams.controller';
import { TeamsService } from './teams.service';
import { FileUploadService } from 'src/modules/file-upload/file-upload.service';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { BadRequestException } from '@nestjs/common';

const mockTeamsService = {
  create: jest.fn(),
  findAll: jest.fn(),
  findOne: jest.fn(),
  update: jest.fn(),
  remove: jest.fn(),
  updateLogo: jest.fn(),
};

const mockFileUploadService = {
  validateImage: jest.fn(),
  buildFileResponse: jest.fn(),
};

describe('TeamsController', () => {
  let controller: TeamsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TeamsController],
      providers: [
        { provide: TeamsService, useValue: mockTeamsService },
        { provide: FileUploadService, useValue: mockFileUploadService },
      ],
    })
      .overrideGuard(JwtAuthGuard).useValue({ canActivate: () => true })
      .overrideGuard(RolesGuard).useValue({ canActivate: () => true })
      .compile();

    controller = module.get<TeamsController>(TeamsController);
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should create a team', async () => {
    const dto = { name: 'Ferrari' } as any;

    mockTeamsService.create.mockResolvedValue({ id: 1, ...dto });

    const result = await controller.create(dto);

    expect(mockTeamsService.create).toHaveBeenCalledWith(dto);
    expect(result).toEqual({ id: 1, ...dto });
  });

  it('should throw BadRequestException if no file uploaded', async () => {
    await expect(controller.uploadLogo(1, null as any))
      .rejects
      .toThrow(BadRequestException);
  });

  it('should upload logo and update team profile', async () => {
    const file = {
      originalname: 'logo.png',
      filename: 'mock.png',
    } as Express.Multer.File;

    const team = { id: 1, name: 'RedBull' };

    mockTeamsService.findOne.mockResolvedValue(team);

    mockFileUploadService.buildFileResponse.mockReturnValue({
      url: '/uploads/logos/mock.png',
    });

    mockTeamsService.updateLogo.mockResolvedValue({
      id: 1,
      logoUrl: '/uploads/logos/mock.png',
    });

    const result = await controller.uploadLogo(1, file);

    expect(mockFileUploadService.validateImage).toHaveBeenCalledWith(file);
    expect(mockTeamsService.findOne).toHaveBeenCalledWith(1);
    expect(mockFileUploadService.buildFileResponse).toHaveBeenCalledWith(
      file,
      'logos',
      team.name,
    );
    expect(mockTeamsService.updateLogo).toHaveBeenCalledWith(
      1,
      '/uploads/logos/mock.png',
    );

    expect(result).toEqual({
      id: 1,
      logoUrl: '/uploads/logos/mock.png',
    });
  });

  it('should return all teams', async () => {
    const teams = [{ id: 1 }, { id: 2 }];
    mockTeamsService.findAll.mockResolvedValue(teams);

    const result = await controller.findAll();

    expect(mockTeamsService.findAll).toHaveBeenCalled();
    expect(result).toEqual(teams);
  });

  it('should return one team', async () => {
    const team = { id: 1 };
    mockTeamsService.findOne.mockResolvedValue(team);

    const result = await controller.findOne('1');

    expect(mockTeamsService.findOne).toHaveBeenCalledWith(1);
    expect(result).toEqual(team);
  });

  it('should update a team', async () => {
    const dto = { name: 'Updated' } as any;

    mockTeamsService.update.mockResolvedValue({ id: 10, ...dto });

    const result = await controller.update('10', dto);

    expect(mockTeamsService.update).toHaveBeenCalledWith(10, dto);
    expect(result).toEqual({ id: 10, ...dto });
  });

  it('should remove a team', async () => {
    mockTeamsService.remove.mockResolvedValue({ message: 'Team removed' });

    const result = await controller.remove('5');

    expect(mockTeamsService.remove).toHaveBeenCalledWith(5);
    expect(result).toEqual({ message: 'Team removed' });
  });
});
