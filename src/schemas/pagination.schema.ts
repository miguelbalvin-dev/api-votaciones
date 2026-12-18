import { z } from "zod";

export const paginationSchema = z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(10),
});

export const paginate = <T>(items: T[], total: number, page: number, limit: number) => ({
    items,
    meta: { page, limit, total, total_pages: Math.ceil(total / limit) },
});
