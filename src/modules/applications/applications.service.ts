import { randomUUID } from 'crypto';
import type {
  Application,
  CreateApplicationInput,
} from './applications.types.ts';
import type { ApplicationsRepository } from './applications.repository.ts';

/**
 * Handles job application business operations for a single user context.
 *
 * This service is responsible for creating and retrieving applications while
 * keeping business rules independent from Express and persistence details.
 * It relies on an applications repository contract to store and read data.
 */
export class ApplicationsService {
  constructor(private repo: ApplicationsRepository) {}

  /**
   * Creates a new job application owned by the given user.
   *
   * Applies default business values for newly created records, including the
   * initial `saved` status and creation timestamps. Optional location-related
   * fields are preserved on the stored application.
   *
   * @param input - application creation payload
   * @param userId - owner of the application
   * @returns created application with generated identifiers and default fields
   * @throws {Error} when required fields are missing from the input payload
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
   * Returns all applications that belong to the given user.
   *
   * The result is limited to applications owned by the provided user ID and is
   * intended to support user-specific listings in higher application layers.
   *
   * @param userId - user identifier used to scope the query
   * @returns list of applications owned by the user
   */
  async getApplications(userId: string): Promise<Application[]> {
    return this.repo.findAllByUser(userId);
  }

  /**
   * Returns a single application by its identifier.
   *
   * If no application exists for the provided ID, the method returns `null`
   * so higher layers can decide how to map that outcome to API behavior.
   *
   * @param id - application identifier
   * @returns application when found, otherwise `null`
   */
  async getApplicationById(id: string): Promise<Application | null> {
    return this.repo.findById(id);
  }
}
