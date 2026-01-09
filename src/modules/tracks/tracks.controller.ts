import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, ParseIntPipe, UseInterceptors, UploadedFile, BadRequestException } from '@nestjs/common';
import { TracksService } from './tracks.service';
import { CreateTrackRequestDto } from './dto/create-track.request.dto';
import { UpdateTrackRequestDto } from './dto/update-track.request.dto';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { FileUploadService } from '../file-upload/file-upload.service';
import { Roles } from 'src/common/decorators/roles.decorator';
import { UserRole } from '../auth/dto/create-user.request.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';

@ApiTags('tracks')
@ApiBearerAuth('jwt')
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('tracks')
export class TracksController {
  constructor(private readonly tracksService: TracksService,
    private readonly fileUploadService: FileUploadService) { }

  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Create a new track (ADMIN ONLY)' })
  @Post()
  create(@Body() ceateTrackRequestDto: CreateTrackRequestDto) {
    return this.tracksService.create(ceateTrackRequestDto);
  }

  @Roles(UserRole.ADMIN, UserRole.USER)
  @ApiOperation({ summary: 'Find all tracks' })
  @Get()
  findAll() {
    return this.tracksService.findAll();
  }

  @Roles(UserRole.ADMIN, UserRole.USER)
  @ApiOperation({ summary: 'Find 1 track by id' })
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.tracksService.findOne(id);
  }

  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Update a track by id (ADMIN ONLY)' })
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() updateTrackRequestDto: UpdateTrackRequestDto) {
    return this.tracksService.update(id, updateTrackRequestDto);
  }

  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Remove track by id (ADMIN ONLY)' })
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.tracksService.remove(id);
  }

  @Post(':id/logo')
  @Roles(UserRole.ADMIN)
  @ApiOperation({
    summary: 'Add a picture to a track (ADMIN ONLY)',
  })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
        },
      },
      required: ['file'],
    },
  })
  @UseInterceptors(FileInterceptor('file', {
    storage: diskStorage({
      destination: './uploads/tracks',
      filename: (req, file, cb) => {
        const ext = file.originalname.split('.').pop();
        cb(null, `${Date.now()}.${ext}`);
      },
    }),
  }))
  async uploadLogo(
    @Param('id', ParseIntPipe) id: number,
    @UploadedFile() file: Express.Multer.File,) {
    if (!file) throw new BadRequestException('No file uploaded');

    this.fileUploadService.validateImage(file);

    const track = await this.tracksService.findOne(id);

    const fileInfo = this.fileUploadService.buildFileResponse(
      file,
      'tracks',
      track.name,
    );
    return this.tracksService.updateTrackPicture(id, fileInfo.url);
  }

}
