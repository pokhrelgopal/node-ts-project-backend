import { z } from "zod";

export const assignAthleteSchema = z.object({
  athleteId: z.string().uuid("Invalid athlete ID format"),
  coachId: z.string().uuid("Invalid coach ID format").optional(),
});

export const getRelationshipsSchema = z.object({
  coachId: z.string().uuid("Invalid coach ID format").optional(),
  athleteId: z.string().uuid("Invalid athlete ID format").optional(),
});

export type AssignAthleteInput = z.infer<typeof assignAthleteSchema>;
export type GetRelationshipsInput = z.infer<typeof getRelationshipsSchema>;
