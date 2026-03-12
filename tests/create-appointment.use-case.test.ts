import { CreateAppointmentUseCase } from '../src/application/use-cases/create-appointment.use-case';
import { AppointmentStatus } from '../src/domain/entities/appointment.entity';
import { AppointmentDynamoRepository } from '../src/domain/repositories/appointment-dynamo.repository';
import { AppointmentPublisher } from '../src/domain/repositories/appointment-publisher.interface';
import { IdGenerator } from '../src/domain/services/id-generator.interface';

describe('CreateAppointmentUseCase', () => {
  const mockDynamoRepo: jest.Mocked<AppointmentDynamoRepository> = {
    save: jest.fn().mockResolvedValue(undefined),
    findByInsuredId: jest.fn().mockResolvedValue([]),
  };

  const mockPublisher: jest.Mocked<AppointmentPublisher> = {
    publishAppointment: jest.fn().mockResolvedValue(undefined),
  };

  const mockIdGenerator: jest.Mocked<IdGenerator> = {
    generate: jest.fn().mockReturnValue('mock-uuid'),
  };

  const useCase = new CreateAppointmentUseCase(
    mockDynamoRepo,
    mockPublisher,
    mockIdGenerator
  );

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('debe crear una cita correctamente cuando los datos son válidos', async () => {
    const input = { insuredId: '12345', scheduleId: 1, countryISO: 'PE' };

    const result = await useCase.execute(input);

    expect(result.appointmentId).toBe('mock-uuid');
    expect(result.message).toContain('en proceso');
    expect(mockDynamoRepo.save).toHaveBeenCalled();
    expect(mockPublisher.publishAppointment).toHaveBeenCalled();
  });

  it('debe lanzar un error si el insuredId es vacío', async () => {
    const input = { insuredId: '', scheduleId: 1, countryISO: 'PE' };
    await expect(useCase.execute(input as any)).rejects.toThrow('requerido');
  });
});
