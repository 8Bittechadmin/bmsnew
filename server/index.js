/**
 * API placeholders at http://localhost:5000/api/
 * Run: npm run api
 */
import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;
const API = '/api';

// In-memory placeholder data (replace with your DB)
const bookings = [
  { id: '1', clientId: '1', clientName: 'John Smith', venueId: '1', venueName: 'Grand Ballroom', eventType: 'Wedding', date: '2025-02-15', startTime: '18:00', endTime: '23:00', guestCount: 200, status: 'confirmed', totalAmount: 50000, notes: 'Vegetarian menu preferred' },
  { id: '2', clientId: '2', clientName: 'Sarah Johnson', venueId: '2', venueName: 'Garden Terrace', eventType: 'Corporate Event', date: '2025-02-20', startTime: '10:00', endTime: '16:00', guestCount: 80, status: 'pending', totalAmount: 25000 },
];

// GET /api/bookings – Select
app.get(`${API}/bookings`, (req, res) => {
  res.json(bookings.filter(b => b.isVisible !== false));
});

// POST /api/bookings – Insert
app.post(`${API}/bookings`, (req, res) => {
  const id = String(bookings.length + 1);
  const booking = { id, ...req.body, isVisible: true };
  bookings.push(booking);
  res.status(201).json(booking);
});

// PUT /api/bookings/:id – Update
app.put(`${API}/bookings/:id`, (req, res) => {
  const i = bookings.findIndex(b => b.id === req.params.id);
  if (i === -1) return res.status(404).json({ message: 'Not found' });
  bookings[i] = { ...bookings[i], ...req.body };
  res.json(bookings[i]);
});

// PATCH /api/bookings/:id – Soft delete (visibility flag)
app.patch(`${API}/bookings/:id`, (req, res) => {
  const i = bookings.findIndex(b => b.id === req.params.id);
  if (i === -1) return res.status(404).json({ message: 'Not found' });
  bookings[i].isVisible = req.body.isVisible ?? false;
  res.json(bookings[i]);
});

// Dropdowns: id = value, name = display
const eventTypes = [
  { id: 'wedding', name: 'Wedding' },
  { id: 'birthday', name: 'Birthday Party' },
  { id: 'corporate', name: 'Corporate Event' },
  { id: 'anniversary', name: 'Anniversary' },
  { id: 'conference', name: 'Conference' },
  { id: 'other', name: 'Other' },
];

const clients = [
  { id: '1', name: 'John Smith' },
  { id: '2', name: 'Sarah Johnson' },
  { id: '3', name: 'Michael Brown' },
  { id: '4', name: 'Emily Davis' },
];

const venues = [
  { id: '1', name: 'Grand Ballroom' },
  { id: '2', name: 'Garden Terrace' },
  { id: '3', name: 'Conference Hall' },
  { id: '4', name: 'VIP Lounge' },
];

const statuses = [
  { id: 'pending', name: 'Pending' },
  { id: 'confirmed', name: 'Confirmed' },
  { id: 'completed', name: 'Completed' },
  { id: 'cancelled', name: 'Cancelled' },
];

app.get(`${API}/dropdowns/event-types`, (req, res) => res.json(eventTypes));
app.get(`${API}/dropdowns/clients`, (req, res) => res.json(clients));
app.get(`${API}/dropdowns/venues`, (req, res) => res.json(venues));
app.get(`${API}/dropdowns/statuses`, (req, res) => res.json(statuses));

app.listen(PORT, () => {
  console.log(`API placeholders at http://localhost:${PORT}${API}/`);
});
