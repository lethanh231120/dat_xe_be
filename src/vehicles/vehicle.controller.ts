import {
  Body,
  Controller,
  Patch,
  Post,
  Request,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { VehicleService } from './vehicle.service';
import { CreateVehicleDto } from './vehicle.dto';
import { AuthGuard } from 'src/auth/auth.guard';
import { getUserRoles } from 'src/auth/roles.helper';
import { UpdateUserDto } from 'src/users/users.dto';
import { UserBusinessService } from 'src/helper/helper.service';

@Controller('vehicles')
@UseGuards(AuthGuard)
export class VehicleController {
  constructor(
    private readonly vehicleService: VehicleService,
    private helperService: UserBusinessService,
  ) {}

  @Post('register')
  async createVehicleForBusiness(
    @Body() dto: CreateVehicleDto,
    @Request() req,
  ) {
    this.validateBusiness(req.user);
    return this.vehicleService.registerVehicle(dto, req?.user?.sub);
  }
  @Post('create')
  async createVehicleForAdmin(@Body() dto: CreateVehicleDto, @Request() req) {
    this.helperService.validateAdmin(req.user);
    return this.vehicleService.create(dto, req?.user?.sub);
  }

  private validateBusiness(user: any) {
    const roles = getUserRoles(user);
    if (!roles?.isBusinessOwner) {
      throw new UnauthorizedException(
        'Tài khoản không có quyền thực hiện chức năng',
      );
    }
  }

  @Post(':id')
  async updateVehicle(id: number, dto: UpdateUserDto, @Request() req) {
    return this.vehicleService.updateVehicle(id, dto, req?.user?.sub);
  }
}
