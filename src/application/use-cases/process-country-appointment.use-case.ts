import { Appointment } from '../../domain/entities/appointment.entity';
import { AppointmentRdsRepository } from '../../domain/repositories/appointment-rds.repository';

export class ProcessCountryAppointmentUseCase {
  constructor(
    private readonly rdsRepository: AppointmentRdsRepository,
  ) {}

  async execute(appointment: Appointment): Promise<void> {
    await this.rdsRepository.save(appointment);
  }
}
