import z from "zod"

export const searchJobShema = z.object({
    keywords: z.string().optional,
    location: z.string().optional
})

export type searchJobForm = z.infer<typeof searchJobShema>