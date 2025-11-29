import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Query, UploadedFile, BadRequestException, UseInterceptors } from '@nestjs/common';
import { PilotsService } from './pilots.service';
import { CreatePilotDto } from './dto/create-pilot.dto';
import { UpdatePilotDto } from './dto/update-pilot.dto';
import { Roles } from 'src/common/decorators/roles.decorator';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { RolesGuard } from 'src/auth/roles.guard';
import { UserRole } from 'src/auth/dto/create-user.dto';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { FileUploadService } from 'src/file-upload/file-upload.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';

@ApiTags('pilots')
@ApiBearerAuth()
@Controller('pilots')
export class PilotsController {
  constructor(private readonly pilotsService: PilotsService,
      private readonly fileUploadService: FileUploadService,) { }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Post()
  create(@Body() createPilotDto: CreatePilotDto) {
    return this.pilotsService.create(createPilotDto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Post(':id/photo')
    @UseInterceptors(FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads/drivers',
        filename: (req, file, cb) => {
          const ext = file.originalname.split('.').pop();
          cb(null, `${Date.now()}.${ext}`);
        },
      }),
    }))
  async uploadPhoto(
    @Param('id') id: number,
    @UploadedFile() file: Express.Multer.File,) {
    if (!file) throw new BadRequestException('No file uploaded');

    this.fileUploadService.validateImage(file);

    const pilot = await this.pilotsService.findOne(id);

    const fileInfo = this.fileUploadService.buildFileResponse(
      file,
      'drivers',
      `${pilot.firstName}-${pilot.lastName}`,
    );

    return this.pilotsService.updateProfile(id, fileInfo.url);
  }

  @Get()
  findAll(@Query('teamId') teamId?: number) {
    return this.pilotsService.findAll(teamId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.pilotsService.findOne(+id);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePilotDto: UpdatePilotDto) {
    return this.pilotsService.update(+id, updatePilotDto);
  }
  
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.pilotsService.remove(+id);
  }
}
