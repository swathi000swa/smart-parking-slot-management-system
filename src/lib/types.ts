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
};

export type Role = 'user' | 'admin';
