import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Query, UploadedFile, BadRequestException, UseInterceptors } from '@nestjs/common';
import { PilotsService } from './pilots.service';
import { CreatePilotDto } from './dto/create-pilot.dto';
import { UpdatePilotDto } from './dto/update-pilot.dto';
import { Roles } from 'src/common/decorators/roles.decorator';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { RolesGuard } from 'src/modules/auth/roles.guard';
import { UserRole } from 'src/modules/auth/dto/create-user.request.dto';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOperation, ApiTags } from '@nestjs/swagger';
import { FileUploadService } from 'src/modules/file-upload/file-upload.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';

@ApiTags('pilots')
@ApiBearerAuth()
@Controller('pilots')
export class PilotsController {
  constructor(private readonly pilotsService: PilotsService,
    private readonly fileUploadService: FileUploadService,) { }

  @Post()
  @ApiBearerAuth('jwt')
  @ApiOperation({
    summary: 'Create pilot and connect to team by id (ADMIN ONLY)',
  })
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  create(@Body() createPilotDto: CreatePilotDto) {
    return this.pilotsService.create(createPilotDto);
  }

  @Get()
  @ApiBearerAuth('jwt')
  @ApiOperation({
    summary: 'Find all pilots',
  })
  @Roles(UserRole.ADMIN, UserRole.USER)
  findAll(@Query('teamId') teamId?: number) {
    return this.pilotsService.findAll(teamId);
  }

  @Get(':id')
  @ApiBearerAuth('jwt')
  @ApiOperation({
    summary: 'Find 1 pilot by id',
  })
  @Roles(UserRole.ADMIN, UserRole.USER)
  findOne(@Param('id') id: string) {
    return this.pilotsService.findOne(+id);
  }

  @Patch(':id')
  @ApiBearerAuth('jwt')
  @ApiOperation({
    summary: 'Update pilot (ADMIN ONLY)',
  })
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  update(@Param('id') id: string, @Body() updatePilotDto: UpdatePilotDto) {
    return this.pilotsService.update(+id, updatePilotDto);
  }

  @Delete(':id')
  @ApiBearerAuth('jwt')
  @ApiOperation({
    summary: 'Remove pilot by id (ADMIN ONLY)',
  })
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  remove(@Param('id') id: string) {
    return this.pilotsService.remove(+id);
  }

  @Post(':id/photo')
  @ApiBearerAuth('jwt')
  @ApiOperation({
    summary: 'Add picture to pilot by id (ADMIN ONLY)',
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
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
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
}
