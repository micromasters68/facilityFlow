import type { UserRole } from './types';
import {
  Home,
  ListChecks,
  FileText,
  Settings,
  UserPlus,
  Building,
  Building2,
  Landmark,
  Layers,
  Map as MapIcon,
  MapPin,
  Users,
  Shield,
} from 'lucide-react';

// MOCK: Simulate a logged-in user. We will use 'supervisor' as 'Facility Manager' for now.
// To test the Super User (admin), change this to 'admin'.
export const currentUserRole: UserRole = 'supervisor';

export const navItems = [
  { href: '/dashboard', icon: Home, label: 'Dashboard' },
  { href: '/tasks', icon: ListChecks, label: 'Tasks' },
  { href: '/reports', icon: FileText, label: 'Reports' },
];

export const onboardSubItems = [
  { href: '/onboard/city', icon: Landmark, label: 'City', requiredRole: 'admin' },
  { href: '/onboard/facility', icon: Building2, label: 'Facility' },
  { href: '/onboard/building', icon: Building, label: 'Building' },
  { href: '/onboard/floor', icon: Layers, label: 'Floor' },
  { href: '/map', icon: MapIcon, label: 'Map' },
  { href: '/location', icon: MapPin, label: 'Location' },
  { href: '/staff', icon: Users, label: 'Staff' },
  { href: '/role', icon: Shield, label: 'Role' },
];

export const settingsItem = { href: '/settings', icon: Settings, label: 'Settings' };

const getVisibleOnboardItems = (role: UserRole) => {
    return onboardSubItems.filter(item => {
        if (role === 'admin') {
            return true; // Admin sees everything
        }
        if (role === 'supervisor' && item.requiredRole !== 'admin') {
            return true; // Supervisor sees everything except items requiring admin
        }
        return !item.requiredRole;
    });
};

export const visibleOnboardItems = getVisibleOnboardItems(currentUserRole);
