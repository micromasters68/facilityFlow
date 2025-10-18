
'use client';

import * as React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PlusCircle, ShieldCheck } from "lucide-react";
import { roles as initialRoles } from '@/lib/data';
import type { Role } from '@/lib/types';
import { Checkbox } from '@/components/ui/checkbox';

const allPermissions = [
    { id: 'perm-1', label: 'Create Tasks' },
    { id: 'perm-2', label: 'Edit Tasks' },
    { id: 'perm-3', label: 'Delete Tasks' },
    { id: 'perm-4', label: 'Assign Tasks' },
    { id
: 'perm-5', label: 'Manage Users' },
    { id: 'perm-6', label: 'Generate Reports' },
    { id: 'perm-7', label: 'Onboard Facilities' },
    { id: 'perm-8', label: 'View Audit Logs' },
];

function EditPermissionsDialog({ role }: { role: Role }) {
    const [open, setOpen] = React.useState(false);
    
    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" size="sm">Edit Permissions</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Edit Permissions for {role.name}</DialogTitle>
                    <DialogDescription>
                        Select the permissions for this role.
                    </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                    <p className="text-sm font-medium text-muted-foreground">This is a placeholder. Functionality to save permissions is not yet implemented.</p>
                    <div className="grid grid-cols-2 gap-4">
                        {allPermissions.map(permission => (
                            <div key={permission.id} className="flex items-center space-x-2">
                                <Checkbox id={`${role.id}-${permission.id}`} />
                                <Label htmlFor={`${role.id}-${permission.id}`} className="text-sm font-normal">
                                    {permission.label}
                                </Label>
                            </div>
                        ))}
                    </div>
                </div>
                <DialogFooter>
                    <Button type="button" variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
                    <Button type="submit" onClick={() => setOpen(false)}>Save Changes</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

export default function RolePage() {
    const [roles, setRoles] = React.useState<Role[]>(initialRoles);
    const [openAddRoleDialog, setOpenAddRoleDialog] = React.useState(false);
    const [newRoleName, setNewRoleName] = React.useState("");
    const [newRoleDescription, setNewRoleDescription] = React.useState("");

    const handleAddRole = () => {
        if (newRoleName.trim() === "") return;

        const newRole: Role = {
            id: `role-${roles.length + 1}`,
            name: newRoleName,
            description: newRoleDescription,
        };

        setRoles([...roles, newRole]);
        setNewRoleName("");
        setNewRoleDescription("");
        setOpenAddRoleDialog(false);
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight font-headline">
                        Roles & Permissions
                    </h1>
                    <p className="text-muted-foreground">
                        Manage user roles and their access levels.
                    </p>
                </div>
                <Dialog open={openAddRoleDialog} onOpenChange={setOpenAddRoleDialog}>
                    <DialogTrigger asChild>
                        <Button>
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Add Role
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                            <DialogTitle>Add New Role</DialogTitle>
                            <DialogDescription>
                                Create a new role and define its description.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="name" className="text-right">
                                    Role Name
                                </Label>
                                <Input
                                    id="name"
                                    value={newRoleName}
                                    onChange={(e) => setNewRoleName(e.target.value)}
                                    className="col-span-3"
                                    placeholder="e.g., Technician"
                                />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="description" className="text-right">
                                    Description
                                </Label>
                                <Textarea
                                    id="description"
                                    value={newRoleDescription}
                                    onChange={(e) => setNewRoleDescription(e.target.value)}
                                    className="col-span-3"
                                    placeholder="Describe the responsibilities of this role."
                                />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button onClick={handleAddRole}>Save Role</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {roles.map((role) => (
                    <Card key={role.id}>
                        <CardHeader className="flex flex-row items-center gap-4">
                            <ShieldCheck className="size-8 text-primary" />
                            <div>
                                <CardTitle className="font-headline">{role.name}</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">{role.description}</p>
                        </CardContent>
                        <CardFooter>
                           <EditPermissionsDialog role={role} />
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    );
}
