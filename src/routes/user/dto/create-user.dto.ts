import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, MaxLength, MinLength } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ description: '사용자 아이디', example: 'testuser1' })
  @MinLength(8)
  @MaxLength(20)
  @IsNotEmpty()
  username: string;

  @ApiProperty({ description: '비밀번호', example: 'password1234' })
  @MinLength(8)
  @IsNotEmpty()
  password: string;

  @ApiProperty({ description: '사용자 이름', example: '홍길동' })
  @IsNotEmpty()
  @MinLength(2)
  name: string;
}
