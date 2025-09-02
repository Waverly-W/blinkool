import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
export declare class AuthController {
    private service;
    constructor(service: AuthService);
    login(body: LoginDto): Promise<{
        bearerToken: string;
    }>;
}
