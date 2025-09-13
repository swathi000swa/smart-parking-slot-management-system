export type ParkingSpace = {
  id: number;
  status: 'available' | 'occupied' | 'booked';
};

export type Booking = {
  spaceId: number;
  name: string;
  vehicleNumber: string;
  vehicleType: string;
  entryTime: Date;
  locationId: string;
  bookingDate: Date;
  bookingTime: string;
};

export type Role = 'user' | 'admin';

export type User = {
  id: number;
  email: string;
  lastLogin: Date;
  role: Role;
};

export type Review = {
  id: number;
  name: string;
  avatarUrl: string;
  rating: number;
  comment: string;
  date: string;
};

export type Location = {
  id: string;
  name: string;
  totalSpaces: number;
};
