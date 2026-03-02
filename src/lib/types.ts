import type { User as FirebaseUser } from 'firebase/auth';

export type User = FirebaseUser;

export type TaskStatus = 'To Do' | 'In Progress' | 'Completed';

export type Task = {
  id: string;
  userId: string;
  title: string;
  description: string;
  dueDate: string; // ISO 8601 format
  category: string;
  status: TaskStatus;
  priorityOrder: number | null;
  createdAt: number; // Unix timestamp
  updatedAt: number; // Unix timestamp
};
