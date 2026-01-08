import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserRequestDto, UserRole } from './dto/create-user.request.dto';
import { LoginUserRequestDto } from './dto/login-user.request.dto';
import { LoginUserResponseDto } from './dto/login-user.response.dto';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { ApiBearerAuth, ApiOkResponse, ApiBody, ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @ApiBearerAuth('jwt')  
  @ApiBody({ type: CreateUserRequestDto })
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiOperation({
    summary: 'Register a new user (ADMIN ONLY)',
    description:
      'Creates a new user account in the CRM system with a username, password, and role. Requires admin JWT access token',
  })
  async register(@Body() dto: CreateUserRequestDto) {
    return this.authService.register(dto);
  }
  
  @Post('login')
  @ApiBody({ type: LoginUserRequestDto })
  @ApiOkResponse({ type: LoginUserResponseDto })
  @ApiOperation({
    summary: 'Authenticate user',
    description:
      'Authenticates a user with username and password and returns a JWT access token.',
  })
  async login(@Body() dto: LoginUserRequestDto) {
    const result = await this.authService.login(dto);
    return result;
  }
}
