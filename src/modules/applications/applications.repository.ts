import type { Application } from './applications.types.ts';

export interface ApplicationsRepository {
  create(app: Application): Promise<Application>;
  findAllByUser(userId: string): Promise<Application[]>;
  findById(id: string): Promise<Application | null>;
}
