import { ReportGenerator } from './components/report-generator';

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight font-headline">
          Compliance Reports
        </h1>
        <p className="text-muted-foreground">
          Generate compliance and audit reports using AI.
        </p>
      </div>

      <ReportGenerator />
    </div>
  );
}
