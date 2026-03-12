import { SQSEvent } from 'aws-lambda';
import { ProcessCountryAppointmentUseCase } from '../application/use-cases/process-country-appointment.use-case';
import { RdsCLRepository } from '../infrastructure/repositories/rds-cl.repository';
import { Appointment } from '../domain/entities/appointment.entity';

const rdsRepo = new RdsCLRepository();
const processUseCase = new ProcessCountryAppointmentUseCase(rdsRepo);

export const handler = async (event: SQSEvent): Promise<void> => {
  for (const record of event.Records) {
    const snsMessage = JSON.parse(record.body);
    const appointment: Appointment = JSON.parse(snsMessage.Message);
    await processUseCase.execute(appointment);
  }
};
