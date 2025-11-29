import { BadRequestException, Injectable } from '@nestjs/common';

@Injectable()
export class FileUploadService {
    validateImage(file: Express.Multer.File) {
        const allowed = ['image/jpeg', 'image/png', 'image/webp'];
        if (!allowed.includes(file.mimetype)) {
            throw new BadRequestException('Invalid image type');
        }
    }

    buildFileResponse(file: Express.Multer.File, folder: string, nameParam: string) {
        this.validateImage(file);

        const newFilename = `${folder}-${nameParam}-${file.filename}`;

        return {
            filename: newFilename,
            url: `/uploads/${folder}/${newFilename}`,
            mimetype: file.mimetype,
            size: file.size,
        };
    }
}
