import { z } from "zod";

export const createVoteSchema = z.object({
    voter_id: z.string(),
    candidate_id: z.string(),
});

export type CreateVoteInput = z.infer<typeof createVoteSchema>;
