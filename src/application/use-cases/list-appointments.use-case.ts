import { Appointment } from '../../domain/entities/appointment.entity';
import { AppointmentDynamoRepository } from '../../domain/repositories/appointment-dynamo.repository';

export class ListAppointmentsUseCase {
  constructor(private readonly dynamoRepository: AppointmentDynamoRepository) {}

  async execute(insuredId: string): Promise<Appointment[]> {
    if (!insuredId) {
      throw new Error('El insuredId es requerido');
    }
    return this.dynamoRepository.findByInsuredId(insuredId);
  }
}
