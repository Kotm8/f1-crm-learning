import { Controller, Get, Post, Body, Param, Delete, ParseIntPipe, UseGuards } from '@nestjs/common';
import { SeasonStandingsService } from './season-standings.service';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { UserRole } from '../auth/dto/create-user.request.dto';
import { Roles } from 'src/common/decorators/roles.decorator';
import { SubmitRaceResultDto } from './dto/submit-race-result.dto';

@ApiTags('season-standings')
@ApiBearerAuth("jwt")
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('season-standings')
export class SeasonStandingsController {
  constructor(private readonly seasonStandingsService: SeasonStandingsService) { }

  @ApiOperation({ summary: 'Submit race results and update standings (ADMIN ONLY)' })
  @Roles(UserRole.ADMIN)
  @Post(':seasonId/race')
  submitRace(
    @Param('seasonId', ParseIntPipe) seasonId: number,
    @Body() submitRaceResultDto: SubmitRaceResultDto,
  ) {
    return this.seasonStandingsService.submitRace(seasonId, submitRaceResultDto);
  }

  @ApiOperation({ summary: 'Get standings for a season' })
  @Get(':seasonId')
  getStandings(@Param('seasonId', ParseIntPipe) seasonId: number) {
    return this.seasonStandingsService.getStandings(seasonId);
  }

  @ApiOperation({ summary: 'Delete all standings for a season (ADMIN ONLY)' })
  @Roles(UserRole.ADMIN)
  @Delete(':seasonId')
  clearStandings(@Param('seasonId', ParseIntPipe) seasonId: number) {
    return this.seasonStandingsService.clearStandings(seasonId);
  }
}