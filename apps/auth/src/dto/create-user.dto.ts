import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreateAuthDto {
    
    @IsString()
    @IsNotEmpty()
    name: string;


    @IsString()
    @IsNotEmpty()
    @MinLength(6)
    passhash: string;

    @IsEmail()
    @IsNotEmpty()
    email: string;
}