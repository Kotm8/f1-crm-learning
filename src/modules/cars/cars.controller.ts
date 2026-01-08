import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, ParseIntPipe } from '@nestjs/common';
import { CarsService } from './cars.service';
import { CreateCarDto } from './dto/create-car.dto';
import { UpdateCarDto } from './dto/update-car.dto';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { Roles } from 'src/common/decorators/roles.decorator';
import { UserRole } from 'src/modules/auth/dto/create-user.request.dto';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('cars')
@ApiBearerAuth()
@Controller('cars')
@UseGuards(JwtAuthGuard, RolesGuard)
export class CarsController {
  constructor(private readonly carsService: CarsService) {}

  @Post()
  @ApiBearerAuth('jwt')  
  @ApiOperation({ summary: 'Create a new car (ADMIN ONLY)' })
  @Roles(UserRole.ADMIN)
  create(@Body() createCarDto: CreateCarDto) {
    return this.carsService.create(createCarDto);
  }

  @Get()
  @ApiBearerAuth('jwt')  
  @ApiOperation({ summary: 'Get all cars' })
  @Roles(UserRole.ADMIN, UserRole.USER)
  findAll() {
    return this.carsService.findAll();
  }

  @Get(':id')
  @ApiBearerAuth('jwt')  
  @ApiOperation({ summary: 'Find 1 car by id' })
  @Roles(UserRole.ADMIN, UserRole.USER)
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.carsService.findOne(id);
  }

  @Patch(':id')
  @ApiBearerAuth('jwt')  
  @ApiOperation({ summary: 'Update car by id (ADMIN ONLY)' })
  @Roles(UserRole.ADMIN)
  update(@Param('id', ParseIntPipe) id: number, @Body() updateCarDto: UpdateCarDto) {
    return this.carsService.update(id, updateCarDto);
  }

  @Delete(':id')
  @ApiBearerAuth('jwt')  
  @ApiOperation({ summary: 'Remove a car by id (ADMIN ONLY)' })
  @Roles(UserRole.ADMIN)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.carsService.remove(id);
  }
}
