import { v4 as uuidv4 } from 'uuid';
import { IdGenerator } from '../../domain/services/id-generator.interface';

export class UuidGenerator implements IdGenerator {
  generate(): string {
    return uuidv4();
  }
}
