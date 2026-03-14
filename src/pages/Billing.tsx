import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, Download } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export const Billing = () => {

  const API_BASE = "http://localhost:5000/api";

  const [invoices, setInvoices] = useState<any[]>([]);
  const [clients, setClients] = useState<any[]>([]);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState<any>({});

  /* ---------------- API CALLS ---------------- */

  const fetchInvoices = async () => {
    try {
      const res = await fetch(`${API_BASE}/invoices`);
      const data = await res.json();
      setInvoices(data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchClients = async () => {
    try {
      const res = await fetch(`${API_BASE}/clients`);
      const data = await res.json();
      setClients(data);
    } catch (err) {
      console.error(err);
    }
  };

  const createInvoice = async () => {
    try {
      await fetch(`${API_BASE}/invoices`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      setIsDialogOpen(false);
      fetchInvoices();
    } catch (err) {
      console.error(err);
    }
  };

  const updateInvoice = async (id: string, data: any) => {
    try {
      await fetch(`${API_BASE}/invoices/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });

      fetchInvoices();
    } catch (err) {
      console.error(err);
    }
  };

  const softDeleteInvoice = async (id: string) => {
    try {
      await fetch(`${API_BASE}/invoices/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ isDeleted: true })
      });

      fetchInvoices();
    } catch (err) {
      console.error(err);
    }
  };

  /* ---------------- LOAD DATA ---------------- */

  useEffect(() => {
    fetchInvoices();
    fetchClients();
  }, []);

  /* ---------------- CALCULATIONS ---------------- */

  const totalPending = invoices
    .filter(i => i.status === 'pending')
    .reduce((sum, i) => sum + i.total, 0);

  const totalOverdue = invoices
    .filter(i => i.status === 'overdue')
    .reduce((sum, i) => sum + i.total, 0);

  /* ---------------- UI ---------------- */

  return (
    <DashboardLayout>

      <PageHeader
        title="Billing & Payments"
        description="Manage invoices and track payments"
        actions={
          <Button onClick={() => setIsDialogOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Create Invoice
          </Button>
        }
      />

      {/* SUMMARY */}

      <div className="grid gap-4 md:grid-cols-3 mb-6">

        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Pending Amount</p>
            <p className="text-2xl font-bold text-yellow-600">
              ₹{totalPending.toLocaleString()}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Overdue Amount</p>
            <p className="text-2xl font-bold text-destructive">
              ₹{totalOverdue.toLocaleString()}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">GST Rate</p>
            <p className="text-2xl font-bold">18%</p>
          </CardContent>
        </Card>

      </div>

      {/* TABLE */}

      <Card>

        <CardContent className="p-0">

          <Table>

            <TableHeader>

              <TableRow>
                <TableHead>Invoice ID</TableHead>
                <TableHead>Client</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Subtotal</TableHead>
                <TableHead>GST</TableHead>
                <TableHead>Discount</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>

            </TableHeader>

            <TableBody>

              {invoices.map((invoice) => (

                <TableRow key={invoice.id}>

                  <TableCell className="font-medium">{invoice.id}</TableCell>
                  <TableCell>{invoice.clientName}</TableCell>
                  <TableCell>{invoice.date}</TableCell>
                  <TableCell>{invoice.dueDate}</TableCell>

                  <TableCell>₹{invoice.subtotal}</TableCell>
                  <TableCell>₹{invoice.gst}</TableCell>
                  <TableCell>₹{invoice.discount}</TableCell>

                  <TableCell className="font-medium">
                    ₹{invoice.total}
                  </TableCell>

                  <TableCell>
                    <StatusBadge status={invoice.status} />
                  </TableCell>

                  <TableCell className="flex gap-2">

                    <Button
                      variant="ghost"
                      size="sm"
                    >
                      <Download className="h-4 w-4" />
                    </Button>

                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => softDeleteInvoice(invoice.id)}
                    >
                      Delete
                    </Button>

                  </TableCell>

                </TableRow>

              ))}

            </TableBody>

          </Table>

        </CardContent>

      </Card>

      {/* CREATE INVOICE */}

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>

        <DialogContent>

          <DialogHeader>
            <DialogTitle>Create Invoice</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">

            <div>
              <Label>Client</Label>

              <Select
                onValueChange={(v) =>
                  setFormData({ ...formData, clientId: v })
                }
              >

                <SelectTrigger>
                  <SelectValue placeholder="Select client" />
                </SelectTrigger>

                <SelectContent>

                  {clients.map((client) => (

                    <SelectItem key={client.id} value={client.id}>
                      {client.name}
                    </SelectItem>

                  ))}

                </SelectContent>

              </Select>

            </div>

            <Input
              placeholder="Subtotal"
              type="number"
              onChange={(e) =>
                setFormData({ ...formData, subtotal: e.target.value })
              }
            />

            <Input
              placeholder="GST"
              type="number"
              onChange={(e) =>
                setFormData({ ...formData, gst: e.target.value })
              }
            />

            <Input
              placeholder="Discount"
              type="number"
              onChange={(e) =>
                setFormData({ ...formData, discount: e.target.value })
              }
            />

            <Input
              placeholder="Total"
              type="number"
              onChange={(e) =>
                setFormData({ ...formData, total: e.target.value })
              }
            />

            <Button onClick={createInvoice}>
              Create Invoice
            </Button>

          </div>

        </DialogContent>

      </Dialog>

    </DashboardLayout>
  );
};

export default Billing;