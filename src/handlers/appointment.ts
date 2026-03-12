import { APIGatewayProxyEvent, APIGatewayProxyResult } from "aws-lambda"
import { CreateAppointmentUseCase } from "../application/use-cases/create-appointment.use-case"
import { ListAppointmentsUseCase } from "../application/use-cases/list-appointments.use-case"
import { DynamoAppointmentRepository } from "../infrastructure/repositories/dynamo.repository"
import { SnsPublisher } from "../infrastructure/services/sns-publisher"
import { UuidGenerator } from "../infrastructure/services/uuid-generator"

const dynamoRepo = new DynamoAppointmentRepository()
const snsPublisher = new SnsPublisher()
const idGenerator = new UuidGenerator()

const createUseCase = new CreateAppointmentUseCase(dynamoRepo, snsPublisher, idGenerator)
const listUseCase = new ListAppointmentsUseCase(dynamoRepo)

export const handler = async (event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> => {
  try {
    if (event.httpMethod === 'POST') {
      const body = JSON.parse(event.body || "{}")
      const response = await createUseCase.execute(body)
      return {
        statusCode: 201,
        body: JSON.stringify(response)
      }
    }

    if (event.httpMethod === 'GET') {
      const insuredId = event.pathParameters?.insuredId as string
      const appointments = await listUseCase.execute(insuredId)
      return {
        statusCode: 200,
        body: JSON.stringify(appointments)
      }
    }

    return {
      statusCode: 404,
      body: JSON.stringify({ message: 'Ruta no encontrada' })
    };
  } catch (error: any) {
    return {
      statusCode: 400,
      body: JSON.stringify({ message: error.message })
    }
  }
}
