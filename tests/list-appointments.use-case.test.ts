import { ListAppointmentsUseCase } from '../src/application/use-cases/list-appointments.use-case';
import { AppointmentStatus, Appointment } from '../src/domain/entities/appointment.entity';
import { AppointmentDynamoRepository } from '../src/domain/repositories/appointment-dynamo.repository';

describe('ListAppointmentsUseCase', () => {
  const mockDynamoRepo: jest.Mocked<AppointmentDynamoRepository> = {
    save: jest.fn().mockResolvedValue(undefined),
    findByInsuredId: jest.fn().mockResolvedValue([]),
  };

  const useCase = new ListAppointmentsUseCase(mockDynamoRepo);

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('debe retornar la lista de citas de un asegurado', async () => {
    const mockData: Appointment[] = [
      { 
        appointmentId: '1', 
        insuredId: '12345', 
        status: AppointmentStatus.PENDING, 
        scheduleId: 1, 
        countryISO: 'PE', 
        createdAt: new Date().toISOString() 
      }
    ];
    mockDynamoRepo.findByInsuredId.mockResolvedValue(mockData);

    const result = await useCase.execute('12345');

    expect(result).toHaveLength(1);
    expect(result[0].insuredId).toBe('12345');
    expect(mockDynamoRepo.findByInsuredId).toHaveBeenCalledWith('12345');
  });

  it('debe fallar si el insuredId está vacío', async () => {
    await expect(useCase.execute('')).rejects.toThrow('requerido');
  });
});
