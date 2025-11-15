import { IsString, Length, MinLength } from "class-validator";

export class LoginUserDto {
    @IsString()
    @Length(1, 128)
    username: string;

    @MinLength(6)
    password: string;
}
