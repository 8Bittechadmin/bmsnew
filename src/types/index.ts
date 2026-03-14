export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: 'admin' | 'manager' | 'staff';
  status?: 'active' | 'inactive';
  permissions?: string;
  avatar?: string;
}

export interface Booking {
  id: string;
  clientId: string;
  clientName: string;
  venueId: string;
  venueName: string;
  eventType: string;
  date: string;
  startTime: string;
  endTime: string;
  guestCount: number;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  totalAmount: number;
  notes?: string;
}

export interface Venue {
  id: string;
  name: string;
  capacity: number;
  size: string;
  pricing: number;
  location: string;
  description?: string;
  amenities: string[];
  status: 'available' | 'occupied' | 'maintenance';
  images?: string[];
}

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  description?: string;
  quantity: number;
  minQuantity: number;
  unit: string;
  vendor: string;
  lastRestocked: string;
}

export interface Staff {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  department: string;
  status: 'active' | 'inactive';
  attendance: 'present' | 'absent' | 'leave';
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  totalBookings: number;
  totalSpent: number;
  preferences?: string;
  notes?: string;
}

export interface Invoice {
  id: string;
  bookingId: string;
  clientName: string;
  date: string;
  dueDate: string;
  subtotal: number;
  gst: number;
  discount: number;
  total: number;
  status: 'paid' | 'pending' | 'overdue';
}

export interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  isVegetarian: boolean;
}

export interface CateringPackage {
  id: string;
  name: string;
  description: string;
  pricePerPerson: number;
  items: string[];
}

export interface EventTask {
  completed: any;
  id: string;
  bookingId: string;
  title: string;
  assignedTo: string;
  dueDate: string;
  status: 'pending' | 'in-progress' | 'completed';
  priority: 'low' | 'medium' | 'high';
}

export interface Vendor {
  id: string;
  name: string;
  category: string;
  contact: string;
  email: string;
  phone: string;
  address: string;
  services: string[];
  rating: number;
}
