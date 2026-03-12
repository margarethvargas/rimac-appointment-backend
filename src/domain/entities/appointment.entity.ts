export enum AppointmentStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
}
export interface Appointment {
  appointmentId: string;
  insuredId: string;
  scheduleId: number;
  countryISO: string;
  status: AppointmentStatus;
  createdAt: string;
}