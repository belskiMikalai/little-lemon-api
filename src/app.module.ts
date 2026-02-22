import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MongooseModule } from '@nestjs/mongoose';
import { UserModule } from './user/user.module';
import { ReservationModule } from './reservation/reservation.module';
import { TableModule } from './table/table.module';

@Module({
  imports: [
    MongooseModule.forRoot(
      'mongodb://LLadmin:123@localhost:27017/little-lemon',
    ),
    TableModule,
    UserModule,
    ReservationModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
