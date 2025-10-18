import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function RolePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight font-headline">
          Role
        </h1>
        <p className="text-muted-foreground">
          Manage roles and permissions.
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
          <p>Check back later for role management features!</p>
        </CardContent>
      </Card>
    </div>
  );
}
