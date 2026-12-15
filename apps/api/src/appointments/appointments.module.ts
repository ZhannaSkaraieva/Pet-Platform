import { Module } from '@nestjs/common';
import { AppointmentsService } from './appointments.service.js';
import { AppointmentsController } from './appointments.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';
import { AppointmentsDataService } from './appointments.data-service.js';

@Module({
  imports: [PrismaModule],
  controllers: [AppointmentsController],
  providers: [AppointmentsService, AppointmentsDataService],
})
export class AppointmentsModule {}
