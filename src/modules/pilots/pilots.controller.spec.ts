import { Test, TestingModule } from '@nestjs/testing';
import { PilotsController } from './pilots.controller';
import { PilotsService } from './pilots.service';
import { FileUploadService } from 'src/modules/file-upload/file-upload.service';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { RolesGuard } from 'src/modules/auth/roles.guard';
import { BadRequestException } from '@nestjs/common';

const mockPilotsService = {
  create: jest.fn(),
  findAll: jest.fn(),
  findOne: jest.fn(),
  update: jest.fn(),
  remove: jest.fn(),
  updateProfile: jest.fn(),
};

const mockFileUploadService = {
  validateImage: jest.fn(),
  buildFileResponse: jest.fn(),
};

describe('PilotsController', () => {
  let controller: PilotsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PilotsController],
      providers: [
        { provide: PilotsService, useValue: mockPilotsService },
        { provide: FileUploadService, useValue: mockFileUploadService },
      ],
    })
      .overrideGuard(JwtAuthGuard)
      .useValue({ canActivate: () => true })
      .overrideGuard(RolesGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = module.get<PilotsController>(PilotsController);

    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should create a pilot', async () => {
    const dto = { firstName: 'John', lastName: 'Doe' } as any;

    mockPilotsService.create.mockResolvedValue({ id: 1, ...dto });

    const result = await controller.create(dto);

    expect(mockPilotsService.create).toHaveBeenCalledWith(dto);
    expect(result).toEqual({ id: 1, ...dto });
  });

  it('should throw BadRequestException when no file is uploaded', async () => {
    await expect(controller.uploadPhoto(1, null as any))
      .rejects
      .toThrow(BadRequestException);
  });

  it('should upload a photo and update pilot profile', async () => {
    const file = {
      originalname: 'photo.jpg',
      filename: 'mock.jpg',
    } as Express.Multer.File;

    const pilot = { id: 1, firstName: 'John', lastName: 'Doe' };

    mockPilotsService.findOne.mockResolvedValue(pilot);
    mockFileUploadService.buildFileResponse.mockReturnValue({
      url: '/uploads/drivers/mock.jpg',
    });
    mockPilotsService.updateProfile.mockResolvedValue({
      id: 1,
      photoUrl: '/uploads/drivers/mock.jpg',
    });

    const result = await controller.uploadPhoto(1, file);

    expect(mockFileUploadService.validateImage).toHaveBeenCalledWith(file);
    expect(mockPilotsService.findOne).toHaveBeenCalledWith(1);
    expect(mockFileUploadService.buildFileResponse).toHaveBeenCalled();
    expect(mockPilotsService.updateProfile)
      .toHaveBeenCalledWith(1, '/uploads/drivers/mock.jpg');
    expect(result).toEqual({ id: 1, photoUrl: '/uploads/drivers/mock.jpg' });
  });

  it('should return all pilots', async () => {
    const pilots = [{ id: 1 }, { id: 2 }];
    mockPilotsService.findAll.mockResolvedValue(pilots);

    const result = await controller.findAll();

    expect(mockPilotsService.findAll).toHaveBeenCalled();
    expect(result).toEqual(pilots);
  });

  it('should return pilots by teamId', async () => {
    const pilots = [{ id: 1 }];
    mockPilotsService.findAll.mockResolvedValue(pilots);

    const result = await controller.findAll(5);

    expect(mockPilotsService.findAll).toHaveBeenCalledWith(5);
    expect(result).toEqual(pilots);
  });

  it('should return one pilot', async () => {
    const pilot = { id: 3 };
    mockPilotsService.findOne.mockResolvedValue(pilot);

    const result = await controller.findOne('3');

    expect(mockPilotsService.findOne).toHaveBeenCalledWith(3);
    expect(result).toEqual(pilot);
  });

  it('should update a pilot', async () => {
    const dto = { firstName: 'Updated' } as any;

    mockPilotsService.update.mockResolvedValue({ id: 5, ...dto });

    const result = await controller.update('5', dto);

    expect(mockPilotsService.update).toHaveBeenCalledWith(5, dto);
    expect(result).toEqual({ id: 5, ...dto });
  });

  it('should remove a pilot', async () => {
    mockPilotsService.remove.mockResolvedValue({ message: 'Pilot removed' });

    const result = await controller.remove('7');

    expect(mockPilotsService.remove).toHaveBeenCalledWith(7);
    expect(result).toEqual({ message: 'Pilot removed' });
  });
});
