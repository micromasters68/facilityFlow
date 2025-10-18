
'use client';

import Link from 'next/link';
import { tasks } from '@/lib/data';
import type { Task, TaskStatus, UserRole } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Coffee,
  MoreVertical,
  PlusCircle,
  WashingMachine,
  Droplets,
  Users
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { format, formatDistanceToNow } from 'date-fns';

const statusStyles: Record<TaskStatus, string> = {
  pending: 'border-blue-500/50 bg-blue-500/10 text-blue-700 dark:text-blue-400',
  'in-progress': 'border-orange-500/50 bg-orange-500/10 text-orange-700 dark:text-orange-400',
  completed: 'border-green-500/50 bg-green-500/10 text-green-700 dark:text-green-400',
  overdue: 'border-red-500/50 bg-red-500/10 text-red-700 dark:text-red-400',
};

const assetIcons = {
  'coffee-machine': <Coffee className="size-4" />,
  'water-dispenser': <Droplets className="size-4" />,
  toilet: <WashingMachine className="size-4" />,
  'common-area': <Users className="size-4" />
};

function TaskCard({ task }: { task: Task }) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div className="flex-1 space-y-1">
          <Link href={`/tasks/${task.id}`}>
            <CardTitle className="font-headline text-lg hover:underline">{task.title}</CardTitle>
          </Link>
          <CardDescription>
            {task.assetName} - {task.location}
          </CardDescription>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="shrink-0">
              <MoreVertical className="h-5 w-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem asChild>
              <Link href={`/tasks/${task.id}`}>View Details</Link>
            </DropdownMenuItem>
            <DropdownMenuItem>Mark as Complete</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          {assetIcons[task.assetType]}
          <span>
            Due {formatDistanceToNow(new Date(task.dueDate), { addSuffix: true })}
          </span>
        </div>
        <Badge className={statusStyles[task.status]} variant="outline">
          {task.status.replace('-', ' ')}
        </Badge>
      </CardContent>
      <Separator />
      <CardFooter className="flex items-center justify-between p-4">
        <div className="flex items-center gap-2">
          <Avatar className="h-8 w-8">
            <AvatarImage src={task.assignedToAvatar} />
            <AvatarFallback>{task.assignedTo.charAt(0)}</AvatarFallback>
          </Avatar>
          <span className="text-sm font-medium">{task.assignedTo}</span>
        </div>
        <span className="text-xs text-muted-foreground">
          {format(new Date(task.dueDate), 'MMM d')}
        </span>
      </CardFooter>
    </Card>
  );
}

export default function TasksPage() {
  // MOCK: Simulate a logged-in user.
  const currentUserRole: UserRole = 'supervisor';
  const canCreateTasks = currentUserRole === 'admin' || currentUserRole === 'supervisor';

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight font-headline">Tasks</h1>
          <p className="text-muted-foreground">
            Manage and track all housekeeping jobs.
          </p>
        </div>
        {canCreateTasks && (
            <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                New Task
            </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
}
