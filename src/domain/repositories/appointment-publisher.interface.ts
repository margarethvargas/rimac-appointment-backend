import { Appointment } from '../entities/appointment.entity';

export interface AppointmentPublisher {
  publishAppointment(appointment: Appointment): Promise<void>;
}
