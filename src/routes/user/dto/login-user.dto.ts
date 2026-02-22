import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class LoginUserDto {
  @ApiProperty({ description: '사용자 아이디', example: 'testuser1' })
  @IsNotEmpty()
  @IsString()
  username: string;

  @ApiProperty({ description: '비밀번호', example: 'password1234' })
  @IsString()
  @IsNotEmpty()
  password: string;
}
