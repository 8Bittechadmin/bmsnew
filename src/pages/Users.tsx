import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Plus, Edit3, Trash2 } from 'lucide-react';
import type { User } from '@/types';

const defaultRoleOptions = ['admin', 'manager', 'staff'];
const permissionPages = ['Dashboard', 'Bookings', 'Clients', 'Staff', 'Reports', 'Inventory'];

export const Users = () => {

  const API_BASE = "http://localhost:5000/api";

  const [users, setUsers] = useState<User[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [roleOptions, setRoleOptions] = useState<string[]>([...defaultRoleOptions]);

  const [form, setForm] = useState<Omit<User, 'id' | 'avatar'>>({
    name: '',
    email: '',
    phone: '',
    role: 'staff',
    status: 'active',
    permissions: permissionPages[0]
  });

  /* ---------------- FETCH USERS ---------------- */

  const fetchUsers = async () => {

    const res = await fetch(`${API_BASE}/users`);

    const data = await res.json();

    setUsers(data);

  };

  useEffect(() => {
    fetchUsers();
  }, []);

  /* ---------------- FORM RESET ---------------- */

  const resetForm = () => {

    setForm({
      name: '',
      email: '',
      phone: '',
      role: 'staff',
      status: 'active',
      permissions: permissionPages[0]
    });

    setEditingUserId(null);

  };

  const openAddDialog = () => {

    resetForm();

    setIsDialogOpen(true);

  };

  const openEditDialog = (user: User) => {

    setEditingUserId(user.id);

    setForm({
      name: user.name,
      email: user.email,
      phone: user.phone ?? '',
      role: user.role,
      status: user.status ?? 'active',
      permissions: user.permissions ?? permissionPages[0]
    });

    setIsDialogOpen(true);

  };

  /* ---------------- SAVE USER ---------------- */

  const handleSave = async () => {

    if (editingUserId) {

      await fetch(`${API_BASE}/users/${editingUserId}`, {

        method: "PUT",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify(form)

      });

    } else {

      await fetch(`${API_BASE}/users`, {

        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify(form)

      });

    }

    setIsDialogOpen(false);

    resetForm();

    fetchUsers();

  };

  /* ---------------- DELETE USER ---------------- */

  const handleDelete = async (id: string) => {

    if (!window.confirm('Are you sure you want to delete this user?')) return;

    await fetch(`${API_BASE}/users/${id}`, {

      method: "PUT",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        isDeleted: true
      })

    });

    fetchUsers();

  };

  return (

    <DashboardLayout>

      <PageHeader
        title="User Management"
        description="Manage system users, roles, and permissions"
        actions={

          <Button variant="outline" onClick={openAddDialog}>

            <Plus className="h-4 w-4 mr-2" />

            Add User

          </Button>

        }
      />

      <Card>

        <CardContent className="p-0">

          <Table>

            <TableHeader>

              <TableRow>

                <TableHead>User</TableHead>

                <TableHead>Phone</TableHead>

                <TableHead>Role</TableHead>

                <TableHead>Status</TableHead>

                <TableHead>Permissions</TableHead>

                <TableHead></TableHead>

              </TableRow>

            </TableHeader>

            <TableBody>

              {users.map((user) => (

                <TableRow key={user.id}>

                  <TableCell>

                    <div className="flex items-center gap-3">

                      <Avatar className="h-9 w-9">

                        <AvatarFallback className="bg-primary/10 text-primary">

                          {user.name.split(' ').map((n) => n[0]).join('')}

                        </AvatarFallback>

                      </Avatar>

                      <div>

                        <p className="font-medium">{user.name}</p>

                        <p className="text-sm text-muted-foreground">{user.email}</p>

                      </div>

                    </div>

                  </TableCell>

                  <TableCell>
                    {user.phone || '-'}
                  </TableCell>

                  <TableCell className="capitalize">
                    {user.role}
                  </TableCell>

                  <TableCell>
                    <StatusBadge status={user.status ?? 'active'} />
                  </TableCell>

                  <TableCell>

                    <span className="text-sm text-muted-foreground">
                      {user.permissions}
                    </span>

                  </TableCell>

                  <TableCell className="flex gap-1">

                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => openEditDialog(user)}
                    >
                      <Edit3 className="h-4 w-4" />
                    </Button>

                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(user.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>

                  </TableCell>

                </TableRow>

              ))}

            </TableBody>

          </Table>

        </CardContent>

      </Card>

      {/* USER FORM DIALOG */}

      <Dialog
        open={isDialogOpen}
        onOpenChange={(open) => {

          if (!open) resetForm();

          setIsDialogOpen(open);

        }}
      >

        <DialogContent className="max-w-lg">

          <DialogHeader>

            <DialogTitle>
              {editingUserId ? 'Edit User' : 'Add User'}
            </DialogTitle>

            <DialogDescription>

              {editingUserId
                ? 'Update user details.'
                : 'Create a new system user.'}

            </DialogDescription>

          </DialogHeader>

          <div className="space-y-4">

            <Input
              placeholder="Full name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />

            <Input
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
            />

            <Input
              placeholder="Phone"
              value={form.phone}
              onChange={(e) =>
                setForm({ ...form, phone: e.target.value })
              }
            />

            <Select
              value={form.role}
              onValueChange={(value) =>
                setForm({ ...form, role: value })
              }
            >

              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>

              <SelectContent>

                {roleOptions.map((role) => (

                  <SelectItem key={role} value={role}>
                    {role}
                  </SelectItem>

                ))}

              </SelectContent>

            </Select>

            <Select
              value={form.permissions}
              onValueChange={(value) =>
                setForm({ ...form, permissions: value })
              }
            >

              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>

              <SelectContent>

                {permissionPages.map((page) => (

                  <SelectItem key={page} value={page}>
                    {page}
                  </SelectItem>

                ))}

              </SelectContent>

            </Select>

            <div className="flex justify-end gap-2">

              <DialogClose asChild>

                <Button variant="outline">
                  Cancel
                </Button>

              </DialogClose>

              <Button onClick={handleSave}>

                {editingUserId
                  ? 'Save'
                  : 'Create'
                }

              </Button>

            </div>

          </div>

        </DialogContent>

      </Dialog>

    </DashboardLayout>

  );

};

export default Users;