import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '@prisma/prisma.service';
import { getUserRoles } from 'src/auth/roles.helper';

@Injectable()
export class UserBusinessService {
  constructor(private readonly prisma: PrismaService) {}
  async getUserWithActiveBusiness(userId: number) {
    const user = await this.prisma.users.findFirst({
      where: {
        id: userId,
        isActive: true,
        business: {
          isActive: true,
        },
      },
      include: {
        business: true,
      },
    });

    if (!user || !user?.business) {
      throw new UnauthorizedException(
        'Không tồn tại tài khoản hoặc tài khoản không sở hữu doanh nghiệp nào đang hoạt động',
      );
    }

    return user;
  }

  validateNotAdmin(user: any) {
    const roles = getUserRoles(user);
    if (roles?.isAdmin) {
      throw new UnauthorizedException(
        'Tài khoản không có quyền thực hiện chức năng',
      );
    }
  }

  validateAdmin(user: any) {
    const roles = getUserRoles(user);
    if (!roles?.isAdmin) {
      throw new UnauthorizedException(
        'Tài khoản không có quyền thực hiện chức năng',
      );
    }
  }
}
