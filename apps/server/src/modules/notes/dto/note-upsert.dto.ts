import { ApiPropertyOptional } from '@nestjs/swagger'
import { IsIn, IsInt, IsOptional, IsString } from 'class-validator'

export class NoteUpsertDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  id?: number

  @ApiPropertyOptional({ description: '原样存储的内容（Markdown/HTML 均可）' })
  @IsOptional()
  @IsString()
  content?: string | null

  @ApiPropertyOptional({ enum: [0,1,2], default: 1 })
  @IsOptional()
  @IsIn([0,1,2])
  type?: 0 | 1 | 2
}

