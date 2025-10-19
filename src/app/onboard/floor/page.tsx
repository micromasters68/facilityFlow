import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function OnboardFloorPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight font-headline">
          Onboard Floor
        </h1>
        <p className="text-muted-foreground">
          Add a new floor to an existing building.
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
          <p>Check back later for floor onboarding features!</p>
        </CardContent>
      </Card>
    </div>
  );
}
