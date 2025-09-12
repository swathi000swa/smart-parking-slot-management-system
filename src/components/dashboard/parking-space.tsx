import type { ParkingSpace as ParkingSpaceType } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Car, XCircle, CheckCircle, Ban } from "lucide-react";

interface ParkingSpaceProps {
  space: ParkingSpaceType;
  onSelect: (space: ParkingSpaceType) => void;
}

const spaceStatusConfig = {
  available: {
    label: "Available",
    icon: CheckCircle,
    className: "bg-green-500/20 text-green-300 border-green-500/50 hover:bg-green-500/40 hover:border-green-500",
    cursor: "cursor-pointer",
  },
  occupied: {
    label: "Occupied",
    icon: XCircle,
    className: "bg-red-500/20 text-red-400 border-red-500/50",
    cursor: "cursor-not-allowed",
  },
  booked: {
    label: "Booked",
    icon: Ban,
    className: "bg-blue-500/20 text-blue-300 border-blue-500/50",
    cursor: "cursor-not-allowed",
  },
};

export default function ParkingSpace({ space, onSelect }: ParkingSpaceProps) {
  const config = spaceStatusConfig[space.status];

  return (
    <button
      onClick={() => space.status === 'available' && onSelect(space)}
      disabled={space.status !== 'available'}
      className={cn(
        "aspect-[2/3] flex flex-col items-center justify-between p-2 rounded-md border-2 transition-all duration-300 transform hover:scale-105",
        config.className,
        config.cursor
      )}
      aria-label={`Parking space ${space.id}, status: ${config.label}`}
    >
      <span className="font-bold text-lg text-white/90">{space.id}</span>
      <Car className={cn("h-6 w-6 md:h-8 md:w-8", space.status !== 'available' && "text-white/80")} />
      <div className="text-xs font-semibold opacity-80">{config.label}</div>
    </button>
  );
}
