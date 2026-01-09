import { IsEnum, IsString, Length, MinLength } from "class-validator";
import { ApiProperty } from '@nestjs/swagger';

export enum UserRole {
    ADMIN = 'admin',
    USER = 'user',
}

export class CreateUserRequestDto {
    @ApiProperty({
        description: 'Unique username for the user',
        example: 'user',
        minLength: 1,
        maxLength: 128,
    })
    @IsString()
    @Length(1, 128)
    username: string;
    
    @ApiProperty({
        description: 'Role assigned to the user',
        enum: UserRole,
        example: UserRole.USER,
    })
    @IsEnum(UserRole)
    role: string;

    @ApiProperty({
        description: 'User password (minimum 6 characters)',
        example: 'password',
        minLength: 6,
    })
    @MinLength(6)
    password: string;
}
