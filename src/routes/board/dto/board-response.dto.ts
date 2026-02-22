import { ApiProperty } from '@nestjs/swagger';

class BoardUserDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'testuser1' })
  username: string;

  @ApiProperty({ example: '홍길동' })
  name: string;
}

export class BoardResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 1 })
  userId: number;

  @ApiProperty({ example: '안녕하세요' })
  contents: string;

  @ApiProperty({ example: '2024-01-01T00:00:00.000Z' })
  updateAt: Date;

  @ApiProperty({ example: '2024-01-01T00:00:00.000Z' })
  createdAt: Date;
}

export class BoardDetailResponseDto extends BoardResponseDto {
  @ApiProperty({ type: BoardUserDto })
  user: BoardUserDto;
}