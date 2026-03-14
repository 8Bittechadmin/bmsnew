import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Plus, Calendar as CalendarIcon, List, UserPlus } from 'lucide-react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { format } from 'date-fns';

export const Bookings = () => {

  const API_BASE = "http://localhost:5000/api";

  const [view, setView] = useState<'list' | 'calendar'>('list');
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());

  const [bookings, setBookings] = useState<any[]>([]);
  const [clients, setClients] = useState<any[]>([]);
  const [venues, setVenues] = useState<any[]>([]);

  const [isBookingDialogOpen, setIsBookingDialogOpen] = useState(false);
  const [isAddClientDialogOpen, setIsAddClientDialogOpen] = useState(false);

  const [formData, setFormData] = useState<any>({});
  const [clientForm, setClientForm] = useState<any>({});

  /* ----------------------------- API CALLS ----------------------------- */

  const fetchBookings = async () => {
    try {
      const res = await fetch(`${API_BASE}/bookings`);
      const data = await res.json();
      setBookings(data);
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

  const fetchVenues = async () => {
    try {
      const res = await fetch(`${API_BASE}/venues`);
      const data = await res.json();
      setVenues(data);
    } catch (err) {
      console.error(err);
    }
  };

  const createBooking = async () => {
    try {
      await fetch(`${API_BASE}/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      setIsBookingDialogOpen(false);
      fetchBookings();
    } catch (err) {
      console.error(err);
    }
  };

  const updateBooking = async (id: string, data: any) => {
    try {
      await fetch(`${API_BASE}/bookings/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });

      fetchBookings();
    } catch (err) {
      console.error(err);
    }
  };

  const softDeleteBooking = async (id: string) => {
    try {
      await fetch(`${API_BASE}/bookings/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isDeleted: true })
      });

      fetchBookings();
    } catch (err) {
      console.error(err);
    }
  };

  const createClient = async () => {
    try {
      await fetch(`${API_BASE}/clients`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(clientForm)
      });

      setIsAddClientDialogOpen(false);
      fetchClients();
    } catch (err) {
      console.error(err);
    }
  };

  /* ----------------------------- LOAD DATA ----------------------------- */

  useEffect(() => {
    fetchBookings();
    fetchClients();
    fetchVenues();
  }, []);

  /* ----------------------------- FILTER BOOKINGS ----------------------------- */

  const bookingsForSelectedDate = bookings.filter((booking) => {
    if (!selectedDate) return false;

    const bookingDate = new Date(booking.date);

    return (
      bookingDate.getDate() === selectedDate.getDate() &&
      bookingDate.getMonth() === selectedDate.getMonth() &&
      bookingDate.getFullYear() === selectedDate.getFullYear()
    );
  });

  /* ----------------------------- UI ----------------------------- */

  return (
    <DashboardLayout>

      <PageHeader
        title="Bookings"
        description="Manage all your event bookings"
      />

      <Tabs defaultValue="list" className="space-y-4">

        <TabsList>

          <TabsTrigger value="list" onClick={() => setView('list')}>
            <List className="h-4 w-4 mr-2" />
            List View
          </TabsTrigger>

          <TabsTrigger value="calendar" onClick={() => setView('calendar')}>
            <CalendarIcon className="h-4 w-4 mr-2" />
            Calendar View
          </TabsTrigger>

        </TabsList>

        {/* LIST VIEW */}

        <TabsContent value="list">

          <Card>

            <CardContent className="p-0">

              <Table>

                <TableHeader>
                  <TableRow>
                    <TableHead>Client</TableHead>
                    <TableHead>Event Type</TableHead>
                    <TableHead>Venue</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Guests</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>

                  {bookings.map((booking) => (

                    <TableRow key={booking.id}>

                      <TableCell>{booking.clientName}</TableCell>
                      <TableCell>{booking.eventType}</TableCell>
                      <TableCell>{booking.venueName}</TableCell>
                      <TableCell>{booking.date}</TableCell>
                      <TableCell>{booking.guestCount}</TableCell>
                      <TableCell>₹{booking.totalAmount}</TableCell>

                      <TableCell>
                        <StatusBadge status={booking.status} />
                      </TableCell>

                      <TableCell>

                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => softDeleteBooking(booking.id)}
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

        </TabsContent>

        {/* CALENDAR VIEW */}

        <TabsContent value="calendar">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            <Card>

              <CardContent className="p-6">

                <Calendar
                  onChange={setSelectedDate}
                  value={selectedDate}
                />

              </CardContent>

            </Card>

            <Card>

              <CardContent className="p-6">

                <div className="flex justify-between mb-4">

                  <h3 className="text-lg font-semibold">

                    Bookings for {selectedDate ? format(selectedDate, 'PPP') : ''}

                  </h3>

                  <Button onClick={() => setIsBookingDialogOpen(true)}>

                    <Plus className="h-4 w-4 mr-2" />
                    Add Booking

                  </Button>

                </div>

                {bookingsForSelectedDate.map((booking) => (

                  <div key={booking.id} className="border p-4 rounded-lg mb-3">

                    <div className="flex justify-between">

                      <h4>{booking.clientName}</h4>
                      <StatusBadge status={booking.status} />

                    </div>

                    <p>Event: {booking.eventType}</p>
                    <p>Venue: {booking.venueName}</p>
                    <p>Guests: {booking.guestCount}</p>

                  </div>

                ))}

              </CardContent>

            </Card>

          </div>

        </TabsContent>

      </Tabs>

      {/* CREATE BOOKING */}

      <Dialog open={isBookingDialogOpen} onOpenChange={setIsBookingDialogOpen}>

        <DialogContent>

          <DialogHeader>
            <DialogTitle>Create Booking</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">

            <Input
              placeholder="Event Name"
              onChange={(e) =>
                setFormData({ ...formData, eventName: e.target.value })
              }
            />

            <Select
              onValueChange={(v) =>
                setFormData({ ...formData, clientId: v })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select Client" />
              </SelectTrigger>

              <SelectContent>

                {clients.map((c) => (

                  <SelectItem key={c.id} value={c.id}>
                    {c.name}
                  </SelectItem>

                ))}

              </SelectContent>

            </Select>

            <Select
              onValueChange={(v) =>
                setFormData({ ...formData, venueId: v })
              }
            >

              <SelectTrigger>
                <SelectValue placeholder="Select Venue" />
              </SelectTrigger>

              <SelectContent>

                {venues.map((v) => (

                  <SelectItem key={v.id} value={v.id}>
                    {v.name}
                  </SelectItem>

                ))}

              </SelectContent>

            </Select>

            <Button onClick={createBooking}>
              Create Booking
            </Button>

          </div>

        </DialogContent>

      </Dialog>

      {/* ADD CLIENT */}

      <Dialog open={isAddClientDialogOpen} onOpenChange={setIsAddClientDialogOpen}>

        <DialogContent>

          <DialogHeader>
            <DialogTitle>Add Client</DialogTitle>
          </DialogHeader>

          <Input
            placeholder="Client Name"
            onChange={(e) =>
              setClientForm({ ...clientForm, name: e.target.value })
            }
          />

          <Input
            placeholder="Email"
            onChange={(e) =>
              setClientForm({ ...clientForm, email: e.target.value })
            }
          />

          <Input
            placeholder="Phone"
            onChange={(e) =>
              setClientForm({ ...clientForm, phone: e.target.value })
            }
          />

          <Button onClick={createClient}>
            Save Client
          </Button>

        </DialogContent>

      </Dialog>

    </DashboardLayout>
  );
};

export default Bookings;