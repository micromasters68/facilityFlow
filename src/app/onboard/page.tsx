import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Landmark, Building2, Building, Layers, ArrowRight, MapIcon, MapPin, Users, Shield } from 'lucide-react';
import Link from 'next/link';

const features = [
    {
        icon: Landmark,
        title: 'Onboard a City',
        description: 'Add and configure a new city.',
        href: '/onboard/city',
      },
  {
    icon: Building2,
    title: 'Onboard a Facility',
    description: 'Add a new facility to an existing city.',
    href: '/onboard/facility',
  },
  {
    icon: Building,
    title: 'Onboard a Building',
    description: 'Add a new building to an existing facility.',
    href: '/onboard/building',
  },
  {
    icon: Layers,
    title: 'Onboard a Floor',
    description: 'Add a new floor to an existing building.',
    href: '/onboard/floor',
  },
  {
    icon: MapIcon,
    title: 'Manage Map',
    description: 'View and manage your assets on a map.',
    href: '/map',
  },
  {
    icon: MapPin,
    title: 'Manage Location',
    description: 'Manage your locations.',
    href: '/location',
  },
  {
    icon: Users,
    title: 'Manage Staff',
    description: 'Manage your staff members.',
    href: '/staff',
  },
  {
    icon: Shield,
    title: 'Manage Roles',
    description: 'Manage roles and permissions.',
    href: '/role',
  }
];

export default function OnboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight font-headline">
          Onboarding
        </h1>
        <p className="text-muted-foreground">
          Onboard new locations, facilities, and staff members.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {features.map((feature) => (
          <Card key={feature.title} className="flex flex-col">
            <CardHeader>
              <div className="flex items-center gap-4">
                <feature.icon className="size-8 text-primary" />
                <CardTitle className="font-headline">{feature.title}</CardTitle>
              </div>
              <CardDescription>{feature.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow" />
            <div className="p-6 pt-0">
               <Link href={feature.href} className="text-sm font-semibold text-primary hover:underline flex items-center gap-2">
                Get Started <ArrowRight className="size-4" />
               </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
