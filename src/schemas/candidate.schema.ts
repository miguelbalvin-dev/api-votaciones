import { z } from "zod";
import { paginationSchema } from "./pagination.schema";

export const createCandidateSchema = z.object({
    name: z.string().trim().min(1),
    party: z.string().optional(),
});

export type CreateCandidateInput = z.infer<typeof createCandidateSchema>;

export const listCandidatesSchema = paginationSchema.extend({
    name: z.string().optional(),
    party: z.string().optional(),
});

export type ListCandidatesQuery = z.infer<typeof listCandidatesSchema>;
