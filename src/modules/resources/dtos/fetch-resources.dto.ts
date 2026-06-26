import * as z from "zod";;

export const fetchResourcesQuerySchema = z.object({
  page: z
    .coerce
    .number("The page must be a number")
    .min(1)
    .default(1),
  query: z
    .string("The query must be a text")
    .trim()
    .optional(),
  type: z.enum(["ROOM", "EQUIPMENT"], "The resource type must be ROOM or EQUIPMENT").optional()
});

export type FetchResourcesQueryDTO = z.infer<typeof fetchResourcesQuerySchema>;
