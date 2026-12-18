import { z } from "zod";
import { paginationSchema } from "./pagination.schema";

export const createVoterSchema = z.object({
    name: z.string().trim().min(1),
    email: z.email(),
});

export type CreateVoterInput = z.infer<typeof createVoterSchema>;

export const listVotersSchema = paginationSchema.extend({
    name: z.string().optional(),
    has_voted: z.stringbool().optional(),
});

export type ListVotersQuery = z.infer<typeof listVotersSchema>;
