export type UserProfile = {
  id: string;
  name: string;
  email?: string;
};

export type SessionSummary = {
  id: string;
  title: string;
  completedAt?: string;
};
