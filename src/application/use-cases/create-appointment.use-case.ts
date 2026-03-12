import { Appointment, AppointmentStatus } from '../../domain/entities/appointment.entity';
import { AppointmentDynamoRepository } from '../../domain/repositories/appointment-dynamo.repository';
import { AppointmentPublisher } from '../../domain/repositories/appointment-publisher.interface';
import { IdGenerator } from '../../domain/services/id-generator.interface';

interface CreateAppointmentInput {
  insuredId: string;
  scheduleId: number;
  countryISO: string;
}

export interface CreateAppointmentOutput {
  appointmentId: string;
  message: string;
}

export class CreateAppointmentUseCase {
  constructor(
    private readonly dynamoRepository: AppointmentDynamoRepository,
    private readonly publisher: AppointmentPublisher,
    private readonly idGenerator: IdGenerator,
  ) {}

  async execute(input: CreateAppointmentInput): Promise<CreateAppointmentOutput> {
    this.validateInput(input);

    const appointment: Appointment = {
      appointmentId: this.idGenerator.generate(),
      insuredId: input.insuredId,
      scheduleId: input.scheduleId,
      countryISO: input.countryISO,
      status: AppointmentStatus.PENDING,
      createdAt: new Date().toISOString(),
    };

    await this.dynamoRepository.save(appointment);
    await this.publisher.publishAppointment(appointment);

    return {
      appointmentId: appointment.appointmentId,
      message: 'El agendamiento está en proceso',
    };
  }

  private validateInput(input: CreateAppointmentInput): void {
    if (!input.insuredId) {
      throw new Error('El insuredId es requerido');
    }
    if (!input.scheduleId || input.scheduleId <= 0) {
      throw new Error('El scheduleId debe ser un número positivo');
    }
    if (input.countryISO !== 'PE' && input.countryISO !== 'CL') {
      throw new Error('El countryISO debe ser PE o CL');
    }
  }
}
