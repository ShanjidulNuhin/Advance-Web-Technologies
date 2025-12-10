import { IsEmail, IsNotEmpty, MinLength, Matches, IsIn, IsNumberString, IsOptional } from 'class-validator';

export class PlayerDto {
  @IsNotEmpty({
    message: 'all adress must required.'
  }
  )
  name: string;
  fullName: string;

  @IsNotEmpty({ message: 'Password is required.' })
  @MinLength(6, { message: 'Password must be at least 6 characters long.' })
  @Matches(/[A-Z]/, { message: 'Password must contain at least one uppercase letter.' })
  password: string;
}

export class UpdatePlayerDto {
  @IsOptional()
  name?: string;

  @IsOptional()
  fullName?: string;

  @IsOptional()
  @MinLength(6)
  @Matches(/[A-Z]/)
  password?: string;

  @IsOptional()
  isActive?: boolean;
}
