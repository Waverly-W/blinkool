import { Body, Controller, Post } from '@nestjs/common'
import { AuthService } from './auth.service'
import { ApiOperation, ApiTags } from '@nestjs/swagger'
import { LoginDto } from './dto/login.dto'

@ApiTags('Auth')
@Controller('v1/user')
export class AuthController {
  constructor(private service: AuthService) {}

  @Post('login')
  @ApiOperation({ summary: '用户登录（兼容 name/username）' })
  async login(@Body() body: LoginDto) {
    return this.service.login(body)
  }
}

