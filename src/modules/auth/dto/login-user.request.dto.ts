import { ApiProperty } from "@nestjs/swagger";
import { IsString, Length, MinLength } from "class-validator";

export class LoginUserRequestDto {
    @ApiProperty({
        description: 'Username',
        example: 'user',
        minLength: 1,
        maxLength: 128,
    })
    @IsString()
    @Length(1, 128)
    username: string;
    
    @ApiProperty({
        description: 'Password',
        example: 'password',
        minLength: 1,
        maxLength: 128,
    })
    @MinLength(6)
    password: string;
}
