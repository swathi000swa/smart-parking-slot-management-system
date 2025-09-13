
"use client";

import { useState, useEffect } from "react";
import type { Booking, User, ParkingSpace, Location } from "@/lib/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User as UserIcon, Calendar, Car, MapPin } from "lucide-react";
import ParkingGrid from "./parking-grid";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { locations } from "@/lib/locations";
import { format } from "date-fns";

interface AdminViewProps {
  bookings: Booking[];
  users: User[];
  parkingSpaces: ParkingSpace[];
  currentLocation: Location;
  onLocationChange: (locationId: string) => void;
}

export default function AdminView({
  bookings,
  users,
  parkingSpaces,
  currentLocation,
  onLocationChange,
}: AdminViewProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const filteredBookings = bookings.filter(b => b.locationId === currentLocation.id);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      <div className="lg:col-span-2 space-y-8">
        <Card className="bg-card/80 backdrop-blur-sm">
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-2xl">
                  Parking Availability - {currentLocation.name}
                </CardTitle>
                <CardDescription>
                  Overview of all parking spaces.
                </CardDescription>
              </div>
              <div className="w-[200px]">
                <Select
                  value={currentLocation.id}
                  onValueChange={onLocationChange}
                >
                  <SelectTrigger className="bg-background/80">
                    <MapPin className="mr-2 h-4 w-4" />
                    <SelectValue placeholder="Select Location" />
                  </SelectTrigger>
                  <SelectContent>
                    {locations.map((loc) => (
                      <SelectItem key={loc.id} value={loc.id}>
                        {loc.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {isClient ? (
              <ParkingGrid spaces={parkingSpaces} onSelectSpace={() => {}} />
            ) : (
              <div>Loading...</div>
            )}
          </CardContent>
        </Card>
        <Card className="bg-card/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Car />
              Recent Bookings - {currentLocation.name}
            </CardTitle>
            <CardDescription>
              View all current vehicle bookings for this location.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[80px]">Space</TableHead>
                  <TableHead>Driver</TableHead>
                  <TableHead>Plate</TableHead>
                  <TableHead>Booking Date</TableHead>
                  <TableHead>Booking Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isClient && filteredBookings.length > 0 ? (
                  filteredBookings.map((booking) => (
                    <TableRow key={booking.spaceId}>
                      <TableCell>
                        <Badge variant="secondary">{booking.spaceId}</Badge>
                      </TableCell>
                      <TableCell className="font-medium">
                        {booking.name}
                      </TableCell>
                      <TableCell>{booking.vehicleNumber}</TableCell>
                       <TableCell>
                        {format(new Date(booking.bookingDate), "PPP")}
                      </TableCell>
                      <TableCell>{booking.bookingTime}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center">
                      No bookings for this location yet.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <div className="sticky top-8">
        <Card className="bg-card/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserIcon />
              Active Users
            </CardTitle>
            <CardDescription>
              Users who have recently logged in.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {isClient && users.length > 0 ? (
                users.map((user) => (
                  <div
                    key={user.id}
                    className="flex items-center gap-4 p-2 rounded-lg hover:bg-muted/50"
                  >
                    <Avatar>
                      <AvatarImage
                        src={`https://i.pravatar.cc/150?u=${user.email}`}
                      />
                      <AvatarFallback>
                        {user.email.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-grow">
                      <p className="font-semibold">{user.email}</p>
                      <p className="text-sm text-muted-foreground flex items-center gap-1.5">
                        <Calendar className="h-3 w-3" />
                        Logged in at{" "}
                        {new Date(user.lastLogin).toLocaleTimeString()}
                      </p>
                    </div>
                    <Badge
                      variant={user.role === "admin" ? "destructive" : "outline"}
                    >
                      {user.role}
                    </Badge>
                  </div>
                ))
              ) : (
                <div className="text-center text-muted-foreground py-8">
                  No user activity.
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
