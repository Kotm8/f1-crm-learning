import { ApiProperty } from '@nestjs/swagger';
import { UserRole } from './create-user.request.dto';

export class CreateUserResponseDto {
    @ApiProperty({ example: 'User registered successfully' })
    message: string;

    @ApiProperty({ description: 'Unique username for the user', example: 'user' })
    username: string;

    @ApiProperty({ description: 'User role', enum: UserRole, example: UserRole.USER })
    role: string;

    constructor(params: { username: string; role: string }) {
        this.message = 'User registered successfully';
        this.username = params.username;
        this.role = params.role;
    }
}