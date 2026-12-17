import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { AppointmentsService } from './appointments.service.js';
import { CreateAppointmentDto } from './dto/create-appointment.dto.js';
import { UpdateAppointmentDto } from './dto/update-appointment.dto.js';
import { CurrentUser } from '@nestjs/authentication';
import { ResponseAppointmentDto } from './dto/response-appoinment.js';
import { ApiBearerAuth } from '@nestjs/swagger';
@ApiBearerAuth()
@Controller('pets/:petId/medicalprofile/appointments')
export class AppointmentsController {
  constructor(private readonly appointmentsService: AppointmentsService) {}

  @Post()
  async create(
    @Param('petId', ParseIntPipe) petId: number,
    @CurrentUser('id', ParseIntPipe) userId: number,
    @Body() dto: CreateAppointmentDto,
  ): Promise<ResponseAppointmentDto> {
    const appointment = await this.appointmentsService.create(
      petId,
      userId,
      dto,
    );
    return new ResponseAppointmentDto(appointment);
  }

  @Get()
  async findAll(
    @Param('petId', ParseIntPipe) petId: number,
    @CurrentUser('id', ParseIntPipe) userId: number,
  ): Promise<ResponseAppointmentDto[]> {
    const appointments = await this.appointmentsService.findAll(petId, userId);
    return appointments.map(
      (appointment) => new ResponseAppointmentDto(appointment),
    );
  }

  @Get(':appointmentId')
  async findOne(
    @Param('appointmentId', ParseIntPipe) id: number,
    @Param('petId', ParseIntPipe) petId: number,
    @CurrentUser('id', ParseIntPipe) userId: number,
  ): Promise<ResponseAppointmentDto> {
    const appointment = await this.appointmentsService.findOne(
      id,
      petId,
      userId,
    );
    return new ResponseAppointmentDto(appointment);
  }

  @Patch(':appointmentId')
  async update(
    @Param('appointmentId', ParseIntPipe) id: number,
    @Param('petId', ParseIntPipe) petId: number,
    @CurrentUser('id', ParseIntPipe) userId: number,
    @Body() dto: UpdateAppointmentDto,
  ): Promise<ResponseAppointmentDto> {
    const appointment = await this.appointmentsService.update(
      id,
      petId,
      userId,
      dto,
    );
    return new ResponseAppointmentDto(appointment);
  }

  @Delete(':appointmentId')
  async remove(
    @Param('appointmentId', ParseIntPipe) id: number,
    @Param('petId', ParseIntPipe) petId: number,
    @CurrentUser('id', ParseIntPipe) userId: number,
  ): Promise<ResponseAppointmentDto> {
    const appointment = await this.appointmentsService.remove(
      id,
      petId,
      userId,
    );
    return new ResponseAppointmentDto(appointment);
  }
}
