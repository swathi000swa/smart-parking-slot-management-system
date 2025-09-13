
"use client";

import { useState, useEffect } from "react";
import type { Role, ParkingSpace, Booking, User, Location } from "@/lib/types";
import type { RealTimeParkingStatusOutput } from "@/ai/flows/real-time-parking-status";
import { runParkingAnalysis } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Zap, MapPin } from "lucide-react";
import ParkingGrid from "./parking-grid";
import AdminView from "./admin-view";
import BookingDialog from "./booking-dialog";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { locations } from "@/lib/locations";
import type { bookingSchema } from "@/lib/schemas";
import type * as z from "zod";

const mockUsers: User[] = [
  { id: 1, email: "admin@parksmart.io", lastLogin: new Date(Date.now() - 5 * 60 * 1000), role: "admin" },
  { id: 2, email: "user1@example.com", lastLogin: new Date(Date.now() - 10 * 60 * 1000), role: "user" },
  { id: 3, email: "user2@example.com", lastLogin: new Date(Date.now() - 25 * 60 * 1000), role: "user" },
];

let bookings: Booking[] = [];

export default function DashboardClient({ role }: { role: Role }) {
  const { toast } = useToast();
  const [parkingSpaces, setParkingSpaces] = useState<ParkingSpace[]>([]);
  const [currentBookings, setCurrentBookings] = useState<Booking[]>(bookings);
  const [users, setUsers] = useState<User[]>([]);
  const [selectedSpace, setSelectedSpace] = useState<ParkingSpace | null>(null);
  const [aiResult, setAiResult] = useState<RealTimeParkingStatusOutput | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [currentLocation, setCurrentLocation] = useState<Location>(locations[0]);

  useEffect(() => {
    setIsClient(true);
    if (role === 'admin') {
      setUsers(mockUsers);
    }
    // Sync state with module-level bookings array
    setCurrentBookings(bookings);
  }, [role, isClient]);

  useEffect(() => {
    if (isClient) {
      setParkingSpaces(
        Array.from({ length: currentLocation.totalSpaces }, (_, i) => ({
          id: i + 1,
          status: "available",
        }))
      );
      // Update parking spaces with current bookings for the location
      const locationBookings = bookings.filter(b => b.locationId === currentLocation.id);
      setParkingSpaces(prevSpaces => {
        const newSpaces = [...prevSpaces];
        locationBookings.forEach(booking => {
          const spaceIndex = newSpaces.findIndex(s => s.id === booking.spaceId);
          if (spaceIndex !== -1) {
            newSpaces[spaceIndex].status = 'booked';
          }
        });
        return newSpaces;
      });

      setAiResult(null);
    }
  }, [currentLocation, isClient]);

  const handleAnalyzeParking = async () => {
    setIsAiLoading(true);
    setAiResult(null);
    try {
      const result = await runParkingAnalysis(currentLocation);
      setAiResult(result);
      updateSpacesFromAI(result.occupiedSpaces);
      toast({
        title: "Analysis Complete",
        description: `Found ${result.availableSpaces} available spaces at ${currentLocation.name}. Confidence: ${result.confidenceLevel}.`,
      });
    } catch (error) {
      console.error("AI analysis failed:", error);
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: "Could not get real-time parking status.",
      });
    } finally {
      setIsAiLoading(false);
    }
  };

  const updateSpacesFromAI = (occupiedCount: number) => {
    setParkingSpaces((prevSpaces) => {
      // Preserve 'booked' spaces
      const availableSpaces = prevSpaces.filter(s => s.status === 'available');
      const bookedSpaces = prevSpaces.filter(s => s.status === 'booked');
      const otherSpaces = prevSpaces.filter(s => s.status === 'occupied');
      
      const newSpaces = [...availableSpaces, ...otherSpaces].map(space => ({...space, status: 'available'}));
      
      let occupiedPlaced = 0;
      while (occupiedPlaced < occupiedCount && newSpaces.length > 0) {
        const randomIndex = Math.floor(Math.random() * newSpaces.length);
        if (newSpaces[randomIndex].status === 'available') {
            newSpaces[randomIndex].status = 'occupied';
            occupiedPlaced++;
        }
      }
      
      // Re-integrate booked spaces and sort
      return [...newSpaces, ...bookedSpaces].sort((a,b) => a.id - b.id);
    });
  };

  const handleOpenBooking = (space: ParkingSpace) => {
    setSelectedSpace(space);
  };

  const handleCloseBooking = () => {
    setSelectedSpace(null);
  };

  const handleConfirmBooking = (bookingDetails: z.infer<typeof bookingSchema>) => {
    if (!selectedSpace) return;

    const newBooking: Booking = {
      ...bookingDetails,
      spaceId: selectedSpace.id,
      entryTime: new Date(),
      locationId: currentLocation.id,
    };

    bookings = [...bookings, newBooking];
    setCurrentBookings(bookings);

    setParkingSpaces((prev) =>
      prev.map((space) =>
        space.id === selectedSpace.id ? { ...space, status: "booked" } : space
      )
    );
    toast({
      title: "Booking Confirmed!",
      description: `Parking space ${selectedSpace.id} at ${currentLocation.name} is now yours.`,
    });
    handleCloseBooking();
  };
  
  const handleLocationChange = (locationId: string) => {
    const newLocation = locations.find(l => l.id === locationId);
    if (newLocation) {
      setCurrentLocation(newLocation);
    }
  };

  const UserView = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <Card className="bg-card/80 backdrop-blur-sm">
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-2xl">Parking Availability</CardTitle>
                <CardDescription>Click on an available space to book it.</CardDescription>
              </div>
              <div className="w-[200px]">
                <Select value={currentLocation.id} onValueChange={handleLocationChange}>
                  <SelectTrigger className="bg-background/80">
                     <MapPin className="mr-2 h-4 w-4" />
                    <SelectValue placeholder="Select Location" />
                  </SelectTrigger>
                  <SelectContent>
                    {locations.map(loc => (
                      <SelectItem key={loc.id} value={loc.id}>{loc.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {isClient ? <ParkingGrid spaces={parkingSpaces} onSelectSpace={handleOpenBooking} /> : <div>Loading...</div>}
          </CardContent>
        </Card>
      </div>
      <div>
        <Card className="bg-card/80 backdrop-blur-sm sticky top-8">
          <CardHeader>
            <CardTitle>Real-time Status</CardTitle>
            <CardDescription>Use AI to get the latest parking status for <span className="font-bold">{currentLocation.name}</span>.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button onClick={handleAnalyzeParking} disabled={isAiLoading} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
              {isAiLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Zap className="mr-2 h-4 w-4" />
              )}
              {isAiLoading ? 'Analyzing...' : 'Check Availability'}
            </Button>
            {aiResult && (
              <div className="text-sm space-y-2 rounded-lg border p-4">
                <p><strong>Available Spaces:</strong> {aiResult.availableSpaces}</p>
                <p><strong>Occupied Spaces:</strong> {aiResult.occupiedSpaces}</p>
                <p><strong>Confidence:</strong> {aiResult.confidenceLevel}</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );

  if (!isClient) {
    return null;
  }

  return (
    <>
      {role === "user" ? (
        <UserView />
      ) : (
        <AdminView
          bookings={currentBookings}
          users={users}
          parkingSpaces={parkingSpaces}
          currentLocation={currentLocation}
          onLocationChange={handleLocationChange}
        />
      )}
      {selectedSpace && (
        <BookingDialog
          space={selectedSpace}
          onClose={handleCloseBooking}
          onConfirm={handleConfirmBooking}
        />
      )}
    </>
  );
}
