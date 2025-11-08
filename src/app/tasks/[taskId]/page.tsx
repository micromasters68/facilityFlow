
'use client';

import { tasks as initialTasks } from '@/lib/data';
import { notFound, useParams } from 'next/navigation';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import {
  Check,
  ImageIcon,
  Star,
  Camera,
} from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import Image from 'next/image';
import * as React from 'react';
import { CameraDialog } from './components/camera-dialog';
import type { Task } from '@/lib/types';


export default function TaskDetailPage() {
  const params = useParams();
  const taskId = Array.isArray(params.taskId) ? params.taskId[0] : params.taskId;
  const [tasks, setTasks] = React.useState(initialTasks);
  const task = tasks.find((t) => t.id === taskId);

  const [isCameraOpen, setIsCameraOpen] = React.useState(false);
  const [activePhotoType, setActivePhotoType] = React.useState<'before' | 'after' | null>(null);

  const handleUpdatePhoto = (type: 'before' | 'after') => {
    setActivePhotoType(type);
    setIsCameraOpen(true);
  };

  const handlePhotoCapture = (imageSrc: string) => {
    if (!task || !activePhotoType) return;

    const updatedTask = {
      ...task,
      ...(activePhotoType === 'before' && { beforeImage: imageSrc }),
      ...(activePhotoType === 'after' && { afterImage: imageSrc }),
    };

    setTasks(tasks.map(t => t.id === task.id ? updatedTask : t));
    setIsCameraOpen(false);
    setActivePhotoType(null);
  };

  if (!task) {
    notFound();
  }

  const handleChecklistItem = (itemId: string, checked: boolean) => {
    const updatedChecklist = task.checklist.map(item => 
      item.id === itemId ? { ...item, isCompleted: checked } : item
    );
    const updatedTask: Task = { ...task, checklist: updatedChecklist };
    setTasks(tasks.map(t => t.id === task.id ? updatedTask : t));
  };

  const completionPercentage =
    (task.checklist.filter((i) => i.isCompleted).length / task.checklist.length) * 100;

  return (
    <>
      <CameraDialog 
        isOpen={isCameraOpen}
        onClose={() => setIsCameraOpen(false)}
        onCapture={handlePhotoCapture}
      />
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="space-y-2">
          <h1 className="font-headline text-3xl font-bold">{task.title}</h1>
          <p className="text-muted-foreground">
            {task.assetName} at {task.location}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Checklist</CardTitle>
                <CardDescription>
                  Complete all items to finish the task.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span>Progress:</span>
                  <div className="w-full bg-muted rounded-full h-2.5">
                    <div
                      className="bg-primary h-2.5 rounded-full transition-all"
                      style={{ width: `${completionPercentage}%` }}
                    ></div>
                  </div>
                  <span>{Math.round(completionPercentage)}%</span>
                </div>
                <ul className="space-y-3">
                  {task.checklist.map((item) => (
                    <li key={item.id} className="flex items-center gap-3">
                      <Checkbox
                        id={`item-${item.id}`}
                        checked={item.isCompleted}
                        onCheckedChange={(checked) => handleChecklistItem(item.id, !!checked)}
                      />
                      <label
                        htmlFor={`item-${item.id}`}
                        className={`flex-1 text-sm ${
                          item.isCompleted ? 'text-muted-foreground line-through' : ''
                        }`}
                      >
                        {item.label}
                      </label>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Photo Evidence</CardTitle>
                <CardDescription>
                  Upload 'Before' and 'After' photos for verification.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Before Cleaning</Label>
                  <div className="aspect-video rounded-lg border border-dashed flex flex-col items-center justify-center text-muted-foreground relative">
                    {task.beforeImage ? (
                      <Image
                        src={task.beforeImage}
                        alt="Before cleaning"
                        fill
                        className="object-cover rounded-lg"
                        data-ai-hint="dirty room"
                      />
                    ) : (
                      <>
                        <ImageIcon className="size-8" />
                        <span>No image</span>
                      </>
                    )}
                  </div>
                  <Button variant="outline" size="sm" className="w-full" onClick={() => handleUpdatePhoto('before')}>
                    <Camera className="mr-2 size-4" /> Take Before Photo
                  </Button>
                </div>
                <div className="space-y-2">
                  <Label>After Cleaning</Label>
                  <div className="aspect-video rounded-lg border border-dashed flex flex-col items-center justify-center text-muted-foreground relative">
                    {task.afterImage ? (
                      <Image
                        src={task.afterImage}
                        alt="After cleaning"
                        fill
                        className="object-cover rounded-lg"
                        data-ai-hint="clean room"
                      />
                    ) : (
                      <>
                        <ImageIcon className="size-8" />
                        <span>No image</span>
                      </>
                    )}
                  </div>
                  <Button variant="outline" size="sm" className="w-full" onClick={() => handleUpdatePhoto('after')}>
                    <Camera className="mr-2 size-4" /> Take After Photo
                  </Button>
                </div>
              </CardContent>
            </Card>

            {task.feedback && (
              <Card>
                <CardHeader>
                  <CardTitle className="font-headline">Supervisor Feedback</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-1">
                    {Array(5)
                      .fill(0)
                      .map((_, i) => (
                        <Star
                          key={i}
                          className={`size-5 ${
                            i < task.feedback!.rating
                              ? 'text-yellow-400 fill-yellow-400'
                              : 'text-muted-foreground'
                          }`}
                        />
                      ))}
                  </div>
                  <p className="text-sm italic text-muted-foreground">
                    "{task.feedback.comment}"
                  </p>
                </CardContent>
              </Card>
            )}
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Task Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status</span>
                  <Badge variant={task.status === "overdue" ? "destructive" : "secondary"}>
                    {task.status.replace("-", " ")}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Due Date</span>
                  <span>{new Date(task.dueDate).toLocaleDateString()}</span>
                </div>
                <Separator />
                <div className="space-y-2">
                  <span className="text-muted-foreground">Assigned To</span>
                  <div className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={task.assignedToAvatar} />
                      <AvatarFallback>{task.assignedTo.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span className="font-medium">{task.assignedTo}</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex gap-2">
                <Button className="w-full">
                  <Check className="mr-2 size-4" /> Save Progress
                </Button>
                <Button variant="secondary" className="w-full">
                  Mark as Complete
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
