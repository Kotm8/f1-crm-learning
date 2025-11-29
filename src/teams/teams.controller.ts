import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, UseInterceptors, UploadedFile, BadRequestException } from '@nestjs/common';
import { TeamsService } from './teams.service';
import { CreateTeamDto } from './dto/create-team.dto';
import { UpdateTeamDto } from './dto/update-team.dto';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { Roles } from 'src/common/decorators/roles.decorator';
import { RolesGuard } from 'src/auth/roles.guard';
import { UserRole } from 'src/auth/dto/create-user.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { FileUploadService } from 'src/file-upload/file-upload.service';


@ApiTags('teams')
@ApiBearerAuth()
@Controller('teams')
export class TeamsController {
	constructor(private readonly teamsService: TeamsService,
		private readonly fileUploadService: FileUploadService,) { }

	@UseGuards(JwtAuthGuard, RolesGuard)
	@Roles(UserRole.ADMIN)
	@Post()
	async create(@Body() createTeamDto: CreateTeamDto) {
		return this.teamsService.create(createTeamDto);
	}

	@UseGuards(JwtAuthGuard, RolesGuard)
	@Roles(UserRole.ADMIN)
	@Post(':id/logo')
	@UseInterceptors(FileInterceptor('file', {
		storage: diskStorage({
			destination: './uploads/logos',
			filename: (req, file, cb) => {
				const ext = file.originalname.split('.').pop();
				cb(null, `${Date.now()}.${ext}`);
			},
		}),
	}))

	async uploadLogo(
		@Param('id') id: number,
		@UploadedFile() file: Express.Multer.File,) {
		if (!file) throw new BadRequestException('No file uploaded');

		this.fileUploadService.validateImage(file);

		const team = await this.teamsService.findOne(id);

		const fileInfo = this.fileUploadService.buildFileResponse(
			file,
			'logos',
			team.name,
		);

		return this.teamsService.updateLogo(id, fileInfo.url);
	}

	@Get()
	findAll() {
		return this.teamsService.findAll();
	}

	@Get(':id')
	findOne(@Param('id') id: string) {
		return this.teamsService.findOne(+id);
	}

	@UseGuards(JwtAuthGuard, RolesGuard)
	@Roles(UserRole.ADMIN)
	@Patch(':id')
	update(@Param('id') id: string, @Body() updateTeamDto: UpdateTeamDto) {
		return this.teamsService.update(+id, updateTeamDto);
	}

	@UseGuards(JwtAuthGuard, RolesGuard)
	@Roles(UserRole.ADMIN)
	@Delete(':id')
	remove(@Param('id') id: string) {
		return this.teamsService.remove(+id);
	}
}
