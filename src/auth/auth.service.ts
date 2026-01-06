import { RegisterUser, LoginDto, RefreshDto } from './auth.dto';
import {
  HttpException,
  HttpStatus,
  Injectable,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { UserRule } from 'src/common/enums/user-rule.enum';
@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
    private config: ConfigService,
  ) {}
  private readonly logger = new Logger(AuthService.name);
  private readonly MAX_REFRESH_TOKEN = 3;

  async register(dto: RegisterUser) {
    const exisitingUser = await this.prisma.users.findUnique({
      where: { phone: dto.phone },
    });

    this.logger.log({ dto });
    if (exisitingUser) {
      throw new HttpException('Số điện thoại đã tồn tại', HttpStatus.FORBIDDEN);
    }

    const hash = await bcrypt.hash(dto.password, 10);
    this.logger.log({ hash, dto });
    const user = await this.prisma.users.create({
      data: {
        phone: dto.phone,
        avatar: '',
        name: '',
        rule: dto?.rule || UserRule.USER,
        isActive: dto?.isActive || true,
        password: hash,
      },
    });

    delete (user as any).password;

    return user;
  }

  async login(dto: LoginDto) {
    const user = await this.prisma.users.findUnique({
      where: { phone: dto.phone },
    });

    console.log({ user });
    this.logger.log({ user });

    if (!user) {
      throw new HttpException(
        'Không tồn tại tài khoản này',
        HttpStatus.BAD_REQUEST,
      );
    }

    const isPasswordValid = await bcrypt.compare(dto.password, user.password);

    if (!isPasswordValid) {
      throw new HttpException(
        'Số điện thoại hoặc mật khẩu không đúng',
        HttpStatus.BAD_REQUEST,
      );
    }

    const payload = {
      sub: user.id,
      phone: dto.phone,
      avatar: user.avatar,
      rule: user.rule,
      name: user.name,
      isActive: user.isActive,
    };
    const accessToken = await this.jwtService.signAsync(payload, {
      secret: this.config.get('JWT_ACCESS_SECRET'),
      expiresIn: Number(this.config.get('JWT_ACCESS_EXPIRES')),
    });

    const refreshToken = await this.jwtService.signAsync(
      {
        sub: user.id,
      },
      {
        secret: this.config.get('JWT_REFRESH_SECRET'),
        expiresIn: Number(this.config.get('JWT_REFRESH_EXPIRES')),
      },
    );

    const oldTokens = await this.prisma.refreshToken.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: 'asc' }, // cũ → mới
    });

    if (oldTokens.length >= this.MAX_REFRESH_TOKEN) {
      const tokensToDelete = oldTokens.slice(
        0,
        oldTokens.length - this.MAX_REFRESH_TOKEN + 1,
      );
      await this.prisma.refreshToken.deleteMany({
        where: {
          id: { in: tokensToDelete.map((t) => t.id) },
        },
      });
    }

    await this.prisma.refreshToken.create({
      data: {
        userId: user.id,
        tokenHash: await bcrypt.hash(refreshToken, 10),
        expiresAt: new Date(Date.now() + 7 * 86400000),
      },
    });

    return { accessToken, refreshToken, payload };
  }

  async refresh(dto: RefreshDto) {
    let payload: any;
    try {
      payload = await this.jwtService.verifyAsync(dto.refreshToken, {
        secret: this.config.getOrThrow('JWT_REFRESH_SECRET'),
      });
    } catch {
      throw new UnauthorizedException('Refresh token không hợp lệ');
    }

    const tokens = await this.prisma.refreshToken.findMany({
      where: {
        userId: payload.sub,
        expiresAt: { gt: new Date() },
      },
    });

    const matched = await Promise.any(
      tokens?.map((t) => bcrypt.compare(dto.refreshToken, t.tokenHash)),
    ).catch(() => false);

    if (!matched) {
      throw new UnauthorizedException('Refresh token không tồn tại');
    }

    const accessToken = await this.jwtService.signAsync(
      { sub: payload.sub },
      {
        secret: this.config.getOrThrow('JWT_ACCESS_SECRET'),
        expiresIn: Number(this.config.get('JWT_ACCESS_EXPIRES')) || 900,
      },
    );

    return { accessToken };
  }
}
