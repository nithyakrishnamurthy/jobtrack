export const STATUSES = ['Saved', 'Applied', 'Interview', 'Rejected', 'Offer'] as const;
export type Status = (typeof STATUSES)[number];

export interface Job {
  id: string;
  company: string;
  role: string;
  link: string;
  date: string; // YYYY-MM-DD
  status: Status;
}
export type JobInput = Omit<Job, 'id'>;
