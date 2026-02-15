import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, UseGuards } from '@nestjs/common';
import { SeasonsService } from './seasons.service';
import { CreateSeasonDto } from './dto/create-season.dto';
import { UpdateSeasonDto } from './dto/update-season.dto';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { UserRole } from '../auth/dto/create-user.request.dto';
import { Roles } from 'src/common/decorators/roles.decorator';

@ApiTags('seasons')
@ApiBearerAuth("jwt")
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('seasons')
export class SeasonsController {
  constructor(private readonly seasonsService: SeasonsService) { }

  @ApiOperation({ summary: 'Create new season (ADMIN ONLY)' })
  @Roles(UserRole.ADMIN)
  @Post()
  create(@Body() createSeasonDto: CreateSeasonDto) {
    return this.seasonsService.create(createSeasonDto);
  }

  @ApiOperation({ summary: 'Find all seasons (ADMIN ONLY)' })
  @Roles(UserRole.ADMIN)
  @Get()
  findAll() {
    return this.seasonsService.findAll();
  }

  @ApiOperation({ summary: 'Find 1 season by id (ADMIN ONLY)' })
  @Roles(UserRole.ADMIN)
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.seasonsService.findOne(id);
  }

  @ApiOperation({ summary: 'Update season by id (ADMIN ONLY)' })
  @Roles(UserRole.ADMIN)
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() updateSeasonDto: UpdateSeasonDto) {
    return this.seasonsService.update(id, updateSeasonDto);
  }

  @ApiOperation({ summary: 'Delete season by id (ADMIN ONLY)' })
  @Roles(UserRole.ADMIN)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.seasonsService.remove(id);
  }
}
