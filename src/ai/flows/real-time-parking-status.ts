'use server';

/**
 * @fileOverview A real-time parking space availability indicator AI agent.
 *
 * - getRealTimeParkingStatus - A function that handles the real-time parking status process.
 * - RealTimeParkingStatusInput - The input type for the getRealTimeParkingStatus function.
 * - RealTimeParkingStatusOutput - The return type for the getRealTimeParkingStatus function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RealTimeParkingStatusInputSchema = z.object({
  cameraFeedDataUri: z
    .string()
    .describe(
      "A data URI containing the live camera feed of the parking lot. Must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  parkingSpaceCount: z
    .number()
    .describe('The total number of parking spaces in the lot.'),
  locationName: z.string().describe('The name of the parking location.'),
});
export type RealTimeParkingStatusInput = z.infer<typeof RealTimeParkingStatusInputSchema>;

const RealTimeParkingStatusOutputSchema = z.object({
  availableSpaces: z
    .number()
    .describe('The number of available parking spaces in the lot.'),
  occupiedSpaces: z
    .number()
    .describe('The number of occupied parking spaces in the lot.'),
  confidenceLevel: z
    .string()
    .describe(
      'A description of the model confidence in assessing space availability'
    ),
});
export type RealTimeParkingStatusOutput = z.infer<typeof RealTimeParkingStatusOutputSchema>;

export async function getRealTimeParkingStatus(
  input: RealTimeParkingStatusInput
): Promise<RealTimeParkingStatusOutput> {
  return realTimeParkingStatusFlow(input);
}

const prompt = ai.definePrompt({
  name: 'realTimeParkingStatusPrompt',
  input: {schema: RealTimeParkingStatusInputSchema},
  output: {schema: RealTimeParkingStatusOutputSchema},
  prompt: `You are an AI that analyzes parking lot camera footage to determine parking space availability.

  Analyze the following camera feed for the parking lot at {{{locationName}}} and determine the number of available parking spaces.
  Please note you MUST hallucinate a reasonable output, erring on the side of caution and safety:

  Camera Feed: {{media url=cameraFeedDataUri}}

  Total Parking Spaces: {{{parkingSpaceCount}}}

  Ensure that the sum of availableSpaces and occupiedSpaces equals the total parking space count.

  Confidence Level: Please indicate your confidence level in determining space availability based on the camera feed. Options: High, Medium, Low. If visual is obscured, indicate Low.
  `,
});

const realTimeParkingStatusFlow = ai.defineFlow(
  {
    name: 'realTimeParkingStatusFlow',
    inputSchema: RealTimeParkingStatusInputSchema,
    outputSchema: RealTimeParkingStatusOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
