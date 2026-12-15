import { Injectable, NotFoundException } from '@nestjs/common';

import { AppointmentsDataService } from './appointments.data-service.js';
import {
  CreateAppointment,
  ResponseAppointment,
  UpdateAppointment,
} from './entities/appointment.entity.js';

@Injectable()
export class AppointmentsService {
  constructor(
    private readonly appointmentsdataservice: AppointmentsDataService,
  ) {}

  private async findMedProfile(petId: number, userId: number): Promise<number> {
    const medicalprofileId = await this.appointmentsdataservice.findMedProfile(
      petId,
      userId,
    );
    if (!medicalprofileId) {
      throw new NotFoundException('Medical profile not found');
    }
    return medicalprofileId.id;
  }

  async create(
    petId: number,
    userId: number,
    data: CreateAppointment,
  ): Promise<ResponseAppointment> {
    const medicalprofileId = await this.findMedProfile(petId, userId);
    return await this.appointmentsdataservice.create(medicalprofileId, data);
  }

  async findAll(petId: number, userId: number): Promise<ResponseAppointment[]> {
    const medicalprofileId = await this.findMedProfile(petId, userId);
    return await this.appointmentsdataservice.findAll(medicalprofileId);
  }

  async findOne(
    id: number,
    petId: number,
    userId: number,
  ): Promise<ResponseAppointment> {
    const medicalprofileId = await this.findMedProfile(petId, userId);
    const appointment = await this.appointmentsdataservice.findOne(
      id,
      medicalprofileId,
    );
    if (!appointment) {
      throw new NotFoundException('Appointment not found');
    }
    return appointment;
  }

  async update(
    id: number,
    petId: number,
    userId: number,
    data: UpdateAppointment,
  ): Promise<ResponseAppointment> {
    await this.findOne(id, petId, userId);
    return await this.appointmentsdataservice.update(id, data);
  }

  async remove(
    id: number,
    petId: number,
    userId: number,
  ): Promise<ResponseAppointment> {
    await this.findOne(id, petId, userId);
    return await this.appointmentsdataservice.remove(id);
  }
}
