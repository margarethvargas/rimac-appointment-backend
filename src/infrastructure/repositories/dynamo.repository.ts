import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import {
  DynamoDBDocumentClient,
  PutCommand,
  UpdateCommand,
  QueryCommand,
} from '@aws-sdk/lib-dynamodb';
import { Appointment, AppointmentStatus } from '../../domain/entities/appointment.entity';
import { AppointmentDynamoRepository } from '../../domain/repositories/appointment-dynamo.repository';

export class DynamoAppointmentRepository implements AppointmentDynamoRepository {
  private readonly client: DynamoDBDocumentClient;
  private readonly tableName: string;

  constructor() {
    const dynamo = new DynamoDBClient({ region: process.env.AWS_REGION || 'us-east-1' });
    this.client = DynamoDBDocumentClient.from(dynamo);
    this.tableName = process.env.DYNAMODB_TABLE || 'appointments';
  }

  async save(appointment: Appointment): Promise<void> {
    await this.client.send(
      new PutCommand({
        TableName: this.tableName,
        Item: appointment,
      }),
    );
  }

  async findByInsuredId(insuredId: string): Promise<Appointment[]> {
    const result = await this.client.send(
      new QueryCommand({
        TableName: this.tableName,
        KeyConditionExpression: 'insuredId = :insuredId',
        ExpressionAttributeValues: { ':insuredId': insuredId },
      }),
    );
    return (result.Items as Appointment[]) || [];
  }
}
