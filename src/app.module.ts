import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { LoggerMiddleware } from './common/middleware/log.middleware';
import { ScheduleModule } from '@nestjs/schedule';
import { ProvinceModule } from './provinces/province.module';
import { WardModule } from './wards/ward.module';
import { TripModule } from './trips/trip.module';
import { JwtModule } from '@nestjs/jwt';
import { ThrottlerModule } from '@nestjs/throttler';
import { BusinessesModule } from './businesses/business.module';
import { VehicleModule } from './vehicles/vehicle.module';
import { VehicleTypeModule } from './vehicle-types/vehicle-type.module';
import { TripPassengersModule } from './trip-passengers/trip-passengers.module';

@Module({
  imports: [
    JwtModule.register({}),
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ThrottlerModule.forRoot({
      throttlers: [
        {
          ttl: 60,
          limit: 10,
        },
      ],
    }),
    ScheduleModule.forRoot(),
    UsersModule,
    AuthModule,
    ProvinceModule,
    WardModule,
    TripModule,
    BusinessesModule,
    VehicleModule,
    VehicleTypeModule,
    TripPassengersModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('*'); // '*' = log tất cả route
  }
}
