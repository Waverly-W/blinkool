import { IsBoolean, IsIn, IsInt, IsOptional, IsString } from 'class-validator'
import { ApiPropertyOptional } from '@nestjs/swagger'

export class NoteListDto {
  @ApiPropertyOptional({ default: 1 })
  @IsOptional() @IsInt() page?: number

  @ApiPropertyOptional({ default: 20 })
  @IsOptional() @IsInt() size?: number

  @ApiPropertyOptional({ enum: ['asc', 'desc'], default: 'desc' })
  @IsOptional() @IsIn(['asc', 'desc']) orderBy?: 'asc' | 'desc'

  @ApiPropertyOptional({ enum: [-1, 0, 1, 2], description: '-1 表示全部' })
  @IsOptional() @IsIn([-1, 0, 1, 2]) type?: -1 | 0 | 1 | 2

  @ApiPropertyOptional({ default: false })
  @IsOptional() @IsBoolean() isArchived?: boolean

  @ApiPropertyOptional({ default: false })
  @IsOptional() @IsBoolean() isRecycle?: boolean

  @ApiPropertyOptional({ default: false })
  @IsOptional() @IsBoolean() isShare?: boolean

  @ApiPropertyOptional()
  @IsOptional() @IsString() searchText?: string

  @ApiPropertyOptional()
  @IsOptional() @IsString() startDate?: string | null

  @ApiPropertyOptional()
  @IsOptional() @IsString() endDate?: string | null

  @ApiPropertyOptional({ default: false })
  @IsOptional() @IsBoolean() withoutTag?: boolean

  @ApiPropertyOptional({ default: false })
  @IsOptional() @IsBoolean() withFile?: boolean

  @ApiPropertyOptional({ default: false })
  @IsOptional() @IsBoolean() withLink?: boolean

  @ApiPropertyOptional({ default: false })
  @IsOptional() @IsBoolean() isUseAiQuery?: boolean

  @ApiPropertyOptional({ default: false })
  @IsOptional() @IsBoolean() hasTodo?: boolean
}

