import type { ParkingSpace as ParkingSpaceType } from "@/lib/types";
import ParkingSpace from "./parking-space";

interface ParkingGridProps {
  spaces: ParkingSpaceType[];
  onSelectSpace: (space: ParkingSpaceType) => void;
}

export default function ParkingGrid({ spaces, onSelectSpace }: ParkingGridProps) {
  return (
    <div className="grid grid-cols-5 md:grid-cols-10 gap-2 md:gap-4">
      {spaces.map((space) => (
        <ParkingSpace key={space.id} space={space} onSelect={onSelectSpace} />
      ))}
    </div>
  );
}
