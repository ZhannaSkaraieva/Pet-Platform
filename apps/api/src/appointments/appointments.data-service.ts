import { Injectable } from '@nestjs/common';
import { CreateAppointmentDto } from './dto/create-appointment.dto.js';
import { UpdateAppointmentDto } from './dto/update-appointment.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { Appointment, Prisma } from '../generated/prisma/client.js';

@Injectable()
export class AppointmentsDataService {
  constructor(private readonly prisma: PrismaService) {}
  async findMedProfile(
    petId: number,
    userId: number,
  ): Promise<{ id: number } | null> {
    return await this.prisma.medicalProfile.findUnique({
      where: {
        petId,
        pet: { userId },
      },
      select: { id: true },
    });
  }

  async create(
    medicalProfileId: number,
    data: Omit<Prisma.AppointmentCreateInput, 'medicalProfile'>,
  ): Promise<Appointment> {
    return await this.prisma.appointment.create({
      data: {
        ...data,
        medicalProfile: { connect: { id: medicalProfileId } },
      },
    });
  }

  async findAll(medicalProfileId: number): Promise<Appointment[]> {
    return await this.prisma.appointment.findMany({
      where: {
        medicalProfileId,
      },
    });
  }

  async findOne(
    id: number,
    medicalProfileId: number,
  ): Promise<Appointment | null> {
    return await this.prisma.appointment.findUnique({
      where: {
        medicalProfileId,
        id,
      },
    });
  }

  async update(
    id: number,
    data: Prisma.AppointmentUpdateInput,
  ): Promise<Appointment> {
    return await this.prisma.appointment.update({
      where: { id },
      data,
    });
  }

  async remove(id: number) {
    return await this.prisma.appointment.delete({
      where: { id },
    });
  }
}
