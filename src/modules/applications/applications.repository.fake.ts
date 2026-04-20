import type { ApplicationsRepository } from './applications.repository.ts';
import type { Application } from './applications.types.ts';

export class FakeApplicationsRepository implements ApplicationsRepository {
  private data: Application[] = [];

  async create(app: Application): Promise<Application> {
    this.data.push(app);
    return app;
  }

  async findAllByUser(userId: string): Promise<Application[]> {
    return this.data.filter((a) => a.userId === userId);
  }

  async findById(id: string): Promise<Application | null> {
    return this.data.find((a) => a.id === id) || null;
  }
}
