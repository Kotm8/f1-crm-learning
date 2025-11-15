import { IsEnum, IsString, Length, MinLength } from "class-validator";

export enum UserRole {
    ADMIN = 'admin',
    USER = 'user',
}

export class CreateUserDto {

    @IsString()
    @Length(1, 128)
    username: string;

    @IsEnum(UserRole)
    role: string;

    @MinLength(6)
    password: string;
}
