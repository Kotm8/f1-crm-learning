import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, UseInterceptors, UploadedFile, BadRequestException, ParseIntPipe } from '@nestjs/common';
import { TeamsService } from './teams.service';
import { CreateTeamDto } from './dto/create-team.dto';
import { UpdateTeamDto } from './dto/update-team.dto';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { Roles } from 'src/common/decorators/roles.decorator';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { UserRole } from 'src/modules/auth/dto/create-user.request.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { FileUploadService } from 'src/modules/file-upload/file-upload.service';


@ApiTags('teams')
@ApiBearerAuth()
@Controller('teams')
@UseGuards(JwtAuthGuard, RolesGuard)
export class TeamsController {
	constructor(private readonly teamsService: TeamsService,
		private readonly fileUploadService: FileUploadService,) { }

	@Post()
	@ApiBearerAuth('jwt')
	@ApiOperation({
		summary: 'Create a new team (ADMIN ONLY)',
	})
	@Roles(UserRole.ADMIN)
	async create(@Body() createTeamDto: CreateTeamDto) {
		return this.teamsService.create(createTeamDto);
	}

	@Get()
	@ApiBearerAuth('jwt')
	@ApiOperation({
		summary: 'Find all teams',
	})
	@Roles(UserRole.ADMIN, UserRole.USER)
	findAll() {
		return this.teamsService.findAll();
	}

	@Get(':id')
	@ApiBearerAuth('jwt')
	@ApiOperation({
		summary: 'Find 1 team by team',
	})
	@Roles(UserRole.ADMIN, UserRole.USER)
	findOne(@Param('id', ParseIntPipe) id: number) {
		return this.teamsService.findOne(id);
	}

	@Patch(':id')
	@ApiBearerAuth('jwt')
	@ApiOperation({
		summary: 'Update a team (ADMIN ONLY)',
	})
	@Roles(UserRole.ADMIN)
	update(@Param('id', ParseIntPipe) id: number, @Body() updateTeamDto: UpdateTeamDto) {
		return this.teamsService.update(id, updateTeamDto);
	}

	@Delete(':id')
	@ApiBearerAuth('jwt')
	@ApiOperation({
		summary: 'Remove a team (ADMIN ONLY)',
	})
	@Roles(UserRole.ADMIN)
	remove(@Param('id', ParseIntPipe) id: number) {
		return this.teamsService.remove(id);
	}


	@Post(':id/logo')
	@ApiBearerAuth('jwt')
	@ApiOperation({
		summary: 'Add a logo to a team (ADMIN ONLY)',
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
	@Roles(UserRole.ADMIN)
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
		@Param('id', ParseIntPipe) id: number,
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

}
