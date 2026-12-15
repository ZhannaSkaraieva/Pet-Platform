import { AppointmentStatus } from '../../generated/prisma/client.js';
import { ResponseAppointment } from '../entities/appointment.entity.js';

export class ResponseAppointmentDto {
  id: number;
  title: string;
  description?: string | null;
  date: Date;
  time: string;
  status: AppointmentStatus;
  createdAt: Date;
  updatedAt: Date;
  constructor(appointment: ResponseAppointment) {
    this.id = appointment.id;
    this.title = appointment.title;
    this.description = appointment.description;
    this.date = appointment.date;
    this.time = appointment.time;
    this.status = appointment.status;
    this.createdAt = appointment.createdAt;
    this.updatedAt = appointment.updatedAt;
  }
}
