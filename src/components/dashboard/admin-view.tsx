import type { Booking } from "@/lib/types";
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

interface AdminViewProps {
  bookings: Booking[];
}

export default function AdminView({ bookings }: AdminViewProps) {
  return (
    <Card className="bg-card/80 backdrop-blur-sm">
      <CardHeader>
        <CardTitle>Admin Dashboard</CardTitle>
        <CardDescription>View all current vehicle bookings and records.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">Space ID</TableHead>
              <TableHead>Driver Name</TableHead>
              <TableHead>Vehicle Plate</TableHead>
              <TableHead>Vehicle Type</TableHead>
              <TableHead>Entry Time</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {bookings.length > 0 ? (
              bookings.map((booking) => (
                <TableRow key={booking.spaceId}>
                  <TableCell className="font-medium">
                    <Badge variant="secondary">{booking.spaceId}</Badge>
                  </TableCell>
                  <TableCell>{booking.name}</TableCell>
                  <TableCell>{booking.vehicleNumber}</TableCell>
                  <TableCell>{booking.vehicleType}</TableCell>
                  <TableCell>
                    {booking.entryTime.toLocaleString()}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} className="text-center">
                  No bookings yet.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
