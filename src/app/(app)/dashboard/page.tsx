'use client';

import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock,
  MoreHorizontal,
  ListChecks,
} from 'lucide-react';
import type { ChartConfig } from '@/components/ui/chart';
import Link from 'next/link';
import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip as ChartTooltip,
} from 'recharts';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import {
  ChartContainer,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { tasks, users } from '@/lib/data';
import type { Task, TaskStatus, UserRole } from '@/lib/types';
import * as React from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { formatDistanceToNow } from 'date-fns';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const statusConfig: Record<
  TaskStatus,
  { label: string; icon: React.ComponentType; color: string }
> = {
  pending: { label: 'Pending', icon: Clock, color: 'hsl(var(--primary))' },
  'in-progress': {
    label: 'In Progress',
    icon: Activity,
    color: 'hsl(var(--accent))',
  },
  completed: {
    label: 'Completed',
    icon: CheckCircle2,
    color: 'hsl(var(--chart-2))',
  },
  overdue: {
    label: 'Overdue',
    icon: AlertTriangle,
    color: 'hsl(var(--destructive))',
  },
};

const allCities = [...new Set(tasks.map(t => t.city))];
const allFacilities = [...new Set(tasks.map(t => t.facility))];
const allFloors = [...new Set(tasks.map(t => t.floor))];

function TaskDetailTable({ tasks, title, canReassign }: { tasks: Task[], title: string, canReassign: boolean }) {
    if (tasks.length === 0) return null;

    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">{title}</CardTitle>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Task</TableHead>
                            <TableHead>Assigned To</TableHead>
                            <TableHead>Age</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {tasks.map((task) => (
                            <TableRow key={task.id}>
                                <TableCell>
                                    <div className="font-medium">{task.title}</div>
                                    <div className="text-sm text-muted-foreground">
                                        {task.location}
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2">
                                        <Avatar className="h-6 w-6">
                                            <AvatarImage src={task.assignedToAvatar} />
                                            <AvatarFallback>{task.assignedTo.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <span className="text-sm">{task.assignedTo}</span>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    {formatDistanceToNow(new Date(task.dueDate), { addSuffix: true })}
                                </TableCell>
                                <TableCell className="text-right">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button size="icon" variant="ghost">
                                                <MoreHorizontal className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem asChild>
                                                <Link href={`/tasks/${task.id}`}>View Details</Link>
                                            </DropdownMenuItem>
                                            {canReassign && <DropdownMenuItem>Re-assign</DropdownMenuItem>}
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}

export default function DashboardPage() {
  // MOCK: Simulate a logged-in user.
  const currentUserRole: UserRole = 'supervisor';
  const canReassign = currentUserRole === 'admin' || currentUserRole === 'supervisor';

  const [filteredTasks, setFilteredTasks] = React.useState<Task[]>(tasks);
  const [city, setCity] = React.useState<string>('all');
  const [facility, setFacility] = React.useState<string>('all');
  const [floor, setFloor] = React.useState<string>('all');

  React.useEffect(() => {
    let newFilteredTasks = tasks;
    if (city !== 'all') {
      newFilteredTasks = newFilteredTasks.filter(t => t.city === city);
    }
    if (facility !== 'all') {
      newFilteredTasks = newFilteredTasks.filter(t => t.facility === facility);
    }
    if (floor !== 'all') {
      newFilteredTasks = newFilteredTasks.filter(t => t.floor === floor);
    }
    setFilteredTasks(newFilteredTasks);
  }, [city, facility, floor]);

  const totalTasks = filteredTasks.length;
  const overdueTasksCount = filteredTasks.filter((t) => t.status === 'overdue').length;
  const pendingTasksCount = filteredTasks.filter((t) => t.status === 'pending').length;
  const completedToday = filteredTasks.filter(
    (t) =>
      t.status === 'completed' &&
      new Date(t.dueDate).toDateString() === new Date().toDateString()
  ).length;
    
  const overdueTasks = filteredTasks.filter(t => t.status === 'overdue');
  const pendingTasks = filteredTasks.filter(t => t.status === 'pending');

  const chartData = Object.entries(
    filteredTasks.reduce((acc, task) => {
      acc[task.status] = (acc[task.status] || 0) + 1;
      return acc;
    }, {} as Record<TaskStatus, number>)
  ).map(([status, count]) => ({
    status: statusConfig[status as TaskStatus].label,
    count,
    fill: statusConfig[status as TaskStatus].color,
  }));

  const chartConfig = {
    count: {
      label: 'Tasks',
    },
  } as ChartConfig;

  return (
    <div className="grid gap-6">
       <Card>
        <CardHeader>
          <CardTitle className="font-headline">Filters</CardTitle>
          <CardDescription>
            Filter tasks by city, facility, or floor.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="city-filter">City</Label>
              <Select value={city} onValueChange={setCity}>
                <SelectTrigger id="city-filter">
                  <SelectValue placeholder="Select a city" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Cities</SelectItem>
                  {allCities.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="facility-filter">Facility</Label>
              <Select value={facility} onValueChange={setFacility}>
                <SelectTrigger id="facility-filter">
                  <SelectValue placeholder="Select a facility" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Facilities</SelectItem>
                   {allFacilities.map(f => <SelectItem key={f} value={f}>{f}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="floor-filter">Floor</Label>
              <Select value={floor} onValueChange={setFloor}>
                <SelectTrigger id="floor-filter">
                  <SelectValue placeholder="Select a floor" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Floors</SelectItem>
                  {allFloors.map(f => <SelectItem key={f} value={f}>{f}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Tasks</CardTitle>
            <ListChecks className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-headline">{totalTasks}</div>
            <p className="text-xs text-muted-foreground">All assigned jobs</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Tasks</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-headline">{pendingTasksCount}</div>
            <p className="text-xs text-muted-foreground">Waiting to be started</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Completed Today
            </CardTitle>
            <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-headline">
              +{completedToday}
            </div>
            <p className="text-xs text-muted-foreground">Since midnight</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overdue Tasks</CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold font-headline text-destructive">
              {overdueTasksCount}
            </div>
            <p className="text-xs text-muted-foreground">Require immediate attention</p>
          </CardContent>
        </Card>
      </div>
      
      <div className="grid gap-6">
        <TaskDetailTable tasks={overdueTasks} title="Overdue Tasks" canReassign={canReassign} />
        <TaskDetailTable tasks={pendingTasks} title="Pending Tasks" canReassign={canReassign} />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle className="font-headline">Tasks by Status</CardTitle>
            <CardDescription>
              A summary of all tasks and their current state.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-64">
              <BarChart data={chartData} accessibilityLayer>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="status"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickMargin={10}
                  allowDecimals={false}
                />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent hideLabel />}
                />
                <Bar dataKey="count" radius={8} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="font-headline">Recent Activity</CardTitle>
            <CardDescription>
              A log of the most recently updated tasks.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Task</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTasks.slice(0, 4).map((task) => (
                  <TableRow key={task.id}>
                    <TableCell>
                      <div className="font-medium">{task.title}</div>
                      <div className="text-sm text-muted-foreground">
                        {task.assetName}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          task.status === 'overdue' ? 'destructive' : 'secondary'
                        }
                      >
                        {statusConfig[task.status].label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button size="icon" variant="ghost">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem asChild>
                            <Link href={`/tasks/${task.id}`}>View Details</Link>
                          </DropdownMenuItem>
                          {canReassign && <DropdownMenuItem>Re-assign</DropdownMenuItem>}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
