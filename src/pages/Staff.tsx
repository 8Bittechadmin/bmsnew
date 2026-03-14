import { useMemo, useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Plus, Download, Eye, Edit3, Trash2, ChevronDown } from 'lucide-react';
import { jsPDF } from 'jspdf';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import type { Staff as StaffType } from '@/types';

export const Staff = () => {

  const API_BASE = "http://localhost:5000/api";

  const [staff, setStaff] = useState<StaffType[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [isStaffDialogOpen, setIsStaffDialogOpen] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<StaffType | null>(null);
  const [editingStaffId, setEditingStaffId] = useState<string | null>(null);
  const [filterRole, setFilterRole] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const [assignmentMap, setAssignmentMap] = useState<Record<string, string[]>>({});

  const [staffForm, setStaffForm] = useState<Omit<StaffType, 'id'>>({
    name: '',
    email: '',
    phone: '',
    role: '',
    department: '',
    status: 'active',
    attendance: 'present'
  });

  /* ---------------- FETCH DATA ---------------- */

  const fetchStaff = async () => {
    const res = await fetch(`${API_BASE}/staff`);
    const data = await res.json();
    setStaff(data);
  };

  const fetchBookings = async () => {
    const res = await fetch(`${API_BASE}/bookings`);
    const data = await res.json();
    setBookings(data);
  };

  useEffect(() => {
    fetchStaff();
    fetchBookings();
  }, []);

  /* ---------------- FILTERS ---------------- */

  const filteredStaff = useMemo(() => {

    return staff.filter((s) => {

      if (filterRole !== 'all' && s.role !== filterRole) return false;
      if (filterStatus !== 'all' && s.status !== filterStatus) return false;

      return true;

    });

  }, [staff, filterRole, filterStatus]);

  /* ---------------- EXPORT ---------------- */

  const downloadFile = (content: BlobPart, filename: string, type: string) => {

    const blob = new Blob([content], { type });

    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');

    a.href = url;
    a.download = filename;

    a.click();

    URL.revokeObjectURL(url);

  };

  const exportStaff = (format: 'csv' | 'json' | 'pdf') => {

    const data = filteredStaff;

    if (format === 'json') {
      downloadFile(JSON.stringify(data, null, 2), 'staff.json', 'application/json');
      return;
    }

    if (format === 'csv') {

      const headers = ['Name', 'Email', 'Phone', 'Role', 'Department', 'Status', 'Attendance'];

      const rows = data.map(s => [
        s.name,
        s.email,
        s.phone,
        s.role,
        s.department,
        s.status,
        s.attendance
      ]);

      const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');

      downloadFile(csv, 'staff.csv', 'text/csv');

      return;

    }

    if (format === 'pdf') {

      const doc = new jsPDF();

      let y = 20;

      doc.text('Staff List', 10, y);

      y += 10;

      data.forEach(s => {

        doc.text(`${s.name} | ${s.role} | ${s.department}`, 10, y);

        y += 10;

      });

      doc.save('staff.pdf');

    }

  };

  /* ---------------- SAVE STAFF ---------------- */

  const handleSaveStaff = async () => {

    if (editingStaffId) {

      await fetch(`${API_BASE}/staff/${editingStaffId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(staffForm)
      });

    } else {

      await fetch(`${API_BASE}/staff`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(staffForm)
      });

    }

    setIsStaffDialogOpen(false);

    setEditingStaffId(null);

    setStaffForm({
      name: '',
      email: '',
      phone: '',
      role: '',
      department: '',
      status: 'active',
      attendance: 'present'
    });

    fetchStaff();

  };

  /* ---------------- DELETE STAFF ---------------- */

  const handleDeleteStaff = async (id: string) => {

    if (!window.confirm('Delete this staff member?')) return;

    await fetch(`${API_BASE}/staff/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isDeleted: true })
    });

    fetchStaff();

  };

  /* ---------------- ASSIGN STAFF ---------------- */

  const handleAssignStaff = (eventId: string, staffId: string) => {

    setAssignmentMap(prev => ({
      ...prev,
      [eventId]: prev[eventId]
        ? [...new Set([...prev[eventId], staffId])]
        : [staffId]
    }));

  };

  const assignedStaffForEvent = (eventId: string) =>
    assignmentMap[eventId] || [];

  /* ---------------- UI ---------------- */

  return (

    <DashboardLayout>

      <PageHeader
        title="Staff Management"
        description="Manage staff roles and assignments"
        actions={

          <div className="flex gap-2">

            <DropdownMenu>

              <DropdownMenuTrigger asChild>

                <Button variant="outline">

                  <Download className="h-4 w-4 mr-2" />

                  Export

                  <ChevronDown className="h-4 w-4 ml-2" />

                </Button>

              </DropdownMenuTrigger>

              <DropdownMenuContent>

                <DropdownMenuItem onClick={() => exportStaff('csv')}>
                  Export CSV
                </DropdownMenuItem>

                <DropdownMenuItem onClick={() => exportStaff('json')}>
                  Export JSON
                </DropdownMenuItem>

                <DropdownMenuItem onClick={() => exportStaff('pdf')}>
                  Export PDF
                </DropdownMenuItem>

              </DropdownMenuContent>

            </DropdownMenu>

            <Button onClick={() => setIsStaffDialogOpen(true)}>

              <Plus className="h-4 w-4 mr-2" />

              Add Staff

            </Button>

          </div>

        }
      />

      {/* STAFF TABLE */}

      <Card>

        <CardContent className="p-0">

          <Table>

            <TableHeader>

              <TableRow>

                <TableHead>Name</TableHead>

                <TableHead>Role</TableHead>

                <TableHead>Department</TableHead>

                <TableHead>Contact</TableHead>

                <TableHead>Status</TableHead>

                <TableHead>Attendance</TableHead>

                <TableHead></TableHead>

              </TableRow>

            </TableHeader>

            <TableBody>

              {filteredStaff.map(s => (

                <TableRow key={s.id}>

                  <TableCell>

                    <div className="flex items-center gap-3">

                      <Avatar>

                        <AvatarFallback>
                          {s.name?.charAt(0)}
                        </AvatarFallback>

                      </Avatar>

                      <div>

                        <p className="font-medium">{s.name}</p>

                        <p className="text-sm text-muted-foreground">{s.email}</p>

                      </div>

                    </div>

                  </TableCell>

                  <TableCell>{s.role}</TableCell>

                  <TableCell>{s.department}</TableCell>

                  <TableCell>{s.phone}</TableCell>

                  <TableCell>
                    <StatusBadge status={s.status} />
                  </TableCell>

                  <TableCell>
                    <StatusBadge status={s.attendance} />
                  </TableCell>

                  <TableCell className="flex gap-1">

                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {

                        setEditingStaffId(s.id);

                        setStaffForm({
                          name: s.name,
                          email: s.email,
                          phone: s.phone,
                          role: s.role,
                          department: s.department,
                          status: s.status,
                          attendance: s.attendance
                        });

                        setIsStaffDialogOpen(true);

                      }}
                    >
                      <Edit3 className="h-4 w-4" />
                    </Button>

                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedStaff(s)}
                    >
                      <Eye className="h-4 w-4" />
                    </Button>

                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteStaff(s.id)}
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

      {/* EVENT ASSIGNMENTS */}

      <Card>

        <CardHeader>
          <CardTitle>Event Assignment</CardTitle>
        </CardHeader>

        <CardContent className="grid gap-4 lg:grid-cols-2">

          {bookings.map(event => (

            <Card key={event.id} className="p-4">

              <p className="font-semibold">
                {event.eventType}
              </p>

              <p className="text-sm text-muted-foreground">
                {event.date}
              </p>

              <div className="mt-3 flex flex-wrap gap-2">

                {staff.map(person => {

                  const assigned =
                    assignedStaffForEvent(event.id).includes(person.id);

                  return (

                    <Button
                      key={person.id}
                      size="sm"
                      variant={assigned ? 'secondary' : 'outline'}
                      onClick={() => handleAssignStaff(event.id, person.id)}
                    >
                      {person.name.split(' ')[0]}
                    </Button>

                  );

                })}

              </div>

            </Card>

          ))}

        </CardContent>

      </Card>

    </DashboardLayout>

  );

};

export default Staff;