
import type { Task, User, AssetType, Role } from './types';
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

export const roles: Role[] = [
    {
        id: 'role-1',
        name: 'Facility Manager',
        description: 'Manages facilities and infrastructure.',
    },
    {
        id: 'role-2',
        name: 'H K Supervisor',
        description: 'Supervises housekeeping staff and operations.',
    },
    {
        id: 'role-3',
        name: 'Boy',
        description: 'General assistance and support tasks.',
    },
    {
        id: 'role-4',
        name: 'Janitor',
        description: 'Responsible for cleaning and maintenance.',
    },
];

export const tasks: Task[] = [
  {
    id: 'task-1',
    title: 'Clean Coffee Machine',
    assetName: 'Lobby Coffee Machine',
    assetType: 'coffee-machine',
    city: 'New York',
    facility: 'Headquarters',
    floor: '1st Floor',
    location: 'Main Lobby',
    assignedTo: 'Alex',
    assignedToAvatar: findImage('user-avatar-1'),
    dueDate: new Date(new Date().setDate(new Date().getDate() - 2)).toISOString(),
    status: 'overdue',
    checklist: [
      { id: 'c1-1', label: 'Wipe down exterior surfaces', isCompleted: false },
      { id: 'c1-2', label: 'Clean drip tray', isCompleted: false },
      { id: 'c1-3', label: 'Refill coffee beans', isCompleted: false },
      { id: 'c1-4', label: 'Check for maintenance issues', isCompleted: false },
      { id: 'c1-5', label: 'Descale the machine', isCompleted: false },
      { id: 'c1-6', label: 'Empty used coffee grounds container', isCompleted: false },
      { id: 'c1-7', label: 'Clean Cups', isCompleted: false },
      { id: 'c1-8', label: 'Refill Milk', isCompleted: false },
      { id: 'c1-9', label: 'Refill Sugar', isCompleted: false },
    ],
    beforeImage: findImage('dirty-coffee-machine'),
    feedback: {
      rating: 1,
      comment: 'This is now two days overdue. Please complete this task immediately and report back.',
    },
  },
  {
    id: 'task-2',
    title: 'Sanitize Water Dispenser',
    assetName: 'Cafeteria Water Cooler',
    assetType: 'water-dispenser',
    city: 'New York',
    facility: 'Headquarters',
    floor: '2nd Floor',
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
      { id: 'c2-5', label: 'Wipe down the entire unit', isCompleted: false },
      { id: 'c2-6', label: 'Replace filter if needed', isCompleted: false },
    ],
    beforeImage: findImage('empty-water-dispenser'),
  },
  {
    id: 'task-3',
    title: 'Restroom Cleaning',
    assetName: '1st Floor Mens Toilet',
    assetType: 'toilet',
    city: 'San Francisco',
    facility: 'West Coast Office',
    floor: '1st Floor',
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
      { id: 'c3-5', label: 'Empty trash receptacles', isCompleted: false },
      { id: 'c3-6', label: 'Refill soap dispensers', isCompleted: false },
      { id: 'c3-7', label: 'Disinfect Urinal Bowls', isCompleted: false },
      { id: 'c3-8', label: 'Check Air Drier', isCompleted: false },
      { id: 'c3-9', label: 'Check Shoe Shine Machine', isCompleted: false },
      { id: 'c3-10', label: 'Refill Polish', isCompleted: false },
    ],
    beforeImage: findImage('dirty-toilet'),
    feedback: {
      rating: 1,
      comment: 'This is overdue. What is the status? Please complete immediately.',
    },
  },
  {
    id: 'task-4',
    title: 'Common Area Check',
    assetName: 'Reception Seating',
    assetType: 'common-area',
    city: 'San Francisco',
    facility: 'West Coast Office',
    floor: 'Lobby',
    location: 'Reception',
    assignedTo: 'Sam',
    assignedToAvatar: findImage('user-avatar-2'),
    dueDate: new Date().toISOString(),
    status: 'completed',
    checklist: [
      { id: 'c4-1', label: 'Wipe down tables', isCompleted: true },
      { id: 'c4-2', label: 'Arrange chairs neatly', isCompleted: true },
      { id: 'c4-3', label: 'Remove any trash', isCompleted: true },
      { id: 'c4-4', label: 'Vacuum or sweep the floor', isCompleted: true },
      { id: 'c4-5', label: 'Dust surfaces', isCompleted: true },
    ],
    beforeImage: 'https://picsum.photos/seed/common1/600/400',
    afterImage: 'https://picsum.photos/seed/common2/600/400',
    feedback: {
      rating: 5,
      comment: 'Excellent work, the area looks great!',
    },
  },
  {
    id: 'task-5',
    title: 'Pending Task Example',
    assetName: 'Example Asset',
    assetType: 'common-area',
    city: 'New York',
    facility: 'Headquarters',
    floor: '3rd Floor',
    location: 'East Wing',
    assignedTo: 'Alex',
    assignedToAvatar: findImage('user-avatar-1'),
    dueDate: new Date(new Date().setDate(new Date().getDate() + 2)).toISOString(),
    status: 'pending',
    checklist: [
      { id: 'c5-1', label: 'Item 1', isCompleted: false },
      { id: 'c5-2', label: 'Item 2', isCompleted: false },
    ],
    feedback: {
        rating: 3,
        comment: 'Please make sure to check the new cleaning guidelines before starting.',
    }
  },
];

    