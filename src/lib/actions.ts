"use server";

import { z } from 'zod';
import {
  generateComplianceReport,
  type GenerateComplianceReportInput,
} from '@/ai/flows/generate-compliance-report';

const ReportSchema = z.object({
  facilityName: z.string().min(1, 'Facility name is required.'),
  dateRange: z.object({
    from: z.date({ required_error: 'Start date is required.' }),
    to: z.date({ required_error: 'End date is required.' }),
  }),
});

type ReportState = {
  success: boolean;
  message: string;
  report?: string;
};

export async function createComplianceReport(
  prevState: ReportState,
  formData: FormData
): Promise<ReportState> {
  const dateRange = JSON.parse(formData.get('dateRange') as string);

  const validatedFields = ReportSchema.safeParse({
    facilityName: formData.get('facilityName'),
    dateRange: {
      from: dateRange.from ? new Date(dateRange.from) : undefined,
      to: dateRange.to ? new Date(dateRange.to) : undefined,
    },
  });

  if (!validatedFields.success) {
    return {
      success: false,
      message:
        validatedFields.error.flatten().fieldErrors.facilityName?.[0] ||
        validatedFields.error.flatten().fieldErrors.dateRange?.[0] ||
        'Invalid input.',
      report: undefined,
    };
  }

  const { facilityName, dateRange: { from, to } } = validatedFields.data;

  const input: GenerateComplianceReportInput = {
    facilityName,
    startDate: from.toISOString().split('T')[0],
    endDate: to.toISOString().split('T')[0],
  };

  try {
    const result = await generateComplianceReport(input);
    return {
      success: true,
      message: 'Report generated successfully.',
      report: result.report,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      message: 'An unexpected error occurred while generating the report.',
      report: undefined,
    };
  }
}
