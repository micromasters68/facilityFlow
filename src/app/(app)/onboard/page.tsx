import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function OnboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight font-headline">
          Onboarding
        </h1>
        <p className="text-muted-foreground">
          Onboard new staff members and manage their training.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Under Construction</CardTitle>
          <CardDescription>
            This page is currently under construction.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>Check back later for onboarding features!</p>
        </CardContent>
      </Card>
    </div>
  );
}