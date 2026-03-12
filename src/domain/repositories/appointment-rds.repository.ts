import { Appointment } from '../entities/appointment.entity';

export interface AppointmentRdsRepository {
  save(appointment: Appointment): Promise<void>;
}
