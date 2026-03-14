import { Booking, Venue, InventoryItem, Staff, Client, Invoice, MenuItem, CateringPackage, EventTask } from '@/types';

export const mockBookings: Booking[] = [
  { id: '1', clientId: '1', clientName: 'John Smith', venueId: '1', venueName: 'Grand Ballroom', eventType: 'Wedding', date: '2025-02-15', startTime: '18:00', endTime: '23:00', guestCount: 200, status: 'confirmed', totalAmount: 50000, notes: 'Vegetarian menu preferred' },
  { id: '2', clientId: '2', clientName: 'Sarah Johnson', venueId: '2', venueName: 'Garden Terrace', eventType: 'Corporate Event', date: '2025-02-20', startTime: '10:00', endTime: '16:00', guestCount: 80, status: 'pending', totalAmount: 25000 },
  { id: '3', clientId: '3', clientName: 'Michael Brown', venueId: '3', venueName: 'Conference Hall', eventType: 'Birthday Party', date: '2025-02-10', startTime: '19:00', endTime: '22:00', guestCount: 50, status: 'completed', totalAmount: 15000 },
  { id: '4', clientId: '4', clientName: 'Emily Davis', venueId: '1', venueName: 'Grand Ballroom', eventType: 'Anniversary', date: '2025-03-01', startTime: '18:00', endTime: '23:00', guestCount: 150, status: 'confirmed', totalAmount: 45000 },
];

