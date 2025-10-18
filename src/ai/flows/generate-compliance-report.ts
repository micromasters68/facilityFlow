'use server';

/**
 * @fileOverview Flow for generating compliance reports based on checklist completion rates and inspection history.
 *
 * - generateComplianceReport - A function that generates a compliance report.
 * - GenerateComplianceReportInput - The input type for the generateComplianceReport function.
 * - GenerateComplianceReportOutput - The return type for the generateComplianceReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateComplianceReportInputSchema = z.object({
  facilityName: z.string().describe('The name of the facility for the compliance report.'),
  startDate: z.string().describe('The start date for the report period (YYYY-MM-DD).'),
  endDate: z.string().describe('The end date for the report period (YYYY-MM-DD).'),
});
export type GenerateComplianceReportInput = z.infer<typeof GenerateComplianceReportInputSchema>;

const GenerateComplianceReportOutputSchema = z.object({
  report: z.string().describe('The generated compliance report.'),
});
export type GenerateComplianceReportOutput = z.infer<typeof GenerateComplianceReportOutputSchema>;

export async function generateComplianceReport(input: GenerateComplianceReportInput): Promise<GenerateComplianceReportOutput> {
  return generateComplianceReportFlow(input);
}

const generateComplianceReportPrompt = ai.definePrompt({
  name: 'generateComplianceReportPrompt',
  input: {schema: GenerateComplianceReportInputSchema},
  output: {schema: GenerateComplianceReportOutputSchema},
  prompt: `You are an AI assistant that generates compliance reports for facilities.

  Generate a compliance report for {{facilityName}} covering the period from {{startDate}} to {{endDate}}. The report should summarize checklist completion rates, missed jobs, inspection history, and any other relevant information to demonstrate adherence to regulatory requirements.
  The report should be well-formatted and easy to understand. Be concise.
  
  Compliance Report:
  `,
});

const generateComplianceReportFlow = ai.defineFlow(
  {
    name: 'generateComplianceReportFlow',
    inputSchema: GenerateComplianceReportInputSchema,
    outputSchema: GenerateComplianceReportOutputSchema,
  },
  async input => {
    const {output} = await generateComplianceReportPrompt(input);
    return output!;
  }
);
