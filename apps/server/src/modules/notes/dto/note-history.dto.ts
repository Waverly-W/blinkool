import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'
import { IsInt, IsOptional, Min } from 'class-validator'

export class NoteHistoryListDto {
  @ApiProperty()
  @IsInt()
  noteId!: number

  @ApiPropertyOptional({ default: 1 })
  @IsOptional()
  @IsInt()
  @Min(1)
  page?: number

  @ApiPropertyOptional({ default: 20 })
  @IsOptional()
  @IsInt()
  @Min(1)
  size?: number
}

export class NoteVersionDto {
  @ApiProperty()
  @IsInt()
  noteId!: number

  @ApiProperty()
  @IsInt()
  @Min(1)
  version!: number
}