export const mockVenues: Venue[] = [
  { id: '1', name: 'Grand Ballroom', capacity: 500, size: '5000 sq ft', pricing: 5000, location: 'Downtown', description: 'Elegant ballroom perfect for weddings and large events', amenities: ['Stage', 'Sound System', 'Projector', 'AC'], status: 'available', images: ['https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=400', 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=400', 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400'] },
  { id: '2', name: 'Garden Terrace', capacity: 150, size: '2000 sq ft', pricing: 3000, location: 'Garden Area', description: 'Beautiful outdoor venue with garden views', amenities: ['Open Air', 'Fountain', 'Lighting'], status: 'available', images: ['https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400', 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400'] },
  { id: '3', name: 'Conference Hall', capacity: 100, size: '1500 sq ft', pricing: 2000, location: 'Business District', description: 'Modern conference facility with AV equipment', amenities: ['Projector', 'Whiteboard', 'Video Conferencing'], status: 'occupied', images: ['https://images.unsplash.com/photo-1497366216548-37526070297c?w=400', 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=400'] },
  { id: '4', name: 'VIP Lounge', capacity: 50, size: '800 sq ft', pricing: 4000, location: 'VIP Section', description: 'Exclusive lounge for premium events', amenities: ['Private Bar', 'Lounge Seating', 'AV System'], status: 'maintenance', images: ['https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400'] },
];

export const mockInventory: InventoryItem[] = [
  { id: '1', name: 'Round Tables', category: 'Furniture', description: 'High-quality round tables for dining', quantity: 50, minQuantity: 30, unit: 'pieces', vendor: 'ABC Furniture', lastRestocked: '2025-01-15' },
  { id: '2', name: 'Chairs', category: 'Furniture', description: 'Comfortable seating chairs', quantity: 200, minQuantity: 150, unit: 'pieces', vendor: 'ABC Furniture', lastRestocked: '2025-01-15' },
  { id: '3', name: 'Table Linens', category: 'Decor', description: 'Elegant tablecloths and napkins', quantity: 100, minQuantity: 50, unit: 'pieces', vendor: 'Linen Co.', lastRestocked: '2025-01-10' },
  { id: '4', name: 'Centerpieces', category: 'Decor', description: 'Beautiful floral centerpieces', quantity: 25, minQuantity: 30, unit: 'pieces', vendor: 'Floral Design', lastRestocked: '2025-01-08' },
  { id: '5', name: 'Sound Speakers', category: 'Equipment', description: 'Professional audio speakers', quantity: 10, minQuantity: 5, unit: 'pieces', vendor: 'Audio Tech', lastRestocked: '2024-12-20' },
];

export const mockStaff: Staff[] = [
  { id: '1', name: 'Robert Wilson', email: 'robert@banquet.com', phone: '555-0101', role: 'Event Manager', department: 'Events', status: 'active', attendance: 'present' },
  { id: '2', name: 'Jessica Lee', email: 'jessica@banquet.com', phone: '555-0102', role: 'Head Chef', department: 'Catering', status: 'active', attendance: 'present' },
  { id: '3', name: 'David Martinez', email: 'david@banquet.com', phone: '555-0103', role: 'Server Lead', department: 'Service', status: 'active', attendance: 'absent' },
  { id: '4', name: 'Amanda Clark', email: 'amanda@banquet.com', phone: '555-0104', role: 'Coordinator', department: 'Events', status: 'active', attendance: 'leave' },
];

export const mockClients: Client[] = [
  {
    id: '1',
    name: 'John Smith',
    email: 'john.smith@email.com',
    phone: '555-1001',
    address: '123 Main St, City',
    totalBookings: 5,
    totalSpent: 150000,
    preferences: 'Vegetarian options',
    notes: 'Prefers organic ingredients and needs wheelchair access.'
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    email: 'sarah.j@company.com',
    phone: '555-1002',
    address: '456 Business Ave, City',
    totalBookings: 3,
    totalSpent: 75000,
    preferences: 'Corporate setup',
    notes: 'Needs projector and breakout rooms for workshops.'
  },
  {
    id: '3',
    name: 'Michael Brown',
    email: 'mbrown@email.com',
    phone: '555-1003',
    address: '789 Oak Lane, City',
    totalBookings: 2,
    totalSpent: 30000,
    notes: 'Allergy to nuts; requires vegan dessert option.'
  },
  {
    id: '4',
    name: 'Emily Davis',
    email: 'emily.d@email.com',
    phone: '555-0104',
    address: '321 Pine Road, City',
    totalBookings: 4,
    totalSpent: 120000,
    preferences: 'Premium packages',
    notes: 'Always requests a welcome gift basket.'
  },
];

export const mockInvoices: Invoice[] = [
  { id: 'INV-001', bookingId: '1', clientName: 'John Smith', date: '2025-02-01', dueDate: '2025-02-15', subtotal: 45000, gst: 8100, discount: 3100, total: 50000, status: 'pending' },
  { id: 'INV-002', bookingId: '2', clientName: 'Sarah Johnson', date: '2025-01-28', dueDate: '2025-02-10', subtotal: 22500, gst: 4050, discount: 1550, total: 25000, status: 'paid' },
  { id: 'INV-003', bookingId: '3', clientName: 'Michael Brown', date: '2025-01-25', dueDate: '2025-02-08', subtotal: 13500, gst: 2430, discount: 930, total: 15000, status: 'paid' },
  { id: 'INV-004', bookingId: '4', clientName: 'Emily Davis', date: '2025-02-05', dueDate: '2025-02-20', subtotal: 40500, gst: 7290, discount: 2790, total: 45000, status: 'overdue' },
];

export const mockMenuItems: MenuItem[] = [
  { id: '1', name: 'Grilled Salmon', category: 'Main Course', price: 450, description: 'Fresh Atlantic salmon with herbs', isVegetarian: false },
  { id: '2', name: 'Paneer Tikka', category: 'Starters', price: 250, description: 'Spiced cottage cheese cubes', isVegetarian: true },
  { id: '3', name: 'Caesar Salad', category: 'Salads', price: 180, description: 'Romaine lettuce with Caesar dressing', isVegetarian: true },
  { id: '4', name: 'Chocolate Mousse', category: 'Desserts', price: 200, description: 'Rich chocolate dessert', isVegetarian: true },
];

export const mockPackages: CateringPackage[] = [
  { id: '1', name: 'Silver Package', description: 'Basic catering with 3-course meal', pricePerPerson: 800, items: ['Soup', 'Main Course', 'Dessert'] },
  { id: '2', name: 'Gold Package', description: 'Premium 5-course dining experience', pricePerPerson: 1200, items: ['Appetizer', 'Soup', 'Salad', 'Main Course', 'Dessert'] },
  { id: '3', name: 'Platinum Package', description: 'Luxury 7-course gourmet experience', pricePerPerson: 1800, items: ['Welcome Drinks', 'Appetizer', 'Soup', 'Salad', 'Main Course', 'Dessert', 'Coffee'] },
];

export const mockTasks: EventTask[] = [
  { id: '1', bookingId: '1', title: 'Confirm catering menu', assignedTo: 'Jessica Lee', dueDate: '2025-02-10', status: 'completed', priority: 'high' },
  { id: '2', bookingId: '1', title: 'Setup decoration', assignedTo: 'Amanda Clark', dueDate: '2025-02-14', status: 'in-progress', priority: 'high' },
  { id: '3', bookingId: '1', title: 'Sound check', assignedTo: 'Robert Wilson', dueDate: '2025-02-15', status: 'pending', priority: 'medium' },
  { id: '4', bookingId: '2', title: 'Prepare presentation equipment', assignedTo: 'David Martinez', dueDate: '2025-02-19', status: 'pending', priority: 'high' },
];

export const mockVendors: Vendor[] = [
  { id: '1', name: 'Elegant Catering Co.', category: 'Catering', contact: 'John Smith', email: 'john@elegantcatering.com', phone: '555-0101', address: '123 Food St, City', services: ['Wedding Catering', 'Corporate Events'], rating: 4.8 },
  { id: '2', name: 'Sound Masters', category: 'Audio/Visual', contact: 'Sarah Johnson', email: 'sarah@soundmasters.com', phone: '555-0102', address: '456 Audio Ave, City', services: ['Sound System', 'Lighting'], rating: 4.6 },
  { id: '3', name: 'Floral Dreams', category: 'Decorations', contact: 'Mike Brown', email: 'mike@floraldreams.com', phone: '555-0103', address: '789 Flower Ln, City', services: ['Floral Arrangements', 'Centerpieces'], rating: 4.9 },
  { id: '4', name: 'Photo Pros', category: 'Photography', contact: 'Emily Davis', email: 'emily@photopros.com', phone: '555-0104', address: '321 Camera Rd, City', services: ['Event Photography', 'Videography'], rating: 4.7 },
];

export const dashboardStats = {
  totalBookings: 156,
  monthlyRevenue: 485000,
  activeEvents: 12,
  totalClients: 89,
  bookingsGrowth: 12,
  revenueGrowth: 8,
  eventsGrowth: 15,
  clientsGrowth: 5,
};
