import { describe, it, expect, beforeEach } from 'vitest';
import { ApplicationsService } from './applications.service';
import { FakeApplicationsRepository } from './applications.repository.fake';

describe('ApplicationsService', () => {
  let service: ApplicationsService;

  beforeEach(() => {
    const repo = new FakeApplicationsRepository();
    service = new ApplicationsService(repo);
  });

  it('creates a new application with default status', async () => {
    const app = await service.createApplication(
      {
        companyName: 'Google',
        jobTitle: 'Frontend Dev',
      },
      'user-1',
    );

    expect(app.status).toBe('saved');
    expect(app.companyName).toBe('Google');
    expect(app.userId).toBe('user-1');
    expect(app.id).toBeDefined();
  });

  it('throws error when required fields are missing', async () => {
    await expect(
      service.createApplication(
        {
          companyName: '',
          jobTitle: '',
        },
        'user-1',
      ),
    ).rejects.toThrow();
  });

  it('returns applications for a user', async () => {
    await service.createApplication(
      { companyName: 'A', jobTitle: 'Dev', city: 'Stockholm' },
      'user-1',
    );

    await service.createApplication(
      { companyName: 'B', jobTitle: 'Dev', city: 'Stockholm' },
      'user-2',
    );

    const result = await service.getApplications('user-1');

    expect(result).toHaveLength(1);
    expect(result[0].companyName).toBe('A');
    expect(result[0].city).toBe('Stockholm');
  });
});
