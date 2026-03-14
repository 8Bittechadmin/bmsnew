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
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Plus, Users, DollarSign, Edit, Trash2 } from 'lucide-react';

export const Venues = () => {

  const API_BASE = "http://localhost:5000/api";

  const [venues, setVenues] = useState<any[]>([]);
  const [isAddVenueDialogOpen, setIsAddVenueDialogOpen] = useState(false);
  const [editingVenue, setEditingVenue] = useState<any>(null);
  const [selectedVenue, setSelectedVenue] = useState<any>(null);

  const [venueForm, setVenueForm] = useState({
    name: '',
    capacity: '',
    size: '',
    pricing: '',
    location: '',
    description: '',
    images: [] as string[]
  });

  /* ---------------- FETCH VENUES ---------------- */

  const fetchVenues = async () => {

    const res = await fetch(`${API_BASE}/venues`);

    const data = await res.json();

    setVenues(data);

  };

  useEffect(() => {

    fetchVenues();

  }, []);

  /* ---------------- SAVE VENUE ---------------- */

  const handleSaveVenue = async () => {

    const payload = {
      ...venueForm,
      capacity: parseInt(venueForm.capacity),
      pricing: parseInt(venueForm.pricing)
    };

    if (editingVenue) {

      await fetch(`${API_BASE}/venues/${editingVenue.id}`, {

        method: "PUT",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify(payload)

      });

    } else {

      await fetch(`${API_BASE}/venues`, {

        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          ...payload,
          amenities: [],
          status: "available"
        })

      });

    }

    setIsAddVenueDialogOpen(false);

    setEditingVenue(null);

    setVenueForm({
      name: '',
      capacity: '',
      size: '',
      pricing: '',
      location: '',
      description: '',
      images: []
    });

    fetchVenues();

  };

  /* ---------------- DELETE VENUE ---------------- */

  const handleDeleteVenue = async (id: string) => {

    if (!window.confirm('Are you sure you want to delete this venue?')) return;

    await fetch(`${API_BASE}/venues/${id}`, {

      method: "PUT",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        isDeleted: true
      })

    });

    fetchVenues();

  };

  /* ---------------- IMAGE HANDLER ---------------- */

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {

    const files = Array.from(e.target.files || []);

    files.forEach(file => {

      const reader = new FileReader();

      reader.onload = (event) => {

        if (event.target?.result) {

          setVenueForm(prev => ({
            ...prev,
            images: [...prev.images, event.target!.result as string]
          }));

        }

      };

      reader.readAsDataURL(file);

    });

  };

  /* ---------------- EDIT ---------------- */

  const openEditDialog = (venue: any) => {

    setEditingVenue(venue);

    setVenueForm({
      name: venue.name,
      capacity: venue.capacity.toString(),
      size: venue.size,
      pricing: venue.pricing.toString(),
      location: venue.location,
      description: venue.description || '',
      images: venue.images || []
    });

    setIsAddVenueDialogOpen(true);

  };

  return (

    <DashboardLayout>

      <PageHeader
        title="Venues"
        description="Manage venue availability and details"
        actions={
          <Button onClick={() => setIsAddVenueDialogOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add Venue
          </Button>
        }
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

        {venues.map((venue) => (

          <Card key={venue.id} className="hover:shadow-md transition-shadow">

            <CardHeader className="pb-2">

              <div className="flex items-start justify-between">

                <CardTitle className="text-lg">
                  {venue.name}
                </CardTitle>

                <div className="flex items-center gap-2">

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => openEditDialog(venue)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteVenue(venue.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>

                  <StatusBadge status={venue.status} />

                </div>

              </div>

            </CardHeader>

            {venue.images?.length > 0 && (

              <Carousel>

                <CarouselContent>

                  {venue.images.map((image: string, index: number) => (

                    <CarouselItem key={index}>

                      <img
                        src={image}
                        alt=""
                        className="w-full h-32 object-cover rounded-md"
                      />

                    </CarouselItem>

                  ))}

                </CarouselContent>

                <CarouselPrevious />
                <CarouselNext />

              </Carousel>

            )}

            <CardContent>

              <div className="space-y-3">

                <div className="flex items-center gap-4 text-sm">

                  <div className="flex items-center gap-1 text-muted-foreground">

                    <Users className="h-4 w-4" />

                    Capacity: {venue.capacity}

                  </div>

                  <div className="flex items-center gap-1 text-muted-foreground">

                    <DollarSign className="h-4 w-4" />

                    ₹{venue.pricing}/hr

                  </div>

                </div>

                <p className="text-sm text-muted-foreground">
                  {venue.location}
                </p>

                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => setSelectedVenue(venue)}
                >
                  View Details
                </Button>

              </div>

            </CardContent>

          </Card>

        ))}

      </div>

      {/* ADD / EDIT DIALOG */}

      <Dialog
        open={isAddVenueDialogOpen}
        onOpenChange={setIsAddVenueDialogOpen}
      >

        <DialogContent className="max-w-md">

          <DialogHeader>

            <DialogTitle>
              {editingVenue ? 'Edit Venue' : 'Add Venue'}
            </DialogTitle>

          </DialogHeader>

          <div className="space-y-4">

            <Input
              placeholder="Venue name"
              value={venueForm.name}
              onChange={(e) =>
                setVenueForm({ ...venueForm, name: e.target.value })
              }
            />

            <Input
              type="number"
              placeholder="Capacity"
              value={venueForm.capacity}
              onChange={(e) =>
                setVenueForm({ ...venueForm, capacity: e.target.value })
              }
            />

            <Input
              placeholder="Size"
              value={venueForm.size}
              onChange={(e) =>
                setVenueForm({ ...venueForm, size: e.target.value })
              }
            />

            <Input
              type="number"
              placeholder="Price per hour"
              value={venueForm.pricing}
              onChange={(e) =>
                setVenueForm({ ...venueForm, pricing: e.target.value })
              }
            />

            <Input
              placeholder="Location"
              value={venueForm.location}
              onChange={(e) =>
                setVenueForm({ ...venueForm, location: e.target.value })
              }
            />

            <Textarea
              placeholder="Description"
              value={venueForm.description}
              onChange={(e) =>
                setVenueForm({ ...venueForm, description: e.target.value })
              }
            />

            <Input
              type="file"
              multiple
              accept="image/*"
              onChange={handleFileChange}
            />

            <div className="flex justify-end gap-2">

              <Button
                variant="outline"
                onClick={() => setIsAddVenueDialogOpen(false)}
              >
                Cancel
              </Button>

              <Button onClick={handleSaveVenue}>

                {editingVenue ? 'Update' : 'Add'}

              </Button>

            </div>

          </div>

        </DialogContent>

      </Dialog>

      {/* DETAILS */}

      <Dialog
        open={!!selectedVenue}
        onOpenChange={() => setSelectedVenue(null)}
      >

        <DialogContent className="max-w-2xl">

          <DialogHeader>

            <DialogTitle>
              {selectedVenue?.name}
            </DialogTitle>

          </DialogHeader>

          {selectedVenue && (

            <div className="space-y-4">

              {selectedVenue.images?.length > 0 && (

                <Carousel>

                  <CarouselContent>

                    {selectedVenue.images.map((img: string, i: number) => (

                      <CarouselItem key={i}>

                        <img
                          src={img}
                          className="w-full h-64 object-cover rounded-md"
                        />

                      </CarouselItem>

                    ))}

                  </CarouselContent>

                </Carousel>

              )}

              <p>Capacity: {selectedVenue.capacity}</p>

              <p>Size: {selectedVenue.size}</p>

              <p>Pricing: ₹{selectedVenue.pricing}/hr</p>

              <p>Location: {selectedVenue.location}</p>

            </div>

          )}

        </DialogContent>

      </Dialog>

    </DashboardLayout>

  );

};

export default Venues;