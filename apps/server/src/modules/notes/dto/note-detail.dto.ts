import { IsInt } from 'class-validator'

export class NoteDetailDto {
  @IsInt()
  id!: number
}

