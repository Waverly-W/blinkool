import { Module } from '@nestjs/common'
import { NotesModule } from './modules/notes/notes.module'
import { AuthModule } from './modules/auth/auth.module'
import { FilesModule } from './modules/files/files.module'
import { PrismaService } from './prisma/prisma.service'

@Module({
  imports: [AuthModule, NotesModule, FilesModule],
  providers: [PrismaService],
})
export class AppModule {}

