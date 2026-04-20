import { randomUUID } from 'crypto';
import type {
  Application,
  CreateApplicationInput,
} from './applications.types.ts';
import type { ApplicationsRepository } from './applications.repository.ts';

/**
 * Service responsible for managing job applications.
 */
export class ApplicationsService {
  constructor(private repo: ApplicationsRepository) {}

  /**
   * Creates a new job application.
   *
   * Applies default values such as:
   * - status = 'saved'
   * - timestamps
   *
   * Accepts optional location data (city), which may be used for filtering
   * or reporting in later stages.
   *
   * @param input - application creation payload
   * @param userId - owner of the application
   * @returns created application
   * @throws {Error} when required fields are missing
   */
  async createApplication(
    input: CreateApplicationInput,
    userId: string,
  ): Promise<Application> {
    if (!input.companyName || !input.jobTitle) {
      throw new Error('Missing required fields');
    }

    const now = new Date();

    const app: Application = {
      id: randomUUID(),
      userId,
      companyName: input.companyName,
      jobTitle: input.jobTitle,
      status: 'saved',
      city: input.city,
      workMode: input.workMode,
      createdAt: now,
      updatedAt: now,
    };

    return this.repo.create(app);
  }

  /**
   * Returns all applications for a given user.
   *
   * @param userId - user identifier
   * @returns list of applications
   */
  async getApplications(userId: string): Promise<Application[]> {
    return this.repo.findAllByUser(userId);
  }

  /**
   * Returns a single application by ID.
   *
   * @param id - application ID
   * @returns application or null
   */
  async getApplicationById(id: string): Promise<Application | null> {
    return this.repo.findById(id);
  }
}
