
"use client";

import { useState, useEffect } from "react";
import type { Role, ParkingSpace, Booking, User } from "@/lib/types";
import type { RealTimeParkingStatusOutput } from "@/ai/flows/real-time-parking-status";
import { runParkingAnalysis } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Zap } from "lucide-react";
import ParkingGrid from "./parking-grid";
import AdminView from "./admin-view";
import BookingDialog from "./booking-dialog";
import { useToast } from "@/hooks/use-toast";

const TOTAL_SPACES = 30;

// Mock user data for demonstration
const mockUsers: User[] = [
  { id: 1, email: "admin@parksmart.io", lastLogin: new Date(Date.now() - 5 * 60 * 1000), role: "admin" },
  { id: 2, email: "user1@example.com", lastLogin: new Date(Date.now() - 10 * 60 * 1000), role: "user" },
  { id: 3, email: "user2@example.com", lastLogin: new Date(Date.now() - 25 * 60 * 1000), role: "user" },
];

export default function DashboardClient({ role }: { role: Role }) {
  const { toast } = useToast();
  const [parkingSpaces, setParkingSpaces] = useState<ParkingSpace[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [selectedSpace, setSelectedSpace] = useState<ParkingSpace | null>(null);
  const [aiResult, setAiResult] = useState<RealTimeParkingStatusOutput | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    setParkingSpaces(
      Array.from({ length: TOTAL_SPACES }, (_, i) => ({
        id: i + 1,
        status: "available",
      }))
    );
    if (role === 'admin') {
      setUsers(mockUsers);
    }
  }, [role]);

  const handleAnalyzeParking = async () => {
    setIsAiLoading(true);
    setAiResult(null);
    try {
      const result = await runParkingAnalysis();
      setAiResult(result);
      updateSpacesFromAI(result.occupiedSpaces);
      toast({
        title: "Analysis Complete",
        description: `Found ${result.availableSpaces} available spaces. Confidence: ${result.confidenceLevel}.`,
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
      const newSpaces = prevSpaces.map(space => 
        space.status === 'occupied' ? { ...space, status: 'available' } : space
      );

      let occupiedPlaced = 0;
      while (occupiedPlaced < occupiedCount) {
        const randomIndex = Math.floor(Math.random() * TOTAL_SPACES);
        if (newSpaces[randomIndex].status === 'available') {
          newSpaces[randomIndex].status = 'occupied';
          occupiedPlaced++;
        }
      }
      return newSpaces;
    });
  };

  const handleOpenBooking = (space: ParkingSpace) => {
    setSelectedSpace(space);
  };

  const handleCloseBooking = () => {
    setSelectedSpace(null);
  };

  const handleConfirmBooking = (bookingDetails: Omit<Booking, 'entryTime' | 'spaceId'>) => {
    if (!selectedSpace) return;

    const newBooking: Booking = {
      ...bookingDetails,
      spaceId: selectedSpace.id,
      entryTime: new Date(),
    };

    setBookings((prev) => [...prev, newBooking]);
    setParkingSpaces((prev) =>
      prev.map((space) =>
        space.id === selectedSpace.id ? { ...space, status: "booked" } : space
      )
    );
    toast({
      title: "Booking Confirmed!",
      description: `Parking space ${selectedSpace.id} is now yours.`,
    });
    handleCloseBooking();
  };
  
  const UserView = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <Card className="bg-card/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-2xl">Parking Availability</CardTitle>
            <CardDescription>Click on an available space to book it.</CardDescription>
          </CardHeader>
          <CardContent>
            <ParkingGrid spaces={parkingSpaces} onSelectSpace={handleOpenBooking} />
          </CardContent>
        </Card>
      </div>
      <div>
        <Card className="bg-card/80 backdrop-blur-sm sticky top-8">
          <CardHeader>
            <CardTitle>Real-time Status</CardTitle>
            <CardDescription>Use AI to get the latest parking status.</CardDescription>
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
      {role === "user" ? <UserView /> : <AdminView bookings={bookings} users={users} />}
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
