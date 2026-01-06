import {
  CanActivate,
  ExecutionContext,
  Injectable,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Observable } from 'rxjs';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private jwtService: JwtService) {}
  // private readonly logger = new Logger(TripService.name);

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers.authorization;
    // console.log({ request, authHeader });

    if (!authHeader) throw new UnauthorizedException('Token không hợp lệ');
    const token = authHeader.split(' ')[1];
    // console.log({ token });
    if (!token) throw new UnauthorizedException('Token không hợp lệ 2');

    try {
      const payload = this.jwtService.verify(token);
      console.log({ payload });
      request.user = payload;
      return true;
    } catch (err) {
      throw new UnauthorizedException('Token không hợp lệ 3');
    }
  }
}
