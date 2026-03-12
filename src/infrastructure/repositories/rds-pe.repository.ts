import mysql from 'mysql2/promise';
import { Appointment } from '../../domain/entities/appointment.entity';
import { AppointmentRdsRepository } from '../../domain/repositories/appointment-rds.repository';

export class RdsPERepository implements AppointmentRdsRepository {
  private static pool: mysql.Pool;

  private getPool(): mysql.Pool {
    if (!RdsPERepository.pool) {
      RdsPERepository.pool = mysql.createPool({
        host: process.env.RDS_PE_HOST,
        port: parseInt(process.env.RDS_PE_PORT || '3306'),
        user: process.env.RDS_PE_USER,
        password: process.env.RDS_PE_PASSWORD,
        database: process.env.RDS_PE_DATABASE,
      });
    }
    return RdsPERepository.pool;
  }

  async save(appointment: Appointment): Promise<void> {
    const pool = this.getPool();
    await pool.execute(
      `INSERT INTO appointments (appointment_id, insured_id, schedule_id, country_iso, status, created_at)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        appointment.appointmentId,
        appointment.insuredId,
        appointment.scheduleId,
        appointment.countryISO,
        appointment.status,
        appointment.createdAt,
      ],
    );
  }
}
