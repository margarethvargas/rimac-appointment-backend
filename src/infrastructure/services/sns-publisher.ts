import { SNSClient, PublishCommand } from '@aws-sdk/client-sns';
import { Appointment } from '../../domain/entities/appointment.entity';
import { AppointmentPublisher } from '../../domain/repositories/appointment-publisher.interface';

export class SnsPublisher implements AppointmentPublisher {
  private client: SNSClient;

  constructor() {
    this.client = new SNSClient({ region: process.env.AWS_REGION || 'us-east-1' });
  }

  async publishAppointment(appointment: Appointment): Promise<void> {
    const params = {
      TopicArn: process.env.SNS_TOPIC_ARN,
      Message: JSON.stringify(appointment),
      MessageAttributes: {
        countryISO: {
          DataType: 'String',
          StringValue: appointment.countryISO,
        },
      },
    };
    await this.client.send(new PublishCommand(params));
  }
}
