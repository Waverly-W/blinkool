import { ApiProperty } from '@nestjs/swagger'
import { IsOptional, IsString } from 'class-validator'

export class LoginDto {
  @ApiProperty({ required: false, description: '用户名（与 username 二选一）' })
  @IsOptional()
  @IsString()
  name?: string

  @ApiProperty({ required: false, description: '用户名（与 name 二选一）' })
  @IsOptional()
  @IsString()
  username?: string

  @ApiProperty({ required: true })
  @IsString()
  password!: string
}

