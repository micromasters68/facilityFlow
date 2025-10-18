import type { Task, User, AssetType } from './types';
import { PlaceHolderImages } from './placeholder-images';

const findImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || '';

export const users: User[] = [
  {
    id: 'user-1',
    name: 'Alex',
    email: 'alex@example.com',
    role: 'staff',
    avatarUrl: findImage('user-avatar-1'),
  },
  {
    id: 'user-2',
    name: 'Sam',
    email: 'sam@example.com',
    role: 'staff',
    avatarUrl: findImage('user-avatar-2'),
  },
  {
    id: 'user-3',
    name: 'Admin',
    email: 'admin@example.com',
    role: 'admin',
    avatarUrl: 'https://picsum.photos/seed/admin/100/100',
  },
];

export const tasks: Task[] = [
  {
    id: 'task-1',
    title: 'Clean Coffee Machine',
    assetName: 'Lobby Coffee Machine',
    assetType: 'coffee-machine',
    location: 'Main Lobby',
    assignedTo: 'Alex',
    assignedToAvatar: findImage('user-avatar-1'),
    dueDate: new Date(new Date().setDate(new Date().getDate() + 1)).toISOString(),
    status: 'pending',
    checklist: [
      { id: 'c1-1', label: 'Wipe down exterior surfaces', isCompleted: false },
      { id: 'c1-2', label: 'Clean drip tray', isCompleted: false },
      { id: 'c1-3', label: 'Refill coffee beans', isCompleted: false },
      { id: 'c1-4', label: 'Check for maintenance issues', isCompleted: false },
    ],
    beforeImage: findImage('dirty-coffee-machine'),
  },
  {
    id: 'task-2',
    title: 'Sanitize Water Dispenser',
    assetName: 'Cafeteria Water Cooler',
    assetType: 'water-dispenser',
    location: 'Cafeteria',
    assignedTo: 'Alex',
    assignedToAvatar: findImage('user-avatar-1'),
    dueDate: new Date().toISOString(),
    status: 'in-progress',
    checklist: [
      { id: 'c2-1', label: 'Sanitize spout and buttons', isCompleted: true },
      { id: 'c2-2', label: 'Refill water bottle', isCompleted: false },
      { id: 'c2-3', label: 'Check for leaks', isCompleted: false },
      { id: 'c2-4', label: 'Clean drip tray', isCompleted: false },
    ],
    beforeImage: findImage('empty-water-dispenser'),
  },
  {
    id: 'task-3',
    title: 'Restroom Cleaning',
    assetName: '1st Floor Mens Toilet',
    assetType: 'toilet',
    location: '1st Floor West Wing',
    assignedTo: 'Sam',
    assignedToAvatar: findImage('user-avatar-2'),
    dueDate: new Date(new Date().setDate(new Date().getDate() - 1)).toISOString(),
    status: 'overdue',
    checklist: [
      { id: 'c3-1', label: 'Disinfect toilet bowls and seats', isCompleted: false },
      { id: 'c3-2', label: 'Restock toilet paper', isCompleted: false },
      { id: 'c3-3', label: 'Clean mirrors and sinks', isCompleted: false },
      { id: 'c3-4', label: 'Mop floor', isCompleted: false },
    ],
    beforeImage: findImage('dirty-toilet'),
  },
  {
    id: 'task-4',
    title: 'Common Area Check',
    assetName: 'Reception Seating',
    assetType: 'common-area',
    location: 'Reception',
    assignedTo: 'Sam',
    assignedToAvatar: findImage('user-avatar-2'),
    dueDate: new Date().toISOString(),
    status: 'completed',
    checklist: [
      { id: 'c4-1', label: 'Wipe down tables', isCompleted: true },
      { id: 'c4-2', label: 'Arrange chairs neatly', isCompleted: true },
      { id: 'c4-3', label: 'Remove any trash', isCompleted: true },
    ],
    beforeImage: 'https://picsum.photos/seed/common1/600/400',
    afterImage: 'https://picsum.photos/seed/common2/600/400',
    feedback: {
      rating: 5,
      comment: 'Excellent work, the area looks great!',
    },
  },
];
