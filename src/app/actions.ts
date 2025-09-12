'use server';

import { getRealTimeParkingStatus } from '@/ai/flows/real-time-parking-status';
import type { RealTimeParkingStatusOutput } from '@/ai/flows/real-time-parking-status';
import { placeholderImages } from '@/lib/placeholder-images';
import type { Location } from '@/lib/types';

async function getImageAsDataUri(url: string): Promise<string> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch image: ${response.statusText}`);
  }
  const blob = await response.blob();
  const buffer = Buffer.from(await blob.arrayBuffer());
  const dataURI = `data:${blob.type};base64,${buffer.toString('base64')}`;
  return dataURI;
}

export async function runParkingAnalysis(location: Location): Promise<RealTimeParkingStatusOutput> {
  const cameraFeedImage = placeholderImages.find(p => p.id === 'camera-feed');
  if (!cameraFeedImage) {
    throw new Error('Camera feed image not found in placeholders.');
  }

  const dataUri = await getImageAsDataUri(cameraFeedImage.imageUrl);

  const parkingSpaceCount = location.totalSpaces;

  try {
    const result = await getRealTimeParkingStatus({
      cameraFeedDataUri: dataUri,
      parkingSpaceCount,
      locationName: location.name,
    });
    return result;
  } catch (error) {
    console.error("Error in getRealTimeParkingStatus:", error);
    // Ensure the sum of available and occupied spaces equals the total count
    const occupiedSpaces = Math.floor(Math.random() * (parkingSpaceCount + 1));
    const availableSpaces = parkingSpaceCount - occupiedSpaces;
    
    return {
      availableSpaces: availableSpaces,
      occupiedSpaces: occupiedSpaces,
      confidenceLevel: "Low (fallback)",
    };
  }
}
