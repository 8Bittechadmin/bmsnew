import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Plus, Download, Eye, UserPlus, Calendar, Users, MapPin, Clock, Share2, ChevronDown } from 'lucide-react';

export const EventPlanning = () => {

  const API_BASE = "http://localhost:5000/api";

  const [bookings, setBookings] = useState<any[]>([]);
  const [vendors, setVendors] = useState<any[]>([]);
  const [clients, setClients] = useState<any[]>([]);
  const [venues, setVenues] = useState<any[]>([]);
  const [tasks, setTasks] = useState<any[]>([]);

  const [isCreateEventDialogOpen, setIsCreateEventDialogOpen] = useState(false);
  const [isAddVendorDialogOpen, setIsAddVendorDialogOpen] = useState(false);
  const [isExportFilterDialogOpen, setIsExportFilterDialogOpen] = useState(false);

  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const [selectedEvents, setSelectedEvents] = useState<string[]>([]);
  const [exportFormat, setExportFormat] = useState('');

  const [eventForm, setEventForm] = useState<any>({
    clientId: '',
    venueId: '',
    eventType: '',
    date: '',
    startTime: '',
    endTime: '',
    guestCount: '',
    totalAmount: '',
    notes: ''
  });

  const [vendorForm, setVendorForm] = useState<any>({
    name: '',
    category: '',
    contact: '',
    email: '',
    phone: '',
    address: '',
    services: '',
    rating: '5'
  });

  const [exportFilters, setExportFilters] = useState({
    eventType: 'all',
    dateRange: '',
    costRange: ''
  });

  /* ---------------- FETCH DATA ---------------- */

  const fetchData = async () => {
    const [events, vendorRes, clientRes, venueRes, taskRes] = await Promise.all([
      fetch(`${API_BASE}/bookings`),
      fetch(`${API_BASE}/vendors`),
      fetch(`${API_BASE}/clients`),
      fetch(`${API_BASE}/venues`),
      fetch(`${API_BASE}/tasks`)
    ]);

    setBookings(await events.json());
    setVendors(await vendorRes.json());
    setClients(await clientRes.json());
    setVenues(await venueRes.json());
    setTasks(await taskRes.json());
  };

  useEffect(() => {
    fetchData();
  }, []);

  /* ---------------- CREATE EVENT ---------------- */

  const handleCreateEvent = async () => {

    await fetch(`${API_BASE}/bookings`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...eventForm,
        guestCount: Number(eventForm.guestCount),
        totalAmount: Number(eventForm.totalAmount),
        status: "pending"
      })
    });

    setIsCreateEventDialogOpen(false);

    setEventForm({
      clientId: '',
      venueId: '',
      eventType: '',
      date: '',
      startTime: '',
      endTime: '',
      guestCount: '',
      totalAmount: '',
      notes: ''
    });

    fetchData();
  };

  /* ---------------- ADD VENDOR ---------------- */

  const handleAddVendor = async () => {

    await fetch(`${API_BASE}/vendors`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...vendorForm,
        services: vendorForm.services.split(',').map((s: string) => s.trim()),
        rating: Number(vendorForm.rating)
      })
    });

    setIsAddVendorDialogOpen(false);

    setVendorForm({
      name: '',
      category: '',
      contact: '',
      email: '',
      phone: '',
      address: '',
      services: '',
      rating: '5'
    });

    fetchData();
  };

  /* ---------------- SHARE EVENT ---------------- */

  const handleShareEvent = (event: any) => {

    const eventDetails = `
Event Type: ${event.eventType}
Client: ${event.clientName}
Venue: ${event.venueName}
Date: ${event.date}
Time: ${event.startTime} - ${event.endTime}
Guests: ${event.guestCount}
Total Amount: ₹${event.totalAmount}
Status: ${event.status}
`.trim();

    navigator.clipboard.writeText(eventDetails);

    alert('Event details copied to clipboard!');
  };

  const toggleEventSelection = (eventId: string) => {
    setSelectedEvents(prev =>
      prev.includes(eventId)
        ? prev.filter(id => id !== eventId)
        : [...prev, eventId]
    );
  };

  const eventTasks = selectedEvent
    ? tasks.filter((t: any) => t.bookingId === selectedEvent.id)
    : [];

  const currentDate = new Date().toISOString().split('T')[0];

  const upcomingEvents = bookings.filter((b: any) =>
    b.date >= currentDate && b.status !== 'cancelled'
  );

  const pastEvents = bookings.filter((b: any) =>
    b.date < currentDate || b.status === 'completed'
  );

  return (
    <DashboardLayout>

      <PageHeader
        title="Event Planning"
        description="Manage events, vendors, and planning workflows"
        actions={
          <div className="flex gap-2">
            <Button onClick={() => setIsAddVendorDialogOpen(true)}>
              <UserPlus className="h-4 w-4 mr-2" />
              Add Vendor
            </Button>
            <Button onClick={() => setIsCreateEventDialogOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Create Event
            </Button>
          </div>
        }
      />

      <Tabs defaultValue="events">

        <TabsList>
          <TabsTrigger value="events">Events</TabsTrigger>
          <TabsTrigger value="vendors">Vendors</TabsTrigger>
        </TabsList>

        {/* EVENTS */}

        <TabsContent value="events">

          <Card>
            <CardHeader>
              <CardTitle>All Events</CardTitle>
            </CardHeader>

            <CardContent className="p-0">

              <Table>

                <TableHeader>
                  <TableRow>
                    <TableHead>Event</TableHead>
                    <TableHead>Client</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead></TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>

                  {bookings.map((event: any) => (

                    <TableRow key={event.id}>

                      <TableCell>{event.eventType}</TableCell>

                      <TableCell>{event.clientName}</TableCell>

                      <TableCell>{event.date}</TableCell>

                      <TableCell>
                        <StatusBadge status={event.status} />
                      </TableCell>

                      <TableCell>

                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedEvent(event)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>

                      </TableCell>

                    </TableRow>

                  ))}

                </TableBody>

              </Table>

            </CardContent>

          </Card>

        </TabsContent>

        {/* VENDORS */}

        <TabsContent value="vendors">

          <Card>

            <CardHeader>
              <CardTitle>Vendors</CardTitle>
            </CardHeader>

            <CardContent className="p-0">

              <Table>

                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Phone</TableHead>
                    <TableHead>Rating</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>

                  {vendors.map((vendor: any) => (

                    <TableRow key={vendor.id}>

                      <TableCell>{vendor.name}</TableCell>
                      <TableCell>{vendor.category}</TableCell>
                      <TableCell>{vendor.contact}</TableCell>
                      <TableCell>{vendor.phone}</TableCell>

                      <TableCell>
                        <Badge variant="secondary">
                          {vendor.rating} ⭐
                        </Badge>
                      </TableCell>

                    </TableRow>

                  ))}

                </TableBody>

              </Table>

            </CardContent>

          </Card>

        </TabsContent>

      </Tabs>

    </DashboardLayout>
  );
};

export default EventPlanning;