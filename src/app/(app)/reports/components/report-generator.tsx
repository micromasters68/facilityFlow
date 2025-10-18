"use client";

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { createComplianceReport } from '@/lib/actions';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { CalendarIcon, Loader2, Wand2 } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import * as React from 'react';
import type { DateRange } from 'react-day-picker';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const initialState = {
  success: false,
  message: '',
  report: undefined,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <Wand2 className="mr-2 h-4 w-4" />
      )}
      Generate Report
    </Button>
  );
}

export function ReportGenerator() {
  const [state, formAction] = useActionState(createComplianceReport, initialState);
  const [date, setDate] = React.useState<DateRange | undefined>();

  return (
    <div className="grid lg:grid-cols-5 gap-8">
      <Card className="lg:col-span-2 h-fit">
        <form action={formAction}>
          <CardHeader>
            <CardTitle className="font-headline">Report Parameters</CardTitle>
            <CardDescription>
              Select a facility and date range to generate your report.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="facilityName">Facility Name</Label>
              <Input
                id="facilityName"
                name="facilityName"
                placeholder="e.g., Main Lobby"
                required
              />
            </div>
            <div className="space-y-2">
              <Label>Date range</Label>
              <input
                type="hidden"
                name="dateRange"
                value={JSON.stringify(date || {})}
              />
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={'outline'}
                    className={cn(
                      'w-full justify-start text-left font-normal',
                      !date && 'text-muted-foreground'
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date?.from ? (
                      date.to ? (
                        <>
                          {format(date.from, 'LLL dd, y')} -{' '}
                          {format(date.to, 'LLL dd, y')}
                        </>
                      ) : (
                        format(date.from, 'LLL dd, y')
                      )
                    ) : (
                      <span>Pick a date</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    initialFocus
                    mode="range"
                    defaultMonth={date?.from}
                    selected={date}
                    onSelect={setDate}
                    numberOfMonths={2}
                  />
                </PopoverContent>
              </Popover>
            </div>
          </CardContent>
          <CardFooter className="flex-col items-start gap-4">
            <SubmitButton />
            {!state.success && state.message && (
              <Alert variant="destructive">
                <AlertDescription>{state.message}</AlertDescription>
              </Alert>
            )}
          </CardFooter>
        </form>
      </Card>

      <div className="lg:col-span-3">
        <Card className="min-h-full">
          <CardHeader>
            <CardTitle className="font-headline">Generated Report</CardTitle>
            <CardDescription>
              The AI-generated compliance report will appear here.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {state.report ? (
              <pre className="whitespace-pre-wrap font-body text-sm bg-muted p-4 rounded-lg">
                {state.report}
              </pre>
            ) : (
              <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-lg h-96">
                <Wand2 className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold">Ready to build your report</h3>
                <p className="text-muted-foreground text-sm">
                  Fill out the form and let our AI do the work.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
