import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Request,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { BusinessesService } from './business.service';
import {
  AssignStaffDto,
  AssignVehicleDto,
  CreateBusinessesDto,
  RegisterBusinessesDto,
} from './business.dto';
import { AuthGuard } from 'src/auth/auth.guard';
import { getUserRoles } from 'src/auth/roles.helper';
import { UserBusinessService } from 'src/helper/helper.service';

@Controller('businesses')
@UseGuards(AuthGuard)
export class BusinessesController {
  constructor(
    private businessesService: BusinessesService,
    private helperService: UserBusinessService,
  ) {}

  // dành cho user
  @Post('register')
  async register(@Body() dto: RegisterBusinessesDto, @Request() req) {
    this.helperService.validateNotAdmin(req?.user);
    return this.businessesService.register(dto, req?.user?.sub);
  }

  // dành cho admin
  @Post('create')
  async create(@Body() dto: CreateBusinessesDto, @Request() req) {
    this.helperService.validateAdmin(req.user);
    return this.businessesService.create(dto, req?.user?.sub);
  }

  // admin gán user cho doanh nghiệp
  @Post(':businessId/assign-staff')
  async assignStaff(
    @Param('businessId', ParseIntPipe) businessId: number,
    @Body() dto: AssignStaffDto,
    @Request() req,
  ) {
    this.helperService.validateAdmin(req.user);
    return this.businessesService.assignStaffForBusiness(businessId, dto);
  }

  // admin gán phương tiện cho doanh nghiệp
  @Post(':businessId/assign-vehicle')
  async addUser(
    @Param('businessId', ParseIntPipe) businessId: number,
    @Body() dto: AssignVehicleDto,
    @Request() req,
  ) {
    this.helperService.validateAdmin(req.user);
    return this.businessesService.assignVehicleForBusiness(
      businessId,
      dto,
      req?.user?.sub,
    );
  }

  // lấy danh sách user trong doanh nghiệp
  @Get('/all-user')
  async getAllUser(@Request() req) {
    this.validateBusiness(req.user);
    return this.businessesService.getAllUserInBusiness(req?.user?.sub);
  }

  // lấy danh sách user trong doanh nghiệp cho admin
  @Get('/all-user:businessId')
  async getAllUserByBusiness(
    @Param('businessId', ParseIntPipe) businessId: number,
    @Request() req,
  ) {
    this.helperService.validateAdmin(req.user);
    return this.businessesService.getAllUserByBusinessId(businessId);
  }

  private validateBusiness(user: any) {
    const roles = getUserRoles(user);
    if (!roles?.isBusinessOwner) {
      throw new UnauthorizedException(
        'Tài khoản không có quyền thực hiện chức năng',
      );
    }
  }
}
