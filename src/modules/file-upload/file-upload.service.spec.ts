import { Test, TestingModule } from '@nestjs/testing';
import { FileUploadService } from './file-upload.service';
import { BadRequestException } from '@nestjs/common';

describe('FileUploadService', () => {
  let service: FileUploadService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [FileUploadService],
    }).compile();

    service = module.get<FileUploadService>(FileUploadService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('validateImage', () => {
    it('should allow jpeg/png/webp', () => {
      const file = { mimetype: 'image/jpeg' } as any;
      expect(() => service.validateImage(file)).not.toThrow();
    });

    it('should throw for invalid types', () => {
      const file = { mimetype: 'application/pdf' } as any;
      expect(() => service.validateImage(file)).toThrow(BadRequestException);
    });
  });

  describe('buildFileResponse', () => {
    it('should return correct file info', () => {
      const file = {
        mimetype: 'image/png',
        filename: 'rawname.png',
        size: 1234,
      } as any;

      const result = service.buildFileResponse(file, 'logos', 'TeamRed');

      expect(result.filename).toBe('logos-TeamRed-rawname.png');
      expect(result.url).toBe('/uploads/logos/logos-TeamRed-rawname.png');
      expect(result.mimetype).toBe('image/png');
      expect(result.size).toBe(1234);
    });
  });
});
