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

export default function RolePage() {
    const [roles, setRoles] = React.useState<Role[]>(initialRoles);
    const [open, setOpen] = React.useState(false);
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
        setOpen(false);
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
                <Dialog open={open} onOpenChange={setOpen}>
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
                            <Button variant="outline" size="sm">Edit Permissions</Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    );
}
