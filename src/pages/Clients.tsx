import React, { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Plus, Eye, Edit3, Trash2 } from 'lucide-react';
import type { Client } from '@/types';

class ClientsErrorBoundary extends React.Component<React.PropsWithChildren<{}>, { error: Error | null }> {
  constructor(props: {}) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <DashboardLayout>
          <Card>
            <CardHeader>
              <CardTitle>Error</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-destructive">{this.state.error.message}</p>
            </CardContent>
          </Card>
        </DashboardLayout>
      );
    }

    return this.props.children;
  }
}

export const Clients = () => {

  const API_BASE = "http://localhost:5000/api";

  const [clients, setClients] = useState<Client[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [editingClientId, setEditingClientId] = useState<string | null>(null);

  const [form, setForm] = useState<Omit<Client, 'id'>>({
    name: '',
    email: '',
    phone: '',
    address: '',
    totalBookings: 0,
    totalSpent: 0,
    preferences: '',
    notes: ''
  });

  /* ---------------- API CALLS ---------------- */

  const fetchClients = async () => {
    try {
      const res = await fetch(`${API_BASE}/clients`);
      const data = await res.json();
      setClients(data);
    } catch (err) {
      console.error(err);
    }
  };

  const createClient = async (data: any) => {
    await fetch(`${API_BASE}/clients`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    fetchClients();
  };

  const updateClient = async (id: string, data: any) => {
    await fetch(`${API_BASE}/clients/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    fetchClients();
  };

  const softDeleteClient = async (id: string) => {
    await fetch(`${API_BASE}/clients/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isDeleted: true })
    });
    fetchClients();
  };

  useEffect(() => {
    fetchClients();
  }, []);

  /* ---------------- FORM ---------------- */

  const resetForm = () => {
    setForm({
      name: '',
      email: '',
      phone: '',
      address: '',
      totalBookings: 0,
      totalSpent: 0,
      preferences: '',
      notes: ''
    });
    setEditingClientId(null);
  };

  const openAddDialog = () => {
    resetForm();
    setIsDialogOpen(true);
  };

  const openEditDialog = (client: Client) => {
    setEditingClientId(client.id);
    setForm({
      name: client.name,
      email: client.email,
      phone: client.phone,
      address: client.address,
      totalBookings: client.totalBookings,
      totalSpent: client.totalSpent,
      preferences: client.preferences ?? '',
      notes: client.notes ?? ''
    });
    setIsDialogOpen(true);
  };

  const handleSave = async () => {

    const data = { ...form };

    if (editingClientId) {
      await updateClient(editingClientId, data);
    } else {
      await createClient(data);
    }

    setIsDialogOpen(false);
    resetForm();
  };

  const handleDelete = (id: string) => {
    if (!window.confirm("Delete this client?")) return;
    softDeleteClient(id);
  };

  return (
    <ClientsErrorBoundary>

      <DashboardLayout>

        <PageHeader
          title="Client Management"
          description="Manage client information and history"
          actions={
            <Button variant="outline" onClick={openAddDialog}>
              <Plus className="h-4 w-4 mr-2" />
              Add Client
            </Button>
          }
        />

        <Card>

          <CardContent className="p-0">

            <Table>

              <TableHeader>

                <TableRow>
                  <TableHead>Client</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Address</TableHead>
                  <TableHead>Total Bookings</TableHead>
                  <TableHead>Total Spent</TableHead>
                  <TableHead>Preferences</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>

              </TableHeader>

              <TableBody>

                {clients.map((client) => (

                  <TableRow key={client.id}>

                    <TableCell>

                      <div className="flex items-center gap-3">

                        <Avatar className="h-9 w-9">
                          <AvatarFallback className="bg-primary/10 text-primary">
                            {client.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>

                        <div>
                          <p className="font-medium">{client.name}</p>
                          <p className="text-sm text-muted-foreground">{client.email}</p>
                        </div>

                      </div>

                    </TableCell>

                    <TableCell>{client.phone}</TableCell>

                    <TableCell className="max-w-[200px] truncate">
                      {client.address}
                    </TableCell>

                    <TableCell>{client.totalBookings}</TableCell>

                    <TableCell>
                      ₹{client.totalSpent.toLocaleString()}
                    </TableCell>

                    <TableCell className="text-muted-foreground">
                      {client.preferences || '-'}
                    </TableCell>

                    <TableCell className="flex gap-1">

                      <Button variant="ghost" size="sm" onClick={() => openEditDialog(client)}>
                        <Edit3 className="h-4 w-4" />
                      </Button>

                      <Button variant="ghost" size="sm" onClick={() => setSelectedClient(client)}>
                        <Eye className="h-4 w-4" />
                      </Button>

                      <Button variant="ghost" size="sm" onClick={() => handleDelete(client.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>

                    </TableCell>

                  </TableRow>

                ))}

              </TableBody>

            </Table>

          </CardContent>

        </Card>

        {/* ADD / EDIT CLIENT */}

        <Dialog open={isDialogOpen} onOpenChange={(o) => { if (!o) resetForm(); setIsDialogOpen(o); }}>

          <DialogContent className="max-w-lg">

            <DialogHeader>

              <DialogTitle>
                {editingClientId ? "Edit Client" : "Add Client"}
              </DialogTitle>

              <DialogDescription>
                {editingClientId ? "Update client information." : "Create a new client."}
              </DialogDescription>

            </DialogHeader>

            <div className="space-y-4">

              <Input
                placeholder="Client Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />

              <div className="grid grid-cols-2 gap-4">

                <Input
                  placeholder="Email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />

                <Input
                  placeholder="Phone"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />

              </div>

              <Input
                placeholder="Address"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
              />

              <div className="grid grid-cols-2 gap-4">

                <Input
                  type="number"
                  placeholder="Total Bookings"
                  value={form.totalBookings}
                  onChange={(e) => setForm({ ...form, totalBookings: Number(e.target.value) })}
                />

                <Input
                  type="number"
                  placeholder="Total Spent"
                  value={form.totalSpent}
                  onChange={(e) => setForm({ ...form, totalSpent: Number(e.target.value) })}
                />

              </div>

              <Input
                placeholder="Preferences"
                value={form.preferences}
                onChange={(e) => setForm({ ...form, preferences: e.target.value })}
              />

              <Input
                placeholder="Notes"
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
              />

              <div className="flex justify-end gap-2">

                <DialogClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DialogClose>

                <Button onClick={handleSave}>
                  {editingClientId ? "Save" : "Create"}
                </Button>

              </div>

            </div>

          </DialogContent>

        </Dialog>

        {/* CLIENT DETAILS */}

        <Dialog open={!!selectedClient} onOpenChange={() => setSelectedClient(null)}>

          <DialogContent className="max-w-md">

            <DialogHeader>
              <DialogTitle>Client Details</DialogTitle>
            </DialogHeader>

            {selectedClient && (

              <div className="space-y-3">

                <p className="font-semibold">{selectedClient.name}</p>
                <p>{selectedClient.email}</p>
                <p>{selectedClient.phone}</p>
                <p>{selectedClient.address}</p>
                <p>Total Bookings: {selectedClient.totalBookings}</p>
                <p>Total Spent: ₹{selectedClient.totalSpent}</p>
                <p>Preferences: {selectedClient.preferences}</p>
                <p>Notes: {selectedClient.notes}</p>

                <div className="flex justify-end">
                  <Button variant="outline" onClick={() => setSelectedClient(null)}>
                    Close
                  </Button>
                </div>

              </div>

            )}

          </DialogContent>

        </Dialog>

      </DashboardLayout>

    </ClientsErrorBoundary>
  );
};

export default Clients;