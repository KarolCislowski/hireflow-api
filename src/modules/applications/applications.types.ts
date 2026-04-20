export type ApplicationStatus =
  | 'saved'
  | 'applied'
  | 'screening'
  | 'recruiter_call'
  | 'technical_interview'
  | 'assignment'
  | 'final_interview'
  | 'offer'
  | 'rejected'
  | 'withdrawn';

export type WorkMode = 'remote' | 'hybrid' | 'onsite';

export interface Application {
  id: string;
  userId: string;
  companyName: string;
  jobTitle: string;
  status: ApplicationStatus;
  city?: string;
  workMode?: WorkMode;
  appliedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateApplicationInput {
  companyName: string;
  jobTitle: string;
  city?: string;
  workMode?: WorkMode;
}
