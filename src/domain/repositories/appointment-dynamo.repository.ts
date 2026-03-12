import { Appointment } from '../entities/appointment.entity';

export interface AppointmentDynamoRepository {
  save(appointment: Appointment): Promise<void>;
  findByInsuredId(insuredId: string): Promise<Appointment[]>;
}
