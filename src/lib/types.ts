import type { LucideIcon } from 'lucide-react';

export type UserRole = 'admin' | 'supervisor' | 'staff';

export type TaskStatus = 'pending' | 'in-progress' | 'completed' | 'overdue';

export type AssetType = 'coffee-machine' | 'water-dispenser' | 'toilet' | 'common-area';

export type ChecklistItem = {
  id: string;
  label: string;
  isCompleted: boolean;
};

export type Task = {
  id: string;
  title: string;
  assetName: string;
  assetType: AssetType;
  city: string;
  facility: string;
  floor: string;
  location: string;
  assignedTo: string;
  assignedToAvatar: string;
  dueDate: string;
  status: TaskStatus;
  checklist: ChecklistItem[];
  beforeImage?: string;
  afterImage?: string;
  feedback?: {
    rating: number;
    comment: string;
  };
};

export type User = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl: string;
};

export type Role = {
    id: string;
    name: string;
    description: string;
};
