import { AppointmentStatus } from '../../generated/prisma/client.js';

export class CreateAppointment {
  title: string;
  description?: string | null;
  date: Date;
  time: string;
}
export class UpdateAppointment {
  title?: string;
  description?: string | null;
  date?: Date;
  time?: string;
  status?: AppointmentStatus;
}
export class ResponseAppointment {
  id: number;
  title: string;
  description?: string | null;
  date: Date;
  time: string;
  status: AppointmentStatus;
  createdAt: Date;
  updatedAt: Date;
}
