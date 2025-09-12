
"use client";

import { useState, useEffect } from "react";
import type { Booking, User } from "@/lib/types";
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
import { User as UserIcon, Calendar, Car } from "lucide-react";

interface AdminViewProps {
  bookings: Booking[];
  users: User[];
}

export default function AdminView({ bookings, users }: AdminViewProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <Card className="bg-card/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Car />
            Recent Bookings
          </CardTitle>
          <CardDescription>View all current vehicle bookings.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[80px]">Space</TableHead>
                <TableHead>Driver</TableHead>
                <TableHead>Plate</TableHead>
                <TableHead>Entry Time</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isClient && bookings.length > 0 ? (
                bookings.map((booking) => (
                  <TableRow key={booking.spaceId}>
                    <TableCell>
                      <Badge variant="secondary">{booking.spaceId}</Badge>
                    </TableCell>
                    <TableCell className="font-medium">{booking.name}</TableCell>
                    <TableCell>{booking.vehicleNumber}</TableCell>
                    <TableCell>
                      {booking.entryTime.toLocaleTimeString()}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} className="text-center">
                    No bookings yet.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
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
                <div key={user.id} className="flex items-center gap-4 p-2 rounded-lg hover:bg-muted/50">
                   <Avatar>
                    <AvatarImage src={`https://i.pravatar.cc/150?u=${user.email}`} />
                    <AvatarFallback>{user.email.charAt(0).toUpperCase()}</AvatarFallback>
                  </Avatar>
                  <div className="flex-grow">
                    <p className="font-semibold">{user.email}</p>
                    <p className="text-sm text-muted-foreground flex items-center gap-1.5">
                      <Calendar className="h-3 w-3" />
                      Logged in at {user.lastLogin.toLocaleTimeString()}
                    </p>
                  </div>
                  <Badge variant={user.role === 'admin' ? 'destructive' : 'outline'}>{user.role}</Badge>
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
  );
}
